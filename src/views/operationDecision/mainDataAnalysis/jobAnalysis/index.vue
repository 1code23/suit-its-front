<template>
  <!-- 作业处置-->
  <div class="app-container">
    <MyCard title="作业处置特征分布" class="count-container" :tabList="tabList" v-model:currTab="currTab">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getSearchData" @reset="resetSearch" class="roadEvaluationSearch">
      </search-bar>
    </MyCard>
    <!-- 指标概览 -->
    <div class="target-container">
      <MyCard class="target-card">
        <CardTitle :title="'指标概览'"/>
        <div class="content">
          <OverView
            v-for="(item, index) in overViewList"
            :key="index"
            :title="item.title"
            :itemWidth="index === 2 ? '48%' : '245.76px'"
            :titleBackground="item.titleBackground"
            :itemBackground="item.itemBackground"
            :itemHeight="item.itemHeight"
            :contentHeight = "item.contentHeight"
            :iconClass="item.iconClass"
            :width="item.width"
            :dataList="item.dataList"
          />
        </div>
      </MyCard>
    </div>
    <!-- 路网、路段、空间分布 -->
    <div class="road-container">
      <div class="left">
        <MyCard class="road-network-card">
          <CardTitle :title="'路网指标趋势'"/>
          <div class="content">
            <MultiyChart :xAxisDataList="RoadxAxisDataList" :data="roadChartData" :yAxisLabels="yAxisLabels" />
          </div>
        </MyCard>
        <MyCard class="road-card">
          <CardTitle :title="'路段分布'"/>
          <div class="content">
            <ChartBar v-if="currTab === '计数类'" :chartTitle="''" v-model:chartData="chartData" :yAxisName="'累计作业数'" :isShowSort="true"></ChartBar>
            <BoxplotChart
              v-else
              :id="'roadChart'"
              v-model:currSelect="currSelect"
              :yAxisName="'分配时长'"
              :unit="'h'"
              :dataList="dataList"
              :xAxisData="xAxisDataList"></BoxplotChart>
          </div>
        </MyCard>
      </div>
      <MyCard class="structure-card">
        <CardTitle :title="'空间分布'"/>
        <div class="content">
          <AMap @clickHandle="mapClickHandle"></AMap>
        </div>
      </MyCard>
    </div>
    <!-- 事件、时段 -->
    <div class="event-container">
      <MyCard class="event-card">
        <CardTitle :title="'作业类型占比'"/>
        <div class="content">
          <RatioChart v-if="currTab === '计数类'" :ratioDataList="ratioDataList" :dataList="eventDataList"></RatioChart>
          <BoxplotChart
              v-else
              :id="'eventChart'"
              v-model:currSelect="currEventSelect"
              :yAxisName="'分配时长'"
              :unit="'h'"
              :dataList="boxEventDataList"
              :xAxisData="eventxAxisDataList"></BoxplotChart>
        </div>
      </MyCard>
      <MyCard class="time-card">
        <CardTitle :title="'时段分布'"/>
        <div class="content">
          <ChartBar v-if="currTab === '计数类'" :id="'timeChartBar'" :chartTitle="''" v-model:chartData="timeChartData" :yAxisName="'累计作业数'" :isShowSort="true"></ChartBar>
          <BoxplotChart
            v-else
            :id="'timeChart'"
            v-model:currSelect="currTimeSelect"
            :yAxisName="'分配时长'"
            :dataList="dataTimeList"
            :xAxisData="xAxisTimeDataList"
            :rotate="-45"></BoxplotChart>
        </div>
      </MyCard>
    </div>
    <DrawerVue
      :title="'路段指标趋势'"
      v-model:visible="drawerVisible"
      :showDataList="panelShowDataList"
      :tabPaneList="tabPaneList"
      v-model:currTabPanel="currTabPanel"
      :xAxisDataList="RoadxAxisDataList"
      :chartData="roadChartData"
      :yAxisLabels="yAxisLabels"
    ></DrawerVue>
  </div>
</template>
<script lang="ts">
export default {
  name: 'EmergencyAnaliysis'
}
</script>
<script setup lang="ts">
import { FormConfig } from '@/types';
import { computed, ref } from 'vue';


  let queryParams = ref<any>({
    currPage: 1,
    pageSize: 10,
    params: {
      type: '全部',
      time: '全部'
    }
  });

  const typeList = [{label: '全部', value: 'all'}]
  const timeList = [{label: '全部', value: 'all'}]
  const searchConfig = [
    {
      // labelWidth: 65,
      // label: '分析月份',
      tag: 'el-date-picker',
      prop: 'dateRange',
      placeholder: '请选择时间范围',
      valueFormat: 'yyyy-MM-dd',
      type: 'daterange',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间',
      size: '3em',
    },
    {
      tag: 's-select',
      prop: 'type',
      // label: '作业类型',
      // labelWidth: 65,
      placeholder: '请选择作业类型',
      options: typeList
    },
    {
      tag: 's-select',
      prop: 'time',
      // label: '时段',
      // labelWidth: 65,
      placeholder: '请选择时段',
      options: timeList
    }
  ] as FormConfig

  let overViewList = [
    {
      title: '规模',
      titleBackground: '#4F7AFF',
      itemBackground: ['#e9efff', '#bfcfff'],
      iconClass: 'icon-a-lujing20348',
      itemHeight: '12vh',
      contentHeight: '6.5vh',
      dataList: [
        {name: '累计作业数', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '日均作业数', value: 20, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
      ]
    },
    {
      title: '效率',
      titleBackground: '#82A1FF',
      itemBackground: ['#dff7ff', '#d4deff'],
      iconClass: 'icon-a-lujing20349',
      dataList: [
        {name: '平均发现时长', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '平均调配时长', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '平均处置时长', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]}
      ]
    },
    {
      title: '经济',
      titleBackground: '#4F9BFF',
      itemBackground: ['#ebf3ff', '#c5deff'],
      iconClass: 'icon-a-lujing20350',
      width: '26.8vw',
      dataList: [
        {name: '累计人员耗用', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '平均人员耗用', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '累计车辆耗用', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '平均车辆耗用', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '累计物资耗用', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '平均物资耗用', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]}
      ]
    },
    {
      title: '安全',
      titleBackground: '#60B260',
      itemBackground: ['#effcef', '#d4f1d4'],
      iconClass: 'icon-a-lujing20351',
      dataList: [
        {name: '累计二次事故数量', value: 100, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '二次事故率', value: 0.4, unit: '%', ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '事故后方速度均衡程度均值', value: 0.5, ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]}
      ]
    },
    {
      title: '交通影响',
      titleBackground: '#FFB029',
      itemBackground: ['#fff6e8', '#ffe3b4'],
      iconClass: 'icon-a-lujing20352',
      dataList: [
        {name: '平均占道时长', value: 30, unit: 'min', ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '平均最大致堵长度', value: 1.2, unit: '%', ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '平均致堵时长', value: 35, unit: 'min', ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]}
      ]
    }
  ] as any[]

  const tabList = ['计数类', '计量类']
  let currTab = ref<string>('计数类');

  function getSearchData() {

  }

  function resetSearch() {

  }

  // 路网指标
  let RoadxAxisDataList = ['2024-1', '2024-3', '2024-5', '2024-7', '2024-9', '2024-11']
  const roadChartData = [
    [20, 60, 30, 24, 16, 10],
    [80, 70, 56, 40, 24, 20],
    [60, 50, 44, 30, 20, 10]
  ]
  const yAxisLabels = computed(() => {
    return currTab.value === '计数类'
      ? ['累计作业数', '环比(%)', '同比(%)']
      : ['平均分配时长(h)', '环比(%)', '同比(%)']
  })

  // 路段分布
  const lastIssueDataList = [
    {
      name: '上一期',
      data: [[28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75]]
    },
    {
      name: '本期',
      data: [[17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61]]
    }
  ] as any[];
  const lastYearDataList = [
    {
      name: '上一年',
      data: [[20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75]]
    },
    {
      name: '本期',
      data: [[17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61]]
    }
  ]

  let currSelect = ref<string>('上一期');
  const dataList = computed(() => {
    return currSelect.value === '上一期' ? lastIssueDataList : lastYearDataList
  })
  let xAxisDataList = ['路段一','路段二','路段三','路段四'] as string[]
  let chartData = ref<any[]>([
    {label: '路段01', value: 61},
    {label: '路段02', value: 493},
    {label: '路段03', value: 517},
    {label: '路段04', value: 1071},
    {label: '路段05', value: 571},
    {label: '路段06', value: 989},
    {label: '路段07', value: 496},
    {label: '路段08', value: 61}
  ])

  // 时段分布
  const lastIssueTimeDataList = [
    {
      name: '上一期',
      data: [[38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77],
      [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77],
      [38, 45, 60, 65, 77], [38, 45, 60, 65, 77],[38, 45, 60, 65, 77], [38, 45, 60, 65, 77],[38, 45, 60, 65, 77], [38, 45, 60, 65, 77],[38, 45, 60, 65, 77], [38, 45, 60, 65, 77]]
    },
    {
      name: '本期',
      data: [[23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],
      [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],
      [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],[23, 37, 50, 57, 64], [23, 37, 50, 57, 64],[23, 37, 50, 57, 64], [23, 37, 50, 57, 64],[23, 37, 50, 57, 64], [23, 37, 50, 57, 64]]
    }
  ] as any[];
  const lastYearTimeDataList = [
    {
      name: '上一年',
      data: [[33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80],
      [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80], [33, 45, 60, 65, 80],
      [33, 45, 60, 65, 80], [33, 45, 60, 65, 80],[33, 45, 60, 65, 80], [33, 45, 60, 65, 80],[33, 45, 60, 65, 80], [33, 45, 60, 65, 80],[33, 45, 60, 65, 80], [33, 45, 60, 65, 80]]
    },
    {
      name: '本期',
      data: [[23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],
      [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],
      [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],[23, 37, 50, 57, 64], [23, 37, 50, 57, 64],[23, 37, 50, 57, 64], [23, 37, 50, 57, 64],[23, 37, 50, 57, 64], [23, 37, 50, 57, 64]]
    }
  ]

  let currTimeSelect = ref<string>('上一期');
  const dataTimeList = computed(() => {
    return currTimeSelect.value === '上一期' ? lastIssueTimeDataList : lastYearTimeDataList
  })
  let xAxisTimeDataList =  ['00:00-01:00','01:00-02:00','02:00-03:00','03:00-04:00','04:00-05:00','05:00-06:00','06:00-07:00','07:00-08:00','08:00-09:00','09:00-10:00','10:00-11:00','11:00-12:00','12:00-13:00','13:00-14:00','14:00-15:00','15:00-16:00','16:00-17:00','17:00-18:00','18:00-19:00','19:00-20:00','20:00-21:00','21:00-22:00','22:00-23:00','23:00-24:00']as string[]

  let timeChartData = ref<any[]>([
    // {label: '车辆类型01', value: 60},
    // {label: '车辆类型02', value: 70},
    // {label: '车辆类型03', value: 50},
    // {label: '车辆类型04', value: 90},
    // {label: '车辆类型05', value: 60}
    {label: '00:00~01:00', value: 60},
    {label: '01:00~02:00', value: 70},
    {label: '02:00~03:00', value: 50},
    {label: '03:00~04:00', value: 90},
    {label: '04:00~05:00', value: 60}
  ])

  // 事件类型分布
  let currEventSelect = ref<string>('上一期');
  const commonEventData = [[17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61]]
  const lastIssueEventDataList = [
    {
      name: '上一期',
      data: [[28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75]]
    },
    {
      name: '本期',
      data: commonEventData
    }
  ] as any[];
  const lastYearEventDataList = [
    {
      name: '上一年',
      data: [[20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75]]
    },
    {
      name: '本期',
      data: commonEventData
    }
  ]
  const boxEventDataList = computed(() => {
    return currEventSelect.value === '上一期' ? lastIssueEventDataList : lastYearEventDataList
  })
  const eventxAxisDataList = ['巡检作业','巡视作业','清扫作业','维养作业'] as string[]
  const ratioDataList = [
      {
      title: '巡检作业',
      titleIcon: 'icon-a-zu26569',
      name: '累计作业数',
      value: 95,
      unit: '辆',
      ratioL: [{name: '占比', value: 51}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '巡视作业',
      titleIcon: 'icon-a-lujing20333',
      name: '累计作业数',
      value: 45,
      unit: '辆',
      ratioL: [{name: '占比', value: 24}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '清扫作业',
      titleIcon: 'icon-a-lujing20334',
      name: '累计作业数',
      value: 32,
      unit: '辆',
      ratioL: [{name: '占比', value: 17}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '维养作业',
      titleIcon: 'icon-a-lujing20335',
      name: '累计作业数',
      value: 14,
      unit: '辆',
      ratioL: [{name: '占比', value: 8}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    }
  ] as any[]
  const eventDataList = ratioDataList.map(item => {
    return {
      name: item.title,
      value: item.value
    }
  })

  // 右侧面板
  let drawerVisible = ref<boolean>(false);
  let currTabPanel = computed(() => {
    return currTab.value === '计数类' ? '累计作业数' : '平均分配时长'
  })
  let tabPaneList = computed(() => {
    return currTab.value === '计数类'
      ? [{label: '累计作业数'}]
      : [{label: '平均分配时长'}]

  })
  const commonList = [{name: '路段', value: 'k12+300+k13+300'}, {name: '评价月份', value: '2024年6月'}]
  let panelShowDataList = computed(() => {
    return currTab.value === '计数类'
      ? [...commonList, {name: '累计作业数', value: '80 辆'}]
      : [...commonList, {name: '平均分配时长', value: '80 h'}]
  })
  function mapClickHandle() {
    drawerVisible.value = true;
  }
</script>
<style scoped lang="scss">
.app-container {
  :deep(.mxCard) {
    height: 100% !important;
  }

  .count-container {
    height: 50px;
    :deep(.el-card__body) {
      display: flex;
      justify-content: space-between;
      // align-items: center;
      padding: 8px 30px 0px 30px !important;
      height: 100%;
    }

    :deep(.table){
      margin-top: 8px;
    }
  }

  .target-container {
    .content {
      margin-top: 19px;
      width: 100%;
      height: 31vh;
      display: flex;
      justify-content: space-between;
    }
  }

  .road-container, .event-container, .target-container {
    margin-top: 20px;
  }

  .road-container, .event-container {
    display: flex;
    justify-content: space-between;
  }

  .road-container {
    .left, .structure-card {
      width: 49.5%;

      .content {
        width: 100%;
        height: calc(100% - 60px);
        margin-top: 16px;
      }
    }

    .left {
      width: 34.4%;
      .road-card, .road-network-card {
        height: 305px;
      }
      .road-card {
        margin-top: 20px;
      }
    }

    .structure-card {
      width: 64.6%;
    }
  }

  .event-container {
    height: 403px;
    .event-card, .time-card {
      height: 403px;

      .content {
        width: 100%;
        height: calc(100% - 40px);
      }
    }

    .time-card {
      width: 64.6%;
      .content{
        margin-top: 16px;
      }
    }

    .event-card {
      width: 34.4%;
      .content{
        margin-top: 8px;
      }
    }
  }
}
</style>
