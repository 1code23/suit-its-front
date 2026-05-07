<template>
  <!-- 占比饼图 -->
  <div class="ratio-container">
    <!-- 饼图 -->
    <div :id="id" class="chart"></div>
    <!-- 占比数据 -->
    <RatioView 
      class="ratioV" 
      v-if="isShowRatioList" 
      :dataList="props.ratioDataList"
      :iconClass="iconClass"
      :bgColors="bgColors"
      :color="color"
      :contentWidth="contentWidth"
      :contentHeight="contentHeight"
      :itemHeight="itemHeight"
    ></RatioView> 
  </div>
</template>
<script lang="ts">
export default {
  name: 'RatioChart'
}
</script>
<script setup lang="ts">
import resize from '@/utils/resize';
import { EChartsOption, init } from 'echarts';
import { nextTick, onActivated, onBeforeUnmount, onDeactivated, onMounted, PropType, ref, watch } from 'vue';


const props = defineProps({
  isShowRatioList: { // 是否显示具体的占比数据
    type: Boolean,
    default: true
  },
  id: {
    type: String,
    default: 'pieChart'
  },
  unit: { // 单位
    type: String,
    default: ''
  },
  titleText: {
    type: String,
    default: ''
  },
  subtext: {
    type: String,
    default: ''
  },
  dataList: { // 渲染的数据
    type: Array as PropType<any[]>,
    default: () => []
  },
  colorList: {
    type: Array as PropType<string[]>,
    default: () => ['#61B5FF', '#0B5FA9', '#B9DFFF', '#47F6EB', '#FFDD00']
  },
  ratioDataList: {
    type: Array as PropType<any[]>,
    default: () => []
  },
  iconClass: {
    type: String,
    default: 'icon-a-zu26656'
  },
  bgColors: {
    type: Array as PropType<string[]>,
    default: () => ['#f3faff', '#dbe4ff']
  },
  color: {
    type: String,
    default: '#4F7AFF'
  },
  contentWidth: {
    type: String,
    default: '12vw'
  },
  contentHeight: {
    type: String,
    default: '5.0vh'
  },
  itemHeight: {
    type: String,
    default: '6.5vh'
  },

})

  const { mounted, chart, beforeDestroy, activated, deactivated } = resize();

  let options = ref<EChartsOption>({
    title: {
      text: props.titleText,
      left: 'center',
      top: '42%',
      textStyle: {
        color: 'rgba(38,38,38, 1)',
        fontSize: 14,
        fontWeight:'normal'
      },
      subtext: props.subtext,
      subtextStyle: {
        color: 'rgba(38,38,38, 1)',
        fontSize: 14
      }
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      bottom: '10%',
      left: 'center'
    },
    series: getSeries()
  })


  function initChart() {
    chart.value = init(document.getElementById(props.id) as HTMLDivElement);
    chart.value.setOption(options.value as EChartsOption);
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
    return props.dataList.length ? [
      {
        type: 'pie',
        center: ['50%', '40%'],
        radius: ['50%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 2,
          borderColor: '#fff',
          borderWidth: 2,
          color: function (params: any) {
            //自定义颜色
            const colorList = props.colorList;
            return colorList[params.dataIndex];
          }
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: false,
            fontSize: 40,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: props.dataList
      }
    ] : []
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
.ratio-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;

  & > div {
    flex: 1;
  }

  .chart {
    width: 100%;
    height: 100%;
  }
}
</style>