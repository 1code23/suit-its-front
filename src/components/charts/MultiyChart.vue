<template>
  <div :id="id" style="width: 100%; height: 100%;"></div>
</template>

<script lang="ts">
export default {
  name: 'MultiYAxisLineChart'
}
</script>
<script setup lang="ts">
import { nextTick, onActivated, onBeforeUnmount, onDeactivated, onMounted, PropType, ref, watch, markRaw } from 'vue';
import * as echarts from 'echarts';
import resize from '@/utils/resize';
import { EChartsOption, init } from 'echarts';

const props = defineProps({
  chartTitle: {
    type: String,
    default: '图表标题'
  },
  xAxisDataList: {
    type: Array as PropType<string[]>,
    default: () => ['2024-1', '2024-3', '2024-5', '2024-7', '2024-9', '2024-11']
  },
  data: {
    type: Array as PropType<number[][]>,
    default: () => [
      [20, 60, 30, 24, 16, 10],
      [80, 70, 56, 40, 24, 20],
      [60, 50, 44, 30, 20, 10]
    ]
  },
  id: {
    type: String,
    default: 'MultiyChart'
  },
  colors: {
    type: Array,
    default: () => ['#e74c3c', '#f1c40f', '#3498db']
  },
  yAxisLabels: {
    type: Array as PropType<string[]>,
    default: () => ['百万车公里事件数', '环比(%)', '同比(%)']
  }
});

const { mounted, chart, beforeDestroy, activated, deactivated } = resize();

let options = ref<EChartsOption>({
  tooltip: {
    trigger: "axis",
    axisPointer: {
      lineStyle: {
        type: 'dashed',
        color: '#1890ff'
      }
    },
  },
  legend: {
    data: props.yAxisLabels,
  },
  grid: {
    left: '10%',
    right: '10%',
    bottom: '10%'
  },
  xAxis: {
    type: 'category',
    data: props.xAxisDataList,
    axisLabel: {
      color: '#262626' // 设置 X 轴标签的颜色
    },
  },
  yAxis: getAxis(),
  series: getSeries()
})

function initChart() {
  chart.value = markRaw(init(document.getElementById(props.id) as HTMLDivElement));
  chart.value.setOption(options.value as EChartsOption);
}

  // 当数据更新时重新渲染
  watch(() => [props.data, props.yAxisLabels], ([newVal1, newVal2]) => {
    if(props.data && props.yAxisLabels) {
      updateData()
    }
  }, {deep: true})

  function getAxis(): any[] {
    return [
      {
        type: 'value',
        name: props.yAxisLabels[0],
        position: 'left',
        min: 0,
        max: 100,
        splitLine: {show: true},
        axisLabel: {
          color: '#262626' // 设置左侧 Y 轴标签的颜色
        },
      },
      {
        type: 'value',
        name: `${props.yAxisLabels[1]}/${props.yAxisLabels[2]}`,
        position: 'right',
        min: 0,
        max: 100,
        splitLine: {show: true},
        axisLabel: {
          color: '#262626' // 设置右侧 Y 轴标签的颜色
        }
      },
      {
        type: 'value',
        show: false,
        min: 0,
        max: 100
      }
    ]
  }

  // 更新图表中的数据
  function updateData() {
    chart.value.setOption({
      legend: {
        data: props.yAxisLabels,
      },
      yAxis: getAxis(),
      series: getSeries()
    })
  }

  function getSeries(): any[] {
    return props.data.length ? props.data.map((dataList, index) => {
      return {
        name: props.yAxisLabels[index],
        type: 'line',
        data: dataList,
        itemStyle: {
          color: props.colors[index]
        },
        areaStyle: {
          opacity: 0.15,
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: props.colors[index] },
            { offset: 1, color: 'rgba(255, 255, 255, 0)' }
          ]),
        }
      }
    }) : []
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

defineExpose({ chart });
</script>

<style scoped>
</style>
