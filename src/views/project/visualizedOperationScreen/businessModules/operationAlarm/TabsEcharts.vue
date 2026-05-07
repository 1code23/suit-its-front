<template>
  <div class="tabs-echarts">
    <el-tabs v-if="tabsList.length" v-model="localActiveName" :stretch="true" class="demo-tabs"
      @tab-change="handleClick">
      <el-tab-pane v-for="item of tabsList" :key="item.id" :label="item.name" :name="item.name" />
      <Echarts v-if="Object.keys(echartsOptions).length && chartData[0].dataSource.length" height="200px" :width="width"
        :id="echartId" :full-options="echartsOptions" :loading="loadingEcharts">
        <!-- id="tabsEcharts" -->
      </Echarts>
      <LineNoData v-else></LineNoData>
    </el-tabs>
  </div>
</template>
<script setup lang="ts">
import { ref, watch, defineProps, defineEmits } from 'vue';
import type { TabPaneName } from 'element-plus';
import * as echarts from 'echarts';
import LineNoData from '@/components/LineNoData/index.vue'
import Echarts from '@/views/project/visualizedOperationScreen/businessModules/operationAlert/components/echarts.vue';
enum LineStyleType {
  Solid = 'solid',
  Dashed = 'dashed'
}
// 添加类型定义
interface ChartDataItem {
  name: string;
  dataSource: { name: string; value: number }[];
  areaStyle?: string[];
  xAxisMarkLine?: {
    index: string;
    name: string;
    types: LineStyleType[];
  };
  yAxisMarkLine?: {
    lineName: string;
    yAxis: number;
  }[];
}
interface SeriesItemOptions {
  name: string;
  data: any[];
  lineStyle: {
    type?: LineStyleType;
    color?: string;
    width?: number;
    [key: string]: any;
  };
  areaStyle: string[];
  markLine: {
    lineName: string;
    lineColor?: string;
    yAxis?: string | number;
    xAxis?: string | number;
    [key: string]: any;
  }[];
}
const props = defineProps({
  isShowLegend: {
    type: Boolean,
    default: true
  },
  activeName: {
    type: String,
    default: ''
  },
  tabsList: {
    type: Array as () => { name: string; id: string }[],
    default: () => []
  },
  chartData: {
    type: Array as PropType<ChartDataItem[]>,
    default: () => []
  },
  optionsEcharts: {
    type: Object,
    default: () => ({})
  },
  echartId: {
    type: String,
    default: 'tabsEcharts'
  },
  width: {
    type: String,
    default: '100%'
  },
  tipFormatter: String || Function
});
watch(
  () => props.activeName,
  newVal => {
    localActiveName.value = newVal;
  }
);
const echartsOptions = ref({});
const emit = defineEmits(['tabsEchartsChange']);
const localActiveName = ref(props.activeName);
const loadingEcharts = ref(false);
const setSeriesItem = (options: SeriesItemOptions) => {
  return {
    name: options.name,
    type: 'line',
    data: [...options.data],
    lineStyle: options.lineStyle
      ? {
        color: options?.lineStyle?.color || '#4f7aff',
        width: options?.lineStyle?.width || 1,
        type: options?.lineStyle?.type || 'solid',
        ...options.lineStyle
      }
      : { color: '#4f7aff', width: 1, type: 'solid' },
    markLine: {
      symbol: ['none', 'none'],
      data:
        options?.markLine && options.markLine.map(item => setMarkLineItem(item))
    },
    showSymbol: false,
    areaStyle: options?.areaStyle ? setAreaStyle(options?.areaStyle) : null
  };
};

const setMarkLineItem = (options: {
  lineName: string;
  lineColor?: string;
  yAxis?: string | number;
  xAxis?: string | number;
}) => {
  return {
    name: options.lineName || '标线',
    label: {
      show: true,
      color: '#262626',
      distance: options.xAxis ? [5, 0] : [5, -15],
      position: options.xAxis ? 'end' : 'insideEndBottom',
      formatter: options.lineName || '标线'
    },
    lineStyle: {
      color: options.lineColor || '#FF0000',
      width: 1,
      type: 'dashed'
    },
    yAxis: options.yAxis || null,
    xAxis: options.xAxis || null
  };
};
const setAreaStyle = (colorArr: string[]) => {
  return {
    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      {
        offset: 0,
        color: colorArr[0]
      },
      {
        offset: 1,
        color: colorArr[1]
      }
    ])
  };
};
// 递归合并数组
function mergeObjects(obj1: any, obj2: any) {
  const result = { ...obj1 }; // 复制 obj1 的属性到 result
  for (const key in obj2) {
    if (Object.prototype.hasOwnProperty.call(obj2, key)) {
      if (typeof obj2[key] === 'object' && obj2[key] !== null && !Array.isArray(obj2[key])) {
        // 如果 obj2[key] 是一个对象且不是数组，则递归合并
        result[key] = mergeObjects(result[key] || {}, obj2[key]);
      } else {
        // 否则直接赋值
        result[key] = obj2[key];
      }
    }
  }

  return result;
}
const setOptions = () => {
  let tempSeries = [] as any;
  props.chartData.forEach((item: any) => {
    let markLineIndex, firstLine, secondLine;
    if (item.xAxisMarkLine) {
      markLineIndex = item.dataSource.findIndex(
        lineItem => lineItem.name === item.xAxisMarkLine.index
      );
      firstLine = item.dataSource
        .slice(0, markLineIndex + 1)
        .map(firstLineItem => firstLineItem.value);
      secondLine = item.dataSource
        .slice(markLineIndex)
        .map(secondLineItem => secondLineItem.value);
      tempSeries = [
        ...tempSeries,
        {
          name: item.name + '~实线',
          data: [...firstLine],
          lineStyle: item?.lineStyleArray?.[0],
          areaStyle: item?.areaStyleArray?.[0],
          markLine: item.yAxisMarkLine
        },
        {
          name: item.name + '~虚线',
          data: new Array(markLineIndex).fill('').concat(secondLine),
          lineStyle: item?.lineStyleArray?.[1],
          areaStyle: item?.areaStyleArray?.[1],
          markLine: [
            {
              lineName: item.xAxisMarkLine.name,
              xAxis: item.xAxisMarkLine.index
            }
          ]
        }
      ];
    } else {
      tempSeries = [
        ...tempSeries,
        {
          name: item.name,
          data: item.dataSource,
          lineStyle: item?.lineStyleArray?.[0],
          areaStyle: item?.areaStyleArray?.[0],
          markLine: item.yAxisMarkLine
        }
      ];
    }
  });
  const tempOptions = {
    options: mergeObjects({
      legend: {
        show: props.isShowLegend,
        bottom: '0',
        left: 'center',
        itemWidth: 20,
        itemHeight: 0,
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
        show: true
      },
      tooltip: {
        trigger: 'axis',
        formatter: props.tipFormatter ? props.tipFormatter : '',
        axisPointer: {
          type: 'line'
        }
      },
      grid: {
        top: '10px',
        left: '57px',
        right: '20px',
        bottom: '50px'
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: props.chartData[0].dataSource.map(item => item.name),
        axisLabel: {
          // rotate: 45, // 倾斜角度，可选 30、45、60 等，根据需要调整
          // interval: 0, // 强制显示所有标签（默认可能会自动隐藏重叠标签）
          // margin: 15, // 标签与轴线的距离，避免文字溢出
          // align: 'right' // 文字右对齐（倾斜时更美观）
        }
      },
      yAxis: {
        type: 'value'
      },
      series: tempSeries.map(item => setSeriesItem(item))
    }, props.optionsEcharts),
    init: false
  };
  console.log('最终数据--- tempOptions', tempOptions);
  return tempOptions;
};
watch(
  () => props.chartData,
  newVal => {
    console.log('props.chartData', props.chartData);
    if (newVal && newVal.length) {
      echartsOptions.value = setOptions();
    }
  },
  {
    deep: true, // 深度监听数组内部变化
    immediate: true // 立即执行一次
  }
);

const handleClick = (tab: TabPaneName) => {
  emit('tabsEchartsChange', tab);
};
</script>
<style lang="scss" scoped>
.tabs-echarts {
  width: 100%;
  height: 100%;

  .demo-tabs {
    :deep(.el-tabs__nav-wrap) {
      &:after {
        display: none;
      }

      .el-tabs__item {
        width: auto;
        max-width: fit-content;
        padding: 0 10px;
        height: 26px;
        font-size: 12px;
        margin-right: 0px;
        color: #262626;

        &.is-active {
          color: #1890ff;
        }
      }
    }
  }
}

.line-no-data {
  height: 200px !important;
}
</style>
