<template>
    <div class="app-container construction-container">
      <MyCard title="大型施工作业决策">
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
      label: '施工作业名称',
      prop: 'name'
    },
    {
      width: 200,
      label: '施工路段',
      prop: 'road',

    },
    {
      label: '施工单位',
      prop: 'unit'
    },
    {
      label: '占用车道',
      prop: 'lane'
    },
    {
      label: '施工开始时间',
      prop: 'startTime',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '施工结束时间',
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
        "name": "明月路路面大修",//施工作业名称
        "road": "上行k60+300~K64+500",//施工路段
        "unit": "上海城建建设有限公司",//施工单位
        "lane": "1车道",//占用车道
        "startTime": '2024-06-30 12:00:00',//养护开始时间
        "finishTime": '2024-07-01 08:23:00',//养护结束时间
        "cumulative time" : '1050',//累计致堵时间min
        "max length": '821'//后方最大拥堵长度m
    },
    {
        "id": 2,
        "name": "华夏大道路面大修",//施工作业名称
        "road": "上行k65+300~K69+500",//施工路段
        "unit": "上海城建建设有限公司",//施工单位
        "lane": "2车道",//占用车道
        "startTime": '2024-06-30 21:42:00',//养护开始时间
        "finishTime": '2024-07-01 11:30:00',//养护结束时间
        "cumulative time" : '1224',//累计致堵时间min
        "max length": '1059'//后方最大拥堵长度m
    },
    {
        "id": 3,
        "name": "银杏街路面大修",//施工作业名称
        "road": "上行k70+300~K75+500",//施工路段
        "unit": "盐城城建建设有限公司",//施工单位
        "lane": "2车道",//占用车道
        "startTime": '2024-06-30 15:53:00',//养护开始时间
        "finishTime": '2024-07-01 14:30:00',//养护结束时间
        "cumulative time" : '841',//累计致堵时间min
        "max length": '619'//后方最大拥堵长度m
    },
    {
        "id": 4,
        "name": "绿野小路路面大修",//施工作业名称
        "road": "上行k76+300~K79+500",//施工路段
        "unit": "南京城建建设有限公司",//施工单位
        "lane": "1车道",//占用车道
        "startTime": '2024-06-30 14:55:00',//养护开始时间
        "finishTime": '2024-07-01 19:43:00',//养护结束时间
        "cumulative time" : '1521',//累计致堵时间min
        "max length": '1192'//后方最大拥堵长度m
    },
    {
        "id": 5,
        "name": "东风路路面大修",//施工作业名称
        "road": "上行k80+300~K85+500",//施工路段
        "unit": "苏州城建建设有限公司",//施工单位
        "lane": "1车道",//占用车道
        "startTime": '2024-07-01 07:26:00',//养护开始时间
        "finishTime": '2024-07-01 21:30:00',//养护结束时间
        "cumulative time" : '955',//累计致堵时间min
        "max length": '732'//后方最大拥堵长度m
    },
    {
        "id": 6,
        "name": "松树街路面大修",//施工作业名称
        "road": "上行k86+300~K90+500",//施工路段
        "unit": "苏州城建建设有限公司",//施工单位
        "lane": "2车道",//占用车道
        "startTime": '2024-07-01 14:52:00',//养护开始时间
        "finishTime": '2024-07-02 07:44:00',//养护结束时间
        "cumulative time" : '1130',//累计致堵时间min
        "max length": '900'//后方最大拥堵长度m
    },
    {
        "id": 7,
        "name": "湖畔路路面大修",//施工作业名称
        "road": "上行k91+300~K95+500",//施工路段
        "unit": "上海城建建设有限公司",//施工单位
        "lane": "1、2车道",//占用车道
        "startTime": '2024-07-01 15:44:00',//养护开始时间
        "finishTime": '2024-07-02 09:22:00',//养护结束时间
        "cumulative time" : '1085',//累计致堵时间min
        "max length": '877'//后方最大拥堵长度m
    },
    {
        "id": 8,
        "name": "星光大道路面大修",//施工作业名称
        "road": "上行k95+300~K98+500",//施工路段
        "unit": "上海城建建设有限公司",//施工单位
        "lane": "1、2车道",//占用车道
        "startTime": '2024-07-02 08:10:00',//养护开始时间
        "finishTime": '2024-07-02 17:44:00',//养护结束时间
        "cumulative time" : '1197',//累计致堵时间min
        "max length": '857'//后方最大拥堵长度m
    },
    {
        "id": 9,
        "name": "南百湖路路面大修",//施工作业名称
        "road": "上行k99+300~K102+500",//施工路段
        "unit": "上海城建建设有限公司",//施工单位
        "lane": "1、2车道",//占用车道
        "startTime": '2024-07-02 14:50:00',//养护开始时间
        "finishTime": '2024-07-02 23:35:00',//养护结束时间
        "cumulative time" : '1179',//累计致堵时间min
        "max length": '996'//后方最大拥堵长度m
    },
    {
        "id": 10,
        "name": "迎宾路路面大修",//施工作业名称
        "road": "上行k102+300~K108+500",//施工路段
        "unit": "上海城建建设有限公司",//施工单位
        "lane": "1、2车道",//占用车道
        "startTime": '2024-07-03 04:00:00',//养护开始时间
        "finishTime": '2024-07-03 22:43:00',//养护结束时间
        "cumulative time" : '1257',//累计致堵时间min
        "max length": '851'//后方最大拥堵长度m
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
    console.log('navigateToDetailPage:', value)
  router.push('/auxiliaryDecision/constructionDetail');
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
