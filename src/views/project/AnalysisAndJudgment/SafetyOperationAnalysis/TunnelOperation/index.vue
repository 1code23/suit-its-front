<!-- 隧道运营 -->
<template>
  <div class="TunnelOperation app-container">
    <HeaderTop ref="redHeaderTop"  title="隧道运营安全分析" @handleSubmit="handleSearch"></HeaderTop>
    <div class='body-con'>
      <el-row :gutter="20">
        <el-col :span="8">
          <div class='card-con'>
            <h4>交通安全分析</h4>
            <div class="card-overview">
              <CardCon :detail="cardOne" style="width:90%"></CardCon>
            </div>
            
            <BoxCon title="时段分布" height="250px" >
              <template #content>
                <div style="height: 200px;">
                  <PieChart v-if="optionsOne.xAxis.data.length" id="one" width="100%" height="100%" :options="optionsOne"/> 
                  <LineNoData v-else height="100%"></LineNoData>
                </div>
              </template>
            </BoxCon>
            <BoxCon title="空间分布" height="250px" >
              <template #content>
                <div style="height: 200px;">
                  <PieChart v-if="optionsTwo.xAxis.data.length" id="two" width="100%" height="100%" :options="optionsTwo"/> 
                  <LineNoData v-else height="100%"></LineNoData>
                </div>
              </template>
            </BoxCon>
            <BoxCon title="事故类型分布" height="450px" >
              <template #content>
                <PieEcharts subtext="事故类型" id="pieEchartsOne" width="230px" height="230px" itemHeight="31px" itemBottom="9px" :isDots="true" :dataList="pieListOne"></PieEcharts>
              </template>
            </BoxCon>
          </div>
        </el-col>
        <el-col :span="8">
          <div class='card-con'>
            <h4>资产安全分析</h4>
            <div class="card-overview">
              <!-- <OverviewCard :detail="cardTwo" style="width:90%"></OverviewCard> -->
              <CardCon :detail="cardTwo" style="width:90%"></CardCon>
            </div>
            <BoxCon title="时段分布" height="250px" >
              <template #content>
                <div style="height: 200px;">
                  <PieChart v-if="optionsThree.xAxis.data.length" id="three" width="100%" height="100%" :options="optionsThree"/> 
                  <LineNoData v-else height="100%"></LineNoData>
                </div>
              </template>
            </BoxCon>
            <BoxCon title="空间分布" height="250px">
              <template #content>
                <div style="height: 200px;">
                  <PieChart v-if="optionsFour.xAxis.data.length" id="four" width="100%" height="100%" :options="optionsFour"/>
                  <LineNoData v-else height="100%"></LineNoData> 
                </div>
              </template>
            </BoxCon>
            <BoxCon title="设备缺陷类型分布" height="450px" >
              <template #content>
                <PieEcharts subtext="缺陷类型" id="pieEchartsTwo" width="230px" height="230px" itemHeight="31px" itemBottom="9px" :isDots="true" :dataList="pieListTwo"></PieEcharts>
              </template>
            </BoxCon>
          </div>
        </el-col>
        <el-col :span="8">
          <div class='card-con'>
            <h4>隧道环境安全分析</h4>
            <div class="card-overview">
              <!-- <OverviewCard :detail="cardThree" style="width:90%"></OverviewCard> -->
              <CardCon :detail="cardThree" style="width:90%"></CardCon>
            </div>
            <BoxCon title="时段分布" height="250px" >
              <template #content>
                <div style="height: 200px;">
                  <PieChart v-if="optionsFive.xAxis.data.length" id="five" width="100%" height="100%" :options="optionsFive"/>
                  <LineNoData v-else height="100%"></LineNoData> 
                </div>
              </template>
            </BoxCon>
            <BoxCon title="空间分布" height="250px" >
              <template #content>
                <div style="height: 200px;">
                  <PieChart v-if="optionsSix.xAxis.data.length" id="six" width="100%" height="100%" :options="optionsSix"/> 
                  <LineNoData v-else height="100%"></LineNoData>
                </div>
              </template>
            </BoxCon>
            <BoxCon title="报警指标类型分布" height="450px" >
              <template #content>
                <PieEcharts subtext="报警指标" id="pieEchartsThree" width="230px" height="230px" itemHeight="31px" itemBottom="9px" :isDots="true" :dataList="pieListThree"></PieEcharts>
              </template>
            </BoxCon>
          </div>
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
import HeaderTop from '@/views/project/AnalysisAndJudgment/Components/SafetyOperationAnalysis/HeaderTop/index.vue'
import BoxCon from '@/views/project/AnalysisAndJudgment/Components/BoxCon/index.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'
import CardCon from '@/views/project/AnalysisAndJudgment/Components/SafetyOperationAnalysis/CardCon/index.vue'
// import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'

import * as echarts from 'echarts';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
import {getRandomColor} from '@/utils'
const {getOptionsBar} = useEcharts()
const redHeaderTop = ref()
const queryParams=ref({
  array: true,
  method: "post",
  params: {
    projectId: app.projectId,
    attribute:"tunnel",
    orderBy:"ASC",
    startDate: "",
    endDate: ""
  },
  path:""
})
const cardOne = ref({
  name:'事故数量',
  number:0,
  unit:"个",

  color:'blue'
})
const cardTwo = ref({
  name:'缺陷数量',
  number:0,
  unit:"个",
  color:'blue'
})
const cardThree = ref({
  name:'报警数量',
  number:0,
  unit:"个",
  color:'blue'
})
// 事故类型分布
const pieListOne:any = ref([
  // {
  //   value:3.90,
  //   color:'#D00000',
  //   name:"道路塌陷",
  //   unit:'%'
  // },
  // {
  //   value:3.85,
  //   color:'#FFBA00',
  //   name:"交通事故",
  //   unit:'%'
  // },
  // {
  //   value:5.30,
  //   color:'#EF7FEF',
  //   name:"火灾",
  //   unit:'%'
  // },
  // {
  //   value:8.09,
  //   color:'#65E86F',
  //   name:"车辆故障",
  //   unit:'%'
  // },
  // {
  //   value:68.60,
  //   color:'#16CCE3',
  //   name:"危险品泄露",
  //   unit:'%'
  // },
  // {
  //   value:,
  //   color:'',
  //   name:"",
  //   unit:''
  // },
])
// 设备缺陷类型分布
const pieListTwo = ref([
  // {
  //   value:3.95,
  //   color:'#FFBA00',
  //   name:"摄像头",
  //   unit:'%'
  // },
  // {
  //   value:3.39,
  //   color:'#C427FF',
  //   name:"门架",
  //   unit:'%'
  // },
  // {
  //   value:5.08,
  //   color:'#EF7FEF',
  //   name:"可变情报板",
  //   unit:'%'
  // },
  // {
  //   value:7.91,
  //   color:'#65E86F',
  //   name:"雷达",
  //   unit:'%'
  // },
  // {
  //   value:10.17,
  //   color:'#65E8B6',
  //   name:"车道指示器",
  //   unit:'%'
  // },
  // {
  //   value:10.17,
  //   color:'#FFFF33',
  //   name:"照明",
  //   unit:'%'
  // },
  // {
  //   value:10.17,
  //   color:'#2280FF',
  //   name:"风机",
  //   unit:'%'
  // },
  // {
  //   value:69.49,
  //   color:'#16CCE3',
  //   name:"其他",
  //   unit:'%'
  // },
])
// 报警指标类型分布
const pieListThree = ref([
  // {
  //   value:10.61,
  //   color:'#D00000',
  //   name:"CO",
  //   unit:'%'
  // },
  // {
  //   value:13.64,
  //   color:'#FFBA00',
  //   name:"VI",
  //   unit:'%'
  // },
  // {
  //   value:21.21,
  //   color:'#EF7FEF',
  //   name:"温度",
  //   unit:'%'
  // },
  // {
  //   value:21.21,
  //   color:'#65E86F',
  //   name:"湿度",
  //   unit:'%'
  // },
  // {
  //   value:27.27,
  //   color:'#65E8B6',
  //   name:"照度",
  //   unit:'%'
  // },
  // {
  //   value:18.18,
  //   color:'#16CCE3',
  //   name:"其他",
  //   unit:'%'
  // },
  // {
  //   value:,
  //   color:'',
  //   name:"",
  //   unit:''
  // },
])

// 交通安全分析-时段分布
const optionsOne = computed(()=>{
 return getOptionsBar({xData:[
        // '01:00', '02:00', '03:00', '04:00', '05:00',
        // '06:00', '07:00', '08:00', '09:00', '10:00',
      ],color:'#FFDD00',name:'事故数量',type:'bar'})
})

// 交通安全分析-时段分布
const optionsTwo = computed(()=>{
 return getOptionsBar({xData:[
        // '隧道1', '隧道2', '隧道3', '隧道4', '隧道5',
        // '隧道6', '隧道7', '隧道8', '隧道9', '隧道10',
        // '隧道11', '隧道12', '隧道13', '隧道14', '隧道15'
      ],color:'#4F7AFF',name:'事故数量',type:'bar'})
})

// 资产安全分析-时段分布
const optionsThree = computed(()=>{
  const seriesOptions = {
    itemStyle: {
      opacity: 0.8,
      borderRadius: [5, 5, 0, 0], // 顶部圆角
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: 'rgba(255, 167, 79, 1)'
        },
        {
          offset: 1,
          color: 'rgba(255, 174, 79, 0.4)'
        }
      ])
    }
  }
 return getOptionsBar({xData:[
        // '01:00', '02:00', '03:00', '04:00', '05:00',
        // '06:00', '07:00', '08:00', '09:00', '10:00',
      ],name:'报警数量',type:'bar',seriesOptions})
})

// 交通安全分析-空间分布
const optionsFour = computed(()=>{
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
        // '隧道1', '隧道2', '隧道3', '隧道4', '隧道5',
        // '隧道6', '隧道7', '隧道8', '隧道9', '隧道10',
        // '隧道11', '隧道12', '隧道13', '隧道14', '隧道15'
      ],name:'缺陷数量',type:'bar',seriesOptions})
})

// 隧道环境安全分析-时段分布
const optionsFive = computed(()=>{
  const seriesOptions = {
    itemStyle: {
      opacity: 0.8,
      borderRadius: 10, // 顶部圆角
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: 'rgba(250, 94, 125, 1)'
        },
        {
          offset: 1,
          color: 'rgba(250, 94, 124, 0.4)'
        }
      ])
    }
  }
  
 return getOptionsBar({xData:[
        // '01:00', '02:00', '03:00', '04:00', '05:00',
        // '06:00', '07:00', '08:00', '09:00', '10:00',
      ],name:'事故数量',type:'bar',seriesOptions})
})

// 隧道环境安全分析-空间分布
const optionsSix = computed(()=>{
 return getOptionsBar({xData:[
        // '隧道1', '隧道2', '隧道3', '隧道4', '隧道5',
        // '隧道6', '隧道7', '隧道8', '隧道9', '隧道10',
        // '隧道11', '隧道12', '隧道13', '隧道14', '隧道15'
      ],color:'#4F7AFF',name:'报警数量',type:'bar'})
})
// 查询搜索
function handleSearch(value:any){
  queryParams.value.params.startDate = value.startDate
  queryParams.value.params.endDate = value.endDate
  init()
}
const init=()=>{
  getEchartData({},'/trafficAnalyze/countEmergency','交通安全分析统计')
  getEchartData({groupType:"hour"},'/trafficAnalyze/countEmergency','交通安全分析时段分布')
  getEchartData({groupType:"section"},'/trafficAnalyze/countEmergency','交通安全分析空间分布')
  getEchartData({groupType:"type"},'/trafficAnalyze/countEmergency','交通安全分析事故类型分布')
  getEchartData({type:'device_disease',},'/trafficAnalyze/countAlertNum','资产安全分析统计')
  getEchartData({type:'device_disease',groupType:"hour"},'/trafficAnalyze/countDisease','资产安全分析时段分布')
  getEchartData({type:'device_disease',groupType:"section"},'/trafficAnalyze/countDisease','资产安全分析空间分布')
  getEchartData({type:'device_disease',groupType:"type"},'/trafficAnalyze/countDisease','资产安全分析事故类型分布')
  getEchartData({sourceType:'channel',structureType: "section",},'/trafficAnalyze/countAlertNum','隧道环境安全分析统计')
  getEchartData({sourceType:'channel',structureType: "section",groupType:"hour"},'/trafficAnalyze/countAlertNum','隧道环境安全分析时段分布')
  getEchartData({sourceType:'channel',structureType: "section",groupType:"section"},'/trafficAnalyze/countAlertNum','隧道环境安全分析空间分布')
  getEchartData({sourceType:'channel',structureType: "section",groupType:"type"},'/trafficAnalyze/countAlertNum','隧道环境安全分析事故类型分布')
}
const getEchartData = async (query,pathApi,title)=>{
  const obj = {
    ...queryParams.value,
    params: {
      ...queryParams.value.params,
      ...query
    },
    path:pathApi
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
    if(title=='交通安全分析统计'){cardOne.value.number = res.result}else 
    if(title=='交通安全分析空间分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.structureName)
      })
      optionsTwo.value.series[0].data = seriesData
      optionsTwo.value.xAxis.data = xData
    }else if(title=='交通安全分析时段分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
      })
      optionsOne.value.series[0].data = seriesData
      optionsOne.value.xAxis.data = xData
    }else if(title=='交通安全分析事故类型分布'){
      pieListOne.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      res.result.forEach((item:any)=>{
        const objData:any ={
          value:(item.count/total*100).toFixed(2),
          color:getRandomColor(),
          name:item.name,
          unit:'%',
        }
        pieListOne.value.push(objData)
      })
    }else if(title=='资产安全分析统计'){cardTwo.value.number = res.result}
    else if(title=='资产安全分析空间分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.structureName)
      })
      optionsFour.value.series[0].data = seriesData
      optionsFour.value.xAxis.data = xData
    }else if(title=='资产安全分析时段分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
      })
      optionsThree.value.series[0].data = seriesData
      optionsThree.value.xAxis.data = xData
    }else if(title=='资产安全分析事故类型分布'){
      pieListTwo.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      res.result.forEach((item:any)=>{
        const objData:any ={
          value:(item.count/total*100).toFixed(2),
          color:getRandomColor(),
          name:item.diseaseTypeName,
          unit:'%',
        }
        pieListTwo.value.push(objData)
      })
    }else if(title=='隧道环境安全分析统计'){cardThree.value.number = res.result}
    else if(title=='隧道环境安全分析空间分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.structureName)
      })
      optionsSix.value.series[0].data = seriesData
      optionsSix.value.xAxis.data = xData
    }else if(title=='隧道环境安全分析时段分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
      })
      optionsFive.value.series[0].data = seriesData
      optionsFive.value.xAxis.data = xData
    }else if(title=='隧道环境安全分析事故类型分布'){
      pieListThree.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      res.result.forEach((item:any)=>{
        const objData:any ={
          value:(item.count/total*100).toFixed(2),
          color:getRandomColor(),
          name:item.diseaseTypeName,
          unit:'%',
        }
        pieListThree.value.push(objData)
      })
    }
  }else{if(res) ElMessage.error(res.message); }
}
onMounted(()=>{
  queryParams.value.params.startDate = redHeaderTop.value.queryParams.startDate
  queryParams.value.params.endDate = redHeaderTop.value.queryParams.endDate
  init()
})
</script>

<style scoped lang="scss">
.TunnelOperation{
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
