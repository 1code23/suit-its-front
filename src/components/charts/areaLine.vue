<!-- 折线图 -->
<template>
  <div :id="id" :class="className" style="width: 100%;height: 100%;"></div>
</template>

<script setup lang="ts">
import {
  nextTick,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onMounted,
  ref
} from 'vue';
import { init, EChartsOption, graphic } from 'echarts';
import resize from '@/utils/resize';

const props = defineProps({
  id: {
    type: String,
    default: 'areaLine'
  },
  className: {
    type: String,
    default: ''
  },
  title: {
    type: String,
    default: ''
  },
  yAxisTitle: {
    type: String,
    default: ''
  },
  seriesName: {
    type: String,
    default: ''
  },
  smooth: {
    type: Boolean,
    default: true
  },
  xData: {
    type: Array,
    default: () => []
  },
  sereiesData: {
    type: Array,
    default: () => []
  },
  areaStartColor: {
    type: String,
    default: 'rgba(0, 144, 255, 0.4)'
  },
  areaEndColor: {
    type: String,
    default: 'rgba(0, 144, 255, 0)'
  },
  tipColor: {
    type: String,
    default: 'rgb(0, 144, 255)'
  },
  tipBorderColor: {
    type: String,
    default: 'rgba(0, 144, 255,0.2)'
  },
  gridLeft: {
    type: String,
    default: '3%'
  },

});

const { mounted, chart, beforeDestroy, activated, deactivated } = resize();
const option = ref({
    title: {
        text: props.title,
        textStyle: {
            fontWeight: 400,
            fontSize: 14,
            color: '#262626'
        },
        left: '1%'
    },
    tooltip: {
        trigger: 'axis', //触发类型。[ default: 'item' ] :数据项图形触发，主要在散点图，饼图等无类目轴的图表中使用;'axis'坐标轴触发，主要在柱状图，折线图等会使用类目轴的图表中使用
        axisPointer: {
            lineStyle: {
                color: '#D9D9D9'
            }
        }
    },
    legend: {
        // icon: 'rect', //设置图例的图形形状，circle为圆，rect为矩形
        // itemWidth: 14, //图例标记的图形宽度[ default: 25 ] 
        // itemHeight: 5, //图例标记的图形高度。[ default: 14 ] 
        // itemGap: 13, //图例每项之间的间隔。横向布局时为水平间隔，纵向布局时为纵向间隔。[ default: 10 ] 
        // data: ['移动', '电信', '联通'],
        // top: '0%', //图例组件离容器右侧的距离
        // textStyle: {
        //     fontSize: 12,
        //     color: '#F1F1F3'
        // }
        show: false
    },
    grid: {
        left: props.gridLeft, //grid 组件离容器左侧的距离。
        right: '3%', //grid 组件离容器右侧的距离。
        bottom: '0', //grid 组件离容器下侧的距离。
        containLabel: true //grid 区域是否包含坐标轴的刻度标签[ default: false ] 
    },
    xAxis: [{
        type: 'category',
        boundaryGap: false, //坐标轴两边留白策略，类目轴和非类目轴的设置和表现不一样
        axisLine: {
            lineStyle: {
                color: '#000000' //坐标轴线线的颜色。
            }
        },
        data: props.xData
    }],
    yAxis: [{
        type: 'value', //坐标轴类型。'value' 数值轴，适用于连续数据;'category' 类目轴，适用于离散的类目数据，为该类型时必须通过 data 设置类目数据;'time' 时间轴;'log' 对数轴.
        name: props.yAxisTitle, //坐标轴名称。
        nameTextStyle: {
          color: '#262626'
        },
        axisTick: {
            show: false //是否显示坐标轴刻度
        },
        axisLine: {
            show: false
        },
        axisLabel: {
            margin: 10, //刻度标签与轴线之间的距离
            textStyle: {
                fontSize: 12, //文字的字体大小
                color: '#000000'
            }
        },
        splitLine: {
            lineStyle: {
                color: '#D9D9D9' //分隔线颜色设置
            }
        }
    }],
    series: [ {
        name: props.seriesName,
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 5,
        showSymbol: false,
        lineStyle: {
            normal: {
                width: 1
            }
        },
        areaStyle: {
            normal: {
                color: new graphic.LinearGradient(0, 0, 0, 1, [{
                    offset: 0,
                    color: props.areaStartColor
                }, {
                    offset: 0.8,
                    color: props.areaEndColor
                }], false),
                shadowColor: 'rgba(0, 0, 0, 0.1)',
                shadowBlur: 10
            }
        },
        itemStyle: {
            normal: {
                color: props.tipColor,
                borderColor: props.tipBorderColor,
                borderWidth: 12
            }
        },
        data:props.sereiesData
    }, ]
});

function initChart() {
  const lineAreaChart = init(document.getElementById(props.id) as HTMLDivElement);

  lineAreaChart.setOption(option.value as EChartsOption);
  chart.value = lineAreaChart;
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
</script>

<style lang="scss" scoped></style>
