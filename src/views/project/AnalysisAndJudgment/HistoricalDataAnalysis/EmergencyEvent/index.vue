<!-- 应急事件 -->
<template>
  <div class="emergency-event app-container">
    <!-- <MyCard title="应急事件管控分析">
    </MyCard> -->
    <HeaderTop title="应急事件管控分析" @handleSubmit="handleSearch"></HeaderTop>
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
          <BoxCon title="路段分布" height="353px" style="margin-top: 20px;" :isShowSort="true" v-model:sort="sortRoad">
            <template #content>
              <div style="height: 270px;">
                <PieChart v-if="optionsOne.series[0].data.length" id="one" width="100%" height="100%" :options="optionsOne"/>
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="空间分布" height="514px" >
            <template #content>
              <div class="mapCon">
                <!-- <AMap :mapId="mapIdCon"/> -->
                <SpaceAmap mapId='EventControl' ref='spaceMapRef' name='应急事件数' unit='起'></SpaceAmap>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row class="bottom-row" :gutter="20">
        <el-col :span="12">
          <BoxCon title="事件类型占比">
            <template #content>
              <PieEcharts :dataList="pieList" subtext="事件类型" :isShowCompare="true"/>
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
import {ref, h, getCurrentInstance, onMounted} from 'vue';
import useStore from "@/store";
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const router = useRouter();
import {ElMessage} from "element-plus";
import HeaderTop from '@/views/project/AnalysisAndJudgment/Components/HistoricalDataAnalysis/HeaderTop/index.vue'
import BoxCon from '@/views/project/AnalysisAndJudgment/Components/BoxCon/index.vue'

import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import AMap from '@/views/dashboard/components/BDMap/AMap.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'

import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'
import SpaceAmap from '@/views/project/AnalysisAndJudgment/Components/spaceAmap.vue'

import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
import { getProjectMileagePath } from '@/views/project/visualizedOperationScreen/hook/cacheApiData';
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
const sortRoad = ref('DESC')//DESC 降序 ASC 升序
const spaceMapRef=ref<any>()

// 指标概览
const overviewList = ref([
  {
    name:'应急事件数',
    number:0,
    unit:"件",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'red'
  },
  {
    name:'平均到达时长',
    number:0,
    unit:"min",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'blue'
  },
  {
    name:'平均处置时长',
    number:0,
    unit:"min",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'yellow'
  }
])
// 饼图
const pieList = ref([
  // {
  //   value:0,
  //   color:'#FFBA00',
  //   name:"车辆抛锚",
  //   unit:'%',
  // },
  // {
  //   value:0,
  //   color:'#0893F8',
  //   name:"车辆事故",
  //   unit:'%',
  // },
  // {
  //   value:0,
  //   color:'#E67CFF',
  //   name:"施工作业",
  //   unit:'%',
  // },
  // {
  //   value:0,
  //   color:'#19DBBD',
  //   name:"交通管制",
  //   unit:'%',
  // },
  // {
  //   value:0,
  //   color:'#65E86F',
  //   name:"恶劣天气",
  //   unit:'%',
  // },
])
// 第一个柱状图
const optionsOne = computed(()=>{
  return getOptionsBar({xData:[],color:'#FFDD00',name:'应急事件数(个)',barWidth:26,data:[]})
//  return getOptionsBar({xData:[
//         '路段1', '路段2', '路段3', '路段4', '路段5',
//         '路段6', '路段7', '路段8', '路段9', '路段10',
//         '路段11', '路段12', '路段13', '路段14', '路段15'
//       ],color:'#FFDD00',name:'应急事件数(个)',barWidth:15})
})
// 第二个柱状图
const optionsTwo = computed(()=>{
 return getOptionsBar({xData:[],color:'#4F7AFF',name:'应急事件数(个)',barWidth:26,data:[]})
//  return getOptionsBar({xData:[
//         '01:00', '02:00', '03:00', '04:00', '05:00',
//         '06:00', '07:00', '08:00', '09:00', '10:00',
//       ],color:'#4F7AFF',name:'应急事件数(个)',barWidth:26})
})
// 筛选
function handleSearch(value:any){
  queryParams.value.params.direction = value.direction
  // queryParams.value.params.startDate = '2021-01-20 13:00:00'
  // queryParams.value.params.endDate = '2026-01-23 12:28:47'
  queryParams.value.params.startDate = value.startDate
  queryParams.value.params.endDate = value.endDate
  getOverview()//获取指标概览数据
  getRoadData()//获取路段分布数据
  getSpaceData()//获取空间分布数据
  getEventType()//获取事件类型占比数据
  getHourData()//获取时段分布数据
}
const getOverview = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params,startDate:queryParams.value.params.startDate.split(' ')[0],endDate:queryParams.value.params.endDate.split(' ')[0]},
    path:"/trafficAnalyze/countEmergencyComparison"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
    overviewList.value[0].number =res.result[0].emeCount
    overviewList.value[0].ringNum =res.result[0].mom_growth_rate
    overviewList.value[0].sameNum =res.result[0].yoy_growth_rate
  }else{
   if(res) ElMessage.error(res.message);
  }
   const obj1 = {
    ...queryParams.value,
    params: { ...queryParams.value.params},
    path:"/trafficAnalyze/countEmergencyAvgComparison"
  };
  const res1 = await api.api.datawayRest.transfer.request(obj1);
  if(res1&&res.success){
    overviewList.value[1].number =res1.result[0].handlingDuration
    overviewList.value[1].ringNum =res1.result[0].handling_mom_growth_rate
    overviewList.value[1].sameNum =res1.result[0].handling_yoy_growth_rate
    overviewList.value[2].number =res1.result[0].arrivalDuration
    overviewList.value[2].ringNum =res1.result[0].arrival_mom_growth_rate
    overviewList.value[2].sameNum =res1.result[0].arrival_yoy_growth_rate
  }else{
   if(res1) ElMessage.error(res1.message);
  }
}
const getEventType = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params},
    path:"/trafficAnalyze/countEmergencyTypePercentage"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
    let colorArray=['#FFBA00','#0893F8','#E67CFF','#19DBBD','#65E86F']
    const total = res.result.reduce((total,item)=>total+=item.typeCount,0)
    pieList.value=res.result.map((item:any,index:number)=>{
      return {
        value:item.typeCount,
        name:item.typeName,
        color:colorArray[index],
        compare:(item.typeCount/total*100).toFixed(2),
        unit:'%'
      }
    })
  }else{
   if(res) ElMessage.error(res.message);
  }
}
// const getSpaceData = async () => {
//   // const obj = {
//   //   ...queryParams.value,
//   //   params: { ...queryParams.value.params},
//   //   path:"/trafficAnalyze/countEmergencyStructureDistribution"
//   // };
//    const obj = {
//     ...queryParams.value,
//     params: { ...queryParams.value.params,groupType:'direction_section',projectId:app.projectId},
//     path:"/trafficAnalyze/countEmergencyStructureDistribution"
//   };
//   const api = await proxy.$api();
//   const resSpaceCountList = await api.api.datawayRest.transfer.request(obj);
//   const res = await api.api.trafficStructureRest.getProjectMileagePath.request({projectId: app.projectId});
//   if(resSpaceCountList&&resSpaceCountList.success){
//     removeLine()
//     let list=resSpaceCountList.result||[]
//     // let list=[{count: 22,structure_id: 703},{count: 90,structure_id: 749},{count: 40,structure_id: 802},{count: 60,structure_id: 871},{count: 80,structure_id: 938},{count: 40,structure_id: 1009},{count: 120,structure_id: 1063}]
//     if(res&&res.success&&res.result.length>0){
//       let latLngArray:any = []
//       let roadList= res.result[0].path||[]//阳信高速线路所有经纬度数据
//       // let roadList= res.result.reduce((acc, item) => {
//       //   // 将每个item.path中的元素添加到累加器
//       //   return acc.concat(item.path);
//       // }, [])
//       let colorList:any =[]//颜色数组
//       const colorRanges = [
//         { min: 0, max: 20, color: '#63A103' },
//         { min: 20, max: 40, color: '#ABCC78' },
//         { min: 40, max: 60, color: '#FFFF00' },
//         { min: 60, max: 80, color: '#F59A23' },
//         { min: 80, max: 90, color: '#FF0000' },
//         { min: 90, max: Infinity, color: '#D9001B' } // 最大区间用Infinity表示
//       ];
//       roadList.forEach((item:any)=>{
//         latLngArray.push([item.longitude,item.latitude])
//         // colorList.push('#63A103')
//         // 查找当前structureId在list中匹配的项
//         const matchedItem = list.find(
//           (listItem) => listItem.structure_id === item.structureId
//         );
//         if (matchedItem) {
//           // 存在匹配项，根据count值判断颜色
//           const { count } = matchedItem;
//           // 遍历配置表查找匹配的区间
//           const matchedRange = colorRanges.find(range => count >= range.min && count < range.max);
//           // 找到则用对应颜色，未找到默认用第一个
//           colorList.push(matchedRange ? matchedRange.color : colorRanges[0].color);
//         } else {
//           // 无匹配项，默认添加#63A103
//           colorList.push('#63A103');
//         }

//       })
//       spaceMapRef.value.DrawLine(
//         [{
//           geometry: {
//               type: 'LineString',
//               coordinates: latLngArray
//               // coordinates: [
//               //     [106.46511017225053, 29.57895992140978],
//               //     [106.47775831382684, 29.588508247138453],
//               //     [106.47933933152389, 29.5964226147607],
//               //     [106.48825052217992, 29.609109418994105],
//               //     [106.51239697428015, 29.617650121451547],
//               //     [106.52030206276535, 29.61802690031047],
//               //     [106.5351061375649, 29.621920198526308],
//               //     [106.53970546177446, 29.620915490952946],
//               //     [106.54487970151023, 29.62392958331314],
//               //     [106.55839021637583, 29.626064510293723]
//               // ]
//           }
//         }],
//       '应急事件管控分析热力图',
//       {
//         width:'12',
//         // color:['#63A103','#ABCC78','#FFFF00','#F59A23','#FF0000','#D9001B'],
//         color:colorList,
//       }
//       )
//     }else{
//     if(res) ElMessage.error(res.message);
//     }
//   }else{
//   if(resSpaceCountList) ElMessage.error(resSpaceCountList.message);
//   }

// }
//移除渐变线路
const getSpaceData = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params, groupType: 'direction_section', projectId: app.projectId },
    path: "/trafficAnalyze/countEmergencyStructureDistribution"
  };

  const api = await proxy.$api();
  const resSpaceCountList = await api.api.datawayRest.transfer.request(obj);
  // const res = await api.api.trafficStructureRest.getProjectMileagePath.request({ projectId: app.projectId });
  const result = await getProjectMileagePath(app.projectId);

  if (resSpaceCountList && resSpaceCountList.success) {
    removeLine(); // 先清除已有线路
    const list = resSpaceCountList.result || [];

    if (result && result.length > 0) {
      // 定义颜色范围配置
      const colorRanges = [
        { min: 0, max: 20, color: '#63A103' },
        { min: 20, max: 40, color: '#ABCC78' },
        { min: 40, max: 60, color: '#FFFF00' },
        { min: 60, max: 80, color: '#F59A23' },
        { min: 80, max: 90, color: '#FF0000' },
        { min: 90, max: Infinity, color: '#D9001B' }
      ];

      // 遍历res.result中的每个元素，为每个元素绘制线路
      result.forEach((item: any, index: number) => {
        const roadList = item.path || []; // 当前元素的经纬度数据
        if (roadList.length === 0) return; // 跳过空数据

        // 处理经纬度和颜色
        const latLngArray: any = [];
        const colorList: any = [];

        roadList.forEach((point: any) => {
          // 收集经纬度
          latLngArray.push([point.longitude, point.latitude]);

          // 计算对应颜色
          const matchedItem = list.find((listItem: any) => listItem.structure_id === point.structureId);
          if (matchedItem) {
            const { count } = matchedItem;
            const matchedRange = colorRanges.find(range => count >= range.min && count < range.max);
            colorList.push(matchedRange ? matchedRange.color : colorRanges[0].color);
          } else {
            colorList.push('#63A103'); // 默认颜色
          }
        });

        // 绘制线路：使用动态标识（原标识+数组下标）
        const lineKey = `应急事件管控分析热力图-${index}`;
        spaceMapRef.value.DrawLine(
          [{
            geometry: {
              type: 'LineString',
              coordinates: latLngArray
            }
          }],
          lineKey, // 动态标识
          {
            width: '12',
            color: colorList
          }
        );
      });
    }
  } else if (resSpaceCountList) {
    ElMessage.error(resSpaceCountList.message);
  }
};
const removeLine = () => {
  // spaceMapRef.value.removeLine('应急事件管控分析热力图')
  spaceMapRef.value.removeAllGradientLines()
}
const getHourData = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params,groupType:'hour',projectId:app.projectId},
    path:"/trafficAnalyze/countEmergency"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
    const seriesData:any = []
    const xData:any = []
    res.result.forEach((item:any)=>{
      seriesData.push(item.count)
      xData.push(item.hour>=10?item.hour+':00':'0'+item.hour+':00')
    })
    optionsTwo.value.series[0].data = seriesData
    optionsTwo.value.xAxis.data = xData
  }else{
   if(res) ElMessage.error(res.message);
  }
}
const getRoadData = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params,groupType:'section',orderBy:sortRoad.value,projectId:app.projectId},
    path:"/trafficAnalyze/countEmergency"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
   const xData:any = []
    const seriesData:any = []
    res.result.forEach((item:any)=>{
      xData.push(item.structureName)
      seriesData.push(item.count)
    })
    optionsOne.value.xAxis.data = xData
    optionsOne.value.series[0].data = seriesData
  }else{
   if(res) ElMessage.error(res.message);
  }
}// 排序
watch(()=>sortRoad.value,(value)=>{
  getRoadData()//路段分布
})
</script>

<style scoped lang="scss">
.emergency-event{
  .body-con{
    margin-top: 20px;
    .card-overview{
      display: flex;
      justify-content: space-between;
    }
    .mapCon{
      width: 100%;
      height: 450px
    }
    .bottom-row{
      height: 420px;
      margin-top: 20px;
    }
  }
}
</style>
