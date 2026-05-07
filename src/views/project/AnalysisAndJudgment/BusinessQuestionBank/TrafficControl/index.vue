<!-- 交通管控特征分析 -->
<template>
  <div class="TrafficControl-feature app-container">
    <HeaderTop ref="redHeaderTop" title="交通管控特征分析" @handleSubmit="handleSearch" :isShowDirection='false'></HeaderTop>
    <div class="body-con">
      <el-row :gutter="20">
        <el-col :span="12">
          <div class='card-con'>
            <h4>信息发布特征</h4>
            <el-row>
              <el-col :span="11">
                <BoxCon title="情报板发布次数" height="320px" >
                  <template #content>
                    <span class="number-top">{{oneTotal}}</span>
                    <PieEchartsBottomLegend subtext="情报板发布" id="pieEchartsOne" width="230px" height="230px" :dataList="pieListOne"></PieEchartsBottomLegend>
                  </template>
                </BoxCon>
              </el-col>
              <el-col :span="2">
                <div class="lin"></div>
              </el-col>
              <el-col :span="11">
                <BoxCon title="第三方信息发布" height="320px" >
                  <template #content>
                    <span class="number-top">{{twoTotal}}</span>
                    <PieEchartsBottomLegend subtext="第三方发布" id="pieEchartsTwo" width="230px" height="230px" :dataList="pieListTwo"></PieEchartsBottomLegend>
                  </template>
                </BoxCon>
              </el-col>
            </el-row>
          </div>
        </el-col>
        <el-col :span="12">
          <BoxCon title="路段分布" height="444px" :isShowSort="true" v-model:sort="sortRoad">
            <template #content>
              <div style="height: 350px;">
                <PieChart v-if="optionsOne.series[0].data.length" id="one" width="100%" height="100%" :options="optionsOne"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="发布原因占比" height="420px" >
            <template #content>
              <PieEcharts subtext="发布事件" id="pieEcharts" width="230px" height="230px" :dataList="pieList"></PieEcharts>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="时段分布" height="420px">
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
import HeaderTop from '@/views/project/AnalysisAndJudgment/Components/BusinessQuestionBank/HeaderTop/index.vue'
import BoxCon from '@/views/project/AnalysisAndJudgment/Components/BoxCon/index.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'
import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'
import PieEchartsBottomLegend from '@/views/project/AnalysisAndJudgment/Components/BusinessQuestionBank/PieEchartsBottomLegend/index.vue'

import * as echarts from 'echarts';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
import useStore from "@/store";
import {getRandomColor} from '@/utils'
const { app } = useStore();
const {getOptionsBar} = useEcharts()
const { proxy }: any = getCurrentInstance();

const redHeaderTop = ref()
const queryParams:any = ref({})//顶部查询

const sortRoad = ref('DESC')
// 路段分布
const optionsOne = computed(()=>{
  return getOptionsBar({xData:[],data:[],name:'管控次数',color:'#4FD6FF',type:'bar',barWidth:'26px'})
})
// 时段分布
const optionsTwo = computed(()=>{
  return getOptionsBar({xData:[],data:[],name:'管控次数(次)',color:'#4F7AFF',type:'bar',barWidth:'26px'})
})
// 情报板发布次数
const pieListOne = ref<any[]>([])
const oneTotal = ref(0)

// 第三方信息发布
const pieListTwo = ref<any[]>([
  // {
  //   name:'施工作业',
  //   value:3.85,
  //   pro:25,
  //   unit:'%',
  //   color:'#FFBA00'
  // },{
  //   name:'单车事故',
  //   value:3.85,
  //   pro:25,
  //   unit:'%',
  //   color:'#D00000'
  // },{
  //   name:'抛洒物',
  //   value:3.85,
  //   pro:25,
  //   unit:'%',
  //   color:'#EF7FEF'
  // },{
  //   name:'事件4',
  //   value:3.85,
  //   pro:25,
  //   unit:'%',
  //   color:'#16CCE3'
  // },{
  //   name:'事件5',
  //   value:3.85,
  //   pro:25,
  //   unit:'%',
  //   color:'#65E8B6'
  // },{
  //   name:'事件6',
  //   value:3.85,
  //   pro:25,
  //   unit:'%',
  //   color:'#65E86F'
  // }
])
const twoTotal = ref(0)

// 发布原因占比
// 饼图
const pieList = ref<any[]>([])
// 查询
const handleSearch = (value:any)=>{
  queryParams.value = value
  init()
}

async function transferApi({groupType,path,name,array=true,orderBy}:{groupType?:string,path:string,name:string,array?:boolean,orderBy?:string}){
  const {direction,startDate,endDate} = queryParams.value
  const params = {
    array,
    method: "post",
    params:{
      // direction,
      sourceType:name!='第三方信息发布'?"op_strategy_control,op_dynamic_control":null,
      projectId: app.projectId,
      groupType,
      startDate,
      endDate,
      orderBy
    },
    path
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(params)
  
  if(res.success){
    if(name=='路段分布'){
      // optionsOne
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.structureName)
      })
      optionsOne.value.series[0].data = seriesData
      optionsOne.value.xAxis.data = xData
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
    if(name=='发布原因占比'){
      pieList.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      res.result.forEach((item:any)=>{
        const obj:any = {
          value:(item.count/total*100).toFixed(2),
          color:getRandomColor(),
          name:item.sceneName,
          unit:'%',
        }
        pieList.value.push(obj)
      })
    }
    if(name=='情报板发布次数'){
      pieListOne.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      oneTotal.value = total
      res.result.forEach((item:any)=>{
        const obj:any ={
          name:item.name,
          pro:(item.count/total*100).toFixed(0),
          value:23,
          unit:'%',
          color:getRandomColor(),
        }
        pieListOne.value.push(obj)
      })
    }
    if(name=='第三方信息发布'){
      pieListTwo.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      twoTotal.value = total
      res.result.forEach((item:any)=>{
        const obj:any ={
          name:item.event_category_name,
          pro:(item.count/total*100).toFixed(0),
          value:23,
          unit:'%',
          color:getRandomColor(),
        }
        pieListTwo.value.push(obj)
      })
    }
  }
}
function init(){
  transferApi({name:'路段分布',path:'/trafficAnalyze/countControl',orderBy:sortRoad.value,groupType:'section'})
  transferApi({name:'时段分布',path:'/trafficAnalyze/countControl',orderBy:sortRoad.value,groupType:'hour'})
  transferApi({name:'发布原因占比',path:'/trafficAnalyze/countControl',orderBy:sortRoad.value,groupType:'type'})
  transferApi({name:'情报板发布次数',path:'/trafficAnalyze/countControl',orderBy:sortRoad.value,groupType:'emergencyType'})
  transferApi({name:'第三方信息发布',path:'/trafficAnalyze/countEventPublish',orderBy:sortRoad.value,groupType:'type'})
}

watch(()=>sortRoad.value,()=>{
  transferApi({name:'路段分布',path:'/trafficAnalyze/countControl',orderBy:sortRoad.value,groupType:'section'})
})
onMounted(()=>{
  // queryParams.value = redHeaderTop.value.queryParams
})
</script>

<style scoped lang="scss">
.TrafficControl-feature{
  .body-con{
    margin-top: 20px;
    .card-overview{
      display: flex;
      justify-content: center;
      margin-top:20px;
    }
    .card-con{
      height: 444px;
      background: #fff;
      .number-top{
        float: right;
        margin-right: 30%;
        margin-top: -35px;
        
        font-family: Microsoft YaHei, Microsoft YaHei;
        font-weight: bold;
        font-size: 14px;
        color: #4F7AFF;
        text-align: left;
        font-style: normal;
        text-transform: none;
      }
      .lin{
        width: 1px ;
        background: #D9D9D9;
        height: 307px;
        margin: auto;
        margin-top:50px;
      }
      h4{
        margin: 0 20px;
        padding:20px 0 10px;
        border-bottom: 1px solid #D9D9D9;
      }
    }
    .mapCon{
      width: 100%;
      height: 380px
    }
  }
}
</style>
