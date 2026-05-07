<!-- 综合视频事件 -->
<template>
  <div class="ComprehensiveVideoEvents app-container">
    <!-- <MyCard title="综合视频事件分析">
    </MyCard> -->
    <HeaderTop ref="redHeaderTop" title="综合视频事件分析" @handleSubmit="handleSearch"></HeaderTop>
    <div class='body-con'>
      <el-row :gutter="20">
        <el-col :span="12">
          <BoxCon title="指标概览" height="141px">
            <template #content>
              <div class="card-overview">
                <div v-for="(item,index) in overviewList" :key="index" style="width:240px;display: inline-block;">
                  <OverviewCard :detail="item"></OverviewCard>
                </div>
              </div>
            </template>
          </BoxCon>
          <BoxCon title="路段分布" height='283px' style="margin-top:20px" :isShowSort="true" v-model:sort="sortRoad">
            <template #content>
              <div style="height: 200px;">
                <PieChart v-if="optionsOne.series[0].data.length" id="one" width="100%" height="100%" :options="optionsOne"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="空间分布" height='444px'>
            <template #content>
              <div class="mapCon">
                <!-- <AMap :mapId="mapIdCon"/> -->
                <SpaceAmap mapId='ComprehensiveVideoEvents' ref='spaceMapRef' name='视频事件数' unit=''></SpaceAmap>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row class="bottom-row" :gutter="20">
        <el-col :span="12">
          <BoxCon title="事件类型对比" height='420px'>
            <template #content>
              <div style="height: 350px;">
                <PieChart v-if="optionsTwo.series[0].data.length" id="two" width="100%" height="100%" :options="optionsTwo"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="时段分布" height='420px'>
            <template #content>
              <div style="height: 350px;">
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
import HeaderTop from '@/views/project/AnalysisAndJudgment/Components/HistoricalDataAnalysis/HeaderTop/index.vue'
import BoxCon from '@/views/project/AnalysisAndJudgment/Components/BoxCon/index.vue'

import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'
import SpaceAmap from '@/views/project/AnalysisAndJudgment/Components/spaceAmap.vue'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
import {useSetLine} from '@/views/project/AnalysisAndJudgment/HistoricalDataAnalysis/useSetLine.ts'

import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const {getOptionsBar} = useEcharts()
const sortRoad = ref('DESC')

const spaceMapRef=ref<any>()//空间分布ref
const {getRoadData} = useSetLine({spaceMapRef})

const redHeaderTop:any = ref()//头部ref
const queryParams:any = ref({})

// 指标概览
const overviewList = ref([
  {
    name:'视频事件数',
    number:0,
    unit:"件",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'blue'
  },
  {
    name:'主动发现率',
    number:0,
    unit:"%",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'yellow'
  },
  {
    name:'识别准确率',
    number:0,
    unit:"%",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'red'
  }
])

// 第一个柱状图 路段分布
const optionsOne = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#FFDD00',name:'视频事件数(个)',barWidth:15})
})
// 第二个柱状图 事件类型对比
const optionsTwo = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#4FD6FF',name:'视频事件数(个)',barWidth:26})
})
// 第三个柱状图 时段分布
const optionsThree = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#4F7AFF',name:'视频事件数(个)',barWidth:26})
})
// 筛选
function handleSearch(value:any){
  queryParams.value = value
  init()
}
async function transferApi({groupType,path,name,orderBy='ASC',array=true}:{groupType?:string,path:string,name:string,orderBy?:string,array?:boolean}){
  const {direction,startDate,endDate} = queryParams.value
  let paramsContent = {}
  if(name!='事件数主动发现率'&&name!='识别准确率'){
    paramsContent = {
      sourceType:"op_alert_camera",
      projectId: app.projectId,
      groupType,
      orderBy
    }
  }
  const params = {
    array,
    method: "post",
    params: {
      direction,
      // startDate,
      // endDate,
      startDate:'2021-01-01 00:00',
      endDate:'2026-01-01 00:00',
      ...paramsContent
    },
    path
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(params)
  if(res.success){
    if(name=='事件数主动发现率'){
      const {current_video,mom_current_video_rate,yoy_current_video_rate,value,mom_growth_rate,yoy_growth_rate} = res.result
      // 视频事件数
      overviewList.value[0].number = current_video
      overviewList.value[0].ringNum = mom_current_video_rate
      overviewList.value[0].sameNum = yoy_current_video_rate
      // 主动发现率
      overviewList.value[1].number = (value*100).toFixed(0)
      overviewList.value[1].ringNum = mom_growth_rate
      overviewList.value[1].sameNum = yoy_growth_rate
    } 
    if(name=='识别准确率'){
      const {value,mom_growth_rate,yoy_growth_rate} = res.result
      overviewList.value[2].number = (value*100).toFixed(0)
      overviewList.value[2].ringNum = mom_growth_rate
      overviewList.value[2].sameNum = yoy_growth_rate
    }
    if(name=='路段分布'){
      const xData:any = []
      const seriesData:any = []
      res.result.forEach((item:any)=>{
        xData.push(item.structureName)
        seriesData.push(item.count)
      })
      optionsOne.value.xAxis.data = xData
      optionsOne.value.series[0].data = seriesData
    }
    if(name=='事件类型对比'){
      // optionsTwo
      const xData:any = []
      const seriesData:any = []
      res.result.forEach((item:any)=>{
        xData.push(item.name)
        seriesData.push(item.count)
      })
      optionsTwo.value.xAxis.data = xData
      optionsTwo.value.series[0].data = seriesData
    }
    if(name=='时段分布'){
      // optionsThree
      const xData:any = []
      const seriesData:any = []
      res.result.forEach((item:any)=>{
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
        seriesData.push(item.count)
      })
      optionsThree.value.xAxis.data = xData
      optionsThree.value.series[0].data = seriesData
    }
    if(name=='空间分布'){
      getRoadData(res.result)//获取所有线路
    }
  }
}
function init(){
  transferApi({name:'事件数主动发现率',path:'/trafficAnalyze/countCameraEmergencyIndex',array:false})
  transferApi({name:'识别准确率',path:'/trafficAnalyze/countCameraEmergencyIndex2',array:false})
  transferApi({name:'路段分布',path:'/trafficAnalyze/countEmergency',groupType:'section',orderBy:sortRoad.value})
  transferApi({name:'事件类型对比',path:'/trafficAnalyze/countEmergency',groupType:'type'})
  transferApi({name:'时段分布',path:'/trafficAnalyze/countEmergency',groupType:'hour'})
  transferApi({name:'空间分布',path:'/trafficAnalyze/countEmergency',groupType:'direction_section'})
}
watch(()=>sortRoad.value,(value)=>{
  transferApi({name:'路段分布',path:'/trafficAnalyze/countEmergency',groupType:'section',orderBy:value})
})
onMounted(()=>{
  queryParams.value = redHeaderTop.value.queryParams
})
</script>

<style scoped lang="scss">
.ComprehensiveVideoEvents{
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
    .bottom-row{
      height: 420px;margin-top: 20px;
    }
  }
}
</style>
