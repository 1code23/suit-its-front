<template>
  <!-- 柱状图图 -->
  <div class="bar-container" :style="{height:height}">
    <!-- 排序 -->
    <div class="sort" v-if="isShowSort">
      <el-radio-group v-model="currSort" @change="sortHandle">
        <el-radio v-for="(item, index) in sortList" :key="index" :value="item.value" size="large">{{ item.label }}</el-radio>
      </el-radio-group>
    </div>
    <div :id="id" class="chart"></div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'BarChart'
}
</script>
<script setup lang="ts">
import resize from '@/utils/resize';
import { EChartsOption, init } from 'echarts';
import { nextTick, onActivated, onBeforeUnmount, onDeactivated, onMounted, PropType, ref, watch, markRaw } from 'vue';


const props = defineProps({
  chartTitle: {
    type: String,
    default: '' // 默认标题
  },
  isShowSort: { // 是否显示排序的单选按钮
    type: Boolean,
    default: false
  },
  id: {
    type: String,
    default: 'barChart'
  },
  unit: { // 单位
    type: String,
    default: ''
  },
  yAxisName: { // y轴名称
    type: String,
    default: '(%)'
  },
  chartData: { // 渲染的数据
    type: Array as PropType<any[]>,
    default: () => []
  },
  barColor: {
    type: String,
    default: '#4f7aff' // 默认柱状图颜色
  },
  height: {
    type: String,
    default: '100%'
  },
  xAxisLabelRotate: {
    type: Number,
    default: 0 // 默认不倾斜，父组件可传角度值如45
  },
  // 数据过多时是否自动显示滚动条
  autoDataZoom: { type: Boolean, default: false },
  // 触发自动滚动条的数据数量阈值
  dataZoomThreshold: { type: Number, default: 10 },
  barRadius: {
    type: [Number, Array] as PropType<number | number[]>,
    default: 0 // 默认无圆角，可传入数字或数组
  },
  seriesName: { 
    type: String,
    default: '图例' // 图例显示的系列名称
  },
  showLegend: { // 是否显示图例
    type: Boolean,
    default: false // 默认不显示图例
  }
})
const emits = defineEmits(['update:chartData'])

  const { mounted, chart, beforeDestroy, activated, deactivated } = resize();

  const sortList = [
    {label: '降序', value: 'des'},
    {label: '升序', value: 'asc'}
  ]
  let currSort = ref<string>('');

  let xAxisData = props.chartData.length ? props.chartData.map(item => item.label) : [];
  // 计算是否需要显示dataZoom
  function shouldShowDataZoom() {
    return (props.autoDataZoom && props.chartData.length > props.dataZoomThreshold);
  }
  let options = ref<EChartsOption>({
    backgroundColor: '#fff',
    title: {
      show: props.chartTitle ? true: false,
      text: props.chartTitle, // 使用传入的标题
      left: '8%',
      top: '2.1%',
      textStyle: {
        fontSize: 14,
        fontFamily: 'Microsoft YaHei, Microsoft YaHei-Bold',
        fontWeight: 400
      }
    },
    graphic: props.chartTitle ? [{
      type: 'rect',
      left: '5.5%',    // 控制线条的水平位置
      top: '2.7%',     // 控制线条的垂直位置
      shape: {
        width: 2,       // 线条宽度
        height: 16      // 线条高度
      },
      style: {
        fill: '#4f7aff' // 使用传入的颜色作为线条颜色
      }
    }] : [],
    grid: { // 设置图表内边距
      top: '20%', // 控制图表上边距
      left: '8%',
      bottom: '15%',
      right: '0'
    },
    dataZoom: shouldShowDataZoom() ? [{
      type: 'slider',
      xAxisIndex: 0,
      start: 0,
      end: 100,
      height: 20,
      backgroundColor: 'transparent',
      borderColor: '#ddd',
      handleColor: '#4f7aff',
      handleSize: 8,
      showDataShadow: false,
      showDetail: false
    }] : [],
    tooltip: {
      trigger: "axis",
      axisPointer: {
        lineStyle: {
          type: 'dashed',
          color: '#1890ff'
        }
      },
      // formatter: function(params: any) {
      // let result = '';
      // params.forEach((item: any, index: number) => {
      //   result += `<div style="font-size:12px"><span style="display:inline-block;width:10px;height:10px;background-color:${item.color};margin-right:5px"></span>`;
      //   result += `${item.name}: ${item.value}${props.unit}</div>`;
      // });
      // return result;
      // }
    },
    xAxis: {
      type: 'category',
      data: xAxisData, // 使用提取的 X 轴数据
      axisLine: {
        lineStyle: {
          color: '#262626'
        }
      },
      axisLabel: {
        interval: 0,
        rotate: props.xAxisLabelRotate, // 应用父传的倾斜角度
        color: '#262626'
      }
    },
    yAxis: {
      type: 'value',
      name: props.yAxisName,
      axisLine: {
        lineStyle: {
          color: '#262626'
        }
      }
    },
    legend: {
    show: props.showLegend, // 根据父组件参数控制图例显示
    bottom: '1%',
    left: 'center',
    textStyle: {
      color: '#333',
      fontSize: 12
    }
    },
    series: getSeries()
  })


  function initChart() {
    chart.value = markRaw(init(document.getElementById(props.id) as HTMLDivElement));
    chart.value.setOption(options.value as EChartsOption);
  }

  // 当数据更新时重新渲染
  watch(() => props.chartData, (newVal) => {
    if(newVal && newVal.length) {
      xAxisData = props.chartData.map(item => item.label);
      updateData()
    }
  }, {deep: true})
  watch(() => props.barRadius, () => {
    if (chart.value) {
      chart.value.setOption({
        series: getSeries()
      });
    }
  });
 // 监听x轴标签倾斜角度和滚动条配置更新
 watch([
  () => props.xAxisLabelRotate,
  () => props.autoDataZoom,
  () => props.dataZoomThreshold,
  () => props.showLegend,
  () => props.seriesName,
  () => props.chartData
], () => {
  if (chart.value) {
    // 更新x轴标签倾斜角度
    chart.value.setOption({
      xAxis: {
        axisLabel: {
          rotate: props.xAxisLabelRotate
        }
      },
      legend: { 
        show: props.showLegend 
      },
      // 更新dataZoom配置
      dataZoom: shouldShowDataZoom() ? [{
        type: 'slider',
        xAxisIndex: 0,
        start: 0,
        end: 100,
        height: 20,
        backgroundColor: 'transparent',
        borderColor: '#ddd',
        handleColor: '#4f7aff',
        handleSize: 8,
        showDataShadow: false,
        showDetail: false
      }] : []
    });
  }
}, { deep: true });
  // 更新图表中的数据
  function updateData() {
    chart.value.setOption({
      xAxis: {
        data: xAxisData
      },
      series: getSeries()
    })
  }

  // 根据dataList组织series
  function getSeries(): any[] {
    const dataValues = props.chartData.map(item => item.value);
    return dataValues.length ? [{
      name: props.seriesName,
      data: [...dataValues], // 使用提取的值
      type: 'bar',
      barWidth: '14',
      itemStyle: {
        color: props.barColor, // 使用传入的颜色作为柱状图颜色
        borderRadius: props.barRadius,
        // borderRadius: [10, 10, 10, 10],
      }
    }] : []
  }

  // 排序
  function sortHandle(val: any) {
    let dataList = [...props.chartData]
    dataList.sort(function(a, b) {
      return val === 'asc' ? (a.value - b.value) : (b.value - a.value)
    })
    emits('update:chartData', [...dataList])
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
<style lang="scss" scoped>
.bar-container {
  width: 100%;
  height: 100%;
  position: relative;

  .sort {
    position: absolute;
    right: 0;
    top: 2%;
    z-index: 2;
  }

  :deep(.el-radio-group) {
    .el-radio {
      height: 20px;
      .el-radio__input {
        .el-radio__inner {
          border: 1.7px solid #4f7aff;
        }
      }
      .el-radio__input.is-checked {
        background-color: #FFFFFF;

        .el-radio__inner {
          background-color: #FFFFFF;

          &::after {
            background-color: #4f7aff;
            width: 8px;
            height: 8px;
          }
        }
      }
      .el-radio__label {
        font-size: 12px;
        color: #262626;
      }
    }
  }

  .chart {
    width: 100%;
    height: 100%;
  }
}
</style>
