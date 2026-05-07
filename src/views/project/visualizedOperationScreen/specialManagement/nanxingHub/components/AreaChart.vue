<template>
  <div :id="id" :class="className" :style="{ height, width }" />
</template>

<script setup lang="ts">
import {
  nextTick,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onMounted, watch
} from 'vue';
import { init, EChartsOption } from 'echarts';
import resize from '@/utils/resize';
const props = defineProps({
  id: {
    type: String,
    default: 'pieChart'
  },
  className: {
    type: String,
    default: ''
  },
  width: {
    type: String,
    default: '320px',
    required: true
  },
  height: {
    type: String,
    default: '200px',
    required: true
  },
  options: {
    type: Object,
    default: null
  }
});

const { mounted, chart, beforeDestroy, activated, deactivated } = resize();

watch(props,() => {
  initChart();
})

function initChart() {
  const pieChart = init(document.getElementById(props.id) as HTMLDivElement);

  pieChart.setOption( props.options);

  chart.value = pieChart;
}

onBeforeUnmount(() => {
  beforeDestroy();
});

onActivated(() => {
  activated();
});

onDeactivated(() => {
  deactivated();
});

onMounted(() => {
  mounted();
  nextTick(() => {
    initChart();
  });
});
defineExpose({
  initChart
})
</script>

<style scoped>
/* 可以自定义样式 */
</style>
