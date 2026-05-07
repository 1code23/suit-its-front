<template>
  <highcharts :options="chartOptions" :style="{height:props.height}" class="highcharts" ref="lineCharts"/>
</template>
<script lang="ts">
export default {
  name: 'HighCharts'
}
</script>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, PropType, ref } from 'vue';
import moment from 'moment';

const { proxy }: any = getCurrentInstance();

const props = defineProps({
  height: {
    type: String,
    default: '400px'
  },
  options: {
    type: Object as PropType<any>,
    default: () => {}
  }
})

  let Options = ref<any>({
    chart: {
      type: 'line',
      zoomType: 'x',
      resetZoomButton: {
        position: {
          x: -95,
          y: 0
        },
        relativeTo: 'chart'
      },
      spacingTop: 60,
    },
    global: {
      useUTC: false
    },
    time: {
      useUTC: false
    },
    credits:{
      enabled:false // 禁用版权信息
    },
    legend: {
      enabled: true
    },
    title: {
      text: null,
    },
    plotOptions: {
      series: {
        states: {
          hover: {
            enabled: false,
          },
        },
      },
    },
    xAxis: {
      type: 'datetime',
      dateTimeLabelFormats:{
        millisecond: '%H:%M:%S',
        second: '%H:%M:%S',
        minute: '%H:%M',
        hour: '%H:%M',
        day: '%m-%d',
        week: '%m-%d',
        month:'%Y-%m',
        year:'%Y'
      },
      showLastLabel: true,
      startOnTick: true,
      endOnTick: true,
      maxPadding: 0.05,
      minPadding: 0.05
    },
    yAxis: {

    },
    accessibility: {
      enabled: false,
    },
    colors: ['#1890FF'],
    series: [] as any[]
  })

  onMounted(() => {

  })

  const chartOptions = computed(() => {
    return Object.assign(Options.value, props.options);
  })

  // 实时更新
  const lineCharts = ref(proxy.$refs.lineCharts);
  function addPoint(data: any[]) {
    data.forEach((item: any) => {
      lineCharts.value.chart.series[0].addPoint([item.time, item.value], true)
    })
  }

  function getChart() {
    return proxy.$refs.lineCharts;
  }

  defineExpose({
    getChart,
    addPoint
  })
</script>
<style lang="scss" scoped>
.highcharts {

}
</style>
