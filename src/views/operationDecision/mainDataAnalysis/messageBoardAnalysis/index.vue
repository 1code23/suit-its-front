<template>
  <!-- 情报板 -->
  <div class="app-container">
    <MyCard title="情报板管控分析" class="count-container" :tabList="tabList" v-model:currTab="currTab">
    </MyCard>
    <MyCard class="count-container">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getSearchData" @reset="resetSearch" class="roadEvaluationSearch">
      </search-bar>
    </MyCard>
    <!-- 路网、路段、空间分布 -->
    <div class="road-container">
      <div class="left">
        <!-- 指标概览 -->
        <MyCard class="target-card">
          <CardTitle :title="'指标概览'"/>
          <div class="content">
            <OverView
              v-for="(item, index) in overViewList"
              :key="index"
              :itemBackground="item.itemBackground"
              :titleBackground="item.titleBackground"
              :iconClass="item.iconClass"
              :height="item.height"
              :dataList="item.dataList"
            />
          </div>
        </MyCard>
        <MyCard class="road-network-card">
          <CardTitle :title="'路网指标趋势'"/>
          <div class="content">
            <MultiyChart :xAxisDataList="RoadxAxisDataList" :data="roadChartData" :yAxisLabels="yAxisLabels" />
          </div>
        </MyCard>
        <MyCard class="road-card">
          <CardTitle :title="'路段分布'"/>
          <div class="content">
            <ChartBar v-if="currTab === '计数类'" :id="'roadChartBar'" :chartTitle="''" v-model:chartData="chartData" :yAxisName="'管控次数'" :isShowSort="true"></ChartBar>
            <BoxplotChart
              v-else
              :id="'roadChart'"
              v-model:currSelect="currSelect"
              :yAxisName="'管控遵循度'"
              :unit="'%'"
              :dataList="dataList"
              :xAxisData="xAxisDataList"></BoxplotChart>
          </div>
        </MyCard>
      </div>
      <MyCard class="structure-card Right">
        <CardTitle :title="'空间分布'"/>
        <div class="content">
          <AMap @clickHandle="mapClickHandle"></AMap>
        </div>
      </MyCard>
    </div>
    <!-- 事件、时段 -->
    <div class="event-container">
      <MyCard class="event-card Left">
        <CardTitle :title="currTab === '计数类' ? '管控原因占比' : '发布类型占比'"/>
        <div class="content">
          <RatioChart v-if="currTab === '计数类'" :ratioDataList="ratioDataList" :dataList="eventDataList"></RatioChart>
          <BoxplotChart
              v-else
              :id="'eventChart'"
              v-model:currSelect="currEventSelect"
              :yAxisName="'管控遵循度'"
              :unit="'%'"
              :dataList="boxEventDataList"
              :xAxisData="eventxAxisDataList"></BoxplotChart>
        </div>
      </MyCard>
      <MyCard class="time-card Right">
        <CardTitle :title="'时段分布'"/>
        <div class="content">
          <ChartBar v-if="currTab === '计数类'" :id="'timeChartBar'" :chartTitle="''" v-model:chartData="timeChartData" :yAxisName="'管控次数'" :isShowSort="true"></ChartBar>
          <BoxplotChart
            v-else
            :id="'timeChart'"
            v-model:currSelect="currTimeSelect"
            :yAxisName="'管控遵循度'"
            :unit="'%'"
            :borderColorList="['#0080FF', '#23C1B1']"
            :backgroundColorList="['#6AC3FF', '#ABFFE0']"
            :dataList="dataTimeList"
            :xAxisData="xAxisTimeDataList"
            :rotate="-45">
          </BoxplotChart>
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
      road: 'yxgs',
      type: '全部',
      time: '全部',
      cause: '全部'
    }
  });

  const typeList = [{label: '全部', value: 'all'}]
  const timeList = [{label: '全部', value: 'all'}]
  const causeList = [{label: '全部', value: 'all'}]
  const roadList = [{label: '阳性高速', value: 'yxgs'}]
  const searchConfig = [
    {
      tag: 's-select',
      prop: 'road',
      // label: '分析路网',
      // labelWidth: 65,
      placeholder: '请选择分析路网',
      options: roadList
    },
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
      // label: '管控设备类型',
      // labelWidth: 65,
      placeholder: '请选择管控设备类型',
      options: typeList
    },
    {
      tag: 's-select',
      prop: 'cause',
      // label: '管控原因',
      // labelWidth: 65,
      placeholder: '请选择管控原因',
      options: causeList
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
      itemBackground: ['#fff9f9', '#ffe2e2'],
      titleBackground: '#FF3338',
      iconClass: 'icon-a-zu26487',
      height: '7vh',
      dataList: [
        {name: '管控次数', value: 100, unit: '次', ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]}
      ]
    },
    {
      itemBackground: ['#f3faff', '#dbe4ff'],
      titleBackground: '#4F7AFF',
      iconClass: 'icon-a-zu26487',
      height: '7vh',
      dataList: [
        {name: '管控遵循度', value: 90, unit: '%', ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]}
      ]
    }
  ]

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
      ? ['管控次数', '环比(%)', '同比(%)']
      : ['管控遵循度', '环比(%)', '同比(%)']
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
  const commonDataList = [[23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],
    [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],
    [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],[23, 37, 50, 57, 64], [23, 37, 50, 57, 64],[23, 37, 50, 57, 64], [23, 37, 50, 57, 64],[23, 37, 50, 57, 64], [23, 37, 50, 57, 64]]

  const lastIssueTimeDataList = [
    {
      name: '上一期',
      data: [[38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77],
      [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77],
      [38, 45, 60, 65, 77], [38, 45, 60, 65, 77],[38, 45, 60, 65, 77], [38, 45, 60, 65, 77],[38, 45, 60, 65, 77], [38, 45, 60, 65, 77],[38, 45, 60, 65, 77], [38, 45, 60, 65, 77]]
    },
    {
      name: '本期',
      data: commonDataList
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
      data: commonDataList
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
  const commonEventData = [[17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61], [17, 28, 43, 50, 61]]
  const lastIssueEventDataList = [
    {
      name: '上一期',
      data: [[28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75], [28, 40, 55, 62, 75]]
    },
    {
      name: '本期',
      data: commonEventData
    }
  ] as any[];
  const lastYearEventDataList = [
    {
      name: '上一年',
      data: [[20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [20, 40, 55, 62, 75], [28, 40, 55, 62, 75]]
    },
    {
      name: '本期',
      data: commonEventData
    }
  ]
  const boxEventDataList = computed(() => {
    return currEventSelect.value === '上一期' ? lastIssueEventDataList : lastYearEventDataList
  })
  const eventxAxisDataList = ['交通事故','养护作业','恶劣天气','大交通流'] as string[]
  const ratioDataList = [
      {
      title: '交通事故',
      titleIcon: 'icon-a-zu267101',
      name: '管控次数',
      value: 95,
      unit: '次',
      ratioL: [{name: '占比', value: 51}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '养护作业',
      titleIcon: 'icon-a-lujing20357',
      name: '管控次数',
      value: 45,
      unit: '次',
      ratioL: [{name: '占比', value: 24}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '恶劣天气',
      titleIcon: 'icon-a-lujing20358',
      name: '管控次数',
      value: 32,
      unit: '次',
      ratioL: [{name: '占比', value: 17}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '大交通流',
      titleIcon: 'icon-a-lujing20359',
      name: '管控次数',
      value: 14,
      unit: '次',
      ratioL: [{name: '占比', value: 8}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    }
  ]as any[]
  const eventDataList = ratioDataList.map(item => {
    return {
      name: item.title,
      value: item.value
    }
  })

  // 右侧面板
  let drawerVisible = ref<boolean>(false);
  let currTabPanel = computed(() => {
    return currTab.value === '计数类' ? '管控次数' : '管控遵循度'
  })
  let tabPaneList = computed(() => {
    return currTab.value === '计数类'
      ? [{label: '管控次数'}]
      : [{label: '管控遵循度'}]

  })
  const commonList = [{name: '路段', value: 'k12+300+k13+300'}, {name: '评价月份', value: '2024年6月'}]
  let panelShowDataList = computed(() => {
    return currTab.value === '计数类'
      ? [...commonList, {name: '管控次数', value: '80 次'}]
      : [...commonList, {name: '管控遵循度', value: '80%'}]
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
    // padding-bottom: 25px;
  }

  .road-container, .event-container {
    display: flex;
    justify-content: space-between;
  }

  .road-container {
    .left, .structure-card {
      .content {
        width: 100%;
        height: calc(100% - 60px);
        margin-top: 16px;
      }
    }

    .target-card {
      .content {
        display: flex;
        justify-content: space-between;
      }
    }

    .left {
      width: 34.4%;
      .road-card, .road-network-card {
        height: 305px;
        margin-top: 20px;
      }
      .target-card {
        height: 151px;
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

