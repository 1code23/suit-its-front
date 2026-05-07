<template>
    <div class="app-container">
    <MyCard class="constructionDetail-outer-container">
      <div class="health-container customScroll">
        <div class="background-title">
          <span class="title">事件特征分析</span>
        </div>
        <div class="background-search">
            <search-bar v-model="queryParams.params" :list="searchConfig" @search="getEvaluationList" @reset="resetSearch" class="roadEvaluationSearch">
            </search-bar>
        </div>
      </div>
      <!-- 指标概览 -->
    </MyCard>
    <div class="target-container">
      <MyCard class="target-card">
        <CardTitle :title="'指标概览'"/>
        <div class="content">
          <OverView
            v-for="(item, index) in overViewList"
            :key="index"
            :titleBackground="item.titleBackground"
            :itemBackground="item.itemBackground"
            :iconClass="item.iconClass"
            :height="item.height"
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
            <MultiyChart
              :chart-title="'示例图表'"
              :data="chartData"
              :colors="['#e74c3c', '#f1c40f', '#3498db']"
              :yAxisLabels="['百万车公里事件数', '环比(%)', '同比(%)']"
            />
          </div>
        </MyCard>
        <MyCard class="road-card">
          <CardTitle :title="'路段分布'"/>
          <div class="content">
            <ChartBar v-model:chartData="roadData" :yAxisName="'百万车公里事故数'" :isShowSort="true"></ChartBar>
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
        <CardTitle :title="'事件类型占比'"/>
        <div class="content">
          <RatioChart :ratioDataList="ratioDataList" :dataList="eventDataList" iconClass="icon-a-lujing20364"></RatioChart>
        </div>
      </MyCard>
      <MyCard class="time-card">
        <CardTitle :title="'时段分布'"/>
        <div class="content">
          <BoxplotChart :id="'timeChart'" v-model:currSelect="currTimeSelect" :yAxisName="'发现时长'" :unit="'h'" :dataList="dataTimeList" :xAxisData="xAxisTimeDataList" :rotate="-45"></BoxplotChart>
        </div>
      </MyCard>
    </div>
    <DrawerVue
      :title="'路段指标趋势'"
      v-model:visible="drawerVisible"
      :showDataList="panelShowDataList"
      :tabPaneList="tabPaneList"
      v-model:currTabPanel="currTabPanel"
      :xAxisDataList="['2024-1', '2024-3', '2024-5', '2024-7', '2024-9', '2024-11']"
      :chartData="chartData"
      :yAxisLabels="['百万车公里事件数', '环比(%)', '同比(%)']"
    ></DrawerVue>
  </div>
  </template>
  <script lang="ts">
  export default {
    name: 'log'
  }
  </script>
  <script setup lang="ts">
  import { getCurrentInstance, onMounted, reactive, toRefs, h, ref , watch,computed} from 'vue'
  import { FormConfig, LogPageResult, LogQueryParam, paginationObject, FormRef } from '@/types'
  import { ElMessage ,ElMessageBox } from 'element-plus'

  const activeTab = ref('pqi')
  const chartData = [
      [20, 60, 30, 24, 16, 10],
      [80, 70, 56, 40, 24, 20],
      [60, 50, 44, 30, 20, 10]
    ]
  const state = reactive({
    // 遮罩层
    loading: false,
    // 总条数
    queryParams: {
      currPage: 1,
      pageSize: 10,
      params: {
        name: '',
        startTime: '',
        endTime: ''
      }
    } as LogQueryParam,
    searchConfig: [
    {
        label: '分析月份',
        labelWidth: 85,
        tag: 'el-date-picker',
        prop: 'startEndDate',
        type: 'monthrange',
        rangeSeparator: '至',
        startPlaceholder: '开始时间',
        endPlaceholder: '结束时间'
      },
    {
        label: '事件类型',
        labelWidth: 85,
        tag: 's-select',
        prop: 'road',
        placeholder: '全部',
        width:'200px',
        maxlength: '255',
        clearable: true,
        options: [{ label: '全部', value: '全部' }]
      },
      {
        label: '事件等级',
        labelWidth: 85,
        tag: 's-select',
        prop: 'road',
        placeholder: '全部',
        width:'200px',
        maxlength: '255',
        clearable: true,
        options: [{ label: '全部', value: '全部' }]
      },
      {
        label: '事件类型',
        labelWidth: 85,
        tag: 's-select',
        prop: 'road',
        placeholder: '全部',
        width:'200px',
        maxlength: '255',
        clearable: true,
        options: [{ label: '全部', value: '全部' }]
      }
    ]
  })
  const {
    queryParams,
    searchConfig
  } = toRefs(state)

  let overViewList = [
    {
      titleBackground: '#4F7AFF',
      itemBackground: ['#e9efff', '#bfcfff'],
      iconClass: 'icon-a-lujing203641',
      height: '19vh',
      dataList: [
        {name: '事件总数', value: 100,unit: '起', ratioList: [{name: '同比', value: +20}]},
        {name: '百万车公里事件数', value: 100,unit: '起', ratioList: [{name: '环比', value: +20}, {name: '较近一年平均值', value: +20}]},
      ]
    },
    {
      titleBackground: '#82A1FF',
      itemBackground: ['#dff7ff', '#d4deff'],
      iconClass: 'icon-a-lujing203641',
      height: '19vh',
      dataList: [
        {name: '重特大事件数', value: 100, unit: '起',ratioList: [{name: '同比', value: +20}]},
        {name: '百万车公里重特大事件数', value: 100, unit: '起', ratioList: [{name: '环比', value: +20}, {name: '较近一年平均值', value: +20}]},
      ]
    },
    {
      titleBackground: '#4F9BFF',
      itemBackground: ['#ebf3ff', '#c5deff'],
      iconClass: 'icon-a-lujing20350',
      height: '19vh',
      dataList: [
        {name: '有路产损失事件', value: 100,unit: '起', ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '百万公里路产损失事件数', value: 100,unit: '起', ratioList: [{name: '环比', value: +20}, {name: '较近一年平均值', value: +20}]},
      ]
    },
    {
      titleBackground: '#4F9BFF',
      itemBackground: ['#fffbf1', '#ffe3b8'],
      iconClass: 'icon-a-lujing20362',
      height: '19vh',
      dataList: [
        {name: '受伤人数', value: 134,unit: '人', ratioList: [{name: '同比', value: +20}]},
        {name: '百万车公里受伤人数', value: 134, unit: '人',ratioList: [{name: '环比', value: +20}, {name: '较近一年平均值', value: +20}]},
      ]
    },
    {
      titleBackground: '#60B260',
      itemBackground: ['#ffebeb', '#ffbcbc'],
      iconClass: 'icon-a-lujing20363',
      height: '19vh',
      dataList: [
        {name: '死亡人数', value: 18, unit: '人', ratioList: [{name: '环比',unit: '人', value: +20}, {name: '同比', value: +20}]},
        {name: '百万车公里死亡人数', value: 18, unit: '人', ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
      ]
    },
    {
      titleBackground: '#FFB029',
      itemBackground: ['#fffbf0', '#ffe4bb'],
      iconClass: 'icon-a-lujing20350',
      height: '19vh',
      dataList: [
        {name: '路产损失', value: 18, unit: '元', ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
        {name: '百万车公里路产损失', value: 18, unit: '元', ratioList: [{name: '环比', value: +20}, {name: '同比', value: +20}]},
      ]
    }
  ]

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
  let xAxisDataList = ['去年同期 本期台风','去年同期 本期暴雨','去年同期 本期暴雪','去年同期 本期寒潮'] as string[]
  let roadData = ref<any[]>([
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
      [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77], [38, 45, 60, 65, 77]]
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
      [33, 45, 60, 65, 80], [33, 45, 60, 65, 80]]
    },
    {
      name: '本期',
      data: [[23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],
      [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64], [23, 37, 50, 57, 64],
      [23, 37, 50, 57, 64], [23, 37, 50, 57, 64]]
    }
  ]

  let currTimeSelect = ref<string>('上一期');
  const dataTimeList = computed(() => {
    return currTimeSelect.value === '上一期' ? lastIssueTimeDataList : lastYearTimeDataList
  })
  let xAxisTimeDataList = ['00:00-01:00','01:00-02:00','02:00-03:00','03:00-04:00','04:00-05:00', '05:00-06:00','06:00-07:00','07:00-08:00','08:00-09:00', '09:00-10:00',
    '10:00-11:00','11:00-12:00','12:00-13:00', '13:00-14:00','14:00-15:00','15:00-16:00', '16:00-17:00','17:00-18:00','18:00-19:00','19:00-20:00','20:00-21:00','21:00-22:00','22:00-23:00','23:00-24:00'] as string[]

    const ratioDataList = [
      {
      title: '车辆抛锚',
      titleIcon: 'icon-a-zu26656',
      name: '百万车公里事件数',
      value: 24,
      unit: '起',
      ratioL: [{name: '占比', value: 13}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '车辆事故',
      titleIcon: 'icon-a-lujing20368',
      name: '百万车公里事件数',
      value: 25,
      unit: '起',
      ratioL: [{name: '占比', value: 14}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '施工作业',
      titleIcon: 'icon-a-lujing20357',
      name: '百万车公里事件数',
      value: 56,
      unit: '起',
      ratioL: [{name: '占比', value: 31}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '交通管制',
      titleIcon: 'icon-a-lujing20370',
      name: '百万车公里事件数',
      value: 36,
      unit: '起',
      ratioL: [{name: '占比', value: 20}],
      ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
    },
    {
      title: '恶劣天气',
      titleIcon: 'icon-a-lujing20358',
      name: '百万车公里事件数',
      value: 38,
      unit: '起',
      ratioL: [{name: '占比', value: 22}],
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
  let currTabPanel = ref<string>('百万车公里事件数');
  let tabPaneList = ref<any[]>([{label: '百万车公里事件数'}]);
  const commonList = [{name: '路段', value: 'k12+300+k13+300'}, {name: '评价月份', value: '2024年6月'}]
  let panelShowDataList = [...commonList, {name: '百万车公里事件数', value: '80'}]
  function mapClickHandle() {
    drawerVisible.value = true;
  }

  </script>
  <style lang="scss" scoped>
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
      height: 20vh;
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

    :deep(.ratioList){
      .item{
        height: 47px !important;
        .content{
          height: 47px !important;
        }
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
  .constructionDetail-outer-container{
    :deep(.el-card__body) {
      background-color: #EDF0F5;
      padding: 0!important;
    }
  }
  // 查询按钮图标错乱修正
  :deep(.searchBarWrapper > .flex:last-child > div) {
    .el-button:first-child {
      span:before {
        content: '';
        display: block;
        width: 15px;
        height: 15px;
        background: url('@/assets/img/searchBar/search.png');
        background-size: cover;
        margin-right: 6px;
      }
    }
  }
  .health-container {
    height: 100%;
    overflow: hidden;
    overflow-y: auto;
    :deep(.justify-between) {
      .searchBarItem {
        display: flex;
        align-items: center;
      }
      .searchBarItem label {
        font-weight: 400;
        font-size: 14px;
        line-height: 17px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      }
    }
  }
  .background-title{
    min-height: 50px;
    background-color: #fff;
    border-radius: 2px;
    position: relative;
    border-bottom: 1px solid #d9d9d9;
  }
  .background-search {
    background-color: #fff;
    border-radius: 2px;
    min-height: 68px;
    padding-top: 20px;
    padding-left: 17px;
  }
  .title {
    position: absolute;
    margin-top: 15px;
    margin-left: 20px;
    width: 200px;
    height: 19px;
    font-size: 14px;
    font-family: Microsoft YaHei, Microsoft YaHei-Bold;
    font-weight: 700;
    text-align: left;
    color: #262626;
    line-height: 17px;
  }

  </style>
  <style lang="scss">
  </style>

