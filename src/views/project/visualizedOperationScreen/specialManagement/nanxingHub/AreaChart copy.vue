<template>
  <div ref="echartsContainer" :style="{ height: '100%', width: '100%' }"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch, defineProps,nextTick } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  chartData: {
    type: Object,
    required: true,
  },
  title: {
    type: String,
    default: '',
  },
});

const echartsContainer = ref(null);
const chartInstance = ref(null);

const drawChart = () => {
  if (chartInstance.value) {
    chartInstance.value.dispose();
  }
  const myChart = echarts.init(echartsContainer.value);
  const option = {
    title: {
      text: props.title,
    },
    tooltip: {
      trigger: 'axis',
    },
    legend: {
      data: ['今天', '昨天'],
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: Array.from({ length: 24 }, (_, i) => `${i}:00`),
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: '今天',
        type: 'line',
        areaStyle: {},
        data: props.chartData.todayData||[],
      },
      {
        name: '昨天',
        type: 'line',
        areaStyle: {},
        data: props.chartData.yesterdayData||[],
      },
    ],
  };

  myChart.setOption(option);
  chartInstance.value = myChart;
};

onMounted(() => {
  nextTick(() => {
     drawChart();
  });
});
watch(
  () => props.chartData,
  () => {
    drawChart();
    console.log(props.chartData);
  },
  { deep: true, immediate: true }
);
</script>

<style scoped>
/* 可以自定义样式 */
</style>
