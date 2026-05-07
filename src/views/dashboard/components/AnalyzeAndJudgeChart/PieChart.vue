<template>
  <div :id="id" :class="className" :style="{ height, width }" />
</template>

<script setup lang="ts">
import { 
  nextTick, onActivated, onBeforeUnmount, onDeactivated, onMounted, watch, ref 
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
    default: '320px',
    required: true
  },
  // 饼图数据
  data: {
    type: Array as PropType<{ name: string; value: number }[]>,
    default: () => []
  },
  // 自定义颜色列表
  colors: {
    type: Array as PropType<string[]>,
    default: () => ['#FF0000', '#0000FF', '#FFFF00', '#008800', '#00FFFF']
  },
  // 是否显示图例
  showLegend: {
    type: Boolean,
    default: true
  },
  // 图例最大显示数量，超过则启用滚动
  legendMaxItems: {
    type: Number,
    default: 5
  },
  // 自定义tooltip格式化函数
  tooltipFormatter: {
    type: Function as PropType<(params: any) => string>,
    default: (params: any) => `${params.name}: ${params.value} (${params.percent}%)`
  },
  // 自定义label格式化函数
  labelFormatter: {
    type: Function as PropType<(params: any) => string>,
    default: (params: any) => `${params.name}:${params.percent}%`
  },
  // 自定义图例位置
  legendPosition: {
    type: Object as PropType<{ top?: string; bottom?: string; left?: string; right?: string }>,
    default: () => ({ bottom: '1%', left: 'center' })
  },
  // 饼图半径
  radius: {
    type: [String, Array] as PropType<string | string[]>,
    default: ['40%', '55%']
  },
  // 饼图中心位置
  center: {
    type: Array as PropType<string[]>,
    default: () => ['50%', '50%']
  }
});

const { mounted, chart, beforeDestroy, activated, deactivated } = resize();

// 计算是否需要启用图例滚动
const needLegendScroll = ref(false);

// 生成基础配置
const generateOptions = (): EChartsOption => {
  const dataLength = props.data?.length || 0;
  needLegendScroll.value = dataLength > props.legendMaxItems;
  
  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      formatter: props.tooltipFormatter
    },
    legend: {
      show: props.showLegend,
      type: needLegendScroll.value ? 'scroll' : 'plain',
      ...props.legendPosition,
      itemGap: 15,
      textStyle: {
        color: '#333',
        fontSize: 12
      },
      page: {
        show: needLegendScroll.value,
        itemCount: props.legendMaxItems,
        pageIconColor: '#666',
        pageIconInactiveColor: '#ccc'
      }
    },
    series: [
      {
        type: 'pie',
        radius: props.radius,
        center: props.center,
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 2,
          borderColor: '#fff',
          borderWidth: 2,
          color: (params: any) => {
            const colorIndex = params.dataIndex % props.colors.length;
            return props.colors[colorIndex];
          }
        },
        label: {
          show: true,
          position: 'outside',
          formatter: props.labelFormatter
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: true,
          length: 10,
          length2: 10,
          lineStyle: {
            width: 1
          }
        },
        data: props.data || []
      }
    ]
  };
};

// 监听数据变化并更新图表
watch(
  () => props.data,
  (newData) => {
    if (newData && chart.value) {
      chart.value.setOption({
        series: [{ data: newData }]
      });
    }
  },
  { deep: true }
);

// 监听其他配置变化并更新图表
watch(
  [
    () => props.colors,
    () => props.showLegend,
    () => props.legendMaxItems,
    () => props.radius,
    () => props.center
  ],
  () => {
    if (chart.value) {
      chart.value.setOption(generateOptions());
    }
  },
  { deep: true }
);

function initChart() {
  const pieChart = init(document.getElementById(props.id) as HTMLDivElement);
  pieChart.setOption(generateOptions());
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
});
</script>

<style lang="scss" scoped></style>