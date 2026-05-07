<!-- 道路运行监测 -->
<template>
  <div class="road-operation-monitoring app-container">
    <HeaderTop ref="redHeaderTop" title="道路运行监测感知" @handleSubmit="handleSearch"></HeaderTop>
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
          <BoxCon title="路段分布" height="283px" style="margin-top: 20px;" :isShowSort="true" v-model:sort="sortRoad">
            <template #content>
              <div style="height: 200px;">
                <PieChart v-if="optionsOne.series[0].data.length" id="one" width="100%" height="100%" :options="optionsOne"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="空间分布" height="444px" >
            <template #content>
              <div class="mapCon">
                <!-- <AMap mapId="mapIdCon"/> -->
                <SpaceAmap mapId='road-operation-monitoring' ref='spaceMapRef' name='日均交通量' unit='(辆)'></SpaceAmap>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row class="bottom-row" :gutter="20">
        <el-col :span="12">
          <BoxCon title="拥堵等级占比">
            <template #content>
              <PieEcharts width="250px" height="250px" :dataList="pieList" subtext="拥堵等级占比"/>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="时段分布">
            <template #content>
              <div style="height: 350px;">
                <PieChart  v-if="optionsTwo.series[0].data.length" id="two" width="100%" height="100%" :options="optionsTwo"/> 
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

import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'
import SpaceAmap from '@/views/project/AnalysisAndJudgment/Components/spaceAmap.vue'

import {useSetLine} from '@/views/project/AnalysisAndJudgment/HistoricalDataAnalysis/useSetLine.ts'

import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'
import useStore from '@/store';

const { app } = useStore();
const { proxy }: any = getCurrentInstance();

import {getNameByCode} from '@/utils'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar'
const {getOptionsBar} = useEcharts()

const spaceMapRef:any = ref()//地图ref
const {getRoadData} = useSetLine({spaceMapRef})

const redHeaderTop:any = ref()//头部ref

const queryParams:any = ref({})
const sortRoad = ref('DESC')//DESC 降序 ASC 升序
// 指标概览
const overviewList = ref([
  {
    name:'日均车流量',
    number:0,
    unit:"辆",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'blue'
  },
  {
    name:'拥堵长度',
    number:0,
    unit:"KM",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'yellow'
  },
  {
    name:'拥堵时长',
    number:0,
    unit:"h",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'red'
  }
])
// 拥堵等级占比
const pieColor = {
  1:'#e60012',
  2:'#ffc300',
  3:'#6ee28a'
}
const pieList = ref<any[]>([])
// 第一个柱状图 路段分布
const optionsOne = computed(()=>{
 return getOptionsBar({xData:[],color:'#FFDD00',name:'拥堵时长(h)',barWidth:15,})
})
// 第二个柱状图 时段分布
const optionsTwo = computed(()=>{
 return getOptionsBar({xData:[],color:'#4F7AFF',name:'拥堵时长(h)',barWidth:26})
})

// 筛选
function handleSearch(value:any){
  queryParams.value = value
  init()
}


// 顶部同比环比
async function transferApi({groupType,path,name}:{groupType?:string,path:string,name:string}){
  const {direction,startDate,endDate} = queryParams.value

  const params = {
    array: ['拥堵长度','日均车流量'].includes(name)?false:true,
    method: "post",
    params: {
      direction,startDate,endDate,
      groupType
    },
    path
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(params)
  if(res.success){
    
    if(name=='日均车流量'){
      const {mom_growth_rate,value,yoy_growth_rate} = res.result
      overviewList.value[0].number = value
      overviewList.value[0].ringNum = mom_growth_rate
      overviewList.value[0].sameNum = yoy_growth_rate
    }
    if(name=='拥堵长度'){
      const {mom_growth_rate,value,yoy_growth_rate} = res.result
      overviewList.value[1].number = value||0
      overviewList.value[1].ringNum = mom_growth_rate
      overviewList.value[1].sameNum = yoy_growth_rate
    }
    if(name=='日均交通量'){
      getRoadData(res.result)//获取所有线路
    }
  }
}

async function datawayTransferApi({groupType,orderBy,name,path,array=true}:{groupType?:string,orderBy?:string,name:string,path:string,array?:boolean}){
  const {direction,startDate,endDate} = queryParams.value

  let conterParams:any = {}

  if(name=='路段分布'){
    conterParams.attribute = direction
    conterParams.structureType = 'direction'
  }else{
    conterParams.direction = direction
    conterParams.groupType = groupType//"hour" 小时分组  "alertLevelNo" 报警等级分组
  }
  const params = {
    array: array,
    method: "post",
    params:{
      sourceType:"structure:now_congestion",
      projectId: app.projectId,
      startDate,
      endDate,
      orderBy:orderBy,//ASC 升序 DESC 降序
      // ...conterParams
      direction,
      groupType,


    },
    path,
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(params)
  if(res.success){
    const list = res.result
    if(name=='路段分布'){
      const xData:any = []
      const seriesData:any = []
      list.forEach((item:any)=>{
        xData.push(item.name)
        seriesData.push(item.congestionHours)
      })
      optionsOne.value.xAxis.data = xData
      optionsOne.value.series[0].data = seriesData

    }
    if(name=='拥堵等级占比'){
      const total = list.reduce((total,item)=>total+=item.congestionHours,0)
      pieList.value = []
      list.forEach((item:any)=>{
        const obj:any ={
          value:item.congestionHours,
          color:pieColor[item.alertLevelNo]||'#e60012',
          title: getNameByCode(item.alertLevelNo+'','congestion_warning_level'),
          name:"拥堵时长",
          unit:'h',
          pro:(item.congestionHours/total*100).toFixed(2)
        }
        pieList.value.push(obj)
      })
    }
    if(name=='时段分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.congestionHours)
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
      })
      optionsTwo.value.series[0].data = seriesData
      optionsTwo.value.xAxis.data = xData
    }
    if(name=='拥堵时长'){
      const {mom_growth_rate,value,yoy_growth_rate} = res.result
      overviewList.value[2].number = value
      overviewList.value[2].ringNum = mom_growth_rate
      overviewList.value[2].sameNum = yoy_growth_rate
    }
  }
}

function init(){
  transferApi({path:'/trafficAnalyze/countVum',name:'日均车流量'})//日均车流量
  transferApi({path:'/trafficAnalyze/countCongestionLength',name:'拥堵长度'})//拥堵长度  
  datawayTransferApi({path:'/trafficAnalyze/countCongestionHour',name:'拥堵时长',array:false})//拥堵时长
  transferApi({path:'/trafficAnalyze/countAvgVumByDay',name:'日均交通量',groupType:'direction_section'})//日均交通量

  datawayTransferApi({groupType:'direction',orderBy:sortRoad.value,name:'路段分布',path:'/trafficAnalyze/countAlert'})//路段分布

  datawayTransferApi({groupType:'alertLevelNo',orderBy:'ASC',name:'拥堵等级占比',path:'/trafficAnalyze/countAlert'}) //拥堵等级占比
  datawayTransferApi({groupType:'hour',orderBy:'ASC',name:'时段分布',path:'/trafficAnalyze/countAlert',array:true}) //小时分组 时段分布
}
// 排序
watch(()=>sortRoad.value,()=>{
  datawayTransferApi({groupType:'direction',orderBy:sortRoad.value,name:'路段分布',path:'/trafficAnalyze/countAlert'})//路段分布
})

onMounted(()=>{
  queryParams.value = redHeaderTop.value.queryParams
  // init()
})
</script>

<style scoped lang="scss">
.road-operation-monitoring{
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
