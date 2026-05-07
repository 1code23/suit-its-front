<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-07-03 10:18:19
 * @Description: 
 * @FilePath: \suit-its-front-yangxin\src\views\project\AnalysisAndJudgment\HistoricalDataAnalysis\InformationRelease\index.vue
 * @LastEditTime: 2025-07-24 18:11:26
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
 <!-- 全渠道信息发布 -->
<template>
  <div class="Information-release app-container">
    <!-- <MyCard title="全渠道信息发布分析">
    </MyCard> -->
    <HeaderTop ref="redHeaderTop" title="全渠道信息发布分析" @handleSubmit="handleSearch"></HeaderTop>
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
              <!-- <AMap mapId="mapIdCon"/> -->
              <SpaceAmap mapId='information-release' ref='spaceMapRef' name='管控次数' unit=''></SpaceAmap>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row class="bottom-row" :gutter="20">
        <el-col :span="12">
          <BoxCon title="管控原因分析">
            <template #content>
              <PieEcharts subtext="管控事件" id="pieEcharts" width="230px" height="230px" :dataList="pieList"></PieEcharts>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="时段分布">
            <template #content>
              <div style="height: 350px;">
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
import HeaderTop from '@/views/project/AnalysisAndJudgment/Components/HistoricalDataAnalysis/HeaderTop/index.vue'
import BoxCon from '@/views/project/AnalysisAndJudgment/Components/BoxCon/index.vue'

import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'
import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'
import SpaceAmap from '@/views/project/AnalysisAndJudgment/Components/spaceAmap.vue'
import {useSetLine} from '@/views/project/AnalysisAndJudgment/HistoricalDataAnalysis/useSetLine.ts'

import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
const {getOptionsBar} = useEcharts()
import useStore from '@/store';
const { app } = useStore();
import {getRandomColor} from '@/utils'
const { proxy }: any = getCurrentInstance();


const spaceMapRef = ref()//地图ref
const {getRoadData} = useSetLine({spaceMapRef})
const redHeaderTop:any = ref()//头部ref
const queryParams:any = ref({})

const sortRoad = ref('DESC')

// 指标概览
const overviewList = ref([
  {
    name:'管控次数',
    number:0,
    unit:"次",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'blue'
  },
  {
    name:'管控遵循度',
    number:0,
    unit:"%",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'yellow'
  },
  {
    name:'发布实时性',
    number:0,
    unit:"s",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'purple'
  }
])
// 饼图
const pieList = ref<any[]>([
  // {
  //   color:'#00BF0F',
  //   title:'养护作业',
  //   name:"管控次数",
  //   value:95,
  //   unit:'次',
  //   valueTwo:20,
  //   unitTwo:'次',
  // }
])
// 第一个柱状图 路段分布
const optionsOne = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#FFDD00',name:'管控次数',barWidth:15})
})
// 第二个柱状图 时段分布
const optionsTwo = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#4F7AFF',name:'管控次数',barWidth:26})
})

// 筛选
function handleSearch(value:any){
  queryParams.value = value
  init()
}
async function transferApi({name,path,array=true,orderBy,groupType}:{name:string,path:string,array:boolean,orderBy:string,groupType:string}){
  const {direction,startDate,endDate} = queryParams.value
  const params = {
    array,
    method: "post",
    params: {
      direction,
      sourceType:"op_strategy_control,op_dynamic_control",
      projectId: app.projectId,
      startDate,
      endDate,

      orderBy,
      groupType
    },
    path
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(params)
  if(res.success){
    if(name=='指标概览'){
      const {control_count,control_mom_rate,control_yoy_rate,adherence_count,adherence_mom_rate,adherence_yoy_rate,avg_operation_second,avg_second_mom_rate,avg_second_yoy_rate} = res.result
      overviewList.value[0].number = control_count
      overviewList.value[0].ringNum = control_mom_rate
      overviewList.value[0].sameNum = control_yoy_rate

      overviewList.value[1].number = ((adherence_count||0)*100).toFixed(2)
      overviewList.value[1].ringNum = adherence_mom_rate
      overviewList.value[1].sameNum = adherence_yoy_rate
      
      overviewList.value[2].number = avg_operation_second
      overviewList.value[2].ringNum = avg_second_mom_rate
      overviewList.value[2].sameNum = avg_second_yoy_rate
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
    if(name=='时段分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
      })
      optionsTwo.value.series[0].data = seriesData
      optionsTwo.value.xAxis.data = xData
    }
    if(name=='管控原因分析'){
      pieList.value = []
      const total:any = res.result.reduce((total,item)=>total+=item.count,0)
      res.result.forEach((item:any)=>{
        const obj = {
        
          value:item.count,
          color:getRandomColor()||'#e60012',
          name:'管控次数',
          title:item.sceneName,
          unit:'次',
          pro:(item.count/total*100).toFixed(2)
        }
        pieList.value.push(obj)
      })
    }
    if(name=='空间分布'){
      getRoadData(res.result)
    }
  }
}
function init(){
  transferApi({name:'指标概览',path:"/trafficAnalyze/countControlIndex",array:false,sourceType:'op_strategy_control,op_dynamic_control'})
  transferApi({name:'路段分布',path:"/trafficAnalyze/countControl",orderBy:sortRoad.value,groupType:'section'})
  transferApi({name:'时段分布',path:"/trafficAnalyze/countControl",groupType:'hour'})
  transferApi({name:'管控原因分析',path:"/trafficAnalyze/countControl",groupType:'type'})
  transferApi({name:'空间分布',path:"/trafficAnalyze/countControl",groupType:'direction_section'})
}

watch(()=>sortRoad.value,()=>{
  transferApi({name:'路段分布',path:"/trafficAnalyze/countControl",orderBy:sortRoad.value,groupType:'section'})
})
onMounted(()=>{
  queryParams.value = redHeaderTop.value.queryParams
  // init()
})
</script>

<style scoped lang="scss">
.Information-release{
  .body-con{
    margin-top: 20px;
    .card-overview{
      display: flex;
      justify-content: space-between;
    }
    .bottom-row{
      height: 420px;margin-top: 20px;
    }
  }
}
</style>
