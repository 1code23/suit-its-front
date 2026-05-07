<template>
    <div class="app-container maintenance-container">
      <MyCard title="大型养护作业决策">
        <search-bar v-model="queryParams.params" :list="searchConfig" @search="search" class="indexEvaluationSearch">
          <template #right></template>
        </search-bar>
        <table-list class="maintenance-table"  highlight-current-row :columns="columns" :data="lists" :loading="loading" :tooltip-effect="'light'" stripe/>
        <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
      </MyCard>
    </div>
  </template>
<script setup lang="ts">
import {getCurrentInstance, h, reactive, ref, toRefs} from "vue";
import {FormConfig, FormRef} from "@/types";
import {TableColumnCtx} from "@suit/components-front/packages/Table/src/types";
import {api} from "@/api/api";
import {ElMessage, ElMessageBox} from "element-plus";
import router from "@/router";

const { proxy }:any = getCurrentInstance();

const state = reactive({
searchConfig: [
    {
      labelWidth: 65,
      label: '计算时间',
      tag: 'el-date-picker',
      prop: 'dateRange',
      placeholder: '请选择时间范围',
      valueFormat: 'YYYY-MM-DD HH:mm:ss',
      type: 'datetimerange',
      rangeSeparator: '至',
      startPlaceholder: '开始时间',
      endPlaceholder: '结束时间',
      size: '3em',
    }
] as FormConfig,
  loading: false,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {},
    sortRule: ''
  } as any,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  columns: [
    {
      type: 'selection',
      seletable: 'selectable',
      width: '50px',
    },
    {
      label: '序号',
      width:60,
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '养护作业名称',
      prop: 'name'
    },
    {
      width: 200,
      label: '养护路段',
      prop: 'road',
    },
    {
      label: '养护内容',
      prop: 'content'
    },
    {
      label: '养护单位',
      prop: 'unit'
    },
    {
      label: '占用车道',
      prop: 'lane'
    },
    {
      label: '养护开始时间',
      prop: 'startTime',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '养护结束时间',
      prop: 'finishTime',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '累计致堵时长(min)',
      prop: 'cumulative time',
    },
    {
      label: '后方最大拥堵长度(m)',
      prop: 'max length',
    },
    {
      label: '操作',
      render(scope) {
        return h('div', {}, h('span', { onClick: () => navigateToDetailPage(scope.row), style: 'color: #4F7AFF;cursor: pointer;'}, '详情'));
      }
    }
  ] as TableColumnCtx
})

const {loading,
queryParams,
total,
pageSizes,
columns,
searchConfig,
} = toRefs(state)

const lists =[
{
        "id": 1,
        "name": "人民路路面大修",//养护作业名称
        "road": "上行k12+300~K15+500",//养护路段
        "content": "路面",//养护内容
        "unit": "上海城建建设有限公司",//养护单位
        "lane": "1车道",//占用车道
        "startTime": '2024-06-30 22:00:00',//养护开始时间
        "finishTime": '2024-07-01 08:00:00',//养护结束时间
        "cumulative time" : '1000',//累计致堵时间min
        "max length": '800'//后方最大拥堵长度m
    },
    {
        "id": 2,
        "name": "长安街路面大修",//养护作业名称
        "road": "上行k16+300~K20+500",//养护路段
        "content": "路面",//养护内容
        "unit": "宁波城建建设有限公司",//养护单位
        "lane": "2车道",//占用车道
        "startTime": '2024-06-30 21:00:00',//养护开始时间
        "finishTime": '2024-07-01 12:30:00',//养护结束时间
        "cumulative time" : '1200',//累计致堵时间min
        "max length": '1000'//后方最大拥堵长度m
    },
    {
        "id": 3,
        "name": "华东路路面大修",//养护作业名称
        "road": "上行k21+300~K25+500",//养护路段
        "content": "路面",//养护内容
        "unit": "江苏苏州城建建设有限公司",//养护单位
        "lane": "2车道",//占用车道
        "startTime": '2024-06-30 13:50:00',//养护开始时间
        "finishTime": '2024-07-01 12:30:00',//养护结束时间
        "cumulative time" : '800',//累计致堵时间min
        "max length": '600'//后方最大拥堵长度m
    },
    {
        "id": 4,
        "name": "建设大道路面大修",//养护作业名称
        "road": "上行k26+300~K30+500",//养护路段
        "content": "路面",//养护内容
        "unit": "上海城建建设有限公司",//养护单位
        "lane": "1车道",//占用车道
        "startTime": '2024-06-30 14:30:00',//养护开始时间
        "finishTime": '2024-07-01 19:22:00',//养护结束时间
        "cumulative time" : '1300',//累计致堵时间min
        "max length": '1140'//后方最大拥堵长度m
    },
    {
        "id": 5,
        "name": "开发大道路面大修",//养护作业名称
        "road": "上行k31+300~K35+500",//养护路段
        "content": "路面",//养护内容
        "unit": "上海城建建设有限公司",//养护单位
        "lane": "1车道",//占用车道
        "startTime": '2024-07-01 07:00:00',//养护开始时间
        "finishTime": '2024-07-01 23:30:00',//养护结束时间
        "cumulative time" : '955',//累计致堵时间min
        "max length": '788'//后方最大拥堵长度m
    },
    {
        "id": 6,
        "name": "育才路路面大修",//养护作业名称
        "road": "上行k36+300~K40+500",//养护路段
        "content": "路面",//养护内容
        "unit": "上海城建建设有限公司",//养护单位
        "lane": "1车道",//占用车道
        "startTime": '2024-07-01 14:00:00',//养护开始时间
        "finishTime": '2024-07-02 05:44:00',//养护结束时间
        "cumulative time" : '1130',//累计致堵时间min
        "max length": '900'//后方最大拥堵长度m
    },
    {
        "id": 7,
        "name": "建北路路面大修",//养护作业名称
        "road": "上行k41+300~K45+500",//养护路段
        "content": "路面",//养护内容
        "unit": "上海城建建设有限公司",//养护单位
        "lane": "1、2车道",//占用车道
        "startTime": '2024-07-01 15:20:00',//养护开始时间
        "finishTime": '2024-07-02 09:00:00',//养护结束时间
        "cumulative time" : '1085',//累计致堵时间min
        "max length": '830'//后方最大拥堵长度m
    },
    {
        "id": 8,
        "name": "常熟路路面大修",//养护作业名称
        "road": "上行k46+300~K50+500",//养护路段
        "content": "路面",//养护内容
        "unit": "上海城建建设有限公司",//养护单位
        "lane": "1、2车道",//占用车道
        "startTime": '2024-07-02 07:00:00',//养护开始时间
        "finishTime": '2024-07-02 17:00:00',//养护结束时间
        "cumulative time" : '1097',//累计致堵时间min
        "max length": '857'//后方最大拥堵长度m
    },
    {
        "id": 9,
        "name": "南京东路路面大修",//养护作业名称
        "road": "上行k51+300~K55+500",//养护路段
        "content": "路面",//养护内容
        "unit": "南京城建建设有限公司",//养护单位
        "lane": "1、2车道",//占用车道
        "startTime": '2024-07-02 11:00:00',//养护开始时间
        "finishTime": '2024-07-02 23:55:00',//养护结束时间
        "cumulative time" : '1179',//累计致堵时间min
        "max length": '996'//后方最大拥堵长度m
    },
    {
        "id": 10,
        "name": "临港大道路面大修",//养护作业名称
        "road": "上行k56+300~K60+500",//养护路段
        "content": "路面",//养护内容
        "unit": "上海城建建设有限公司",//养护单位
        "lane": "1、2车道",//占用车道
        "startTime": '2024-07-03 04:00:00',//养护开始时间
        "finishTime": '2024-07-03 22:43:00',//养护结束时间
        "cumulative time" : '1007',//累计致堵时间min
        "max length": '811'//后方最大拥堵长度m
    },
]
total.value = lists.length
function search() {
    // handle search condition
    getList()
}
function getList(){}
function currentChange(){}

const navigateToDetailPage = (value: any) => {
    console.log(value)
  router.push('/auxiliaryDecision/maintenanceDetail');
};



</script>

<style scoped lang="scss">
.app-container{
  :deep(.indexEvaluationSearch) {
    .btn span:before {
      background: none!important;
      display: none;
      position: absolute;
      top: 0;
      left: 0;
      width: 0;
      height: 0;
    }
    .searchBarItem {
      display: flex;
      align-items: center;
      &:nth-child(2) {
        margin-left:10px;
      }
    }
    .searchBarItem label {
      font-weight: 400;
      font-size: 14px;
      line-height: 17px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    }
  }

  #blue-btn {
    background-color: #4f7aff!important;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  }

  label {
    align-items: center!important;
  }
}
.maintenance-container {
  :deep(.maintenance-table) {
    .el-table--border .el-table__inner-wrapper tr:first-child th:first-child .cell {
      padding: 0 20px!important;
    }
    .el-table--border .el-table__inner-wrapper tr td:first-child .cell {
      padding: 0 20px!important;
    }
  }
}
</style>
