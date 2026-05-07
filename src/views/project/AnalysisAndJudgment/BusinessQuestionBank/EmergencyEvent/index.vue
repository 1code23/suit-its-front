<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-07-07 13:53:07
 * @Description: 应急事件特征分析
 * @FilePath: \suit-its-front-yangxin\src\views\project\AnalysisAndJudgment\BusinessQuestionBank\EmergencyEvent\index.vue
 * @LastEditTime: 2025-07-08 16:41:56
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->
<template>
  <div class="EmergencyEvent-feature app-container">
    <HeaderTop title="应急事件特征分析" :isShowDirection='false' @handleSubmit="handleSearch"></HeaderTop>
    <div class="body-con">
      <el-row :gutter="20">
        <el-col :span="24">
          <BoxCon title="指标概览" height="141px" >
            <template #content>
              <div class="card-overview">
                <div v-for="(item,index) in overviewList" :key="index" style="width:248px;display: inline-block;">
                  <!-- <OverviewCard :detail="item"></OverviewCard> -->
                   <CardCon :detail="item"></CardCon>
                </div>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="事件类型占比" height="444px" >
            <template #content>
              <PieEcharts width="250px" height="250px" :isShowCompare='true' :dataList="pieList" subtext="事件类型"/>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="空间分布" height="444px" >
            <template #content>
              <div class="mapCon">
                <!-- <AMap mapId="mapIdCon"/> -->
                <SpaceAmap mapId='EventCharacteristics' ref='spaceMapRef' name='事件数量' unit='起'></SpaceAmap>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="应急处置特征分析" height="650px" >
            <template #content>
              <div style="height: 270px;">
                <PieChart v-if="optionsOne.series[0].data.length" id="one" width="100%" height="100%" :options="optionsOne" bottomTitle="到达时长（min）"/>
                <LineNoData v-else height="100%"></LineNoData>
              </div>
               <div style="height: 270px;margin-top: 30px;">
                <PieChart v-if="optionsThree.series[0].data.length" id="three" width="100%" height="100%" :options="optionsThree" bottomTitle="处置时长（min）"/>
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="交通影响特征分析" height="355px" >
            <template #content>
              <div style="height: 270px;">
                <PieChart v-if="optionsTwo.series[0].data.length" id="two" width="100%" height="100%" :options="optionsTwo" bottomTitle="最大致堵长度（m）"/>
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
       <!-- <el-row :gutter="20" style="margin-top: 20px;">
        <el-col :span="12">
          <BoxCon title="应急处置特征分析" height="305px" >
            <template #content>
              <div style="height: 270px;">
                <PieChart v-if="optionsThree.series[0].data.length" id="three" width="100%" height="100%" :options="optionsThree" bottomTitle="处置时长（min）"/>
                <LineNoData v-else height="100%"></LineNoData>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row> -->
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

import CardCon from '@/views/project/AnalysisAndJudgment/Components/SafetyOperationAnalysis/CardCon/index.vue'
import SpaceAmap from '@/views/project/AnalysisAndJudgment/Components/spaceAmap.vue'

import * as echarts from 'echarts';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
import { getProjectMileagePath } from '@/views/project/visualizedOperationScreen/hook/cacheApiData';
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
// 指标概览
const overviewList = ref([
  {
    name:'平均到达时间',
    number:0,
    unit:"min",
    // ringNum:1,//环比
    // sameNum:-10,//同比
    color:'blue'
  },
  {
    name:'平均最大致堵长度',
    number:0,
    unit:"km",
    // ringNum:0,//环比
    // sameNum:0,//同比
    color:'yellow'
  },
  {
    name:'运营人员耗用',
    number:0,
    unit:"人/h",
    // ringNum:0,//环比
    // sameNum:1,//同比
    color:'green'
  }, {
    name:'平均处置时长',
    number:0,
    unit:"min",
    // ringNum:0,//环比
    // sameNum:1,//同比
    color:'lightYellow'
  }, {
    name:'平均致堵时长',
    number:0,
    unit:"min",
    // ringNum:0,//环比
    // sameNum:1,//同比
    color:'purple'
  }, {
    name:'运营车辆耗用',
    number:0,
    unit:"辆/h",
    // ringNum:0,//环比
    // sameNum:1,//同比
    color:'red'
  }
])
const spaceMapRef=ref<any>()
// 事件类型占比
const pieList = ref([
  // {
  //   value:12.44,
  //   color:'#FFBA00',
  //   name:"车辆抛锚",
  //   unit:'%',
  // },
  // {
  //   value:12.26,
  //   color:'#0893F8',
  //   name:"车辆事故",
  //   unit:'%',
  // },
  // {
  //   value:16.87,
  //   color:'#E67CFF',
  //   name:"施工作业",
  //   unit:'%',
  // },{
  //   value:25.75,
  //   color:'#19DBBD',
  //   name:"交通管制",
  //   unit:'%',
  // },{
  //   value:32.68,
  //   color:'#65E86F',
  //   name:"恶劣天气",
  //   unit:'%',
  // }
])

// 应急处置特征分析 折线图片
// const optionsOne = computed(()=>{
//   const seriesOptions = {
//     areaStyle: {
//       opacity: 0.8,
//       color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
//         {
//           offset: 0,
//           color: 'rgba(255, 161, 0, 0.5)'
//         },
//         {
//           offset: 1,
//           color: 'rgba(255, 161, 0, 0)'
//         }
//       ])
//     }
//   }
//   const list:any = []
//   const data:any = []
//   for(let i=0;i<=120;i++){
//     list.push(i)
//     data.push(getRandomInt(0,100))
//   }
//   return getOptionsBar({xData:list,color:'#FFA100',name:'事件数量',type:'line',seriesOptions,data})
// })
const optionsOne=ref(getOptionsBar({xData:[],color:'#FFA100',name:'事件数量',type:'line',seriesOptions:{},data:[]}))
const optionsThree=ref(getOptionsBar({xData:[],color:'#FFA100',name:'事件数量',type:'line',seriesOptions:{},data:[]}))
// 交通影响特征分析 折线图
// const optionsTwo = computed(()=>{
  // const seriesOptions = {
  //   areaStyle: {
  //     opacity: 0.8,
  //     color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
  //       {
  //         offset: 0,
  //         color: 'rgba(183, 121, 255, 0.5)'
  //       },
  //       {
  //         offset: 1,
  //         color: 'rgba(183, 121, 255, 0)'
  //       }
  //     ])
  //   }
  // }
//   const list:any = []
//   const data:any = []
//   for(let i=0;i<=120;i++){
//     list.push(i)
//     data.push(getRandomInt(0,100))
//   }
//   console.log(list,data);
//   return getOptionsBar({xData:list,color:'#B779FF',name:'事件数量',type:'line',seriesOptions,data})
// })
const optionsTwo=ref(getOptionsBar({xData:[],color:'#B779FF',name:'事件数量',type:'line',seriesOptions:{},data:[]}))
function getRandomInt(min, max) {
  min = Math.ceil(min);   // 向上取整，确保包含 min
  max = Math.floor(max);  // 向下取整，确保包含 max
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
const handleSearch = (value:any)=>{
  // queryParams.value.params.startDate = '2021-01-20 13:00:00'
  // queryParams.value.params.endDate = '2026-01-23 12:28:47'
  queryParams.value.params.startDate = value.startDate
  queryParams.value.params.endDate = value.endDate
  getOverview()//获取指标概览数据
  getEventType()//获取事件类型占比数据
  getSpaceData()//获取空间分布数据
  getTrafficImpact()//交通影响特征分析
  getArrivalTime()//应急处置特征分析--到达时长
  getHandleTime()//应急处置特征分析--处置时长
}
const getOverview = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params},
    path:"/trafficAnalyze/countEmergencyAvg"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
    overviewList.value[0].number =res.result[0].arrivalDuration//到达持续时间
    overviewList.value[1].number =res.result[0].cause_blocking //平均最大致堵长度
    overviewList.value[2].number =res.result[0].personConsumptionHour//运营人员耗用
    overviewList.value[3].number =res.result[0].handlingDuration//处置时长
    overviewList.value[4].number =res.result[0].avgBlockDuration//平均最大致堵长度
    overviewList.value[5].number =res.result[0].yoy_growth_rate//运营车辆耗用
  }else{
   if(res) ElMessage.error(res.message);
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
//           colorList.push('#63A103');// 无匹配项，默认添加#63A103
//         }

//       })
//       spaceMapRef.value.DrawLine(
//         [{
//           geometry: {
//               type: 'LineString',
//               coordinates: latLngArray
//           }
//         }],
//       '应急事件特征分析热力图',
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

  if (resSpaceCountList && resSpaceCountList.success) {
    removeLine(); // 清除已有线路
    const list = resSpaceCountList.result || [];
    const result = await getProjectMileagePath(app.projectId)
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

      // 遍历res.result中的每个元素，绘制对应线路
      result.forEach((resultItem: any, index: number) => {
        const roadList = resultItem.path || []; // 当前元素的经纬度数组
        if (roadList.length === 0) return; // 跳过空数据

        // 处理当前线路的经纬度和颜色
        const latLngArray: any = [];
        const colorList: any = [];

        roadList.forEach((point: any) => {
          // 收集经纬度坐标
          latLngArray.push([point.longitude, point.latitude]);

          // 计算当前点的颜色
          const matchedItem = list.find((listItem: any) => listItem.structure_id === point.structureId);
          if (matchedItem) {
            const { count } = matchedItem;
            // 匹配颜色区间
            const matchedRange = colorRanges.find(range => count >= range.min && count < range.max);
            colorList.push(matchedRange ? matchedRange.color : colorRanges[0].color);
          } else {
            colorList.push('#63A103'); // 无匹配项时的默认颜色
          }
        });

        // 绘制线路：使用动态标识（原标识+数组下标）
        const lineKey = `应急事件特征分析热力图-${index}`;
        spaceMapRef.value.DrawLine(
          [{
            geometry: {
              type: 'LineString',
              coordinates: latLngArray
            }
          }],
          lineKey, // 动态生成的唯一标识
          {
            width: '12',
            color: colorList // 对应当前线路的颜色数组
          }
        );
      });
    }
  } else if (resSpaceCountList) {
    ElMessage.error(resSpaceCountList.message);
  }
};
const removeLine = () => {
  // spaceMapRef.value.removeLine('应急事件特征分析热力图')
  spaceMapRef.value.removeAllGradientLines()
}
const getTrafficImpact = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params,xSize:400},
    path:"/trafficAnalyze/countEmergencyByCauseBlock"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
    const emeCountArray = [];
    const blockArray = [];
    res.result.map(item => {
      emeCountArray.push(item.causeBlockEmeCount);
      blockArray.push(item.causeBlock);
      return null;
    });
   optionsTwo.value=getOptionsBar({xData:blockArray,color:'#B779FF',name:'事件数量',type:'line',seriesOptions:{areaStyle: {
      opacity: 0.8,
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: 'rgba(183, 121, 255, 0.5)'
        },
        {
          offset: 1,
          color: 'rgba(183, 121, 255, 0)'
        }
      ])
    }},data:emeCountArray})
  }else{
   if(res) ElMessage.error(res.message);
  }
}
const getArrivalTime = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params,xSize:10},
    path:"/trafficAnalyze/countEmergencyByReachDuration"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
    const emeCountArray = [];
    const blockArray = [];
    res.result.map(item => {
      emeCountArray.push(item.reachEmeCount);
      blockArray.push(item.reachX);
      return null;
    });
   optionsOne.value=getOptionsBar({xData:blockArray,color:'#FFA100',name:'事件数量',type:'line',seriesOptions:{ areaStyle: {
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
    }},data:emeCountArray})
  }else{
   if(res) ElMessage.error(res.message);
  }
}
const getHandleTime = async () => {
  const obj = {
    ...queryParams.value,
    params: { ...queryParams.value.params,xSize:10},
    path:"/trafficAnalyze/countEmergencyByDealDuration"
  };
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if(res&&res.success){
    const emeCountArray = [];
    const blockArray = [];
    res.result.map(item => {
      emeCountArray.push(item.dealEmeCount);
      blockArray.push(item.dealX);
      return null;
    });
   optionsThree.value=getOptionsBar({xData:blockArray,color:'#FFA100',name:'事件数量',type:'line',seriesOptions:{ areaStyle: {
      opacity: 0.8,
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color: 'rgba(131, 231, 186, 0.5)'
        },
        {
          offset: 1,
          color: 'rgba(10, 223, 127, 0)'
        }
      ])
    }},data:emeCountArray})
  }else{
   if(res) ElMessage.error(res.message);
  }
}
</script>

<style scoped lang="scss">
.EmergencyEvent-feature{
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
