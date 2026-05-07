  <!-- 饼图 -->
<template>
  <div :id="id" :class="className" :style="{ height, width }" />
  <div class="bottomTitle">{{ bottomTitle }}</div>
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
  bottomTitle:{
    type: String,
    default: ''
  },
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
    default: '320px',
    required: true
  },
  options: {
    type: Object,
    default: null
  }
});

const { mounted, chart, beforeDestroy, activated, deactivated } = resize();
// 关键修改：深度监听series.data变化
// watch(
//   () => props.options?.series?.[0]?.data,
//   (newData) => {
//     if (newData && chart.value) {
//       chart.value.setOption({
//         series: [{ data: newData }]
//       });
//       console.log('饼图数据已更新');
//     }
//   },
//   { deep: true }
// );

// 监听options整体变化（可选，根据需求保留）
watch(
  () => props.options,
  (newOptions) => {
    if(newOptions){
      initChart()
    }
    // if (newOptions && chart.value) {
    //   chart.value.setOption(newOptions);
    //   console.log('饼图配置已更新',newOptions);
    // }
  },
  { deep: true }
);
watch(props,() => {
  initChart();
})

function initChart() {
  const pieChart = init(document.getElementById(props.id) as HTMLDivElement);

  if (props.options) {
  pieChart.setOption( props.options);
  }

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
  initChart,
  chart
})
</script>

<style lang="scss" scoped>
.bottomTitle{
text-align: right;
font-size: 12px;
}
</style>
