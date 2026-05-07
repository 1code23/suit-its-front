<template>
  <div class="TrafficOperation-feature app-container">
    <HeaderTop ref="redHeaderTop" title="交通运行特征分析" @handleSubmit="handleSearch"></HeaderTop>
    <button @click="removeMarkeers">23</button>
    <div class="body-con">
      <el-row :gutter="20">
        <el-col :span="12">
          <BoxCon title="指标概览" height="141px" >
            <template #content>
              <div class="card-overview">
                <div v-for="(item,index) in overviewList" :key="index" style="width:364px;display: inline-block;">
                  <CardCon :detail="item"></CardCon>
                </div>
              </div>
            </template>
          </BoxCon>
          <BoxCon title="月度特征分析" height="283px" style="margin-top: 20px;">
            <template #content>
              <div style="height: 200px;">
                <PieChart v-if="optionsOne.series[0].data.length" id="one" width="100%" height="100%" :options="optionsOne"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="空间分布及事故数拟合分析" height="444px">
            <template #content>
              <div class="mapCon">
                <!-- <AMap mapId="mapIdCon"/> -->
                <SpaceAmap mapId='trafficOperation' ref='spaceMapRef' name='日均交通量' unit='辆'></SpaceAmap>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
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
        <el-col :span="12">
          <BoxCon title="时段分布" height="420px">
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsThree.series[0].data.length" id="three" width="100%" height="100%" :options="optionsThree"/> 
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="天气拟合分析" height="420px">
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsFour.series[0].data.length" id="four" width="100%" height="100%" :options="optionsFour"/>
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
        </el-col>
      </el-row>
    </div>
  </div>
</template>
<script setup lang="ts">
import {ref, h, getCurrentInstance, onMounted} from 'vue';
import useStore from "@/store";
const { app } = useStore();
import {ElMessage} from "element-plus";

import HeaderTop from '@/views/project/AnalysisAndJudgment/Components/BusinessQuestionBank/HeaderTop/index.vue'
import BoxCon from '@/views/project/AnalysisAndJudgment/Components/BoxCon/index.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'
import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'
import CardCon from '@/views/project/AnalysisAndJudgment/Components/SafetyOperationAnalysis/CardCon/index.vue'
import SpaceAmap from '@/views/project/AnalysisAndJudgment/Components/spaceAmap.vue'

import * as echarts from 'echarts';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
import { de } from 'element-plus/es/locale';
const {getOptionsBar} = useEcharts()
const { proxy }: any = getCurrentInstance();

const spaceMapRef=ref<any>()
const queryParams:any = ref({params: {startDate:'',endDate:''}})//顶部查询
const redHeaderTop:any = ref()
// 指标概览
const overviewList = ref([
  {
    name:'日均交通量',
    number:0,
    unit:"辆",
    color:'blue'
  },
  {
    name:'通行能力',
    number:0,
    unit:"pcu/h",
    color:'yellow'
  },
])
// 折线图片 月度特征分析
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
 return getOptionsBar({xData:[],data:[],color:'#FFA100',name:'日均交通量',type:'line',seriesOptions})
})
// 路段分布
const optionsTwo = computed(()=>{
 return getOptionsBar({xData:[],data:[],name:'日均交通量(辆)',color:'#4FD6FF',type:'bar',barWidth:'26px'})
})
// 时段分布
const optionsThree = computed(()=>{
  return getOptionsBar({xData:[],name:'小时交通量(辆)',type:'bar', color:'#4F7AFF',barWidth:'26px'})
})

// 天气拟合分析
const optionsFour = computed(()=>{
  const gridOptions = {
    right:'10%'
  }
  const seriesOptions = {
    markLine: {
      tooltip: {
        formatter: (params:any)=> {
          return `${params.name}: ${params.value}`;
        }
      },
      data: [{ yAxis: 80, name: '日均交通量', 
        label: {
          formatter: '日均交通量',
          color:'#0058FF',
        }
      }]
    },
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
        '晴天','阴天','雨天','大雾'
      ],name:'日均交通量(辆)',type:'bar',barWidth:'20px',gridOptions,seriesOptions})
})
// 查询
const handleSearch = (value:any)=>{
  queryParams.value = value
  init()
}

// 顶部统计 指标概览接口
async function transferApi({groupType,path,name,array=true}:{groupType?:string,path:string,name:string,array?:boolean}){
  const {direction,startDate,endDate} = queryParams.value

  const params = {
    array,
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
    const {value} = res.result
    
    if(name=='日均交通量'){
      overviewList.value[0].number = value
    }
    if(name=='通行能力'){
      overviewList.value[1].number = value
    }
    if(name=='月度特征分析'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.vehNum)
        xData.push(item.month)
      })
      optionsOne.value.series[0].data = seriesData
      optionsOne.value.xAxis.data = xData
    }
    if(name=='路段分布'){
      // optionsTwo
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.vehNum)
        xData.push(item.section_name)
      })
      optionsTwo.value.series[0].data = seriesData
      optionsTwo.value.xAxis.data = xData
    }
    if(name=='时段分布'){
      // optionsThree
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.vehNum)
        xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
      })
      optionsThree.value.series[0].data = seriesData
      optionsThree.value.xAxis.data = xData
    }
    if(name=='空间分布及事故数拟合分析'){
      console.log(res,'999999999')
    }
  }
}
function init(){
  // transferApi({path:'/trafficAnalyze/countVum',name:"日均交通量",array:false})
  // transferApi({path:'/trafficAnalyze/countVum',name:"通行能力",array:false})

  // transferApi({groupType:'month',path:'/trafficAnalyze/countAvgVumByDay',name:"月度特征分析"})
  // transferApi({groupType:'section',path:'/trafficAnalyze/countAvgVumByDay',name:"路段分布"})
  // transferApi({groupType:'hour',path:'/trafficAnalyze/countAvgVumByDay',name:"时段分布"})
  // transferApi({groupType:'direction_section',path:'/trafficAnalyze/countAvgVumByDay',name:"空间分布及事故数拟合分析"})
  getSpaceData()//获取日均交通量数据
  // getAccidentData()//获取事故数据
}
onMounted(()=>{
  queryParams.value = redHeaderTop.value.queryParams
  init()
})

const getSpaceData = async () => {
  let obj = {
array: true,
method: "post",
params: {
  projectId: app.projectId,
  groupType: "direction_section",
  direction:queryParams.value.direction,
  // startDate: queryParams.value.startDate,
  // endDate:queryParams.value.endDate
  startDate: "2025-01-01 00:00:00",
  endDate: "2025-06-30 23:59:59"
}, path:"/trafficAnalyze/countAvgVumByDay"
};
  const api = await proxy.$api();
  const resAccidentCountList = await api.api.datawayRest.transfer.request({...obj,path:"/trafficAnalyze/countEmergency"});
  const resSpaceCountList = await api.api.dataWayDorisRest.transfer.request(obj);
  const res = await api.api.trafficStructureRest.getProjectMileagePath.request({projectId: app.projectId});
  let AccidentList=[]//事故数据
  if(resAccidentCountList&&resAccidentCountList.success){
    AccidentList=resAccidentCountList.result||[]
  }else{if(resAccidentCountList) ElMessage.error(resAccidentCountList.message); }
  if(resSpaceCountList&&resSpaceCountList.success){
    removeLine()
    // removeMarkeers()
    let list=resSpaceCountList.result||[]
    // let list=[{count: 22,direction_section_id: 703},{count: 90,direction_section_id: 749},{count: 40,direction_section_id: 802},{count: 60,direction_section_id: 871},{count: 80,direction_section_id: 938},{count: 40,direction_section_id: 1009},{count: 120,direction_section_id: 1063}]
    if(res&&res.success&&res.result.length>0){
      let latLngArray:any = []
      let roadList= res.result[0].path||[]//阳信高速线路所有经纬度数据
      let colorList:any =[]//颜色数组
      const colorRanges = [
        { min: 0, max: 20, color: '#63A103' },
        { min: 20, max: 40, color: '#ABCC78' },
        { min: 40, max: 60, color: '#FFFF00' },
        { min: 60, max: 80, color: '#F59A23' },
        { min: 80, max: 90, color: '#FF0000' },
        { min: 90, max: Infinity, color: '#D9001B' } // 最大区间用Infinity表示
      ];
      roadList.forEach((item:any)=>{
        latLngArray.push([item.longitude,item.latitude])
        // 查找当前structureId在list中匹配的项
        const matchedItem = list.find(
          (listItem) => listItem.direction_section_id === item.structureId
        );
        if (matchedItem) {
          // 存在匹配项，根据vehNum值判断颜色
          const { vehNum } = matchedItem;
          // 遍历配置表查找匹配的区间
          const matchedRange = colorRanges.find(range => vehNum >= range.min && vehNum < range.max);
          // 找到则用对应颜色，未找到默认用第一个
          colorList.push(matchedRange ? matchedRange.color : colorRanges[0].color);
        } else {
          colorList.push('#63A103');// 无匹配项，默认添加#63A103
        }
// 事故数据经纬度
      AccidentList.forEach(accidentItem => {
        // 找到structureId匹配的项
        if (accidentItem.structureId === item.structureId) {
          // 添加lng和lat字段，值来自roadList
          accidentItem.lng = item.longitude;
          accidentItem.lat = item.latitude;
          accidentItem.value = accidentItem.count;
          accidentItem.text = accidentItem.count.toString();
        }
    }); 

      })
      spaceMapRef.value.DrawLine(
        [{
          geometry: {
              type: 'LineString',
              coordinates: latLngArray
          }
        }],
      '交通运行分析热力图',
      {
        width:'12',
        // color:['#63A103','#ABCC78','#FFFF00','#F59A23','#FF0000','#D9001B'],
        color:colorList,
      }
      )
      // 事故数据撒点
      // const markerData= [
      //   { lng: 111.14, lat: 22.12, value: 5, text: '5' },
      //   { lng: 111.20, lat: 22.13, value: 30, text: '30' },
      //   { lng: 111.13, lat: 22.11, value: 100, text: '100' }
      // ];
      const colorRules = [
        {max: 20, color: '#63A103' },
        {max: 40, color: '#ABCC78' },
        {max: 60, color: '#FFFF00' },
        {max: 80, color: '#F59A23' },
        {max: 90, color: '#FF0000' },
        {max: Infinity, color: '#D9001B' } // 最大区间用Infinity表示
      ];
      const sizeRules = [
        { max: 20, size: 25,fontSize:12 },
        { max: 40, size: 30,fontSize:14 },
        { max: 60, size: 40,fontSize:16},
        { max: 80, size: 50,fontSize:18 },
        { max: 90, size: 55,fontSize:19 },
        { max: Infinity, size: 60,fontSize:20 },
      ]; 
      spaceMapRef.value.addCountMarkers(AccidentList,'交通运行事故数',colorRules,sizeRules)
    }else{
    if(res) ElMessage.error(res.message); 
    }
  }else{
  if(resSpaceCountList) ElMessage.error(resSpaceCountList.message); 
  }
}
const getAccidentData = async () => {
  const obj = {
array: true,
method: "post",
params: {
direction: "",
startDate: "2021-01-20 13:00:00",
endDate: "2026-01-23 12:28:47"
}, path:"/trafficAnalyze/countEmergencyStructureDistribution"
};
  const api = await proxy.$api();
  const resSpaceCountList = await api.api.datawayRest.transfer.request(obj);
  const res = await api.api.trafficStructureRest.getProjectMileagePath.request({projectId: app.projectId});
  if(resSpaceCountList&&resSpaceCountList.success){
    removeLine()
    // removeMarkeers()
    let list=resSpaceCountList.result||[]
    // let list=[{count: 22,structure_id: 703},{count: 90,structure_id: 749},{count: 40,structure_id: 802},{count: 60,structure_id: 871},{count: 80,structure_id: 938},{count: 40,structure_id: 1009},{count: 120,structure_id: 1063}]
    if(res&&res.success&&res.result.length>0){
      let latLngArray:any = []
      let roadList= res.result[0].path||[]//阳信高速线路所有经纬度数据
      let colorList:any =[]//颜色数组
      const colorRanges = [
        { min: 0, max: 20, color: '#63A103' },
        { min: 20, max: 40, color: '#ABCC78' },
        { min: 40, max: 60, color: '#FFFF00' },
        { min: 60, max: 80, color: '#F59A23' },
        { min: 80, max: 90, color: '#FF0000' },
        { min: 90, max: Infinity, color: '#D9001B' } // 最大区间用Infinity表示
      ];
      roadList.forEach((item:any)=>{
        latLngArray.push([item.longitude,item.latitude])
        // 查找当前structureId在list中匹配的项
        const matchedItem = list.find(
          (listItem) => listItem.structure_id === item.structureId
        );
        if (matchedItem) {
          // 存在匹配项，根据count值判断颜色
          const { count } = matchedItem;
          // 遍历配置表查找匹配的区间
          const matchedRange = colorRanges.find(range => count >= range.min && count < range.max);
          // 找到则用对应颜色，未找到默认用第一个
          colorList.push(matchedRange ? matchedRange.color : colorRanges[0].color);
        } else {
          colorList.push('#63A103');// 无匹配项，默认添加#63A103
        }

      })
      spaceMapRef.value.DrawLine(
        [{
          geometry: {
              type: 'LineString',
              coordinates: latLngArray
          }
        }],
      '交通运行分析热力图',
      {
        width:'12',
        // color:['#63A103','#ABCC78','#FFFF00','#F59A23','#FF0000','#D9001B'],
        color:colorList,
      }
      )
    }else{
    if(res) ElMessage.error(res.message); 
    }
  }else{
  if(resSpaceCountList) ElMessage.error(resSpaceCountList.message); 
  }
 const markerData= [
  { lng: 111.14, lat: 22.12, value: 5, text: '5' },
  { lng: 111.20, lat: 22.13, value: 30, text: '30' },
  { lng: 111.13, lat: 22.11, value: 100, text: '100' }
];
const colorRules = [
  {max: 20, color: '#63A103' },
  {max: 40, color: '#ABCC78' },
  {max: 60, color: '#FFFF00' },
  {max: 80, color: '#F59A23' },
  {max: 90, color: '#FF0000' },
  {max: Infinity, color: '#D9001B' } // 最大区间用Infinity表示
];
const sizeRules = [
  { max: 20, size: 25,fontSize:12 },
  { max: 40, size: 30,fontSize:14 },
  { max: 60, size: 40,fontSize:16},
  { max: 80, size: 50,fontSize:18 },
  { max: 90, size: 55,fontSize:19 },
  { max: Infinity, size: 60,fontSize:20 },
]; 
spaceMapRef.value.addCountMarkers(markerData,'交通运行事故数',colorRules,sizeRules)
}
//移除渐变线路
const removeLine = () => {
  spaceMapRef.value.removeLine('交通运行分析热力图')
}
//移除渐变线路
const removeMarkeers = () => {
  spaceMapRef.value.removeCountMarkers('交通运行事故数')
}
</script>

<style scoped lang="scss">
.TrafficOperation-feature{
  .body-con{
    margin-top: 20px;
    .card-overview{
      display: flex;
      justify-content: space-between;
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
