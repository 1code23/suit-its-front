<template>
  <div class="TrafficOperation-feature app-container">
    <HeaderTop ref="redHeaderTop" title="交通运行特征分析" @handleSubmit="handleSearch"></HeaderTop>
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
                <SpaceAmap :accidentBgColor='accidentBgColor' :isShowAccident='true' :accidentCount='accidentCount' mapId='trafficOperation' ref='spaceMapRef' name='日均交通量' unit='辆'></SpaceAmap>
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
import { getProjectMileagePath } from '@/views/project/visualizedOperationScreen/hook/cacheApiData';
const {getOptionsBar} = useEcharts()
const { proxy }: any = getCurrentInstance();

const accidentCount = ref(0)
const accidentBgColor = ref('#D9001B')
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
      data: [{ yAxis: 0, name: '日均交通量',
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
        // '晴天','阴天','雨天','大雾'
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
    if(name=='天气拟合分析'){
      const seriesData:any = []
      const xData:any = []
      res.result.forEach((item:any)=>{
        seriesData.push(item.vehNum||0)
        xData.push(item.weather_condition)
      })
      optionsFour.value.series[0].data = seriesData
      optionsFour.value.xAxis.data = xData
      optionsFour.value.series[0].markLine.data[0].yAxis=calculateAverageVehNum(res.result)
    }
  }
}
// 计算日均交通量
const calculateAverageVehNum = (arr: Array<any>): number => {
  if (arr.length === 0) return 0;
  const total = arr.reduce((sum, item) => sum + item.vehNum, 0);
  const average = total / arr.length;
  return Math.ceil(average);
};
function init(){
  transferApi({path:'/trafficAnalyze/countVum',name:"日均交通量",array:false})
  // transferApi({path:'/trafficAnalyze/countVum',name:"通行能力",array:false})

  transferApi({groupType:'month',path:'/trafficAnalyze/countAvgVumByDay',name:"月度特征分析"})
  transferApi({groupType:'section',path:'/trafficAnalyze/countAvgVumByDay',name:"路段分布"})
  transferApi({groupType:'hour',path:'/trafficAnalyze/countAvgVumByDay',name:"时段分布"})
  transferApi({groupType:'weather',path:'/trafficAnalyze/countAvgVumByDay',name:"天气拟合分析"})
  getSpaceData()//空间分布及事故数拟合分析
}
onMounted(()=>{
  queryParams.value = redHeaderTop.value.queryParams
  // init()
})
const colorRules = ref([
  {max: 20, color: '#63A103' },
  {max: 40, color: '#ABCC78' },
  {max: 60, color: '#FFFF00' },
  {max: 80, color: '#F59A23' },
  {max: 90, color: '#FF0000' },
  {max: Infinity, color: '#D9001B' } // 最大区间用Infinity表示
]);//交通事故数颜色规则
const sizeRules = ref([
  { max: 20, size: 28,fontSize:12 },
  { max: 40, size: 30,fontSize:14 },
  { max: 60, size: 40,fontSize:16},
  { max: 80, size: 50,fontSize:18 },
  { max: 90, size: 55,fontSize:19 },
  { max: Infinity, size: 60,fontSize:22 },
]); //交通事故数标注点大小规则颜色规则
const colorRanges = [
  { min: 0, max: 20, color: '#63A103' },
  { min: 20, max: 40, color: '#ABCC78' },
  { min: 40, max: 60, color: '#FFFF00' },
  { min: 60, max: 80, color: '#F59A23' },
  { min: 80, max: 90, color: '#FF0000' },
  { min: 90, max: Infinity, color: '#D9001B' }
];//日均交通量颜色规则

// 统一错误提示函数
const showError = (res: any, defaultMsg: string) => {
  if (res) {
    ElMessage.error(res.message || defaultMsg);
  }
};

// 颜色匹配工具函数
const getMatchedColor = (vehNum: number, colorRanges: Array<{ min: number; max: number; color: string }>) => {
  const matchedRange = colorRanges.find(range => vehNum >= range.min && vehNum < range.max);
  return matchedRange ? matchedRange.color : colorRanges[0].color;
};
const getSpaceData = async () => {
  // 请求参数配置
  const obj = {
    array: true,
    method: "post",
    params: {
      projectId: app.projectId,
      groupType: "direction_section",
      direction: queryParams.value.direction,
      startDate: queryParams.value.startDate,
      endDate: queryParams.value.endDate
    },
    path: "/trafficAnalyze/countAvgVumByDay"
  };

  try {
    // 获取API实例
    const api = await proxy.$api();
    // 并行请求三个接口，添加异常捕获
    const [resAccidentCountList, resSpaceCountList, result] = await Promise.all([
      api.api.datawayRest.transfer.request({ ...obj, path: "/trafficAnalyze/countEmergency" })
        .catch(err => ({ success: false, message: '事故数据请求失败' })),
      api.api.dataWayDorisRest.transfer.request(obj)
        .catch(err => ({ success: false, message: '交通量数据请求失败' })),
      // api.api.trafficStructureRest.getProjectMileagePath.request({ projectId: app.projectId })
      //   .catch(err => ({ success: false, message: '线路数据请求失败' }))
      getProjectMileagePath(app.projectId).catch(err => ({ success: false, message: '线路数据请求失败' }))
    ]);

    // 处理事故数据
    let AccidentList: Array<any> = [];
    if (resAccidentCountList?.success) {
      AccidentList = resAccidentCountList.result || [];
      let countAndBgColor=calculateSumAndColor(AccidentList)
      accidentBgColor.value = countAndBgColor.color
      accidentCount.value = countAndBgColor.sum
    } else {
      showError(resAccidentCountList, '事故数据获取失败');
    }

    // 交通量数据校验与处理
    if (!resSpaceCountList?.success) {
      showError(resSpaceCountList, '交通量数据获取失败');
      return;
    }

    // 清除已有线路和标记
    removeLine();
    removeMarkeers();

    const list = resSpaceCountList.result || [];

    // 线路数据校验
    if (result || result.length === 0) {
      showError(result, '线路数据获取失败或为空');
      return;
    }

    // 转换数据为Map结构，优化后续查找性能
    const listMap = new Map<number, any>();
    list.forEach((item: any) => {
      listMap.set(item.direction_section_id, item);
    });

    const accidentMap = new Map<number, any>();
    AccidentList.forEach((item: any) => {
      accidentMap.set(item.structureId, item);
    });

    // 处理线路经纬度和颜色数据
    const latLngArray: Array<[number, number]> = [];
    const colorList: Array<string> = [];
    const roadList = result[0].path || [];

    roadList.forEach((item: any) => {
      // 收集经纬度
      latLngArray.push([item.longitude, item.latitude]);

      // 匹配交通量数据并获取对应颜色
      const matchedItem = listMap.get(item.structureId);
      if (matchedItem) {
        colorList.push(getMatchedColor(matchedItem.vehNum, colorRanges));
      } else {
        colorList.push('#63A103'); // 默认颜色
      }

      // 匹配事故数据并补充经纬度
      const accidentItem = accidentMap.get(item.structureId);
      if (accidentItem) {
        accidentItem.lng = item.longitude;
        accidentItem.lat = item.latitude;
        accidentItem.value = accidentItem.count;
        accidentItem.text = accidentItem.count.toString();
      }
    });

    // 绘制交通运行热力线路
    spaceMapRef.value.DrawLine(
      [{
        geometry: {
          type: 'LineString',
          coordinates: latLngArray
        }
      }],
      '交通运行分析热力图',
      {
        width: '12',
        color: colorList
      }
    );

    // 绘制事故数据标记
    spaceMapRef.value.addCountMarkers(
      AccidentList,
      '交通运行事故数',
      colorRules.value,
      sizeRules.value
    );
  } catch (error) {
    console.error('获取交通数据时发生未捕获异常:', error);
    ElMessage.error('系统异常，请稍后重试');
  }
};
//移除渐变线路
const removeLine = () => {
  spaceMapRef.value.removeLine('交通运行分析热力图')
}
//移除标注点
const removeMarkeers = () => {
  spaceMapRef.value.removeCountMarkers('交通运行事故数')
}
const calculateSumAndColor = (data: Array<any>): { sum: number; color: string } => {
  if (data.length === 0) {
    return { sum: 0, color: '#D9001B' }; // 默认颜色
  }
  // 计算count总和
  const sum = data.reduce((total, item) => {
    // 确保count是数字，避免异常值影响结果
    return total + (Number(item.count) || 0);
  }, 0);

  // 根据总和匹配颜色规则
  let color = colorRules.value[colorRules.value.length - 1].color; // 默认最大区间颜色
  for (const rule of colorRules.value) {
    if (sum <= rule.max) {
      color = rule.color;
      break; // 找到匹配的区间后停止循环
    }
  }
  return { sum, color };
};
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
