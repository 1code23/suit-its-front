<script setup lang="ts">
import {getCurrentInstance, h, reactive, ref, toRefs} from "vue";
import {FormConfig, paginationObject, TaskQueryParam} from "@/types";
import {TableColumnCtx} from "@suit/components-front/packages/Table/src/types";
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import router from "@/router";
import BMap from "@/components/positionSelect/BMap.vue";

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
  } as any,
  searchConfig:[
    {
      labelWidth: 65,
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
  trendOptions:{
    backgroundColor: "transparent",
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      top: '10%',
      left: '2%',
      right: '2%',
      bottom: '8%',
      containLabel: true
    },
    legend: {
      show: false,
      right: "50%",
      bottom: '0',
      itemWidth: 7, // 设置宽度
      itemHeight: 7, // 设置高度
      itemGap: 15, // 设置间距
      textStyle: { //图例文字的样式
        color: "#262626",
        fontSize: 12
      },
      data: [{
        name: '能耗趋势',
        icon: 'circle',
      }]
    },
    xAxis: {
      boundaryGap: true,
      data: ["2024-1", "2024-3", "2024-5", "2024-7", "2024-9", "2024-11"],
      axisLine: {
        lineStyle: {
          color: "#262626",
          type:'solid'
        }
      },
      axisTick: {
        show: true
      },
      axisLabel: {
        color: '#262626'
      }
    },
    yAxis: [{
      name: '',
      type: "value",
      inverse: false,
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(0, 0, 0, 0.1)',
          type: 'solid'
        }
      },
      axisLabel: {
        formatter: "{value}",
        textStyle: {
          color: '#262626',
          fontSize: 12
        }
      },
      axisTick: {
        show: false
      },
      minInterval: 1,
    }],
    series: {
      name: "能耗趋势",
      type: "line",
      symbol: 'circle', //设定为实心点
      showAllSymbol: true,
      symbolSize: 7,
      smooth: false,
      areaStyle:{
        color: '#DBE4FF'
      },
      itemStyle: {
        normal: {
          color: 'rgba(0, 134, 255, 1)',
          lineStyle: { //线的颜色
            color: 'rgba(31, 134, 255, 1)',
            width: 1
          },
          shadowColor: 'rgba(31, 134, 255, 1)',
          shadowBlur: 0,
        }
      },
      data: [2.8, 5, 3.9, 2.6, 1.1, 0.8]
    }
  },
  percentageOptions:{
    title: {
      text: '',
      textAlign:'center',
      left: '35%',
      top: '42%',
      textStyle: {
        color: 'rgba(38,38,38, 1)',
        fontSize: 14,
        fontWeight:'normal'
      },
      subtext: '',
      subtextStyle: {
        color: 'rgba(38,38,38, 1)',
        fontSize: 14
      }
    },
    color: ['#FF0000', '#0000FF', '#FFFF00','#008800','#00FFFF'],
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
      bottom: 'center',
      right: '5%',
      itemGap: 20,
      orient: 'vertial',
    },
    series: [
      {
        type: 'pie',
        radius: ['60%', '80%'],
        center:['35%','50%'],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: 'outside',
          formatter: '{b}:{d}%' // 显示百分比
        },
        labelLine: {
          normal: {
                length: 10,
                length2: 10,
                lineStyle: {
                    width: 1
                }}
        },
        selectedMode: 'single',
        selectedOffset: 5,
        itemStyle: {
          borderColor: '#ffffff',
          borderWidth: 3,
        },
        data: [
          { name: '通风系统', value: 12},
          { name: '照明系统', value: 12},
          { name: '监控系统', value: 17},
          { name: '收费系统', value: 25},
          { name: '通信系统', value: 32},
        ]
      }
    ]
  },
  distributionOptions:{
    backgroundColor: '#fff',
    color: '#4f7aff',
    grid: {
      top: '10%',
      left: '2%',
      right: '2%',
      bottom: '8%',
      containLabel: true
    },
    tooltip: {
      show: "true",
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    yAxis: {
      type: 'value',

      axisTick: {
        show: false
      },
      axisLine: {
        show: false,
        lineStyle: {
          color: '#ccc',
        }
      },
      axisLabel: {
        show: true,
        color: "#262626",
        fontSize: 12
      },
      splitLine: {
        show: true,
        lineStyle: {
          width: 0.5
        }
      },
    },
    xAxis: [{
      axisTick: {
        show: true
      },
      type: 'category',
      axisLine: {
        show: true
      },
      axisLabel: {
        show: true,
        color: '#262626',
        interval: 0,
        fontSize: 12
      },
      data: ['4:00', '8:00', '12:00', '16:00', '20:00', '24:00'],
    }],
    series: [{
      name: '能耗分布',
      type: 'bar',
      barWidth: 15,
      label: {
        normal: {
          show: false,
          position: 'right',
          textStyle: {
            color: "#ccc",
            fontSize: 14
          }
        }
      },
      itemStyle: {
        borderRadius: [10, 10, 10, 10],
      },
      data: [2, 4.2, 4.2, 1.9, 0.4, 0.9]
    }]
  }
})

const {queryParams, searchConfig, columns, loading, total, pageSizes, alarmRank, trendOptions, percentageOptions, distributionOptions} = toRefs(state);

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
    <MyCard title="运行耗能分析" class="alarm-container">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="getSearchData" @reset="resetSearch" class="roadEvaluationSearch"></search-bar>
    </MyCard>
    <div class="statistics-contianer">
      <MyCard title="能耗趋势" style="height: 444px; width: calc(50% - 10px);">
        <pie-chart :id="'trend'" :height="'380px'" :width="'100%'" :options="trendOptions"></pie-chart>
      </MyCard>

      <MyCard title="能耗分项占比" style="height: 444px; width: calc(50% - 10px)">
        <pie-chart :id="'percentage'" :height="'380px'" :width="'100%'" :options="percentageOptions"></pie-chart>
      </MyCard>
    </div>

    <div class="statistics-contianer">
      <MyCard title="能耗时段分布" style="height: 444px; width: calc(50% - 10px);">
        <pie-chart :id="'distribution'" :height="'380px'" :width="'100%'" :options="distributionOptions"></pie-chart>
      </MyCard>

      <MyCard title="能耗空间分布" style="height: 444px; width: calc(50% - 10px)">
        <div style="height: 360px;">
          <AMap></AMap>
        </div>
      </MyCard>
    </div>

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
          font-weight:100 !important;
          font-size: 14px!important;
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
