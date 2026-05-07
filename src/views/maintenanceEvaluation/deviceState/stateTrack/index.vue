<script setup lang="ts">
import {h, reactive, toRefs} from "vue";
import { paginationObject} from "@/types";
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import router from "@/router";

const state = reactive({
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      commentName: null,
      commentTime: null
    },
    sortRule: ''
  } ,
  searchConfig:[
    {
      labelWidth: 65,
      tag: 'el-select',
      prop: 'elselect',
      placeholder: '请选择路线',
      type: 'elselect',
      size: '3em',
      label:'所在位置'
    },
    {
      labelWidth: 65,
      tag: 'el-date-picker',
      prop: 'dateRange',
      placeholder: '请选择时间范围',
      valueFormat: 'yyyy-MM-dd',
      type: 'daterange',
      rangeSeparator: '至',
      startPlaceholder: '开始桩号',
      endPlaceholder: '结束桩号',
      size: '3em',
    },
    {
      labelWidth: 65,
      tag: 'el-select',
      prop: 'elselect',
      placeholder: '请选择设备类型',
      type: 'elselect',
      size: '3em'
    },
    {
      labelWidth: 65,
      tag: 'el-select',
      prop: 'elselect',
      placeholder: '请选择健康等级',
      type: 'elselect',
      size: '3em'
    },

  ] ,
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '设备名称',
      prop: 'param1'
    },
    {
      label: '设备类型',
      prop: 'param2',
    },
    {
      label: '所在位置',
      prop: 'param3'
    },
    {
      label: '故障',
      prop: 'param4'
    },
    {
      label: '在线',
      prop: 'param5'
    },
    {
      label: '报警',
      prop: 'param6'
    },
    {
      label: '健康评分',
      prop: 'param7'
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
  ] ,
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
  totalDeviceOptions:{
    tooltip: {
      trigger: 'item',
      axisPointer: {
      type: "cross",
    },
    triggerOn: "mousemove",
    confine: false,
    position: function (point) {
      // 自定义 tooltip 的位置
      return { top: point[1], left: point[0] };
    }
    },
    legend: {
      bottom: '1%',
      itemGap: 0,
      align: 'left',
      width: '400',
    },
    series: [
      {
        type: 'pie',
        radius: ['0%','67%'],
        center:['50%','45%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 2,
          borderColor: '#fff',
          borderWidth: 2,
          color: function (params: any) {
            //自定义颜色
            const colorList = ['#FF0000', '#0000FF', '#FFFF00','#008800','#00FFFF'];
            return colorList[params.dataIndex];
          }
        },
        label: {
          show: true,
          position: 'outside',
          formatter: '{b}:{d}%' // 显示百分比
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 40,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: true,
            length: 10,
            length2: 10,
            lineStyle: {
                width: 1
          }
        },
        data: [
          { value: 30, name: '风机' },
          { value: 30, name: '摄像头' },
          { value: 17, name: '照明设备' },
          { value: 8, name: '水泵' },
          { value: 13, name: '可变情报板' },
        ]
      }
    ]
  },
  faultDeviceOptions:{
    tooltip: {
      trigger: 'item',
      axisPointer: {
      type: "cross",
    },
    triggerOn: "mousemove",
    confine: false,
    position: function (point) {
      // 自定义 tooltip 的位置
      return { top: point[1], left: point[0] };
    }
    },
    legend: {
      bottom: '1%',
      itemGap: 15,
      align: 'auto',
    },
    series: [
      {
        type: 'pie',
        radius: ['0%','67%'],
        center:['50%','45%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 2,
          borderColor: '#fff',
          borderWidth: 2,
          color: function (params: any) {
            //自定义颜色
            const colorList = ["green","red"];
            return colorList[params.dataIndex];
          }
        },
        label: {
          show: true,
          position: 'outside',
          formatter: '{b}:{d}%' // 显示百分比
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 40,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: true,
            length: 10,
            length2: 10,
            lineStyle: {
                width: 1
          }
        },
        data: [
          { value: 50.36, name: '故障' },
          { value: 49.54, name: '正常' },
        ]
      }
    ]
  },
  offlineDeviceOptions:{
    tooltip: {
      trigger: 'item',
      axisPointer: {
      type: "cross",
    },
    triggerOn: "mousemove",
    confine: false,
    position: function (point) {
      // 自定义 tooltip 的位置
      return { top: point[1], left: point[0] };
    }
    },
    legend: {
      bottom: '1%',
      itemGap: 15,
      align: 'auto',
    },
    series: [
      {
        type: 'pie',
        radius: ['0%','67%'],
        center:['50%','45%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 2,
          borderColor: '#fff',
          borderWidth: 2,
          color: function (params: any) {
            //自定义颜色
            const colorList = ["green","red"];
            return colorList[params.dataIndex];
          }
        },
        label: {
          show: true,
          position: 'outside',
          formatter: '{b}:{d}%' // 显示百分比
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 40,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: true,
            length: 10,
            length2: 10,
            lineStyle: {
                width: 1
          }
        },
        data: [
          { value: 50.36, name: '离线' },
          { value: 49.54, name: '在线' },
        ]
      }
    ]
  },
  alarmDeviceOptions:{
    tooltip: {
      trigger: 'item',
      axisPointer: {
      type: "cross",
    },
    triggerOn: "mousemove",
    confine: false,
    position: function (point) {
      // 自定义 tooltip 的位置
      return { top: point[1], left: point[0] };
    }
    },
    legend: {
      bottom: '1%',
      itemGap: 15,
      align: 'auto',
    },
    series: [
      {
        type: 'pie',
        radius: ['0%','67%'],
        center:['50%','45%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 2,
          borderColor: '#fff',
          borderWidth: 2,
          color: function (params: any) {
            //自定义颜色
            const colorList = ["green","red"];
            return colorList[params.dataIndex];
          }
        },
        label: {
          show: true,
          position: 'outside',
          formatter: '{b}:{d}%' // 显示百分比
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 40,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: true,
            length: 10,
            length2: 10,
            lineStyle: {
                width: 1
          }
        },
        data: [
          { value: 50.36, name: '有警报' },
          { value: 49.54, name: '无警报' },
        ]
      }
    ]
  },
})

const {queryParams, searchConfig, columns, loading, total, pageSizes, totalDeviceOptions, faultDeviceOptions, offlineDeviceOptions, alarmDeviceOptions} = toRefs(state);

const testData =[
  {
    param1:'风机01',
    param2:'轴流风机',
    param3:'上行K12+300',
    param4:'否',
    param5:'是',
    param6:'否',
    param7:'90（高健康水平）'
  },
  {
    param1:'风机01',
    param2:'轴流风机',
    param3:'上行K12+300',
    param4:'否',
    param5:'是',
    param6:'否',
    param7:'90（高健康水平）'
  },
  {
    param1:'风机01',
    param2:'轴流风机',
    param3:'上行K12+300',
    param4:'否',
    param5:'是',
    param6:'否',
    param7:'90（高健康水平）'
  },
  {
    param1:'风机01',
    param2:'轴流风机',
    param3:'上行K12+300',
    param4:'否',
    param5:'是',
    param6:'否',
    param7:'90（高健康水平）'
  },
  {
    param1:'风机01',
    param2:'轴流风机',
    param3:'上行K12+300',
    param4:'否',
    param5:'是',
    param6:'否',
    param7:'90（高健康水平）'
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
  getEvaluationList();
}

function queryWeek(){}

function queryMonth(){}

function navigateToDetailPage(){
  router.push('/deviceState/deviceDetail');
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
    <MyCard title="状态跟踪" class="title-container"></MyCard>
    <MyCard class="statistic-container">
      <div style="display:flex; justify-content: space-around; font-size:12px;color:#8C8C8C;">
        <div style="flex: 1;height: 120px;display:flex;align-items:center;justify-content:center;">
          <div style="text-align:center">
            <div>设备总计</div>
            <div style="font-size:20px;color:#4F7AFF">1000台</div>
          </div>
        </div>
        <div style="flex: 1;height: 120px;display:flex;align-items:center;justify-content:center;">
          <div style="text-align:center">
            <div>故障设备</div>
            <div style="font-size:20px;color:#FFA100">20台</div>
          </div>
        </div>
        <div style="flex: 1;height: 120px;display:flex;align-items:center;justify-content:center;">
          <div style="text-align:center">
            <div>离线设备</div>
            <div style="font-size:20px;color:#262626">35台</div>
          </div>
        </div>
        <div style="flex: 1;height: 120px;display:flex;align-items:center;justify-content:center;">
          <div style="text-align:center">
            <div>运行报警设备</div>
            <div style="font-size:20px;color:#FF3338">35台</div>
          </div>
        </div>
      </div>
    </MyCard>

    <MyCard class="statisticChart-container">
      <div class="container" >
        <div>
          <pie-chart :id="'totalDevice'" :height="'240px;'" :width="'240px;'" :options="totalDeviceOptions"></pie-chart>
        </div>
        <div>
          <pie-chart :id="'faultDevice'" :height="'240px;'" :width="'240px;'" :options="faultDeviceOptions"></pie-chart>
        </div>
        <div>
          <pie-chart :id="'offlineDevice'" :height="'240px;'" :width="'240px;'" :options="offlineDeviceOptions"></pie-chart>
        </div>
        <div>
          <pie-chart :id="'alarmDevice'" :height="'240px;'" :width="'240px;'" :options="alarmDeviceOptions"></pie-chart>
        </div>
      </div>
    </MyCard>
    <MyCard class="state-container">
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
  .title-container{
    height: 50px;
    :deep(.el-card__body){
      display: flex;
      justify-content: space-between;
      padding: 8px 30px 0px 30px !important;
      height: 100%;
    }
    :deep(.table){
      margin-top: 8px;
    }

  }

  .statistic-container{
    margin-top: 20px;
    :deep(.el-card__body){
      padding: 0 !important;
      .table{
        display:none;
      }
    }
  }

  .statisticChart-container{
    margin-top: 20px;
    :deep(.mxCard){
      background: linear-gradient(180deg, #f2f4f5, #ebeef5)!important;
    }

    :deep(.el-card__body){
      padding: 0 !important;
      .table{
        display:none;
      }
    }

    .container{
      display: flex;
      justify-content: space-around;

      & div{
        flex: 1;
        height:240px;
        border: var(--el-card-border-color) solid 1px;
        box-shadow:var(--el-box-shadow-light);
        border-radius: 8px;
        background-color: #fff;
        margin-right:10px;
      }
      & div:last-child{
        margin-right:0;
      }
    }
  }

  .state-container{
    margin-top: 20px;
    :deep(.el-card__body){
      .table{
        display:none;
      }
    }
  }

}

</style>
