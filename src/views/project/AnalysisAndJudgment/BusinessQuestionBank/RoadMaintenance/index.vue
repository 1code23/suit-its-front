<!-- 道路养护特征分析 -->
<template>
  <div class="RoadMaintenance-feature app-container">
    <HeaderTop ref="redHeaderTop" title="道路养护特征分析" @handleSubmit="handleSearch" :isShowDirection='false'></HeaderTop>
    <div class="body-con">
      <el-row :gutter="20">
        <el-col :span="24">
          <BoxCon title="指标概览" height="141px" >
            <template #content>
              <div class="card-overview">
                <div v-for="(item,index) in overviewList" :key="index" style="width:248px;display: inline-block;">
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
          <BoxCon title="路网指标趋势" height="212px" >
            <template #content>
              <div style="height: 160px;">
                <PieChart v-if="optionsOne.series[0].data.length" id="one" width="100%" height="100%" :options="optionsOne"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
          <BoxCon title="路段分布" height="212px" style="margin-top: 20px;" :isShowSort="true" v-model:sort="sortRoad">
            <template #content>
              <div style="height: 160px;">
                <PieChart v-if="optionsTwo.series[0].data.length" id="two" width="100%" height="100%" :options="optionsTwo"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="空间分布" height="444px">
            <template #content>
              <div class="mapCon">
                <!-- <AMap mapId="mapIdCon"/> -->
                <SpaceAmap mapId='RoadMaintenance-feature' ref='spaceMapRef' name='养护工单数' unit=''></SpaceAmap>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>

      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="作业类型占比" height="420px">
            <template #content>
              <PieEcharts width="250px" height="250px" :dataList="pieList" subtext="作业类型"/>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="时段分布" height="420px">
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsThree.series[0].data.length" id="three" width="100%" height="100%" :options="optionsThree"/> 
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
import HeaderTop from '@/views/project/AnalysisAndJudgment/Components/BusinessQuestionBank/HeaderTop/index.vue'
import BoxCon from '@/views/project/AnalysisAndJudgment/Components/BoxCon/index.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'
import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'

import CardCon from '@/views/project/AnalysisAndJudgment/Components/SafetyOperationAnalysis/CardCon/index.vue'
import SpaceAmap from '@/views/project/AnalysisAndJudgment/Components/spaceAmap.vue'

import * as echarts from 'echarts';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
const {getOptionsBar} = useEcharts()
import {useSetLine} from '@/views/project/AnalysisAndJudgment/HistoricalDataAnalysis/useSetLine.ts'

import {getNameByCode,getRandomColor} from '@/utils'
const { proxy }: any = getCurrentInstance();
const queryParams:any = ref({})//顶部查询
const redHeaderTop:any = ref()
const spaceMapRef = ref()//地图ref
const {getRoadData} = useSetLine({spaceMapRef})

const sortRoad = ref('DESC')
// 指标概览
const overviewList = ref([
  {
    name:'平均到达时间',
    number:100,
    unit:"min",
    // ringNum:1,//环比
    // sameNum:-10,//同比
    color:'blue'
  },
  {
    name:'运营人员耗用',
    number:99,
    unit:"人/h",
    // ringNum:0,//环比
    // sameNum:1,//同比
    color:'green'
  }, {
    name:'平均处置时长',
    number:99,
    unit:"min",
    // ringNum:0,//环比
    // sameNum:1,//同比
    color:'lightYellow'
  }, {
    name:'运营车辆耗用',
    number:99,
    unit:"辆/h",
    // ringNum:0,//环比
    // sameNum:1,//同比
    color:'red'
  }
])

// 事件类型占比
const pieList:any = ref([])

// 折线图片 路网指标趋势
const optionsOne = computed(()=>{
  const seriesOptions = {
    areaStyle: {
      opacity: 0.8,
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: 'rgba(255, 161, 0, 0.5)'
        },
        {
          offset: 1,
          color: 'rgba(255, 161, 0, 0)'
        }
      ])
    }
  }
 return getOptionsBar({xData:[],data:[],color:'#FFA100',name:'养护工单数',type:'line',seriesOptions,gridOptions:{height:'70%',top:'20%'}})
})

//第一个柱状图 路段分布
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
 return getOptionsBar({xData:[],data:[],name:'养护工单数',type:'bar',barWidth:'20px',seriesOptions,gridOptions:{height:'70%',top:'20%'}})
})
// 第二个柱状图 时段分布
const optionsThree = computed(()=>{
 return getOptionsBar({xData:[],data:[],name:'养护工单数',color:'#4F7AFF',type:'bar',barWidth:'26px'})
})

// 查询
const handleSearch = (value:any)=>{
  console.log(value,'mmmmmmmmmm')
  queryParams.value = value
  init()
}
async function transferApi({groupType,path,name,array=true,orderBy}:{groupType?:string,path:string,name:string,array?:boolean,orderBy?:string}){
  const {direction,startDate,endDate} = queryParams.value

  let paramsContent = {}
  if(name!='指标概览'){
    paramsContent = {
      type:"em_maintain",
    }
  }
  const params = {
    array,
    method: "post",
    params: {
      // direction,
      startDate,
      endDate,
      groupType,
      orderBy,
      ...paramsContent
    },
    path
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(params)
  if(res.success){
    if(name=='指标概览'){
      const {arrivalDuration,personConsumptionHour,handlingDuration,vehicleConsumptionHour} = res.result
      overviewList.value[0].number = arrivalDuration
      overviewList.value[1].number = personConsumptionHour
      overviewList.value[2].number = handlingDuration
      overviewList.value[3].number = vehicleConsumptionHour
    }
    if(name=='路网指标趋势'){
      // optionsOne
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.month)
      })
      optionsOne.value.series[0].data = seriesData
      optionsOne.value.xAxis.data = xData
    }
    if(name=='路段分布'){
      // optionsTwo
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.structureName)
      })
      optionsTwo.value.series[0].data = seriesData
      optionsTwo.value.xAxis.data = xData
    }
    if(name=='作业类型占比'){
      // em_maintain_type
      // getNameByCode
      pieList.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      res.result.forEach((item:any)=>{
        console.log(item)
        const obj:any = {
          value:(item.count/total*100).toFixed(2),
          color:getRandomColor(),
          name:getNameByCode(item.opEmergencyType,'em_maintain_type'),
          unit:'%',
        }
        pieList.value.push(obj)
        
      })
    }
    if(name=='时段分布'){
      // optionsThree
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
      })
      optionsThree.value.series[0].data = seriesData
      optionsThree.value.xAxis.data = xData

    }
    if(name=='空间分布'){
      getRoadData(res.result)
    }
  }
}
function init(){
  transferApi({name:'指标概览',path:'/trafficAnalyze/countOrderIndex',array:false})
  transferApi({groupType:'month',name:'路网指标趋势',path:'/trafficAnalyze/countOrder',orderBy:'ASC'})
  transferApi({groupType:'direction_section',name:'路段分布',path:'/trafficAnalyze/countOrder',orderBy:sortRoad.value})
  transferApi({groupType:'type',name:'作业类型占比',path:'/trafficAnalyze/countOrder',orderBy:'ASC'})
  transferApi({groupType:'hour',name:'时段分布',path:'/trafficAnalyze/countOrder',orderBy:'ASC'})
  transferApi({groupType:'direction_section',name:'空间分布',path:'/trafficAnalyze/countOrder',orderBy:'ASC'})

}
watch(()=>sortRoad.value,(value)=>{
  transferApi({groupType:'direction_section',name:'路段分布',path:'/trafficAnalyze/countOrder',orderBy:value})
})
onMounted(()=>{
  queryParams.value = redHeaderTop.value.queryParams
  // init()
})
</script>

<style scoped lang="scss">
.RoadMaintenance-feature{
  .body-con{
    margin-top: 20px;
    .card-overview{
      display: flex;
      justify-content: space-between;
    }
    .card-con{
      height: 723px;
      background: #fff;
      // h4{
      //   margin: 0 20px;
      //   padding:20px 0 10px;
      //   border-bottom: 1px solid #D9D9D9;
      // }
    }
    .mapCon{
      width: 100%;
      height: 380px
    }
  }
}
</style>
