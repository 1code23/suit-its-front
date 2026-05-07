/*
 * @Description
 * @Autor lhg
 * @Date 2025/4/2 17:00
 * @LastEditors: tianmengxue 3117180756@qq.com
 * @LastEditTime: 2025-04-03 16:46:03
*/
import { ref, onUnmounted } from 'vue'

// 定义 useInterval 组合式函数
export function refreshInterval<T>(
  callback: (params: T) => Promise<void>,
  interval: number,
  initialParams: T
) {
  const isActive = ref(false)
  let timer: number | null = null
  const params = ref<T>(initialParams)

  const start = () => {
    if (!isActive.value) {
      isActive.value = true
      callback(params.value) // 立即执行一次
      timer = window.setInterval(() => callback(params.value), interval)
    }
  }

  const stop = () => {
    if (timer) {
      clearInterval(timer)
      timer = null
      isActive.value = false
    }
  }

  const updateParams = (newParams: Partial<T>) => {
    params.value = { ...params.value, ...newParams }
  }

  onUnmounted(() => {
    stop()
  })

  return {
    isActive,
    params,
    start,
    stop,
    updateParams
  }
}

