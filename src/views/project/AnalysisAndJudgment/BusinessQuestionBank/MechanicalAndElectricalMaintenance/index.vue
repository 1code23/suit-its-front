<!-- 机电维护特征分析 -->
<template>
  <div class="MechanicalAndElectricalMaintenance-feature app-container">
    <HeaderTop title="机电维护特征分析" @handleSubmit="handleSearch" :isShowDirection='false'></HeaderTop>
    <div class="body-con">
      <el-row :gutter="20">
        <el-col :span="12">
          <BoxCon title="设备类型维护次数对比" height="420px" >
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsOne.series[0].data.length"  id="one" width="100%" height="100%" :options="optionsOne"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="供应商维护次数对比" height="420px" >
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsTwo.series[0].data.length"  id="two" width="100%" height="100%" :options="optionsTwo"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="设备类型平均修复时长对比" height="420px" >
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsThree.series[0].data.length" id="three" width="100%" height="100%" :options="optionsThree"/>
                <LineNoData v-else height="100%"></LineNoData> 
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="设备类型养护成本对比" height="420px" >
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsFour.series[0].data.length" id="four" width="100%" height="100%" :options="optionsFour"/> 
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
import {ref, h, getCurrentInstance, onMounted} from 'vue';
import useStore from "@/store";
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
import {ElMessage} from "element-plus";
import HeaderTop from '@/views/project/AnalysisAndJudgment/Components/BusinessQuestionBank/HeaderTop/index.vue'
import BoxCon from '@/views/project/AnalysisAndJudgment/Components/BoxCon/index.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'
import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'

import * as echarts from 'echarts';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
const {getOptionsBar} = useEcharts()

const queryParams=ref({
  array: true,
  method: "post",
  params: {
    startDate: "",
    endDate: ""
  },
  path:""
})
const optionsOne = computed(()=>{
 return getOptionsBar({xData:[
        // '设备1', '设备2', '设备3', '设备4', '设备5',
        // '设备6', '设备7', '设备8', '设备9', '设备10',
        // '设备11', '设备12', '设备13', '设备14', '设备15'
      ],color:'#FFDD00',name:'维护次数',type:'bar'})
})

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
        // '供应商1', '供应商2', '供应商3', '供应商4', '供应商5',
        // '供应商6', '供应商7', '供应商8', '供应商9', '供应商10',
        // '供应商11', '供应商12', '供应商13', '供应商14', '供应商15'
      ],name:'维护次数',type:'bar',barWidth:'20px',seriesOptions})
})
const optionsThree = computed(()=>{
  const gridOptions = {
    left:'5%'
  }
 return getOptionsBar({xData:[
        // '设备1', '设备2', '设备3', '设备4', '设备5',
        // '设备6', '设备7', '设备8', '设备9', '设备10',
        // '设备11', '设备12', '设备13', '设备14', '设备15'
      ],name:'平均修复时长(h)',color:'#4FD6FF',type:'bar',barWidth:'26px',gridOptions})
})
const optionsFour = computed(()=>{
  const gridOptions = {
    left:'5%'
  }
 return getOptionsBar({xData:[
        // '设备1', '设备2', '设备3', '设备4', '设备5',
        // '设备6', '设备7', '设备8', '设备9', '设备10',
        // '设备11', '设备12', '设备13', '设备14', '设备15'
      ],name:'平均养护成本(元)',color:'#FFC94F',type:'bar',barWidth:'26px',gridOptions})
})
// 查询
const handleSearch = (value:any)=>{
  // queryParams.value.params.startDate = '2021-01-20 13:00:00'
  // queryParams.value.params.endDate = '2026-01-23 12:28:47'
  queryParams.value.params.startDate = value.startDate
  queryParams.value.params.endDate = value.endDate
  getSupplier()//获取供应商数据
  getDevicetypeChartCount()//获取图表对比数据
}
const getDevicetypeChartCount = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params,startDate:queryParams.value.params.startDate.split(' ')[0],endDate:queryParams.value.params.endDate.split(' ')[0]},
    path:"/trafficAnalyze/countDiseaseArrivalDurationAndCost"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
  const xData:any = []
  const orderData:any = []
  const CostData:any = []
  const durationData:any = []
    res.result.forEach((item:any)=>{
    xData.push(item.sys_category_name)
    orderData.push(item.repairCount||0)
    CostData.push(item.repairCost||0)
    durationData.push(item.repairDuration||0)
  })
  optionsOne.value.xAxis.data = xData
  optionsOne.value.series[0].data = orderData
  optionsThree.value.xAxis.data = xData
  optionsThree.value.series[0].data = durationData
  optionsFour.value.xAxis.data = xData
  optionsFour.value.series[0].data =CostData
  }else{
   if(res) ElMessage.error(res.message); 
  }
}
const getSupplier = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params,startDate:queryParams.value.params.startDate.split(' ')[0],endDate:queryParams.value.params.endDate.split(' ')[0]},
    path:"/trafficAnalyze/countDiseaseByProvider"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
  // optionsOne.value.series[0].data = res.result.order_count_by_road_section
  const xData:any = []
  const countData:any = []
    res.result.forEach((item:any)=>{
    xData.push(item.maintenance_name)
    countData.push(item.count||0)
  })

  optionsTwo.value.xAxis.data = xData
  optionsTwo.value.series[0].data = countData
  }else{
   if(res) ElMessage.error(res.message); 
  }
}
</script>

<style scoped lang="scss">
.MechanicalAndElectricalMaintenance-feature{
  .body-con{
    margin-top: 20px;
    .card-overview{
      display: flex;
      justify-content: center;
      margin-top:20px;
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
