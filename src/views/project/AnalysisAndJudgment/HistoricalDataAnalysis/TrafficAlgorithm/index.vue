<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-07-03 11:11:38
 * @Description: 
 * @FilePath: \suit-its-front-yangxin\src\views\project\AnalysisAndJudgment\HistoricalDataAnalysis\TrafficAlgorithm\index.vue
 * @LastEditTime: 2025-07-22 09:52:41
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<!-- 交通算法 -->
<template>
  <div class="traffic-algorithm app-container">
    <HeaderTop ref="redHeaderTop" title="交通算法引擎分析" @handleSubmit="handleSearch"></HeaderTop>
    <div class='body-con'>
      <el-row :gutter="20">
        <el-col :span="24">
          <BoxCon title="指标概览" height="141px">
            <template #content>
              <div class="card-overview">
                <div v-for="(item,index) in overviewList" :key="index" style="width:464px;display: inline-block;">
                  <OverviewCard :detail="item"></OverviewCard>
                </div>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row class="bottom-row" :gutter="20">
        <el-col :span="12">
          <div class='card-con'>
            <h4>路段分布</h4>
            <BoxCon title="拥堵预警" height='350px'  :isShowSort="true" v-model:sort="sortObj.sortRoadOne">
              <template #content>
                <div style="height: 270px;">
                  <PieChart  v-if="optionsOne.series[0].data.length" id="one" width="100%" height="100%" :options="optionsOne"/> 
                  <LineNoData v-else height="100%"></LineNoData>
                </div>
              </template>
            </BoxCon>
            <BoxCon title="风险预警" height='350px'  :isShowSort="true" v-model:sort="sortObj.sortRoadTwo">
              <template #content>
                <div style="height: 270px;">
                  <PieChart  v-if="optionsThree.series[0].data.length" id="three" width="100%" height="100%" :options="optionsThree"/> 
                  <LineNoData v-else height="100%"></LineNoData>
                </div>
              </template>
            </BoxCon>
          </div>
        </el-col>
        <el-col :span="12">
          <div class='card-con'>
            <h4>时段分布</h4>
            <BoxCon title="拥堵预警" height='350px' :isShowSort="true" v-model:sort="sortObj.sortRoadThree">
              <template #content>
                <div style="height: 270px;">
                  <PieChart v-if="optionsTwo.series[0].data.length" id="two" width="100%" height="100%" :options="optionsTwo"/> 
                  <LineNoData v-else height="100%"></LineNoData>
                </div>
              </template>
            </BoxCon>
            <BoxCon title="风险预警" height='350px' :isShowSort="true" v-model:sort="sortObj.sortRoadFour">
              <template #content>
                <div style="height: 270px;">
                  <PieChart v-if="optionsFour.series[0].data.length" id="four" width="100%" height="100%" :options="optionsFour"/> 
                  <LineNoData v-else height="100%"></LineNoData>
                </div>
              </template>
            </BoxCon>
          </div>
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

import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
const {getOptionsBar} = useEcharts()

import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();

const redHeaderTop:any = ref()//头部ref
const queryParams:any = ref({})

const sortObj = ref({
  sortRoadOne:'DESC',
  sortRoadTwo:'DESC',
  sortRoadThree:'DESC',
  sortRoadFour:'DESC'  
})

// 指标概览
const overviewList = ref([
  {
    name:'算法预测准确率',
    number:0,
    unit:"%",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'blue'
  },
  {
    name:'算法实时性(平时响应时间)',
    number:0,
    unit:"s",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'yellow'
  }
])

// 第一个柱状图 路段分布拥堵预警
const optionsOne = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#FFDD00',name:'拥堵预警(次)',barWidth:15})
})
// 第二个柱状图 时段分布 拥堵预警
const optionsTwo = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#34DDA2',name:'拥堵预警(次)',barWidth:15})
})
// 第三个柱状图 路段分布 风险预警
const optionsThree = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#4FD6FF',name:'风险预警(次)',barWidth:26})
})

// 第四个柱状图 时段分布风险预警
const optionsFour = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#4F7AFF',name:'风险预警(次)',barWidth:26})
})

// 筛选
function handleSearch(value:any){
  queryParams.value = value
  init()
}
// 指标概览
async function transferDorisApi(){
  const {direction,startDate,endDate} = queryParams.value
  const params = {
    array: false,
    method: "post",
    params: {
      direction,
      startDate,
      endDate
    },
    path: "/trafficAnalyze/countAlgorithmAccuracy"
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(params)
  if(res.success){
    const {current_accuracy,mom_growth_rate,yoy_growth_rate,index2,index2_mom_growth_rate,index2_yoy_growth_rate} = res.result
    overviewList.value[0].number = (current_accuracy*100).toFixed(2)
    overviewList.value[0].ringNum = mom_growth_rate
    overviewList.value[0].sameNum = yoy_growth_rate

    overviewList.value[1].number = index2
    overviewList.value[1].ringNum = index2_mom_growth_rate
    overviewList.value[1].sameNum = index2_yoy_growth_rate
  }
}
async function transferApi({sourceType,groupType,name,orderBy='ASC',array=true}:{sourceType?:string,groupType?:string,name:string,orderBy?:string,array?:boolean}){
  const {direction,startDate,endDate} = queryParams.value
  const params = {
    array,
    method: "post",
    params: {
      direction,
      startDate,
      endDate,
      // "startDate": "2023-01-20 13:00:00",
      // "endDate": "2026-01-23 12:28:47",
      projectId: app.projectId,
      structureType: "section",
      sourceType,
      groupType,
      orderBy,
    },
    path:'/trafficAnalyze/countAlertNum'
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(params)
  if(res.success){
    if(name=='路段分布拥堵预警'){
      const xData:any = []
      const seriesData:any = []
      res.result.forEach((item:any)=>{
        xData.push(item.name)
        seriesData.push(item.count)
      })
      optionsOne.value.xAxis.data = xData
      optionsOne.value.series[0].data = seriesData
    }
    if(name=='时段分布拥堵预警'){
      const xData:any = []
      const seriesData:any = []
      res.result.forEach((item:any)=>{
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
        seriesData.push(item.count)
      })
      optionsTwo.value.xAxis.data = xData
      optionsTwo.value.series[0].data = seriesData
    }
    if(name=='路段分布风险预警'){
      const xData:any = []
      const seriesData:any = []
      res.result.forEach((item:any)=>{
        xData.push(item.name)
        seriesData.push(item.count)
      })
      optionsThree.value.xAxis.data = xData
      optionsThree.value.series[0].data = seriesData
    }
    if(name=='时段分布风险预警'){
      const xData:any = []
      const seriesData:any = []
      res.result.forEach((item:any)=>{
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
        seriesData.push(item.count)
      })
      optionsFour.value.xAxis.data = xData
      optionsFour.value.series[0].data = seriesData
    }
  }
}
function init(){
  transferDorisApi()//指标概览

  transferApi({name:'路段分布拥堵预警',sourceType:'structure:now_congestion',groupType:'section',orderBy:sortObj.value.sortRoadOne})
  transferApi({name:'时段分布拥堵预警',sourceType:'structure:now_congestion',groupType:'hour',orderBy:sortObj.value.sortRoadThree})

  transferApi({name:'路段分布风险预警',sourceType:'structure:future_danger',groupType:'section',orderBy:sortObj.value.sortRoadTwo})
  transferApi({name:'时段分布风险预警',sourceType:'structure:future_danger',groupType:'hour',orderBy:sortObj.value.sortRoadFour})
}

watch(()=>sortObj.value.sortRoadOne,()=>{
  transferApi({name:'路段分布拥堵预警',sourceType:'structure:now_congestion',groupType:'section',orderBy:sortObj.value.sortRoadOne})
})
watch(()=>sortObj.value.sortRoadTwo,()=>{
  transferApi({name:'路段分布风险预警',sourceType:'structure:future_danger',groupType:'section',orderBy:sortObj.value.sortRoadTwo})
})
watch(()=>sortObj.value.sortRoadThree,()=>{
  transferApi({name:'时段分布拥堵预警',sourceType:'structure:now_congestion',groupType:'hour',orderBy:sortObj.value.sortRoadThree})
})
watch(()=>sortObj.value.sortRoadFour,()=>{
  transferApi({name:'时段分布风险预警',sourceType:'structure:future_danger',groupType:'hour',orderBy:sortObj.value.sortRoadFour})
})
onMounted(()=>{
  queryParams.value = redHeaderTop.value.queryParams
  init()
})
</script>

<style scoped lang="scss">
.traffic-algorithm{
  .body-con{
    margin-top: 20px;

    .card-overview{
      display: flex;
      justify-content: center;
      >div{
        &:nth-child(1){
          margin-right: 110px;
        }
      }
    }
    
    .bottom-row{
      height: 723px;
      margin-top: 20px;
      .card-con{
        height: 723px;
        background: #fff;
        h4{
          margin: 0 20px;
          padding:20px 0 10px;
          border-bottom: 1px solid #D9D9D9;
        }
      }
    }
  }
}
</style>
