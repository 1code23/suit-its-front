<template>
    <div ref="chart" :style="{ width: width, height: height }"></div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue';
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
  },
  realTimeLineName:{
    type: String,
    required: false,
    default:'实际拥堵值'
  },
  predictionLineName:{
    type: String,
    required: false,
    default:'预计拥堵值'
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
  const markLineIndex = props.chartData.findIndex(item => item.name === props.markLineName);

  // 分割chartData为两条数据
  // const before1200Data = props.chartData.slice(0, markLineIndex+1).map(item => item.value);
  // const after1200Data = props.chartData.slice(markLineIndex).map(item => item.value); // 包含09:00
const emptyCount = markLineIndex > 0 ? markLineIndex : 0;
const emptyArray = new Array(emptyCount).fill('');
  const options = {
    xAxis: {
      type: 'category',
      data: props.chartData.map(item => item.name),
    },
    yAxis: {
      type: 'value'
    },
    grid: {
      top: '30px',
      left: '40px',
      right: '10px',
      bottom: '50px'
    },
    legend: { // 添加图例配置
      bottom: '0', // 将图例放置在图表底部
      left: 'center', // 图例水平居中
       itemWidth: 20, // 设置图例项宽度
      itemHeight: 0, // 设置图例项高度为2px，使其看起来像条线
       textStyle: {
        rich: {
          line2: {
            color: 'red',
            width: 10,
            height: 2,
            padding: [0, 0]
          }
        }
       }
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
    series: [
      {
        name: props.realTimeLineName, //'实际拥堵值'
        // data: [...before1200Data],
        data: props.chartData.slice(0, markLineIndex + 1).map(item => item.value),
        type: 'line',
        lineStyle: {
          color: '#4472c4',
          width: 1,
          type: 'solid' // 设置标记线样式为实线
        },
        //  showSymbol: false // 隐藏拐点符号
      },
      {
        name:  props.predictionLineName,//'预计拥堵值'
        // data: ['','','','','','','','','','','','',...after1200Data],
        // data: [...emptyArray, ...props.chartData.slice(markLineIndex).map(item => item.value)],//事件发生前不显示预测数据
        data: [...props.chartData.slice(0, markLineIndex + 1).map(item => item.value), ...props.chartData.slice(markLineIndex).map(item => item.value)],
        type: 'line',
        lineStyle: {
          color: '#4472c4', // 设置不同的颜色以便区分
          width: 1,
          type: 'dashed' // 设置标记线样式为虚线
        },
        //  showSymbol: false, // 隐藏拐点符号
         markLine: {
      symbol: ['none', 'none'], // 设置标记线的符号为无
      label: {
        show: true,
        position: 'end', // 设置标记线标签的位置
        formatter: () => '事件发生' // 显示标记线名称
      },
      lineStyle: {
        color: '#f6be98', // 设置标记线颜色为黑色
        width: 1, // 设置标记线宽度为1px
        type: 'solid' // 设置标记线样式为实线
      },
      data: [
        {
          name: '事件发生',
          xAxis: markLineIndex
        }
      ]
    }
      },
    ],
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
  height: 180px;
}
</style>
