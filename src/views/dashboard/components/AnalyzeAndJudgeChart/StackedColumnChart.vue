<template>
  <div class="chart-container">
    <div ref="chartRef" class="stacked-bar-chart" :style="{ width, height }"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch, withDefaults, computed } from 'vue'
import * as echarts from 'echarts'
import type { ECharts, EChartsOption } from 'echarts'
interface Props {
  width?: string
  height?: string
  xAxisData: string[]
  seriesData: number[][]
  legendData: string[]
  loading?: boolean
  theme?: string
  colors?: string[]
  zoomThreshold?: number
  emptyText?: string
}

const props = withDefaults(defineProps<Props>(), {
  width: '100%',
  height: '400px',
  loading: false,
  theme: '',
  colors: () => ['#5470C6', '#91CC75', '#FAC858', '#EE6666', '#73C0DE'],
  zoomThreshold: 6,
  emptyText: '暂无数据'
})

const emit = defineEmits<{
  (e: 'chartClick', params: any): void
  (e: 'chartReady', instance: ECharts): void
}>()

const chartRef = ref<HTMLDivElement>()
let chartInstance: ECharts | null = null

// 数据验证
const validatedData = computed(() => {
  return {
    xAxisData: Array.isArray(props.xAxisData) ? props.xAxisData : [],
    seriesData: Array.isArray(props.seriesData) 
      ? props.seriesData.filter(data => Array.isArray(data)) 
      : [],
    legendData: Array.isArray(props.legendData) ? props.legendData : []
  }
})


// 是否需要显示缩放
const showDataZoom = computed(() => {
  return validatedData.value.xAxisData.length > props.zoomThreshold
})

// 基础配置
const getBaseOption = (): EChartsOption => {
  return {
    backgroundColor: "transparent",
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: (params: any) => {
        let result = params[0].name + '<br/>'
        params.forEach((item: any) => {
          result += `${item.marker} ${item.seriesName}: ${item.value}<br/>`
        })
        return result
      }
    },
    legend: {
      data: validatedData.value.legendData,
      bottom: showDataZoom.value ? 40 : 10,
      itemWidth: 12,
      itemHeight: 12,
      textStyle: {
        color: '#333',
        fontSize: 12
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: showDataZoom.value ? '20%' : '15%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: validatedData.value.xAxisData,
      axisLine: {
        lineStyle: {
          color: '#999'
        }
      },
      axisTick: {
        alignWithLabel: true
      },
      axisLabel: {
        color: '#333',
        fontSize: 12,
        interval: 0,
        rotate: validatedData.value.xAxisData.some(name => name.length > 5) ? 30 : 0
      }
    },
    yAxis: {
      type: 'value',
      axisLine: {
        show: true,
        lineStyle: {
          color: '#999'
        }
      },
      axisTick: {
        show: true
      },
      splitLine: {
        lineStyle: {
          type: 'dashed',
          color: '#eee'
        }
      }
    },
    series: validatedData.value.legendData.map((name, index) => ({
      name,
      type: 'bar',
      stack: 'total',
      barWidth: '60%',
      itemStyle: {
        color: props.colors[index % props.colors.length]
      },
      emphasis: {
        focus: 'series'
      },
      data: validatedData.value.seriesData[index] || []
    })),
    ...(showDataZoom.value ? {
      dataZoom: [
        {
          type: 'slider',
          show: true,
          xAxisIndex: [0],
          start: 0,
          end: 100,
          bottom: 10,
          height: 20,
          handleIcon: 'M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4v1.3h1.3v-1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7V23h6.6V24.4z M13.3,19.6H6.7v-1.4h6.6V19.6z',
          handleSize: '80%',
          handleStyle: {
            color: '#fff',
            shadowBlur: 3,
            shadowColor: 'rgba(0, 0, 0, 0.6)',
            shadowOffsetX: 2,
            shadowOffsetY: 2
          }
        },
        {
          type: 'inside',
          xAxisIndex: [0],
          start: 0,
          end: 100
        }
      ]
    } : {})
  }
}

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return
  
  chartInstance?.dispose()
  chartInstance = echarts.init(chartRef.value, props.theme)
  
  
  chartInstance.setOption(getBaseOption())
  
  if (props.loading) {
    chartInstance.showLoading()
  } else {
    chartInstance.hideLoading()
  }
  
  chartInstance.on('click', (params) => {
    emit('chartClick', params)
  })
  
  emit('chartReady', chartInstance)
}

// 更新图表
const updateChart = () => {
  
  chartInstance.setOption({
    xAxis: {
      data: validatedData.value.xAxisData
    },
    series: validatedData.value.legendData.map((name, index) => ({
      name,
      data: validatedData.value.seriesData[index] || []
    })),
    legend: {
      data: validatedData.value.legendData
    },
    dataZoom: showDataZoom.value ? [
      {
        type: 'slider',
        show: true,
        xAxisIndex: [0],
        start: 0,
        end: 100
      },
      {
        type: 'inside',
        xAxisIndex: [0],
        start: 0,
        end: 100
      }
    ] : undefined
  })
}

// 窗口大小变化时重新调整图表大小
const resizeChart = () => {
  chartInstance?.resize()
}

// 监听窗口大小变化
const addResizeListener = () => {
  window.addEventListener('resize', resizeChart)
}

// 移除窗口大小变化监听
const removeResizeListener = () => {
  window.removeEventListener('resize', resizeChart)
}

// 组件挂载时初始化图表
onMounted(() => {
  initChart()
  addResizeListener()
})

// 组件卸载前销毁图表
onBeforeUnmount(() => {
  if (chartInstance) {
    removeResizeListener()
    chartInstance.dispose()
    chartInstance = null
  }
})

// 监听数据变化
watch(() => [
  props.xAxisData, 
  props.seriesData, 
  props.legendData,
  props.zoomThreshold,
  props.loading
], () => {
  if (showEmpty.value) {
    initChart()
  } else {
    updateChart()
  }
}, { deep: true })

// 暴露方法
defineExpose({
  getInstance: () => chartInstance,
  resize: resizeChart,
  refresh: initChart
})
</script>

<style scoped>
.chart-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.stacked-bar-chart {
  width: 100%;
  height: 100%;
}

.empty-tip {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #999;
  font-size: 14px;
}
</style>