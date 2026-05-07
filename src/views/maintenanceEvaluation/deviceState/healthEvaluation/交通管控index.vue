<template>
  <div class="app-container">
    <MyCard title="交通管控特征分析" class="alarm-container">
      <div>
        <el-date-picker
          v-model="date"
          type="monthrange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          @change="init"
        />
        <el-button type="primary" @click="quick" class="ml10">近一年</el-button>
      </div>
    </MyCard>
    <div class="statistics-contianer">
      <MyCard title="" style="height: 392px; width: calc(50% - 10px);">
        <CardTitle title="信息发布源特征"/>
        <div style="display: flex;justify-content: space-between;width:100%">
          <PieChart
            id="intelligenceBoard"
            height="340px"
            width="47%"
            :data="intelligenceBoardData"
            :colors="['#FF0000', '#0000FF', '#FFFF00', '#008800', '#00FFFF']"
            :show-legend="true"
          />
          <PieChart
            id="threeParties"
            height="340px"
            width="47%"
            :data="threePartiesData"
            :colors="['#FF0000', '#0000FF', '#FFFF00', '#008800', '#00FFFF','#222222','#999999','#ff0000']"
            :show-legend="true"
          />
        <!-- <pie-chart id="intelligenceBoard" height="340px" width="47%" :options="intelligenceBoardOptions"></pie-chart> -->
        <!-- <pie-chart id="threeParties" height="340px" width="47%" :options="threePartiesOptions"></pie-chart> -->
        </div>
      </MyCard>

      <MyCard title="" style="height: 392px; width: calc(50% - 10px)">
        <CardTitle title="路段分布"/>
        <ChartBar height="350px" id="roadChartBar" :chartTitle="''" seriesName='路段' v-model:chartData="chartData" yAxisName="管控次数" :isShowSort="true"></ChartBar>
      </MyCard>
    </div>
    <div class="statistics-contianer">
      <MyCard title="" style="height: 390px; width: calc(50% - 10px);">
        <CardTitle title="发布原因占比"/>
        <div style="display: flex;justify-content: space-between">
        <div style="width:100%;height:350px;">
          <RatioLableChart :ratioDataList="ratioDataList" :dataList="eventDataList" contentHeight='100%' itemHeight='20%'></RatioLableChart>
        </div>
        </div>
      </MyCard>

      <MyCard title="" style="height: 390px; width: calc(50% - 10px)">
        <CardTitle title="时段分布"/>
        <ChartBar height="95%" id="timeChartBar" seriesName='时段分布' :chartTitle="''" v-model:chartData="timeData" yAxisName="管控次数" :showLegend="true"></ChartBar>
      </MyCard>
    </div>
  </div>
</template>
<script setup lang="ts">
import {getCurrentInstance, h, reactive, toRefs} from "vue";
import {FormConfig, paginationObject, TaskQueryParam} from "@/types";
// import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
// import ChartBar from "@/views/dashboard/components/Chart/ChartBar.vue";
// import RatioLableChart from "@/views/dashboard/components/Chart/RatioLableChart.vue";
import ChartBar from "@/views/dashboard/components/AnalyzeAndJudgeChart/ChartBar.vue";
import PieChart from "@/views/dashboard/components/AnalyzeAndJudgeChart/PieChart.vue";
import RatioLableChart from "@/views/dashboard/components/AnalyzeAndJudgeChart/RatioLableChart.vue";
import router from "@/router";
const { proxy }:any = getCurrentInstance();
import moment from "moment";
const date=ref('')
const quick=()=>{
  console.log(date.value);
  init()
}
const init=async()=>{
  intelligenceBoardData.value=[ { value: 31, name: '施工作业' },
    { value: 30, name: '单车事故' },
    { value: 17, name: '抛洒物' },
    { value: 8, name: '事件类型1' },
    { value: 13, name: '事件类型2' },]
  threePartiesData.value=[ { value: 31, name: '施工作业' },
    { value: 30, name: '单车事故' },
    { value: 17, name: '抛洒物' },
    { value: 8, name: '事件类型1' },
    ]
  console.log(intelligenceBoardData.value,threePartiesData.value);
}
const intelligenceBoardData=ref([ { value: 30, name: '施工作业' },
          { value: 30, name: '单车事故' },
          { value: 17, name: '抛洒物' },
          { value: 8, name: '事件类型1' },
          { value: 13, name: '事件类型2' },])
const intelligenceBoardOptions=ref({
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
    // legend: {
    //   bottom: '1%',
    //   itemGap: 0,
    //   align: 'left',
    //   width: '400',
    // },
    legend: {
      type: 'scroll', // 关键：设置为滚动模式
      bottom: '1%',
      itemGap: 15, // 增加图例项间距
      align: 'left',
      page: {
        show: true, // 显示分页按钮
        current: 1, // 当前页码
        pageIconColor: '#666', // 分页图标颜色
        pageIconInactiveColor: '#ccc', // 非激活状态颜色
        itemCount: 5, // 每页显示5个图例项（根据数据量调整）
        onPageChange: (page: number) => {
          console.log('图例分页切换至第', page, '页');
        }
      },
      // 自动计算图例宽度（避免固定宽度导致分页按钮被遮挡）
      width: 'auto',
    },
    series: [
      {
        type: 'pie',
        radius: ['40%','55%'],
        center:['50%','50%'],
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
        data: intelligenceBoardData
      }
    ]
})
const threePartiesData=ref([ { value: 31, name: '施工作业' },
          { value: 30, name: '单车事故' },
          { value: 17, name: '抛洒物' },
          { value: 8, name: '事件类型1' },
          { value: 13, name: '事件类型2' },
          { value: 13, name: '事件类型3' },
          { value: 13, name: '事件类型4' },
          { value: 13, name: '事件类型5' },
          ])
const threePartiesOptions=ref({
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
    // legend: {
    //   bottom: '1%',
    //   itemGap: 0,
    //   align: 'left',
    //   width: '400',
    // },
    legend: {
      type: 'scroll', // 关键：设置为滚动模式
      bottom: '1%',
      itemGap: 15, // 增加图例项间距
      align: 'left',
      page: {
        show: true, // 显示分页按钮
        current: 1, // 当前页码
        pageIconColor: '#666', // 分页图标颜色
        pageIconInactiveColor: '#ccc', // 非激活状态颜色
        itemCount: 5, // 每页显示5个图例项（根据数据量调整）
        onPageChange: (page: number) => {
          console.log('图例分页切换至第', page, '页');
        }
      },
      // 自动计算图例宽度（避免固定宽度导致分页按钮被遮挡）
      width: 'auto',
    },
    series: [
      {
        type: 'pie',
        radius: ['40%','55%'],
        center:['50%','50%'],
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
        data: threePartiesData
      }
    ]
})
const chartData = ref<any[]>([
  {label: '路段01', value: 61},
  {label: '路段02', value: 493},
  {label: '路段03', value: 517},
  {label: '路段04', value: 1071},
  {label: '路段05', value: 571},
  {label: '路段06', value: 989},
  {label: '路段07', value: 496},
  {label: '路段08', value: 61}
])
const timeData = ref<any[]>([
  {label: '00:00-01:00', value: 61},
  {label: '02:00-03:00', value: 493},
  {label: '03:00-04:00', value: 517},
  {label: '04:00-05:00', value: 1071},
  {label: '05:00-06:00', value: 571},
  {label: '06:00-07:00', value: 989},
  {label: '07:00-08:00', value: 496},
  {label: '08:00-09:00', value: 61},
  {label: '09:00-010:00', value: 61}
])
const ratioDataList = [
  {
    title: '养护作业',
    titleIcon: 'icon-a-zu267101',
    name: '报警次数',
    value: 95,
    unit: '起',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '突发事件',
    titleIcon: 'icon-a-lujing20368',
    name: '报警次数',
    value: 95,
    unit: '起',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '常态管控',
    titleIcon: 'icon-a-zu26655',
    name: '报警次数',
    value: 95,
    unit: '起',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '恶劣天气',
    titleIcon: 'icon-a-zu26656',
    name: '报警次数',
    value: 95,
    unit: '起',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '大交通流',
    titleIcon: 'icon-a-zu26656',
    name: '报警次数',
    value: 95,
    unit: '起',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  },
  {
    title: '监测报警',
    titleIcon: 'icon-a-zu26656',
    name: '报警次数',
    value: 95,
    unit: '起',
    ratioL: [{name: '占比', value: 20}],
    ratioList: [{name: '环比', value: -10}, {name: '同比', value: -10}]
  }
]as any[]

const eventDataList = ratioDataList.map(item => {
  return {
    name: item.title,
    value: item.value
  }
})
</script>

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
}
.ml10{
  margin-left: 10px;
}
</style>
