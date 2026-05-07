<template>
  <div ref="chartRef" class="line-chart" :style="{ width, height }"></div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch, computed, withDefaults } from 'vue'
import * as echarts from 'echarts'
import type { ECharts, EChartsOption } from 'echarts'

interface Props {
  width?: string
  height?: string
  xAxisData: string[]
  seriesData: number[]
  seriesName: string
  showLegend: boolean
  yAxisName: string
  xAxisLabelRotate: number
  dataZoomThreshold: number
  loading?: boolean
  theme?: string
}

const props = withDefaults(defineProps<Props>(), {
  width: '100%',
  height: '400px',
  seriesName: '数据趋势',
  showLegend: false,
  yAxisName: '',
  xAxisLabelRotate: 0,
  dataZoomThreshold: 8,
  loading: false,
  theme: ''
})

// 计算是否需要启用数据缩放和文字倾斜
const shouldEnableDataZoom = computed(() => props.xAxisData.length > props.dataZoomThreshold)
const shouldRotateXAxisLabel = computed(() => shouldEnableDataZoom.value || props.xAxisLabelRotate !== 0)

const emit = defineEmits<{
  (e: 'chartClick', params: any): void
  (e: 'chartReady', instance: ECharts): void
}>()

const chartRef = ref<HTMLDivElement>()
let chartInstance: ECharts | null = null

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return
  
  if (chartInstance) {
    chartInstance.dispose()
  }
  
  chartInstance = echarts.init(chartRef.value, props.theme)
  updateChartOptions()
  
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

// 更新图表配置
const updateChartOptions = () => {
  const option: EChartsOption = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      padding: 10,
      textStyle: { color: '#333' }
    },
    grid: {
      top: '10%',
      left: '5%',
      right: '2%',
      bottom: shouldEnableDataZoom.value ? '15%' : '10%',
      containLabel: true
    },
    legend: {
      show: props.showLegend,
      right: '50%',
      bottom: '1%',
      itemWidth: 8,
      itemHeight: 8,
      itemGap: 12,
      textStyle: { color: '#666', fontSize: 12 }
    },
    // xAxis: {
    //   type: 'category',
    //   data: props.xAxisData,
    //   axisLine: { lineStyle: { color: '#ddd' } },
    //   axisTick: { show: false },
    //   axisLabel: {
    //     color: '#666',
    //     rotate: shouldRotateXAxisLabel.value 
    //       ? props.xAxisLabelRotate !== 0 
    //         ? props.xAxisLabelRotate 
    //         : 45 
    //       : 0
    //   }
    // },
    // yAxis: {
    //   type: 'value',
    //   name: props.yAxisName,
    //   nameLocation: 'end',
    //   nameGap: 15,
    //   axisLine: { lineStyle: { color: '#ddd' } },
    //   axisTick: { show: false },
    //   splitLine: { lineStyle: { color: 'rgba(0,0,0,0.05)' } },
    //   axisLabel: { color: '#666' }
    // },
     xAxis: {
    boundaryGap: true,
    data: props.xAxisData,
    axisLine: {
      lineStyle: {
        color: "#262626",
        type: 'solid'
      }
    },
    axisTick: {
      show: true
    },
    axisLabel: {
      color: '#262626',
      rotate: props.xAxisLabelRotate // 使用传入的倾斜角度
    }
  },
     yAxis: [{
    name: props.yAxisName,
    type: "value",
    inverse: false,
    splitLine: {
      show: true,
      lineStyle: {
        color: 'rgba(0, 0, 0, 0.1)',
        type: 'solid'
      }
    },
    axisLabel: {
      formatter: "{value}",
      textStyle: {
        color: '#262626',
        fontSize: 12
      }
    },
    axisTick: {
      show: false
    },
    minInterval: 1,
  }],
    dataZoom: shouldEnableDataZoom.value ? [
     {
      type: 'slider', // 缩放条类型为滑块式（另一种类型为inside，可在图表内部缩放）
      start: 0, // 初始显示数据的起始百分比（0表示从第一个数据点开始）
      end: 100, // 初始显示数据的结束百分比（100表示显示全部数据）
      bottom: '5%', // 缩放条距离图表底部的位置，使用百分比更灵活适配不同高度
      handleSize: 8, // 滑块的大小（宽度和高度），单位为像素
      handleStyle: { // 滑块的样式配置
        color: '#409EFF', // 滑块主体颜色（使用蓝色系，与图表主题色一致）
        shadowBlur: 3, // 阴影模糊半径，增加立体感
        shadowColor: 'rgba(64, 158, 255, 0.3)' // 阴影颜色（半透明蓝色，与主体色呼应）
      },
      borderColor: '#ddd', // 缩放条边框颜色（浅灰色，与背景区分）
      backgroundColor: 'rgba(255, 255, 255, 0)', // 缩放条背景色（透明，仅显示滑块和边框）
      showDataShadow: false // 不显示数据阴影（数据阴影用于显示缩放区域外的数据轮廓）
    }
  ] : [],
    series: {
      name: props.seriesName,
      type: 'line',
      symbol: 'circle',
      showAllSymbol: true,
      symbolSize: 6,
      smooth: false,
      areaStyle: { color: {
        type: 'linear',
        x: 0, y: 0, x2: 0, y2: 1,
        colorStops: [{ offset: 0, color: 'rgba(64, 158, 255, 0.1)' },
                   { offset: 1, color: 'rgba(64, 158, 255, 0)' }]
      }},
      itemStyle: {
        color: '#409EFF',
        borderColor: '#fff',
        borderWidth: 1
      },
      lineStyle: { width: 2, color: '#409EFF' },
      data: props.seriesData
    }
  }
  
  chartInstance?.setOption(option)
}

// 窗口大小变化时调整图表尺寸
const resizeChart = () => {
  chartInstance?.resize()
}

// 注册/移除窗口 resize 监听
const addResizeListener = () => {
  window.addEventListener('resize', resizeChart)
}

const removeResizeListener = () => {
  window.removeEventListener('resize', resizeChart)
}

// 生命周期钩子
onMounted(() => {
  initChart()
  addResizeListener()
})

onBeforeUnmount(() => {
  if (chartInstance) {
    removeResizeListener()
    chartInstance.dispose()
    chartInstance = null
  }
})

// 监听数据变化
watch([
  () => props.xAxisData,
  () => props.seriesData,
  () => props.seriesName,
  () => props.showLegend,
  () => props.yAxisName,
  () => props.xAxisLabelRotate,
  () => props.dataZoomThreshold,
  () => props.loading
], () => {
  if (chartInstance) {
    updateChartOptions()
    
    if (props.loading) {
      chartInstance.showLoading()
    } else {
      chartInstance.hideLoading()
    }
  }
}, { deep: true })

// 暴露实例方法
defineExpose({
  getInstance: () => chartInstance,
  resize: resizeChart,
  updateOptions: updateChartOptions
})
</script>

<style scoped>
.line-chart {
  width: 100%;
  height: 100%;
  display: block;
}
</style>