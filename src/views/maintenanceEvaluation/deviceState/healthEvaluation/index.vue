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
                <CardTitle :title="'路网指标趋势'"/>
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
              <CardTitle :title="'空间分布'"/>
              <div style="height: 100%;">
                <button @click="addProjectLineLayer">11</button>
                <!-- <AMap name='养护工单数' unit=''></AMap> -->
                <div id="bdMap"></div>
                <!-- <AMap :line-data="lineData"
  :center="[113.8948, 22.5284]"
  :zoom="13"
  height="356px"
  @lineClick="handleLineClick"></AMap> -->
              </div>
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
import AMap from "@/views/dashboard/components/BDMap/AMap.vue";
import useBaiduMap from '@/views/project/visualizedOperationScreen/components/useBaiduMap'
import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineData';

import router from "@/router";
const { proxy }:any = getCurrentInstance();
import moment from "moment";
import { getProjectMileagePath } from '@/views/project/visualizedOperationScreen/hook/cacheApiData';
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
const originalData=[
  { start: [113.88863363157456,22.51978349800509], end: [113.88955186935148,22.520367756232996] },
  { start: [113.88955186935148,22.520367756232996], end: [113.89076930958784,22.521390913801103] },
  { start: [113.89076930958784,22.521390913801103], end: [113.89188257831434,22.52265089897182] },
  { start: [113.89188257831434,22.52265089897182], end: [113.89316239715293,22.52448922662851] },
  { start: [113.89316239715293,22.52448922662851], end: [113.89401117409422,22.526070143980686] },
  { start: [113.89401117409422,22.526070143980686], end: [113.89440097516629,22.526919741736926] },
  { start: [113.89440097516629,22.526919741736926], end: [113.894748732737,22.52753279753012] },
  { start: [113.894748732737,22.52753279753012], end: [113.89481843787257,22.528382402518854] },
  { start: [113.89481843787257,22.528382402518854], end: [113.89487429595438,22.530193648359027] },
  { start: [113.89487429595438,22.530193648359027], end: [113.89487452093118,22.533746432606463] },
  { start: [113.89487452093118,22.533746432606463], end: [113.89474236857251,22.53713212608681] },
  { start: [113.89474236857251,22.53713212608681], end: [113.89492329409022,22.5380028943133] },
  { start: [113.89492329409022,22.5380028943133], end: [113.90001686468285,22.54247317320703] },
  { start: [113.90001686468285,22.54247317320703], end: [113.90123458114758,22.543441371907267] },
  { start: [113.90123458114758,22.543441371907267], end: [113.90232751437142,22.544402522932522] },
]
const lineData = ref(originalData.map((segment, index) => ({
  id: `line-${index}`,
  path: [segment.start, segment.end],
  alertLevel: Math.floor(Math.random() * 4) + 1,
  name: `路段 ${index + 1}`
})));
const handleLineClick=async ()=>{
  console.log('点击了线路');
}
const bdMapCenter = { lng: 111.388205, lat: 22.248484 };
const bdMap = ref<any>(null);
const mapBaiduMethods = useBaiduMap('bdMap',{
  center: { lng: 111.388205, lat: 22.248484 },
  autoInit:true
})
const addProjectLineLayer = async () => {
  const result = await getProjectMileagePath(app.projectId)
  if(result && result[0]) {
    let projectData = result[0]
    // 具体绘制方法
    console.log(handleBDLineData([projectData], '整个阳信高速线路绘制'));
    let obj=handleBDLineData([projectData], '整个阳信高速线路绘制')
    mapBaiduMethods.addPolyline(obj.data,obj.key)
  }

  // const api = await proxy.$api();
  // api.api.trafficStructureRest.getProjectMileagePath.request({projectId: 1}).then((res: any) => {
  //   // 处理数据
  //   if(res.success && res.result[0]) {
  //     let projectData = res.result[0]
  //     // 具体绘制方法
  //     console.log(handleBDLineData([projectData], '整个阳信高速线路绘制'));
  //     let obj=handleBDLineData([projectData], '整个阳信高速线路绘制')
  //      mapBaiduMethods.addPolyline(obj.data,obj.key)
  //   }
  // })
}
onMounted(() => {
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
#bdMap {
  width: 100%;
  height: 100%;
  overflow: hidden;
  margin: 0 auto;
  padding: 0;
  z-index: 0;
}
</style>
