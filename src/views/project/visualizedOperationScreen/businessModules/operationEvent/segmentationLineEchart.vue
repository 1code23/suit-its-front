<template>
  <div ref="chartRef" class="echarts-line-chart" :style="{ width, height }"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, nextTick, onUnmounted } from 'vue';
import * as echarts from 'echarts';
const props = defineProps({
  // 图表数据
  chartData: {
    type: Array as PropType<{ name: string; value: number }[]>,
    required: true
  },
  // 图表宽度
  width: {
    type: String,
    default: '100%'
  },
  // 图表高度
  height: {
    type: String,
    default: '180px'
  },
  // 事件发生位置（索引）
  eventIndex: {
    type: Number,
    required: true
  },
  // 事件名称
  eventName: {
    type: String,
    default: '事件发生'
  },
  // 实线部分名称
  solidLineName: {
    type: String,
    default: '实际拥堵值'
  },
  // 虚线部分名称
  dashedLineName: {
    type: String,
    default: '预计拥堵值'
  },
  // Y轴名称
  yAxisName: {
    type: String,
    default: ''
  },
  // Y轴最小值
  yAxisMin: {
    type: Number,
    default: undefined
  },
  // Y轴最大值
  yAxisMax: {
    type: Number,
    default: undefined
  },
  // 实线颜色
  solidLineColor: {
    type: String,
    default: '#4472c4'
  },
  // 虚线颜色
  dashedLineColor: {
    type: String,
    default: '#ff7d00'
  }
});

const chartRef = ref<HTMLDivElement | null>(null);
let chartInstance: echarts.ECharts | null = null;

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return;
  
  // 销毁已存在的图表实例
  if (chartInstance) {
    chartInstance.dispose();
  }
  
  // 创建新的图表实例
  chartInstance = echarts.init(chartRef.value);
  
  // 监听窗口大小变化，自适应图表
  window.addEventListener('resize', handleResize);
  
  // 更新图表配置
  updateChart();
};

// 更新图表配置
const updateChart = () => {
  if (!chartInstance || !props.chartData || props.chartData.length === 0) return;
  
  // 确保事件索引在有效范围内
  const validEventIndex = Math.max(0, Math.min(props.eventIndex, props.chartData.length - 1));
  
  // 生成实线和虚线数据：实线为事件点及之前，之后为null；虚线为事件点及之后，之前为null
  const solidSeriesData = props.chartData.map((item, idx) => idx <= validEventIndex ? item.value : null);
  const dashedSeriesData = props.chartData.map((item, idx) => idx >= validEventIndex ? item.value : null);
  
  // 构建 ECharts 配置
  const options = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
        crossStyle: {
          color: '#999'
        }
      },
      formatter: function(params) {
        // params 是一个数组，包含所有 series 的数据点
        if (!params || !params.length) return '';
        const idx = params[0].dataIndex;
        const isBeforeEvent = idx < validEventIndex;
        const isAtOrAfterEvent = idx >= validEventIndex;
        let html = params[0].axisValueLabel + '<br/>';
        if (isBeforeEvent) {
          // 只显示实际值
          const actual = params.find(p => p.seriesName === props.solidLineName);
          if (actual && actual.data != null) {
            html += `<span style='display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background:${props.solidLineColor}'></span>${props.solidLineName}：${actual.data}`;
          }
        } else {
          // 只显示预计值
          const predict = params.find(p => p.seriesName === props.dashedLineName);
          if (predict && predict.data != null) {
            html += `<span style='display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background:${props.dashedLineColor}'></span>${props.dashedLineName}：${predict.data}`;
          }
        }
        return html;
      }
    },
    legend: {
      data: [props.solidLineName, props.dashedLineName],
      bottom: 1
    },
    grid: {
      top:'20%',
      left: '3%',
      right: '4%',
      bottom: '15%', // 增加底部间距，确保标签不被遮挡
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: props.chartData.map(item => item.name),
      boundaryGap: false,
      axisLabel: {
        rotate: 45, // 旋转标签，避免重叠
        interval: 0 // 强制显示所有标签
      }
    },
    yAxis: {
      type: 'value',
      name: props.yAxisName,
      min: props.yAxisMin,
      max: props.yAxisMax
    },
    series: [
      {
        name: props.solidLineName,
        type: 'line',
        data: solidSeriesData,
        lineStyle: {
          color: props.solidLineColor,
          width: 2,
          type: 'solid'
        },
        areaStyle: {
          // 区域渐变填充，增强视觉效果
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: `${props.solidLineColor}33` }, // 起始颜色（33%透明度）
            { offset: 1, color: `${props.solidLineColor}00` }  // 结束颜色（完全透明）
          ])
        },
        emphasis: {
          focus: 'series' // 鼠标聚焦时高亮系列
        },
        showSymbol: true,
        symbol: 'circle',
        symbolSize: 8,
        markLine: {
          // 标记线整体配置
          symbol: ['none', 'none'], // 不显示标记线两端的符号
          zlevel:1000,
          z:1000,
          label: {
            // 标记线标签配置（文字显示）
            show: true, // 显示标签
            position: 'top', // 标签位置（顶部）
            distance: 10, // 标签与标记线的距离（像素）
            color: '#ff4a4a', // 文字颜色
            backgroundColor: 'rgba(255, 255, 255, 0.8)', // 标签背景色（80%透明度白色）
            padding: [5, 10], // 标签内边距（上下5px，左右10px）
            borderRadius: 4, // 标签圆角
            fontSize: 12, // 文字大小（建议12-14px，太大可能溢出）
            formatter: props.eventName // 标签文字内容（通过props传入）
          },
          data: [
            {
              // 具体标记线数据配置
              xAxis: props.chartData[validEventIndex].name, // 标记线对应的x轴位置（时间点）
              label: {
                // 此处配置会覆盖markLine.label的全局配置，可单独设置
                show: true,
                position: 'top',
                formatter: props.eventName
              },
              lineStyle: {
                // 标记线样式
                color: '#ff4a4a', // 线颜色
                width: 2, // 线宽度
                type: 'dashed' // 线类型（虚线）
              }
            }
          ]
        }
      },
     {
        name: props.dashedLineName,
        type: 'line',
        data: dashedSeriesData,
        lineStyle: {
          color: props.dashedLineColor,
          width: 2,
          type: 'dashed'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: `${props.dashedLineColor}33` },
            { offset: 1, color: `${props.dashedLineColor}00` }
          ])
        },
        emphasis: {
          focus: 'series'
        },
        showSymbol: true,
        symbol: 'circle',
        symbolSize: 8,
      }
    ]
  };
  
  // 应用配置到图表
  chartInstance.setOption(options);
};

// 处理窗口大小变化
const handleResize = () => {
  chartInstance?.resize();
};

// 生命周期钩子
onMounted(() => {
  nextTick(() => {
    initChart();
  });
});

// 监听props变化
watch(
  () => [props.chartData, props.eventIndex, props.eventName, props.width, props.height],
  () => {
    updateChart();
  },
  { deep: true }
);

// 组件销毁时清理
onUnmounted(() => {
  if (chartInstance) {
    chartInstance.dispose();
    chartInstance = null;
  }
  window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
.echarts-line-chart {
  width: 100%;
  height: 100%;
}
</style>