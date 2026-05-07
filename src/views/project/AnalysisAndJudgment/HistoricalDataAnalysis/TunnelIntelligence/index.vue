<!-- 隧道智能集中监管 -->
<template>
  <div class="tunnel-intelligence app-container">
    <!-- <MyCard title="隧道智能集中监管">
    </MyCard> -->
    <HeaderTop ref="redHeaderTop" title="隧道智能集中监管" @handleSubmit="handleSearch"></HeaderTop>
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
        <el-col :span="8">
          <div class='card-con'>
            <h4>视频事件智能监控</h4>
            <BoxCon title="视频事件报警统计" height='350px' :isShowSort="true" v-model:sort="sortObj.sortRoadOne">
              <template #content>
                <div style="height: 270px;">
                  <PieChart v-if="optionsOne.series[0].data.length"  id="one" width="100%" height="100%" :options="optionsOne"/> 
                  <LineNoData v-else height="100%"></LineNoData>
                </div>
              </template>
            </BoxCon>
            <BoxCon title="视频事件类型分布" height='350px'>
              <template #content>
                <PieEcharts subtext="视频事件" id="pieEchartsOne" width="230px" height="230px" itemHeight="31px" itemBottom="9px" :isDots="true" :dataList="pieListOne"></PieEcharts>
              </template>
            </BoxCon>
          </div>
        </el-col>
        <el-col :span="8">
          <div class='card-con'>
            <h4>设备运行安全监控</h4>
            <BoxCon title="设备故障报警统计" height='350px' :isShowSort="true" v-model:sort="sortObj.sortRoadTwo">
              <template #content>
                <div style="height: 270px;">
                  <PieChart v-if="optionsTwo.series[0].data.length" id="two" width="100%" height="100%" :options="optionsTwo"/> 
                  <LineNoData v-else height="100%"></LineNoData>
                </div>
              </template>
            </BoxCon>
            <BoxCon title="故障设备类型分布" height='350px'>
              <template #content>
                <PieEcharts subtext="故障设备" id="pieEchartsTwo" width="230px" height="230px" itemHeight="31px" itemBottom="9px" :isDots="true" :dataList="pieListTwo"></PieEcharts>
              </template>
            </BoxCon>
          </div>
        </el-col>
        <el-col :span="8">
          <div class='card-con'>
            <h4>隧道环境安全监控</h4>
            <BoxCon title="环境安全报警统计" height='350px' :isShowSort="true" v-model:sort="sortObj.sortRoadThree">
              <template #content>
                <div style="height: 270px;">
                  <PieChart v-if="optionsThree.series[0].data.length"  id="three" width="100%" height="100%" :options="optionsThree"/> 
                  <LineNoData v-else height="100%"></LineNoData>
                </div>
              </template>
            </BoxCon>
            <BoxCon title="报警指标类型分布" height='350px'>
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
import HeaderTop from '@/views/project/AnalysisAndJudgment/Components/HistoricalDataAnalysis/HeaderTop/index.vue'
import BoxCon from '@/views/project/AnalysisAndJudgment/Components/BoxCon/index.vue'

import PieChart from '@/views/dashboard/components/Chart/PieChart.vue'
import OverviewCard from '@/views/project/AnalysisAndJudgment/Components/OverviewCard/index.vue'
import PieEcharts from '@/views/project/AnalysisAndJudgment/Components/PieEcharts/index.vue'

import {getNameByCode,getRandomColor} from '@/utils'
import {useEcharts} from '@/views/project/AnalysisAndJudgment/Components/useEchartsBar.ts'
const {getOptionsBar} = useEcharts()

import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();

const redHeaderTop:any = ref()//头部ref
const queryParams:any = ref({})

const sortObj= ref({
  sortRoadOne:'DESC',
  sortRoadTwo:'DESC',
  sortRoadThree:'DESC'
})

// 指标概览
const overviewList = ref([
  {
    name:'视频事件报警数量',
    number:0,
    unit:"个",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'blue'
  },
  {
    name:'设备故障报警数量',
    number:0,
    unit:"个",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'yellow'
  },
  {
    name:'环境安全报警数量',
    number:0,
    unit:"个",
    ringNum:0,//环比
    sameNum:0,//同比
    color:'red'
  }
])

// 第一个饼图 视频事件类型分布
const pieListOne:any = ref([])
// 第二个饼图 故障设备类型分布
const pieListTwo:any = ref([])
// 第三个饼图 报警指标类型分布
const pieListThree:any = ref([])

// 第一个柱状图 视频事件报警统计
const optionsOne = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#FFDD00',name:'报警次数(次)',barWidth:15})
})
// 第二个柱状图 设备故障报警统计
const optionsTwo = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#4F7AFF',name:'报警次数(次)',barWidth:15})
})
// 第三个柱状图 环境安全报警统计
const optionsThree = computed(()=>{
 return getOptionsBar({xData:[],data:[],color:'#FFDD00',name:'报警次数(次)',barWidth:15})
})

// 筛选
function handleSearch(value:any){
  queryParams.value = value
  init()
}
async function transferApi({sourceType,groupType,path,name,orderBy='ASC',array=true}:{sourceType?:string,groupType?:string,path:string,name:string,orderBy?:string,array?:boolean}){
  const {direction,startDate,endDate} = queryParams.value
  const params = {
    array,
    method: "post",
    params: {
      direction,
      startDate,endDate,
      projectId: app.projectId,
      attribute:"tunnel",
      structureType: "section",

      sourceType,
      groupType,
      orderBy,
    },
    path
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(params)
  if(res.success){
    if(name=='视频事件报警数量'){
      const {value,mom_growth_rate,yoy_growth_rate} = res.result
      overviewList.value[0].number = value
      overviewList.value[0].ringNum = mom_growth_rate
      overviewList.value[0].sameNum = yoy_growth_rate
    }
    if(name=='设备故障报警数量'){
      const {value,mom_growth_rate,yoy_growth_rate} = res.result
      overviewList.value[1].number = value
      overviewList.value[1].ringNum = mom_growth_rate
      overviewList.value[1].sameNum = yoy_growth_rate
    }
    if(name=='环境安全报警数量'){
      const {value,mom_growth_rate,yoy_growth_rate} = res.result

      overviewList.value[2].number = value
      overviewList.value[2].ringNum = mom_growth_rate
      overviewList.value[2].sameNum = yoy_growth_rate
    }

    if(name=='视频事件报警统计'){
      // optionsOne
      const xData:any = []
      const seriesData:any = []
      res.result.forEach((item:any)=>{
        xData.push(item.name)
        seriesData.push(item.count)
      })
      optionsOne.value.xAxis.data = xData
      optionsOne.value.series[0].data = seriesData
    }
    if(name=='设备故障报警统计'){
      const xData:any = []
      const seriesData:any = []
      res.result.forEach((item:any)=>{
        xData.push(item.name)
        seriesData.push(item.count)
      })
      optionsTwo.value.xAxis.data = xData
      optionsTwo.value.series[0].data = seriesData
    }
    if(name=='环境安全报警统计'){
      const xData:any = []
      const seriesData:any = []
      res.result.forEach((item:any)=>{
        xData.push(item.name)
        seriesData.push(item.count)
      })
      optionsThree.value.xAxis.data = xData
      optionsThree.value.series[0].data = seriesData
    }

    if(name=='视频事件类型分布'){
      pieListOne.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      res.result.forEach((item:any)=>{
        const obj:any ={
          value:(item.count/total*100).toFixed(2),
          color:getRandomColor(),
          name:getNameByCode(item.alertType,'video_alarm_type'),
          unit:'%'
        }
        pieListOne.value.push(obj)
      })
    }
    if(name=='故障设备类型分布'){
      pieListTwo.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      res.result.forEach((item:any)=>{
        const obj:any ={
          value:(item.count/total*100).toFixed(2),
          color:getRandomColor(),
          name:item.channelName,
          unit:'%'
        }
        pieListTwo.value.push(obj)
      })
    }
    if(name=='报警指标类型分布'){
      pieListThree.value = []
      const total = res.result.reduce((total,item)=>total+=item.count,0)
      res.result.forEach((item:any)=>{
        const obj:any ={
          value:(item.count/total*100).toFixed(2),
          color:getRandomColor(),
          name:item.channelName,
          unit:'%'
        }
        pieListThree.value.push(obj)
      })
    }
  }
}

function init(){
  transferApi({name:'视频事件报警数量',path:'/trafficAnalyze/countAlertNumComparison',sourceType:'op_alert_camera',array:false})
  transferApi({name:'设备故障报警数量',path:'/trafficAnalyze/countAlertNumComparison',sourceType:'channel:fault',array:false})
  transferApi({name:'环境安全报警数量',path:'/trafficAnalyze/countAlertNumComparison',sourceType:'channel',array:false})

  transferApi({name:'视频事件报警统计',path:'/trafficAnalyze/countAlertNum',sourceType:'op_alert_camera',groupType:'section',orderBy:sortObj.value.sortRoadOne})
  transferApi({name:'设备故障报警统计',path:'/trafficAnalyze/countAlertNum',sourceType:'channel:fault',groupType:'section',orderBy:sortObj.value.sortRoadTwo})
  transferApi({name:'环境安全报警统计',path:'/trafficAnalyze/countAlertNum',sourceType:'channel',groupType:'section',orderBy:sortObj.value.sortRoadThree})

  transferApi({name:'视频事件类型分布',path:'/trafficAnalyze/countAlertNum',sourceType:'op_alert_camera',groupType:'type'})
  transferApi({name:'故障设备类型分布',path:'/trafficAnalyze/countAlertNum',sourceType:'channel:fault',groupType:'type'})
  transferApi({name:'报警指标类型分布',path:'/trafficAnalyze/countAlertNum',sourceType:'channel',groupType:'type'})
}

watch(()=>sortObj.value.sortRoadOne,(value)=>{
  transferApi({name:'视频事件报警统计',path:'/trafficAnalyze/countAlertNum',sourceType:'op_alert_camera',groupType:'section',orderBy:value})
})
watch(()=>sortObj.value.sortRoadTwo,(value)=>{
  transferApi({name:'设备故障报警统计',path:'/trafficAnalyze/countAlertNum',sourceType:'channel:fault',groupType:'section',orderBy:value})
})
watch(()=>sortObj.value.sortRoadThree,(value)=>{
  transferApi({name:'环境安全报警统计',path:'/trafficAnalyze/countAlertNum',sourceType:'channel',groupType:'section',orderBy:value})
})

onMounted(()=>{
  queryParams.value = redHeaderTop.value.queryParams
  // init()
})
</script>

<style scoped lang="scss">
.tunnel-intelligence{
  .body-con{
    margin-top: 20px;

    .card-overview{
      display: flex;
      justify-content: space-between;
    }

    .bottom-row{
      height: 420px;margin-top: 20px;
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
