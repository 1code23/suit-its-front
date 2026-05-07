<template>
    <div ref="chart" :style="{width: width, height: height}"></div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import * as echarts from 'echarts';

// 定义props，接收父组件传递的数据和宽高
const props = defineProps({
  width: {
    type: String,
    default: '100%'
  },
  height: {
    type: String,
    default: '400px'
  },
  chartData: {
    type: Array,
    required: true
  },
  markLineName: {
    type: String,
    required: false
  }
});

// 创建一个div引用，用于初始化ECharts实例
const chart = ref(null);
let chartInstance = null;

// 初始化ECharts实例
const initChart = async () => {
  await nextTick(); // 确保DOM更新后再初始化图表
  if (chart.value) {
    chartInstance = echarts.init(chart.value);
    setOptions();
    chartInstance.resize(); // 确保图表正确调整大小
  }
};

// 设置图表选项
const setOptions = () => {
  // 找到markLineName对应的索引
  const markLineIndex = props.chartData.findIndex(item => item.name === '12:00');
  const options = {
    xAxis: {
      type: 'category',
      data: props.chartData.map(item => item.name),
    },
    yAxis: {
      type: 'value'
    },
    toolbox: {
      show: true,
      },
      tooltip: { // 添加鼠标悬浮提示框配置
      trigger: 'axis',
      axisPointer: {
        type: 'line'
      }
    },
    series: [{
      data: props.chartData.map(item => item.value),
      type: 'line',
      markLine: {
        symbol: ['none', 'none'], // 设置标记线的符号为无
        label: {
          show: true,
          position: 'end', // 设置标记线标签的位置
          formatter: () => '预测时间点' // 显示标记线名称
        },
        lineStyle: {
          color: '#000', // 设置标记线颜色为黑色
          width: 1, // 设置标记线宽度为1px
          type: 'solid' // 设置标记线样式为实线
        },
        data: markLineIndex !== -1 ? [
          {
            name: '12:00',
            xAxis: markLineIndex
          }
        ] : []
      }
    }]
  };

  chartInstance.setOption(options);
};

// 在组件挂载时初始化图表
onMounted(() => {
  initChart();
  // 监听窗口大小变化
  window.addEventListener('resize', resizeChart);
});
// 重新调整图表大小
const resizeChart = () => {
  if (chartInstance) {
    chartInstance.resize();
  }
};
// 监听chartData的变化，更新图表
watch(() => props.chartData, () => {
  if (chartInstance) {
    setOptions();
    chartInstance.resize(); // 确保图表正确调整大小
  }
});

// 监听width和height的变化，重新调整图表大小
watch([() => props.width, () => props.height], () => {
  if (chartInstance) {
    chartInstance.resize();
  }
});
</script>

<style scoped>
/* 根据需要添加样式 */
.chart-container {
  width: 100%;
  height: 305px;
}
</style>
