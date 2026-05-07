<template>
  <div ref="chartRef" class="chart"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  width: {
    type: String,
    required: true
  },
  height: {
    type: String,
    required: true
  },
  data: {
    type: Array,
    required: true
  }
});

const chartRef = ref(null);
let chartInstance = null;

const initChart = () => {
  if (chartInstance) {
    chartInstance.dispose();
  }
  chartInstance = echarts.init(chartRef.value);
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'horizontal',
      bottom: 1, // 图例显示在下方
      left: 'center'
    },
      grid: {
        left: '0%', // 左边距为0
        right: '0%', // 右边距为0
        top: '5%', // 上边距为20%
        bottom: '5%', // 下边距为10%
        containLabel: true, // 确保标签包含在网格内
      },
    series: [
      {
        name: '访问来源',
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: 'outside',
          formatter: '{b}: {c}'
        },
        labelLine: {
          show: true,
          length: 20,
          length2: 30
        },
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        data: props.data.map((item) => ({
          ...item,
          // value: 1 // 设置每个扇区的值相同，确保大小一致
        }))
      }
    ]
  };
  chartInstance.setOption(option);
};

const resizeChart = () => {
  if (chartInstance) {
    chartInstance.resize();
  }
};

onMounted(() => {
  chartRef.value.style.width = props.width;
  chartRef.value.style.height = props.height;
  initChart();
  window.addEventListener('resize', resizeChart);
});

onUnmounted(() => {
  window.removeEventListener('resize', resizeChart);
});

watch(
  () => props.data,
  () => {
    initChart();
  }
);
</script>

<style scoped>
.chart {
  width: 100%;
  height: 100%;
}
</style>
