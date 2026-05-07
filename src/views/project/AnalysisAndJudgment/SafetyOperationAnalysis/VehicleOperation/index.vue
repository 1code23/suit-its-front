<!-- 车辆运营安全分析 -->
<template>
  <div class="VehicleOperation app-container">
    <!-- 车辆运营安全分析 -->
    <HeaderTop ref="redHeaderTop" title="车辆运营安全分析" @handleSubmit="handleSearch"></HeaderTop>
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
                <PieChart v-if="optionsOne.xAxis.data.length" id="one" width="100%" height="100%" :options="optionsOne"/> 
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
                <SpaceAmap mapId='relatedVehicles' ref='spaceMapRef' name='平均持续时长' unit='(小时)'></SpaceAmap>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="天气影响分析" height="420px">
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsTwo.xAxis.data.length" id="two" width="100%" height="100%" :options="optionsTwo"/>
                <LineNoData v-else height="100%"></LineNoData> 
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="路段分布" height="420px">
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsThree.xAxis.data.length" id="three" width="100%" height="100%" :options="optionsThree"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="危险驾驶类型占比" height="420px">
            <template #content>
              <PieEcharts width="250px" height="250px" :dataList="pieList" subtext="危险驾驶类型"/>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="时段分布" height="420px">
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsFour.xAxis.data.length" id="four" width="100%" height="100%" :options="optionsFour"/> 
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
import SpaceAmap from '@/views/project/AnalysisAndJudgment/Components/spaceAmap.vue'
import {useSetLine} from '@/views/project/AnalysisAndJudgment/Components/processingGranientLineData.ts'
import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'

import * as echarts from 'echarts';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
const {getOptionsBar} = useEcharts()
const { proxy }:any = getCurrentInstance();
import {getRandomColor} from '@/utils'

import useStore from '@/store';
const { app } = useStore();

const spaceMapRef:any = ref()//地图ref
const {getRoadData} = useSetLine({spaceMapRef})
const queryParams:any = ref({})//顶部查询
const redHeaderTop = ref()

// 指标概览
const overviewList = ref<any[]>([
  {
    name:'涉事车辆数',
    number:0,
    unit:"辆",
    color:'blue'
  },
  {
    name:'危险驾驶次数',
    number:0,
    unit:"次",
    color:'yellow'
  },
])
// 危险驾驶类型占比
const pieList =ref<any[]>([
//   {
//     value:46,
//     color:'#6ee28a',
//     title:'大客车',
//     name:"数量",
//     unit:'',
//     pro:'46.12'
//   },
//   {
//     value:18,
//     color:'#ffc300',
//     title:'大货车',
//     name:"数量",
//     unit:'',
//     pro:'17.54'
//   },
//   {
//     value:36,
//     color:'#e60012',
//     title:'危化品车',
//     name:"管控次数",
//     unit:'',
//     pro:'36.34'
//   }
])
// 折线图片 月度分布趋势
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
 return getOptionsBar({xData:[
        // '2024-01', '2024-02', '2024-03', '2024-04', '2024-05',
        // '2024-06', '2024-07', '2024-08', '2024-09', '2024-10',
        // '2024-11', '2024-12'
      ],data:[],color:'#FFA100',name:'涉事车辆数',type:'line',seriesOptions})
})

//第一个柱状图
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
        // '晴天','阴天','雨天','大雾'
      ],name:'涉事车辆数(次)',type:'bar',barWidth:'20px',seriesOptions})
})
// 第二个柱状图
const optionsThree = computed(()=>{
 return getOptionsBar({xData:[
        // '路段1', '路段2', '路段3', '路段4', '路段5',
        // '路段6', '路段7', '路段8', '路段9', '路段10',
        // '路段11', '路段12', '路段13', '路段14', '路段15'
      ],name:'涉事车辆数(个)',color:'#4FD6FF',type:'bar',barWidth:'26px'})
})
// 第三个柱状图
const optionsFour = computed(()=>{

  return getOptionsBar({xData:[
        // '01:00', '02:00', '03:00', '04:00', '05:00',
        // '06:00', '07:00', '08:00', '09:00', '10:00',
      ],name:'涉事车辆数',type:'bar', color:'#4F7AFF',barWidth:'20px'})
})
// 查询搜索
function handleSearch(value:any){
  queryParams.value = value
  init()
}
async function datawayTransferApi({groupType,type,sourceType,orderBy,name,path,array=true}:{groupType?:string,type?:string,sourceType?:string,orderBy:string,name:string,path:string,array?:boolean}){
  const {startDate,endDate} = queryParams.value
  const params = {
    array,
    method: "post",
    params: {
      projectId: app.projectId,
      startDate,
      endDate,
      orderBy,
      sourceType,

      type,
      groupType
    },
    path
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(params)
  if(res.success){
    if (name === '涉事车辆数') {
      const { accidentVehicleCount } = res.result;
      overviewList.value[0].number = accidentVehicleCount;
    }
    if (name === '危险驾驶次数') {
      overviewList.value[1].number = res.result;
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
    if(name=='天气影响分析'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.weather_condition)
      })
      optionsTwo.value.series[0].data = seriesData
      optionsTwo.value.xAxis.data = xData
    }
    if(name=='路段分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.structureName)
      })
      optionsThree.value.series[0].data = seriesData
      optionsThree.value.xAxis.data = xData
    }
    if(name=='时段分布'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.count)
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
      })
      optionsFour.value.series[0].data = seriesData
      optionsFour.value.xAxis.data = xData
    }
    if(name=='危险驾驶类型占比'){
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      pieList.value = []
      res.result.forEach((item:any)=>{
        const obj:any ={
          value:item.count,
          color:getRandomColor(),
          title: item.vehType,
          name:"数量",
          unit:'',
          pro:(item.count/total*100).toFixed(2)
        }
        pieList.value.push(obj)
      })
    }
    if(name=='涉事车辆数空间分布'){
      getRoadData(res.result,'structureId','车辆运营安全分析涉事车辆数空间分布')
    }
  }
}
function init(){
  datawayTransferApi({name:'涉事车辆数',path:'/trafficAnalyze/countEmergencyIndex',orderBy:'ASC',array:false})
  datawayTransferApi({name:'危险驾驶次数',path:'/trafficAnalyze/countAlertNum',orderBy:'ASC',array:false,sourceType:'op_alert_vehicle'})
  datawayTransferApi({name:'月度分布趋势',path:'/trafficAnalyze/countEmergency',orderBy:'ASC',array:true,groupType:"month",type:'accidentVehicle'})
  datawayTransferApi({name:'天气影响分析',path:'/trafficAnalyze/countEmergency',orderBy:'ASC',array:true,groupType:"weather",type:'accidentVehicle'})
  datawayTransferApi({name:'路段分布',path:'/trafficAnalyze/countEmergency',orderBy:'ASC',array:true,groupType:"section",type:'accidentVehicle'})
  datawayTransferApi({name:'时段分布',path:'/trafficAnalyze/countEmergency',orderBy:'ASC',array:true,groupType:"hour",type:'accidentVehicle'})
  datawayTransferApi({name:'危险驾驶类型占比',path:'/trafficAnalyze/countAlertNum',orderBy:'DESC',array:true,groupType:"type",sourceType:'op_alert_vehicle'})
  datawayTransferApi({name:'涉事车辆数空间分布',path:'/trafficAnalyze/countEmergency',orderBy:'ASC',array:true,groupType:"direction_section",type:'accidentVehicle'})
}
onMounted(()=>{
  queryParams.value = redHeaderTop.value.queryParams
  init()
})
</script>

<style scoped lang="scss">
.VehicleOperation{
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
