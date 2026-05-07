<script setup lang="ts">
import {getCurrentInstance, h, reactive, toRefs} from "vue";
import {FormConfig, paginationObject, TaskQueryParam} from "@/types";
import {TableColumnCtx} from "@suit/components-front/packages/Table/src/types";
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import router from "@/router";

const { proxy }:any = getCurrentInstance();
const state = reactive({
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      commentName: null,
      commentTime: null
    },
    sortRule: ''
  } as TaskQueryParam,
  searchConfig:[
  {
        tag: 's-select',
        prop: 'param1',
        placeholder: '请选择监测项目',
        width:'200px',
        maxlength: '255',
        clearable: true,
        options: [
          { label: '单向位移监测', value: '单向位移监测' },
        ]
      },
      {
        tag: 's-select',
        prop: 'param6',
        placeholder: '请选择预警等级',
        width:'200px',
        maxlength: '255',
        clearable: true,
        options: [
          { label: '一级', value: '一级' },
          { label: '二级', value: '二级' },
        ]
      },
      {
        tag: 's-select',
        prop: 'param7',
        placeholder: '请选择处理状态',
        width:'200px',
        maxlength: '255',
        clearable: true,
        options: [
          { label: '已处理', value: '已处理' },
          { label: '未处理', value: '未处理' },
        ]
      },
      {
        tag: 's-select',
        prop: 'param8',
        placeholder: '请选择报警判断',
        width:'200px',
        maxlength: '255',
        clearable: true,
        options: [
          { label: '误报', value: '误报' },
        ]
      },

  ] as FormConfig,
  columns: [
    {
      type: 'selection',
      seletable: 'selectable',
      width: '130px',
    },
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '监测项目',
      prop: 'param1'
    },
    {
      label: '报警开始时间',
      prop: 'param2',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '报警结束时间',
      prop: 'param3'
    },
    {
      label: '测点',
      prop: 'param4'
    },
    {
      label: '预警变量',
      prop: 'param5'
    },
    {
      label: '预警等级',
      prop: 'param6'
    },
    {
      label: '处理状态',
      prop: 'param7'
    },
    {
      label: '预警判断',
      prop: 'param8'
    },
    {
      label: '位置',
      prop: 'param9'
    },
    {
      label: '操作',
      render(scope) {
        const operations = [
          h('span', { onClick: () => navigateToDetailPage(), style: 'color: #4F7AFF; cursor:pointer'}, '详情')
        ];
        return h('div', {}, operations);
      }
    }
  ] as TableColumnCtx,
  alarmRank:[
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '测点',
      prop: 'alarm1'
    },
    {
      label: '报警次数',
      prop: 'alarm2'
    },
  ],
  loading: false,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  alarmOptions:{
    title: {
      text: '100%',
      left: 'center',
      top: '42%',
      textStyle: {
        color: 'rgba(38,38,38, 1)',
        fontSize: 14,
        fontWeight:'normal'
      },
      subtext: '总指标',
      subtextStyle: {
        color: 'rgba(38,38,38, 1)',
        fontSize: 14
      }
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      bottom: '1%',
      left: 'center'
    },
    series: [
      {
        type: 'pie',
        radius: ['60%', '80%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 2,
          borderColor: '#fff',
          borderWidth: 2,
          color: function (params: any) {
            //自定义颜色
            const colorList = ['#ffea65', '#ffaf68', '#ff6b6b'];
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
        data: [
          { value: 80, name: '一级报警' },
          { value: 14, name: '二级报警' },
          { value: 6, name: '三级报警' }
        ]
      }
    ]
  },
  handleOptions:{
    color: ['#61b5ff', '#b9dfff', '#0b5fa9'],
    tooltip: {
      trigger: 'item',
      axisPointer: {
        type: "cross",
      },
      triggerOn: "mousemove",
      confine: false,
      position: function (point) {
        // 自定义 tooltip 的位置
        return {top: point[1], left: point[0]};
      }
    },
    legend: {
      bottom: '1%',
      left: 'center'
    },
    series: [
      {
        type: 'pie',
        radius: '80%',
        center:['40%','50%'],
        avoidLabelOverlap: false,
        label: {
          show: false,
          position: 'center'
        },
        labelLine: {
          show: false
        },
        selectedMode: 'single',
        selectedOffset: 5,
        itemStyle: {
          borderColor: '#ffffff',
          borderWidth: 3,
        },
        data: [
          { name: '已处理', value: 60},
          { name: '未处理', value: 36},
          { name: '已消警', value: 4}]
      }
    ]
  }
})

const {queryParams, searchConfig, columns, loading, total, pageSizes, alarmRank, alarmOptions, handleOptions} = toRefs(state);

const testData =[
  {
    param1:'单向位移监测',
    param2:'2024-08-09 16:00:00',
    param3:'2024-08-09 16:00:00',
    param4:'嘉西跨线桥-单向位移监测',
    param5:'错台累计值',
    param6:'二级',
    param7:'已处理',
    param8:'误报',
    param9:'K1263+901',
  },
  {
    param1:'单向位移监测',
    param2:'2024-08-09 16:00:00',
    param3:'2024-08-09 16:00:00',
    param4:'嘉西跨线桥-单向位移监测',
    param5:'错台累计值',
    param6:'二级',
    param7:'已处理',
    param8:'误报',
    param9:'K1263+901',
  },
  {
    param1:'单向位移监测',
    param2:'2024-08-09 16:00:00',
    param3:'2024-08-09 16:00:00',
    param4:'嘉西跨线桥-单向位移监测',
    param5:'错台累计值',
    param6:'二级',
    param7:'已处理',
    param8:'误报',
    param9:'K1263+901',
  },
  {
    param1:'单向位移监测',
    param2:'2024-08-09 16:00:00',
    param3:'2024-08-09 16:00:00',
    param4:'嘉西跨线桥-单向位移监测',
    param5:'错台累计值',
    param6:'二级',
    param7:'已处理',
    param8:'误报',
    param9:'K1263+901',
  },
  {
    param1:'单向位移监测',
    param2:'2024-08-09 16:00:00',
    param3:'2024-08-09 16:00:00',
    param4:'嘉西跨线桥-单向位移监测',
    param5:'错台累计值',
    param6:'二级',
    param7:'已处理',
    param8:'误报',
    param9:'K1263+901',
  }
]

const rankData = [
  {
    alarm1:'嘉西匝道-温度计-JL-G-WDJ02',
    alarm2:'11'
  },
  {
    alarm1:'嘉西匝道-温度计-JL-G-WDJ01',
    alarm2:'11'
  },
  {
    alarm1:'祁迁河桥主桥-温度计-JL-F-WDJ05',
    alarm2:'9'
  },
  {
    alarm1:'祁迁河桥主桥-温度计-JL-F-WDJ03',
    alarm2:'9'
  },
  {
    alarm1:'祁迁河桥主桥-温度计-JL-F-WDJ01',
    alarm2:'6'
  },
]

function getSearchData(){}

// 重置
function resetSearch() {
  state.queryParams = {
    currPage: 1,
    pageSize: 10,
    params: {
      commentName: null,
      commentTime:null
    }
  }
  getEvaluationList();
}

function queryWeek(){}

function queryMonth(){}

function navigateToDetailPage(){
  router.push('/structureSafety/safetyClassificationDetail');
}

function changeTableSort(){}

function currentChange(val: paginationObject){
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  getEvaluationList();
}

function getEvaluationList(){}

</script>

<template>
<div class="app-container">
  <MyCard title="安全分级" class="alarm-container">
    <search-bar v-model="queryParams.params" :list="searchConfig" @search="getSearchData" @reset="resetSearch" class="roadEvaluationSearch">
      <template #right>
        <div>
          <el-button type="primary" class="btn" @click="queryWeek">本周</el-button>
          <el-button type="primary" class="btn" @click="queryMonth">本月</el-button>
        </div>
      </template>
    </search-bar>
  </MyCard>
  <div class="statistics-contianer">
    <MyCard title="缺陷病害扣分" style="height: 392px; width: calc(50% - 10px);">
      <div style="display: flex;justify-content: space-between">
        <pie-chart :id="'alarmLevel'" :options="alarmOptions"></pie-chart>
        <pie-chart :id="'handle'" :options="handleOptions"></pie-chart>
      </div>
    </MyCard>

    <MyCard title="Top5排名" style="height: 392px; width: calc(50% - 10px)">
      <table-list highlight-current-row :columns="alarmRank" :data="rankData" :loading="loading" @sort-change="changeTableSort" :tooltip-effect="'light'" stripe/>
    </MyCard>
  </div>

  <MyCard class="alarmList-container">
    <search-bar v-model="queryParams.params" :list="searchConfig" @search="getSearchData" @reset="resetSearch" class="roadEvaluationSearch"></search-bar>

    <table-list  highlight-current-row :columns="columns" :data="testData" :loading="loading" @sort-change="changeTableSort" :tooltip-effect="'light'" stripe/>
    <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
  </MyCard>


</div>
</template>

<style scoped lang="scss">
.app-container{
  :deep(.mxCard) {
    height: 100% !important;
  }
  .alarm-container{
    height: 50px;
    :deep(.el-card__body){
      display: flex;
      justify-content: space-between;
      padding: 8px 30px 0px 30px !important;
      height: 100%;
      .flex .searchBarItem{
        font-size: 12px !important;
        margin-right: 10px !important;
        >label{
          display:flex;
          align-items: center;
          font-size: 14px!important;
          font-weight:100 !important;
          font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        }
        input{
          font-size: 12px !important;
        }
        span{
          font-size: 12px !important;
        }
      }
    }
    :deep(.table){
      margin-top: 8px;
    }

  }

  .statistics-contianer{
    display: flex;
    justify-content: space-between;
    margin-top: 20px
  }

  .alarmList-container{
    margin-top: 20px;
    min-height: 470px;

    :deep(.table){
     display: none;
    }
  }
}
</style>
