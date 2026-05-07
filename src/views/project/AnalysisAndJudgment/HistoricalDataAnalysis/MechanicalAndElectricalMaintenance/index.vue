<!-- 机电维护 -->
<template>
  <div class="mechanical-and-electrical-maintenance app-container">
    <!-- <MyCard title="机电维护及道路养护">
    </MyCard> -->
    <HeaderTop title="机电维护及道路养护" @handleSubmit="handleSearch"></HeaderTop>
    <div class='body-con'>
      <el-row>
        <el-col :span="24">
          <BoxCon title="指标概览" height="141px">
            <template #content>
              <div class="card-overview">
                <div v-for="(item,index) in overviewList" :key="index" style="width:240px;display: inline-block;">
                  <OverviewCard :detail="item"></OverviewCard>
                </div>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="工单数量对比" height="356px">
            <template #content>
              <div style="height: 270px;">
                <PieChart id="one" width="100%" height="100%" :options="optionsOne"/> 
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="维护度对比" height="356px" >
            <template #content>
              <div style="height: 270px;">
                <PieChart id="three" width="100%" height="100%" :options="optionsThree"/> 
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row class="bottom-row" :gutter="20">
        <el-col :span="12">
          <BoxCon title="计划执行率对比" height="356px" >
            <template #content>
              <div style="height: 270px;">
                <PieChart id="two" width="100%" height="100%" :options="optionsTwo"/> 
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="维护响应时长对比" height="356px" >
            <template #content>
              <div style="height: 270px;">
                <PieChart id="four" width="100%" height="100%" :options="optionsFour"/> 
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref, h, getCurrentInstance, onMounted} from 'vue';
import useStore from "@/store";
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
import {ElMessage} from "element-plus";
import HeaderTop from '@/views/project/AnalysisAndJudgment/Components/HistoricalDataAnalysis/HeaderTop/index.vue'
import BoxCon from '@/views/project/AnalysisAndJudgment/Components/BoxCon/index.vue'

import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'

import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'

import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
const {getOptionsBar} = useEcharts()
const queryParams=ref({
  array: true,
  method: "post",
  params: {
    direction: "",
    startDate: "",
    endDate: ""
  },
  path:""
})
// 指标概览
const overviewList = ref([
  {
    name:'工单数量',
    number:0,
    unit:"个",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'blue'
  },
  {
    name:'维护度',
    number:0,
    unit:"%",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'yellow'
  },
  {
    name:'计划执行率',
    number:0,
    unit:"%",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'green'
  },
  {
    name:'维护响应时长',
    number:0,
    unit:"min",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'purple'
  }
])
// 第一个柱状图
const optionsOne = computed(()=>{
 return getOptionsBar({xData:[
        // '路段1', '路段2', '路段3', '路段4', '路段5',
        // '路段6', '路段7', '路段8', '路段9', '路段10',
        // '路段11', '路段12', '路段13', '路段14', '路段15'
      ],color:'#4F7AFF',name:'工单数量(个)',barWidth:15})
})
// 第二个柱状图
const optionsTwo = computed(()=>{
 return getOptionsBar({xData:[
        // '01:00', '02:00', '03:00', '04:00', '05:00',
        // '06:00', '07:00', '08:00', '09:00', '10:00',
      ],color:'#FFA100',name:'维护度(%)',barWidth:15})
})
// 第三个柱状图
const optionsThree = computed(()=>{
 return getOptionsBar({xData:[
        // '路段1', '路段2', '路段3', '路段4', '路段5',
        // '路段6', '路段7', '路段8', '路段9', '路段10',
        // '路段11', '路段12', '路段13', '路段14', '路段15'
      ],color:'#00D318',name:'计划执行率(%)',barWidth:15})
})
// 第四个柱状图
const optionsFour = computed(()=>{
 return getOptionsBar({xData:[
        // '01:00', '02:00', '03:00', '04:00', '05:00',
        // '06:00', '07:00', '08:00', '09:00', '10:00',
      ],color:'#CE27FF',name:'维护响应时长(min)',barWidth:15})
})
// 筛选
function handleSearch(value:any){
  queryParams.value.params.direction = value.direction
  // queryParams.value.params.startDate = '2021-01-20 13:00:00'
  // queryParams.value.params.endDate = '2026-01-23 12:28:47'
  queryParams.value.params.startDate = value.startDate
  queryParams.value.params.endDate = value.endDate
  getOverview()//获取指标概览数据
  getChartCount()//获取图表对比数据
}
const getOverview = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params,startDate:queryParams.value.params.startDate.split(' ')[0],endDate:queryParams.value.params.endDate.split(' ')[0]},
    path:"/trafficAnalyze/countDiseaseOrderOverview"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
    overviewList.value[0].number =res.result[0].order_count
    overviewList.value[0].ringNum =res.result[0].order_count_mom_growth_rate
    overviewList.value[0].sameNum =res.result[0].order_count_yoy_growth_rate
    overviewList.value[1].number = (res.result[0].maintain_rate*100).toFixed(0)
    overviewList.value[1].ringNum =res.result[0].maintain_mom_growth_rate
    overviewList.value[1].sameNum =res.result[0].maintain_yoy_growth_rate
    overviewList.value[2].number = (res.result[0].plan_exe_rate*100).toFixed(0)
    overviewList.value[2].ringNum =res.result[0].plan_exe_mom_growth_rate
    overviewList.value[2].sameNum =res.result[0].plan_exe_yoy_growth_rate
    overviewList.value[3].number =(res.result[0].maintain_res_duration*100).toFixed(0)
    overviewList.value[3].ringNum =res.result[0].maintain_res_mom_growth_rate
    overviewList.value[3].sameNum =res.result[0].maintain_res_yoy_growth_rate
  }else{
   if(res) ElMessage.error(res.message); 
  }
}
const getChartCount = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params,startDate:queryParams.value.params.startDate.split(' ')[0],endDate:queryParams.value.params.endDate.split(' ')[0]},
    path:"/trafficAnalyze/countDiseaseOrder"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
  // optionsOne.value.series[0].data = res.result.order_count_by_road_section
  const xData:any = []
  const orderData:any = []
  const maintainData:any = []
  const planData:any = []
  const durationData:any = []
    res.result.forEach((item:any)=>{
    xData.push(item.work_team_name)
    orderData.push(item.order_count||0)
    maintainData.push(item?.maintain_rate?(item.maintain_rate*100).toFixed(0):0)
    planData.push(item?.plan_exe_rate?(item.plan_exe_rate*100).toFixed(0):0)
    durationData.push(item?.maintain_res_duration?(item.maintain_res_duration*100).toFixed(0):0)
  })
  optionsOne.value.xAxis.data = xData
  optionsOne.value.series[0].data = orderData
  optionsTwo.value.xAxis.data = xData
  optionsTwo.value.series[0].data = maintainData
  optionsThree.value.xAxis.data = xData
  optionsThree.value.series[0].data = planData
  optionsFour.value.xAxis.data = xData
  optionsFour.value.series[0].data = durationData
  }else{
   if(res) ElMessage.error(res.message); 
  }
}
</script>

<style scoped lang="scss">
.mechanical-and-electrical-maintenance{
  .body-con{
    margin-top: 20px;

    .card-overview{
      display: flex;
      justify-content: space-between;
    }

    .bottom-row{
      margin-top: 20px;
    }
  }
}
</style>
