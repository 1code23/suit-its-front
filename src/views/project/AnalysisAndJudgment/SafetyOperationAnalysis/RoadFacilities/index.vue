<!-- 道路设施 -->
<template>
  <div class="RoadFacilities app-container">
    <HeaderTop ref="redHeaderTop" title="道路设施安全分析" @handleSubmit="handleSearch"></HeaderTop>
    <div class='body-con'>
      <el-row :gutter="20">
        <el-col :span="12">
          <BoxCon title="指标概览" height="141px">
            <template #content>
              <div class="card-overview">
                <div v-for="(item,index) in overviewList" :key="index" style="width:364px;display: inline-block;">
                  <CardCon :detail="item"></CardCon>
                </div>
              </div>
            </template>
          </BoxCon>
          <BoxCon title="月度分布趋势" height="283px" style="margin-top: 20px;">
            <template #content>
              <div style="height: 200px;">
                <PieChart v-if="optionsOne.series[0].data.length" id="one" width="100%" height="100%" :options="optionsOne"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="涉事车辆数空间分布" height="444px">
            <template #content>
              <div class="mapCon">
                <!-- <AMap mapId="mapIdCon"/> -->
                <SpaceAmap mapId='RoadFacilities' ref='spaceMapRef' name='缺陷数量' unit=''></SpaceAmap>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="病害类型分布" height="420px">
            <template #content>
              <PieEcharts width="250px" height="250px" :dataList="pieList" subtext="病害类型"/>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="路段分布" height="420px">
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsTwo.series[0].data.length" id="two" width="100%" height="100%" :options="optionsTwo"/> 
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
import CardCon from '@/views/project/AnalysisAndJudgment/Components/SafetyOperationAnalysis/CardCon/index.vue'
import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'
import SpaceAmap from '@/views/project/AnalysisAndJudgment/Components/spaceAmap.vue'

import * as echarts from 'echarts';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
const {getOptionsBar} = useEcharts()
import {useSetLine} from '@/views/project/AnalysisAndJudgment/HistoricalDataAnalysis/useSetLine.ts'
import {getRandomColor} from '@/utils'
const spaceMapRef = ref()//地图ref
const {getRoadData} = useSetLine({spaceMapRef})

import useStore from '@/store';
const { app } = useStore();

const { proxy }: any = getCurrentInstance();

const queryParams:any = ref({})//顶部查询
const redHeaderTop = ref()
// 指标概览
const overviewList = ref([
  {
    name:'设施缺陷数量',
    number:0,
    unit:"个",
    color:'blue'
  },
  {
    name:'设施监测报警数',
    number:0,
    unit:"次",
    color:'yellow'
  },
])
// 折线图片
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
  return getOptionsBar({xData:[],data:[],color:'#FFA100',name:'缺陷数量',type:'line',seriesOptions})
})

// 路段分布
const optionsTwo = computed(()=>{
  return getOptionsBar({xData:[],data:[],name:'病害数量(个)',color:'#4FD6FF',type:'bar',barWidth:'26px'})
})

// 病害类型分布
const pieList:any = ref([])
// 查询搜索
function handleSearch(value:any){
  queryParams.value = value
  init()
}

async function datawayTransferApi({groupType,orderBy,name,path,array=true}:{groupType?:string,orderBy?:string,name:string,path:string,array?:boolean}){
  const {startDate,endDate} = queryParams.value
  let paramsContent ={}
  if(name!='设施缺陷数量'&&name!='设施监测报警数'){
    paramsContent = {
      projectId: app.projectId,
      orderBy,//ASC 升序 DESC 降序
      groupType,
      type:"facility_disease"
    }
  }
  const params = {
    array,
    method: "post",
    params:{
      startDate,
      endDate,
      ...paramsContent
    },
    path,
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(params)
  
  if(res.success){
    if(name=='设施缺陷数量'){
      overviewList.value[0].number = res.result
    }
    if(name=='设施监测报警数'){
      overviewList.value[1].number = res.result
    }
    if(name=='月度分布趋势'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.month)
      })
      optionsOne.value.series[0].data = seriesData
      optionsOne.value.xAxis.data = xData
    }
    if(name=='病害类型分布'){
      pieList.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      res.result.forEach((item:any)=>{
        const obj:any ={
          value:(item.count/total*100).toFixed(2),
          color:getRandomColor(),
          name:item.diseaseTypeName,
          unit:'%',
        }
        pieList.value.push(obj)
      })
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
    if(name=='空间分布'){
      getRoadData(res.result)
    }
  }
}

function init(){
  datawayTransferApi({name:'设施缺陷数量',path:'/trafficAnalyze/countDiseaseNum'})
  datawayTransferApi({name:'设施监测报警数',path:'/trafficAnalyze/countDiseaseAlert'})

  datawayTransferApi({name:'月度分布趋势',path:'/trafficAnalyze/countDisease',orderBy:'ASC',groupType:'month'})
  datawayTransferApi({name:'病害类型分布',path:'/trafficAnalyze/countDisease',orderBy:'ASC',groupType:'type'})
  datawayTransferApi({name:'路段分布',path:'/trafficAnalyze/countDisease',orderBy:'ASC',groupType:'section'})
  datawayTransferApi({name:'空间分布',path:'/trafficAnalyze/countDisease',orderBy:'ASC',groupType:'direction_section'})
}
onMounted(()=>{
  queryParams.value = redHeaderTop.value.queryParams
  init()
})
</script>

<style scoped lang="scss">
.RoadFacilities{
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
