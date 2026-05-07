<!-- 交通运行 -->
<template>
  <div class="TrafficOperation app-container">
    <HeaderTop ref="redHeaderTop" title="交通运行安全分析" @handleSubmit="handleSearch"></HeaderTop>
    <div class='body-con'>
      <el-row>
        <el-col :span="24">
          <BoxCon title="指标概览" height="141px">
            <template #content>
              <div class="card-overview">
                <div v-for="(item,index) in overviewList" :key="index" style="width:244px;display: inline-block;">
                  <!-- <OverviewCard :detail="item"></OverviewCard> -->
                   <CardCon :detail="item"></CardCon>
                </div>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="路段分布" height="212px">
            <template #content>
              <div style="height: 160px;">
                <PieChart v-if="optionsOne.series[0].data.length" id="one" width="100%" height="100%" :options="optionsOne"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
          <BoxCon title="天气影响分析" height="212px" style="margin-top: 20px;">
            <template #content>
              <div style="height: 160px;">
                <PieChart v-if="optionsTwo.series[0].data.length" id="two" width="100%" height="100%" :options="optionsTwo"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="涉事车辆数空间分布" height="444px" >
            <template #content>
              <div class="mapCon">
                <!-- <AMap mapId="mapIdCon"/> -->
                <SpaceAmap mapId='TrafficOperation' ref='spaceMapRef' name='事件数量' unit=''></SpaceAmap>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="事件类型占比" height="420px" >
            <template #content>
              <PieEcharts width="250px" height="250px" :dataList="pieList" subtext="事件类型"/>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="时段分布" height="420px" >
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsThree.series[0].data.length"  id="three" width="100%" height="100%" :options="optionsThree"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import HeaderTop from '@/views/project/AnalysisAndJudgment/Components/SafetyOperationAnalysis/HeaderTop/index.vue'
import BoxCon from '@/views/project/AnalysisAndJudgment/Components/BoxCon/index.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'
import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'

import CardCon from '@/views/project/AnalysisAndJudgment/Components/SafetyOperationAnalysis/CardCon/index.vue'
import SpaceAmap from '@/views/project/AnalysisAndJudgment/Components/spaceAmap.vue'
// import {useSetLine} from '@/views/project/AnalysisAndJudgment/HistoricalDataAnalysis/useSetLine.ts'
import {useSetLine} from '@/views/project/AnalysisAndJudgment/Components/processingGranientLineData.ts'

import * as echarts from 'echarts';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
const {getOptionsBar} = useEcharts()
import {getRandomColor} from '@/utils'

const { proxy }:any = getCurrentInstance();

import useStore from '@/store';
const { app } = useStore();

const spaceMapRef = ref()//地图ref
const {getRoadData} = useSetLine({spaceMapRef})

const queryParams:any = ref({})//顶部查询
const redHeaderTop = ref()

// 指标概览
const overviewList = ref([
  {
    name:'事件数量',
    number:0,
    unit:"起",
    // ringNum:1,//环比
    // sameNum:-10,//同比
    color:'blue'
  },
  {
    name:'亡人事故数',
    number:0,
    unit:"起",
    // ringNum:0,//环比
    // sameNum:0,//同比
    color:'yellow'
  },
  {
    name:'单多车事故数',
    number:0,
    unit:"起",
    // ringNum:0,//环比
    // sameNum:1,//同比
    color:'green'
  }, {
    name:'受伤人数',
    number:0,
    unit:"人",
    // ringNum:0,//环比
    // sameNum:1,//同比
    color:'lightYellow'
  }, {
    name:'死亡人数',
    number:0,
    unit:"人",
    // ringNum:0,//环比
    // sameNum:1,//同比
    color:'purple'
  }
])

// 事件类型
const pieList:any = ref([])
// 第一个柱状图 路段分布
const optionsOne = computed(()=>{
 return getOptionsBar({xData:[],data:[],name:'应急事件数(个)',type:'bar',barWidth:'20px',gridOptions:{height:'70%',top:'20%',left:'30px'}})
})
// 第二个柱状体 天气影响分析
const optionsTwo = computed(()=>{
  const seriesOptions = {
    itemStyle: {
      opacity: 0.8,
      borderRadius: [5, 5, 0, 0], // 顶部圆角
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: 'rgba(79, 122, 255, 1)'
        },
        {
          offset: 1,
          color: 'rgba(79, 122, 255, 0.4)'
        }
      ])
    }
  }
 return getOptionsBar({xData:[
        // '晴天','阴天','雨天','大雾'
      ],name:'事件数量',type:'bar',barWidth:'20px',seriesOptions,gridOptions:{height:'70%',top:'20%'}})
})
// 第三个柱状体 时段分布
const optionsThree = computed(()=>{
  return getOptionsBar({xData:[],data:[],name:'事件数量',color:'#4F7AFF',type:'bar',barWidth:'26px'})
})
// 查询搜索
function handleSearch(value:any){
  queryParams.value = value
  init()
}
async function datawayTransferApi({groupType,orderBy,name,path,array=true}:{groupType?:string,orderBy:string,name:string,path:string,array?:boolean}){

  const {startDate,endDate} = queryParams.value
  const params = {
    array,
    method: "post",
    params:{
      projectId: app.projectId,
      startDate,
      endDate,
      orderBy:orderBy,//ASC 升序 DESC 降序

      groupType
    },
    path,
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(params)
  if(res.success){
    if(name=='指标概览'){
      const {eventCount,deathEventCount,accidentVehicleCount,injuryCount,deathCount} = res.result
      overviewList.value[0].number = eventCount
      overviewList.value[1].number = deathEventCount
      overviewList.value[2].number = accidentVehicleCount
      overviewList.value[3].number = injuryCount
      overviewList.value[4].number = deathCount
    }
    if(name=='路段分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.structureName)
      })
      optionsOne.value.series[0].data = seriesData
      optionsOne.value.xAxis.data = xData
    }
    if(name=='天气影响分析'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.weather_condition)
      })
      optionsTwo.value.series[0].data = seriesData
      optionsTwo.value.xAxis.data = xData
    }
    if(name=='时段分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
      })
      optionsThree.value.series[0].data = seriesData
      optionsThree.value.xAxis.data = xData
    }
    if(name=='事件类型占比'){
      pieList.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      res.result.forEach((item:any)=>{
        const obj:any ={
          value:(item.count/total*100).toFixed(2),
          color:getRandomColor(),
          name:item.name,
          unit:'%',
        }
        pieList.value.push(obj)
      })
    }
    if(name=='空间分布'){
      // getRoadData(res.result)
      getRoadData(res.result,'structureId','交通运行安全分析涉事车辆数空间分布')
    }
  }
}
function init(){
  datawayTransferApi({orderBy:'ASC',name:'指标概览',path:'/trafficAnalyze/countEmergencyIndex',array:false})
  datawayTransferApi({groupType:'section',orderBy:'ASC',name:'路段分布',path:'/trafficAnalyze/countEmergency'})
  datawayTransferApi({groupType:'weather',orderBy:'ASC',name:'天气影响分析',path:'/trafficAnalyze/countEmergency'})
  datawayTransferApi({groupType:'hour',orderBy:'ASC',name:'时段分布',path:'/trafficAnalyze/countEmergency'})
  datawayTransferApi({groupType:'type',orderBy:'ASC',name:'事件类型占比',path:'/trafficAnalyze/countEmergency'})
  
  datawayTransferApi({groupType:'direction_section',orderBy:'ASC',name:'空间分布',path:'/trafficAnalyze/countEmergency'})
}
onMounted(()=>{
  queryParams.value = redHeaderTop.value.queryParams
  init()
})
</script>

<style scoped lang="scss">
.TrafficOperation{
  .body-con{
    margin-top: 20px;
    .card-overview{
      display: flex;
      justify-content: space-between;
    }
    .mapCon{
      width: 100%;
      height: 380px
    }
  }
}
</style>
