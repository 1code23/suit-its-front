/*
  IndexedDB-backed cache with TTL, tags, namespaces, and lifecycle management.
  Usage:
    import { idbCache } from '@/utils/idbCache'
    await idbCache.init();
    await idbCache.set('user:123', data, { ttlMs: 5 * 60_000, tags: ['user'], namespace: 'api' })
    const cached = await idbCache.get('user:123', { namespace: 'api' })
*/

export type CacheKey = string

export interface CacheSetOptions {
  ttlMs?: number
  tags?: string[]
  namespace?: string
}

export interface CacheGetOptions {
  namespace?: string
  skipExpireCheck?: boolean
}

export interface CacheDeleteOptions {
  namespace?: string
}

export interface CacheInitOptions {
  dbName?: string
  storeName?: string
  version?: number
  cleanupIntervalMs?: number
  maxEntries?: number
}

interface CacheRecord {
  id: string // composed key: `${namespace}:${key}`
  value: any
  createdAt: number
  updatedAt: number
  lastAccessedAt: number
  expiresAt?: number | null
  tags?: string[]
}

const DEFAULTS = {
  dbName: 'suit-its-cache',
  storeName: 'cache',
  version: 1,
  cleanupIntervalMs: 5 * 60_000, // 5 minutes
  maxEntries: 10_000,
}

function toId(key: CacheKey, namespace?: string): string {
  return `${namespace || 'default'}:${key}`
}

function isExpired(record: CacheRecord, now: number): boolean {
  return !!record.expiresAt && record.expiresAt <= now
}

function promisifyRequest<T = any>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

export class IndexedDBCache {
  private db: IDBDatabase | null = null
  private dbName: string = DEFAULTS.dbName
  private storeName: string = DEFAULTS.storeName
  private version: number = DEFAULTS.version
  private cleanupTimer: number | null = null
  private cleanupIntervalMs: number = DEFAULTS.cleanupIntervalMs
  private maxEntries: number = DEFAULTS.maxEntries

  async init(options: CacheInitOptions = {}): Promise<void> {
    if (this.db) return
    this.dbName = options.dbName || DEFAULTS.dbName
    this.storeName = options.storeName || DEFAULTS.storeName
    this.version = options.version || DEFAULTS.version
    this.cleanupIntervalMs = options.cleanupIntervalMs ?? DEFAULTS.cleanupIntervalMs
    this.maxEntries = options.maxEntries ?? DEFAULTS.maxEntries

    this.db = await this.openDB()

    // kick off a best-effort async cleanup, do not await
    this.pruneExpired().catch(() => {})
    this.enforceMaxEntries().catch(() => {})

    if (this.cleanupTimer == null && this.cleanupIntervalMs > 0) {
      this.cleanupTimer = window.setInterval(() => {
        this.pruneExpired().catch(() => {})
        this.enforceMaxEntries().catch(() => {})
      }, this.cleanupIntervalMs)
    }
  }

  async set(key: CacheKey, value: any, options: CacheSetOptions = {}): Promise<void> {
    await this.ensureReady()
    const now = Date.now()
    const id = toId(key, options.namespace)
    const expiresAt = options.ttlMs ? now + options.ttlMs : null
    const record: CacheRecord = {
      id,
      value,
      tags: options.tags && options.tags.length ? Array.from(new Set(options.tags)) : undefined,
      createdAt: now,
      updatedAt: now,
      lastAccessedAt: now,
      expiresAt,
    }

    const tx = this.getDB()!.transaction(this.storeName, 'readwrite')
    const store = tx.objectStore(this.storeName)
    await promisifyRequest(store.put(record))
    // await promisifyRequest(tx.done as any).catch(() => {})
  }

  async get<T = any>(key: CacheKey, options: CacheGetOptions = {}): Promise<T | undefined> {
    await this.ensureReady()
    const now = Date.now()
    const id = toId(key, options.namespace)
    const tx = this.getDB()!.transaction(this.storeName, 'readwrite')
    const store = tx.objectStore(this.storeName)
    const record = (await promisifyRequest<CacheRecord | undefined>(store.get(id))) as any
    if (!record) return undefined

    if (!options.skipExpireCheck && isExpired(record, now)) {
      try { store.delete(id) } catch (_) {}
      return undefined
    }

    // update lastAccessedAt for LRU
    record.lastAccessedAt = now
    try { store.put(record) } catch (_) {}
    return record.value as T
  }

  async has(key: CacheKey, options: CacheGetOptions = {}): Promise<boolean> {
    const v = await this.get(key, options)
    return typeof v !== 'undefined'
  }

  async delete(key: CacheKey, options: CacheDeleteOptions = {}): Promise<void> {
    await this.ensureReady()
    const id = toId(key, options.namespace)
    const tx = this.getDB()!.transaction(this.storeName, 'readwrite')
    const store = tx.objectStore(this.storeName)
    await promisifyRequest(store.delete(id))
  }

  async clearAll(): Promise<void> {
    await this.ensureReady()
    const tx = this.getDB()!.transaction(this.storeName, 'readwrite')
    const store = tx.objectStore(this.storeName)
    await promisifyRequest(store.clear())
  }

  async clearNamespace(namespace: string): Promise<void> {
    await this.ensureReady()
    const prefix = `${namespace}:`
    await this.iterate(async (rec, store) => {
      if (rec.id.startsWith(prefix)) {
        store.delete(rec.id)
      }
    })
  }

  async clearByTag(tag: string): Promise<void> {
    await this.ensureReady()
    await this.iterate(async (rec, store) => {
      if (rec.tags && rec.tags.includes(tag)) {
        store.delete(rec.id)
      }
    })
  }

  async touch(key: CacheKey, extendMs: number, options: CacheDeleteOptions = {}): Promise<void> {
    await this.ensureReady()
    const id = toId(key, options.namespace)
    const now = Date.now()
    const tx = this.getDB()!.transaction(this.storeName, 'readwrite')
    const store = tx.objectStore(this.storeName)
    const rec = await promisifyRequest<CacheRecord | undefined>(store.get(id))
    if (!rec) return
    rec.lastAccessedAt = now
    rec.updatedAt = now
    if (extendMs && (rec.expiresAt || rec.expiresAt === null)) {
      const base = rec.expiresAt && rec.expiresAt > now ? rec.expiresAt : now
      rec.expiresAt = base + extendMs
    }
    await promisifyRequest(store.put(rec))
  }

  async getMeta(key: CacheKey, options: CacheGetOptions = {}): Promise<Omit<CacheRecord,'value'> | undefined> {
    await this.ensureReady()
    const id = toId(key, options.namespace)
    const tx = this.getDB()!.transaction(this.storeName, 'readonly')
    const store = tx.objectStore(this.storeName)
    const rec = await promisifyRequest<CacheRecord | undefined>(store.get(id))
    if (!rec) return undefined
    const { value, ...meta } = rec
    return meta
  }

  async count(): Promise<number> {
    await this.ensureReady()
    const tx = this.getDB()!.transaction(this.storeName, 'readonly')
    const store = tx.objectStore(this.storeName)
    const n = await promisifyRequest<number>(store.count())
    return n || 0
  }

  async pruneExpired(): Promise<number> {
    await this.ensureReady()
    const now = Date.now()
    let removed = 0
    await this.iterate(async (rec, store) => {
      if (isExpired(rec, now)) {
        store.delete(rec.id)
        removed++
      }
    })
    return removed
  }

  async enforceMaxEntries(): Promise<void> {
    if (this.maxEntries <= 0) return
    await this.ensureReady()
    const items: CacheRecord[] = []
    await this.iterate((rec) => {
      items.push(rec)
    })
    if (items.length <= this.maxEntries) return
    items.sort((a, b) => (a.lastAccessedAt || 0) - (b.lastAccessedAt || 0))
    const toDelete = items.length - this.maxEntries
    if (toDelete <= 0) return
    const tx = this.getDB()!.transaction(this.storeName, 'readwrite')
    const store = tx.objectStore(this.storeName)
    for (let i = 0; i < toDelete; i++) {
      try { store.delete(items[i].id) } catch (_) {}
    }
  }

  destroy(): void {
    if (this.cleanupTimer != null) {
      clearInterval(this.cleanupTimer)
      this.cleanupTimer = null
    }
    // leave DB as-is; caller can clearAll if needed
  }

  // Internal helpers
  private async ensureReady(): Promise<void> {
    if (!this.db) {
      await this.init()
    }
  }

  private getDB(): IDBDatabase | null {
    return this.db
  }

  private openDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.dbName, this.version)
      req.onupgradeneeded = () => {
        const db = req.result
        // create store if not exists
        if (!db.objectStoreNames.contains(this.storeName)) {
          const store = db.createObjectStore(this.storeName, { keyPath: 'id' })
          // indexes for lifecycle support
          try { store.createIndex('expiresAt', 'expiresAt', { unique: false }) } catch (_) {}
          try { store.createIndex('lastAccessedAt', 'lastAccessedAt', { unique: false }) } catch (_) {}
          try { store.createIndex('tags', 'tags', { unique: false, multiEntry: true }) } catch (_) {}
        } else {
          const store = (req.transaction as IDBTransaction)!.objectStore(this.storeName)
          // best-effort index creation on upgrades
          try { store.createIndex('expiresAt', 'expiresAt', { unique: false }) } catch (_) {}
          try { store.createIndex('lastAccessedAt', 'lastAccessedAt', { unique: false }) } catch (_) {}
          try { store.createIndex('tags', 'tags', { unique: false, multiEntry: true }) } catch (_) {}
        }
      }
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
  }

  private async iterate(
    visitor: (record: CacheRecord, store: IDBObjectStore) => void | Promise<void>
  ): Promise<void> {
    await this.ensureReady()
    const tx = this.getDB()!.transaction(this.storeName, 'readwrite')
    const store = tx.objectStore(this.storeName)
    const req = store.openCursor()
    await new Promise<void>((resolve, reject) => {
      req.onsuccess = async () => {
        const cursor = req.result as IDBCursorWithValue | null
        if (!cursor) return resolve()
        const value = cursor.value as CacheRecord
        try {
          await visitor(value, store)
        } catch (e) {
          // ignore visitor errors to allow iteration to continue
        }
        cursor.continue()
      }
      req.onerror = () => reject(req.error)
    })
  }
}

export const idbCache = new IndexedDBCache()


