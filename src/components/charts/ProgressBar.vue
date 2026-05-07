<template>
  <div ref="chart" style="width: 389px; height: 369px;"></div>
</template>

<script lang="ts">
export default {
  name: 'ProgressBar'
}
</script>
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  chartTitle: {
    type: String,
    default: '平均持续运行时长占比'
  },
  chartData: {
    type: Array,
    default: () => [
      { name: '风机01', value: [24, 29] },
      { name: '风机02', value: [33, 72] },
      { name: '风机03', value: [141, 167] },
      { name: '风机04', value: [64, 80] },
      { name: '风机05', value: [57, 95] },
      { name: '风机06', value: [215, 233] },
      { name: '风机07', value: [18, 29] }
    ]
  },
  barColor: {
    type: String,
    default: '#1b9cef'
  }
});

const chart = ref(null);

onMounted(() => {
  initChart();
});

function initChart() {
  const chartDom = chart.value;
  const chartInstance = echarts.init(chartDom);

  const data = props.chartData;
  const names = data.map(item => item.name);
  const progressValues = data.map(item => item.value[0] / item.value[1] * 100).reverse();
  const labelValues = data.map(item => `${item.value[0]}/${item.value[1]}`).reverse();

  const option = {
    backgroundColor: '#fff',
    title: {
      text: props.chartTitle, // 使用传入的标题
      left: '7.5%',
      top: '2.1%',
      textStyle: {
        fontSize: 14,
        fontFamily: 'Microsoft YaHei, Microsoft YaHei-Bold',
        fontWeight: 400
      }
    },
    graphic: [{
      type: 'rect',
      left: '5%',    // 控制线条的水平位置
      top: '2.7%',   // 控制线条的垂直位置
      shape: {
        width: 2,    // 线条宽度
        height: 16    // 线条高度
      },
      style: {
        fill: '#4f7aff' // 使用传入的颜色作为线条颜色
      }
    }],
    grid: { // 设置图表内边距
      top: '15%', // 控制图表上边距
      left: '17%'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    xAxis: {
      show: false
    },
    yAxis: {
      type: 'category',
      data: names.reverse(),
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        color: '#666',
        fontSize: 12
      }
    },
    series: [
      {
        name: '背景进度条',
        type: 'bar',
        data: new Array(data.length).fill(100), // 每个系统的背景进度条设置为100%
        barWidth: '18',
        itemStyle: {
          color: '#eaf0f5',
          borderRadius: [10, 10, 10, 10]
        },
        label: {
          show: false // 隐藏背景条的标签
        }
      },
      {
        name: '进度条',
        type: 'bar',
        data: progressValues,
        barWidth: '20px',
        barGap: '-100%',
        itemStyle: {
          color: props.barColor,
          borderRadius: [10, 10, 10, 10]
        },
        label: {
          show: true,
          position: 'inside',
          color: '#fff',
          formatter: (params) => {
            return labelValues[params.dataIndex]; // 使用动态标签值
          },
          fontSize: 12
        }
      }
    ]
  };

  chartInstance.setOption(option);
  chart.value = chartInstance;
}

defineExpose({ chart });
</script>

<style scoped>
</style>