class Node {
  _state: any;
  value: any;
  next: any;
  prev: any;
  promiseWait: Promise<unknown>;
  _resolve: any;
  get state() {
    return this._state;
  }
  set state(e) {
    this._state = e;
  }
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
    this._state = 'wait';
    this.promiseWait = new Promise(resolve => (this._resolve = resolve));
  }
  async logic(fn) {
    if (this.prev) {
      await this.prev.promiseWait;
    }
    await fn(this.value);
    this.state = 'success';
    this._resolve(this.state);
    this.prev = null;
  }
}
export class TaskQueue {
  first: any;
  last: any;
  size: number;
  task: any;
  constructor(task) {
    this.first = null;
    this.last = null;
    this.size = 0;
    this.task = task;
  }
  async enqueue(val) {
    var newNode = new Node(val);
    if (!this.first) {
      this.first = newNode;
      this.last = newNode;
    } else {
      this.last.next = newNode;
      let temp = this.last;
      this.last = newNode;
      this.last.prev = temp;
    }
    this.last.logic(this.task);
    return ++this.size;
  }
}
