<template>
  <div class="app-container">
    <MyCard title="道路养护特征分析" class="alarm-container">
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
    <div class="midTop-container mt10">
          <div class="midTop-left">
              <div class="midTop-left-top">
                <CardTitle :title="'交通态势'"/>
                 <LineChart 
                    :x-axis-data="xAxisData"
                    :series-data="seriesData"
                    series-name="养护工单数"  
                    y-axis-name="养护工单数"  
                    :x-axis-label-rotate="45" 
                    :data-zoom-threshold="6"  
                    height='270px'
                  />
                  <!-- <div>
                      <pie-chart :id="'trend'" :height="'246px'" :width="'100%'" :options="doubleLineOptions"></pie-chart>
                  </div> -->
              </div>
              <div class="midTop-left-bottom">
                  <CardTitle :title="'车辆类型占比'"/>
                  <!-- <div class="content">
                      <RatioChart :ratioDataList="ratioDataList" itemHeight="5vh" :dataList="eventDataList"></RatioChart>
                  </div> -->
              </div>
          </div>
          <div class="midTop-right">
              <CardTitle :title="'拥堵空间分布'"/>
              <!-- <div class="content">
                  <AMap mapId="hMap"></AMap>
              </div> -->
          </div>
      </div>
    <div class="midTop-container mt10">
      <div class="midTop-left">
          <div class="midTop-left-top">
            <CardTitle :title="'作业类型占比'"/>
            <PieChart
              id="TypeProportion1"
              height="100%"
              width="100%"
              :data="typeProportionData"
              :colors="['#FF0000', '#0000FF', '#FFFF00', '#008800', '#00FFFF']"
              :legend-max-items="5"
              :show-legend="true"
            />
          </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import {getCurrentInstance, h, reactive, toRefs} from "vue";
import {FormConfig, paginationObject, TaskQueryParam} from "@/types";
// import ChartBar from "@/views/dashboard/components/Chart/ChartBar.vue";
import ChartBar from "@/views/dashboard/components/AnalyzeAndJudgeChart/ChartBar.vue";
import PieChart from "@/views/dashboard/components/AnalyzeAndJudgeChart/PieChart.vue";
import LineChart from "@/views/dashboard/components/AnalyzeAndJudgeChart/LineChart.vue";
import router from "@/router";
const { proxy }:any = getCurrentInstance();
import moment from "moment";
const date=ref('')
const quick=()=>{
  console.log(date.value);
  init()
}
const xAxisData = ref(["2024-01", "2024-3", "2024-5", "2024-7", "2024-9", "2024-11"])
const seriesData = ref([2, 5, 3, 2, 11, 8])
const init=async()=>{
  console.log(date.value);
  typeProportionData.value=[
  { value: 31, name: '施工作业' },
  { value: 30, name: '单车事故' },
  { value: 17, name: '抛洒物' },
  { value: 82, name: '事件类型' },
  { value: 13, name: '事件类型2' },
]
xAxisData.value =[
  "2024-01", "2024-02", "2024-03", "2024-04", 
  "2024-05", "2024-06", "2024-07", "2024-08", 
  "2024-09", "2024-10", "2024-11", "2024-12"
]
 seriesData.value=[28, 32, 5, 45, 39, 42, 26, 31, 11, 15, 8, 12]
}
const chartDataMaintenance = ref<any[]>([
  {label: '设备类型01', value: 61},
  {label: '设备类型02', value: 493},
  {label: '设备类型03', value: 517},
  {label: '设备类型04', value: 1071},
  {label: '设备类型05', value: 571},
  {label: '设备类型06', value: 989},
  {label: '设备类型07', value: 496},
  {label: '设备类型08', value: 61}
])
const chartDataSupplier = ref<any[]>([
  {label: '供应商01', value: 61},
  {label: '供应商02', value: 493},
  {label: '供应商03', value: 517},
  {label: '供应商04', value: 1071},
  {label: '供应商05', value: 571},
  {label: '供应商06', value: 989},
  {label: '供应商07', value: 496},
  {label: '供应商08', value: 61}
])
const typeProportionData = ref([
  { value: 31, name: '施工作业' },
  { value: 30, name: '单车事故' },
  { value: 17, name: '抛洒物' },
  { value: 8, name: '事件类型1' },
  { value: 13, name: '事件类型2' },
]);
const chartSeries = ref([
  {
    name: '能耗趋势',
    data: [
      { x: "2024-1", y: 2.8 },
      { x: "2024-3", y: 5 },
      { x: "2024-5", y: 3.9 },
      { x: "2024-7", y: 2.6 },
      { x: "2024-9", y: 1.1 },
      { x: "2024-11", y: 0.8 }
    ],
  }
]);
// const chartSeries = ref([
//   {
//     name: '产品B',
//     color: '#67C23A',
//     lineWidth: 3,
//     isSmooth: true,
//     data: [
//       { x: '1月', y: 80 },
//       { x: '2月', y: 150 },
//       { x: '3月', y: 220 },
//       { x: '4月', y: 280 },
//       { x: '5月', y: 320 },
//       { x: '6月', y: 380 }
//     ]
//   },
// ]);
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
  .midTop-container {
    height: 728px;
    display: flex;
    flex-direction: row;
    .midTop-left {
        width: 560px;
        height: 100%;
        margin-right: 20px;
        .midTop-left-top {
            width: 100%;
            height: 305px;
            margin-bottom: 20px;
            padding: 16px 20px;
            box-sizing: border-box;
            background-color: #fff;
        }
        .midTop-left-bottom {
            width: 100%;
            height: 403px;
            padding: 16px 20px;
            box-sizing: border-box;
            background-color: #fff;
            .content {
                height: 304px;
                position: relative;
                margin-top: 10px;
            }
        }
    }
    .midTop-right {
        flex: 1;
        height: 100%;
        background-color: #fff;
        padding: 16px 20px;
        box-sizing: border-box;
        .content {
            width: 100%;
            height: 656px;
            margin-top: 16px;
            position: relative;
        }
    }


  }
}
.ml10{
  margin-left: 10px;
}
.mt10{
  margin-top: 10px;
}
.chart-container {
  pointer-events: auto !important;
  z-index: 10 !important;
}
</style>
