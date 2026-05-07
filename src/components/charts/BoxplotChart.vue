<template>
  <!-- 箱线图 -->
  <div class="box-container">
    <!-- 筛选条件 -->
    <div class="select" v-if="isShowSelect">
      <div>{{ label }}</div>
      <el-radio-group v-model="currValue" @change="changHandle">
        <el-radio v-for="(item, index) in radioList" :key="index" :value="item.value" size="large">{{ item.label }}</el-radio>
      </el-radio-group>
    </div>
    <!-- 排序 -->
    <div class="sort" v-if="isShowSort">
      <el-radio-group v-model="currSort">
        <el-radio v-for="(item, index) in sortList" :key="index" :value="item.value" size="large">{{ item.label }}</el-radio>
      </el-radio-group>
    </div>
    <div :id="id" class="chart"></div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'BoxplotChart'
}
</script>
<script setup lang="ts">
import resize from '@/utils/resize';
import { EChartsOption, init } from 'echarts';
import { rotate, string } from 'mathjs';
import { nextTick, onActivated, onBeforeUnmount, onDeactivated, onMounted, PropType, ref, watch } from 'vue';


const props = defineProps({
  label: {
    type: String,
    default: '对比期'
  },
  isShowSelect: {
    type: Boolean,
    default: true
  },
  radioList: {
    type: Array as PropType<any[]>,
    default: () => [
      {label: '上一期', value: '上一期'},
      {label: '上一年', value: '上一年'}
    ]
  },
  currSelect: {
    type: String,
    default: '上一期'
  },
  isShowSort: { // 是否显示排序的单选按钮
    type: Boolean,
    default: true
  },
  id: {
    type: String,
    default: 'boxplotChart'
  },
  unit: { // 单位
    type: String,
    default: ''
  },
  yAxisName: { // y轴名称
    type: String,
    default: ''
  },
  dataList: { // 渲染的数据
    type: Array as PropType<any[]>,
    default: () => []
  },
  borderColorList: { // 边框颜色
    type: Array as PropType<string[]>,
    default: () => ['#2D96FF', '#688EFF']
  },
  backgroundColorList: { // 背景颜色
    type: Array as PropType<string[]>,
    default: () => ['#ABD5FF', '#ABC0FF']
  },
  xAxisData: {
    type: Array as PropType<string[]>,
    default: () => []
  },
  rotate: {
    type: Number,
    default: 0
  }
})
const emits = defineEmits(['change', 'update:currSelect'])

  const { mounted, chart, beforeDestroy, activated, deactivated } = resize();
  let currValue = ref<string>(props.currSelect);
  const sortList = [
    {label: '降序', value: 'des'},
    {label: '升序', value: 'asc'}
  ]
  let currSort = ref<string>('');

  let options = ref<EChartsOption>({
    tooltip: {
      trigger: 'item',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      show: true
    },
    grid: {
      top: '20%',
      left: '7.5%',
      right: '4%',
      bottom: '25%',
    },
    xAxis: {
      type: 'category',
      data: props.xAxisData,
      nameTextStyle: {
        color: '#262626',
        fontSize: 12,
      },
      axisLabel: {
        rotate: props.rotate
      },
      axisTick: {
        show: true,
        alignWithLabel: true
      },
      boundaryGap: true,
      axisLine: {
        lineStyle: {
          color: '#262626',
        }
      },
      splitLine: {
        show: false
      }
    },    
    yAxis: {
      type: 'value',
      name: props.yAxisName ? props.yAxisName + (props.unit ? '(' + props.unit + ')' : '') : '',
      nameTextStyle: {
        color: '#262626',
        fontSize: 14,
      },
      axisLabel: {
        formatter: '{value}'
      },
      axisTick: {
        show: false,
      },
      axisLine: {
        lineStyle: {
          color: '#262626',
        }
      },
      splitLine: {
        lineStyle: {
          color: '#EDF0F5',
        },
      }  
    },
    series: getSeries()
  })


  function initChart() {
    chart.value = init(document.getElementById(props.id) as HTMLDivElement);
    chart.value.setOption(options.value as EChartsOption);
  }

  function changHandle(val: any) {
    emits('update:currSelect', val)
    emits('change', val)
  }

  // 当数据更新时重新渲染
  watch(() => props.dataList, () => {
    updateData()
  }, {deep: true})

  // 更新图表中的数据
  function updateData() {
    chart.value.setOption({
      series: getSeries()
    })
  }

  // 根据dataList组织series
  function getSeries(): any[] {
    return props.dataList.length ? props.dataList.map((item: any, index: number) => {
      return {
        name: item.name,
        type: 'boxplot',
        data: item.data,
        boxWidth: [5, 18],
        itemStyle: {
          borderColor: props.borderColorList[index],
          borderType: "solid",
          decal: {
            backgroundColor: props.backgroundColorList[index],
            symbol: 'none'
          }
        },
        emphasis: {
          disabled: true,
          itemStyle: {
            borderColor: props.borderColorList[index],
            shadowBlur: 0,
            shadowColor: 'rgba(0,0,0,0)'
          }
        },
        tooltip: {
          formatter: function(param) {
            return [
              '最大值: ' + param.data[5] + props.unit,
              '25%分位值: ' + param.data[4] + props.unit,
              '中位数: ' + param.data[3] + props.unit,
              '25%分位值: ' + param.data[2] + props.unit,
              '最小值: ' + param.data[1] + props.unit
            ].join('<br/>')
          }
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
</script>
<style lang="scss" scoped>
.box-container {
  width: 100%;
  height: 100%;
  position: relative;

  .select {
    display: flex;
    align-items: center;

    & > div {
      margin-right: 31px;
      font-size: 12px;
      color: #8c8c8c;
    }
  }

  .sort {
    position: absolute;
    right: 0;
    top: 10%;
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