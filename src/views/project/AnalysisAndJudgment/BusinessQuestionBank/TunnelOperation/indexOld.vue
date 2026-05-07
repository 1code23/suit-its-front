<!-- 隧道运行特征分析 -->
<template>
  <div class="TunnelOperation-feature app-container">
    <HeaderTop title="隧道运行特征分析" @handleSubmit="handleSearch"></HeaderTop>
    <div class="body-con">
      <el-row :gutter="20">
        <el-col :span="12">
          <BoxCon title="常发堵点分析" height="671px" >
            <template #content>
              <table-list height="210px" highlight-current-row :columns="columnsOne" :data="dataListOne" :tooltip-effect="'light'" stripe/>
              <div class="mapCon">
                <AMap mapId="mapIdCon"/>
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="事故多发路段分析" height="671px">
            <template #content>
              <table-list height="210px" highlight-current-row :columns="columnsTwo" :data="dataListTwo" :tooltip-effect="'light'" stripe/>
              <div class="mapCon">
                <AMap mapId="mapIdConTwo"/>
              </div>
            </template>
          </BoxCon>
        </el-col>
      </el-row>
      <el-row :gutter="20" style="margin-top:20px">
        <el-col :span="12">
          <BoxCon title="耗能分析" height="420px">
            <template #content>
              <div style="height: 320px;">
                <PieChart id="one" width="100%" height="100%" :options="optionsOne"/> 
              </div>
            </template>
          </BoxCon>
        </el-col>
        <el-col :span="12">
          <BoxCon title="环境分析" height="420px">
            <template #content>
              <div style="height: 320px;">
                <PieChart v-if="optionsTwo.xAxis.data.length" id="two" width="100%" height="100%" :options="optionsTwo"/> 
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

import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
const {getOptionsBar,getStackingBar} = useEcharts()
const queryParams=ref({
  array: true,
  method: "post",
  params: {
    projectId: app.projectId,
    startDate: "",
    endDate: ""
  },
  path:""
})
const columnsOne = ref<TableColumnCtx>([
  {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
  {
    label: '路段名称',
    prop: 'name',
  },
  {
    label:'拥堵次数',
    prop:'number'
  },
  {
    label:'累计拥堵时长（h）',
    prop:'time'
  }
])
const dataListOne = ref([
  {
    name:'XX隧道 K2+300~K14+500 上行',
    number:"11",
    time:12.5
  },
  {
    name:'XX隧道 K2+300~K14+500 上行',
    number:"11",
    time:12.5
  },{
    name:'XX隧道 K2+300~K14+500 上行',
    number:"11",
    time:12.5
  },{
    name:'XX隧道 K2+300~K14+500 上行',
    number:"11",
    time:12.5
  },{
    name:'XX隧道 K2+300~K14+500 上行',
    number:"11",
    time:12.5
  },{
    name:'XX隧道 K2+300~K14+500 上行',
    number:"11",
    time:12.5
  },{
    name:'XX隧道 K2+300~K14+500 上行',
    number:"11",
    time:12.5
  },{
    name:'XX隧道 K2+300~K14+500 上行',
    number:"11",
    time:12.5
  },{
    name:'XX隧道 K2+300~K14+500 上行',
    number:"11",
    time:12.5
  },{
    name:'XX隧道 K2+300~K14+500 上行',
    number:"11",
    time:12.5
  }
])


const columnsTwo = ref<TableColumnCtx>([
  {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
  },
  {
    label: '路段名称',
    prop: 'structureName',
  },
  {
    label:'事故次数',
    prop:'count'
  },
  {
    label:'累计拥堵时长（h）',
    prop:'hourDiff'
  }
])
const dataListTwo = ref([
  // {
  //   name:'XX隧道 K2+300~K14+500 上行',
  //   number:"11",
  //   time:12.5
  // },
  // {
  //   name:'XX隧道 K2+300~K14+500 上行',
  //   number:"11",
  //   time:12.5
  // },{
  //   name:'XX隧道 K2+300~K14+500 上行',
  //   number:"11",
  //   time:12.5
  // },{
  //   name:'XX隧道 K2+300~K14+500 上行',
  //   number:"11",
  //   time:12.5
  // },{
  //   name:'XX隧道 K2+300~K14+500 上行',
  //   number:"11",
  //   time:12.5
  // },{
  //   name:'XX隧道 K2+300~K14+500 上行',
  //   number:"11",
  //   time:12.5
  // },{
  //   name:'XX隧道 K2+300~K14+500 上行',
  //   number:"11",
  //   time:12.5
  // },{
  //   name:'XX隧道 K2+300~K14+500 上行',
  //   number:"11",
  //   time:12.5
  // },{
  //   name:'XX隧道 K2+300~K14+500 上行',
  //   number:"11",
  //   time:12.5
  // },{
  //   name:'XX隧道 K2+300~K14+500 上行',
  //   number:"11",
  //   time:12.5
  // }
])

// 耗能分析
const optionsOne = computed(()=>{
 return getOptionsBar({xData:[
        '路段1', '路段2', '路段3', '路段4', '路段5',
        '路段6', '路段7', '路段8', '路段9', '路段10',
        '路段11', '路段12', '路段13', '路段14', '路段15'
      ],name:'能耗(kw/h)',color:'#4FD6FF',type:'bar',barWidth:'26px'})
})
const stackingList = ref([
  // {
  //   name:"CO",
  //   color:'#FF3338',
  //   data:[2,1,3,1,3,1,3,2,2,2]
  // },
  // {
  //   name:"VI",
  //   color:'#FFBA00',
  //   data:[1,1,3,1,3,1,3,2,2,2]
  // },
  // {
  //   name:"照度",
  //   color:'#15AF15',
  //   data:[8,1,3,1,3,1,3,2,2,2]
  // },
  // {
  //   name:"温度",
  //   color:'#EF7FEF',
  //   data:[2,1,3,1,3,1,3,2,2,2]
  // },{
  //   name:"风速",
  //   color:'#65E8B6',
  //   data:[2,1,3,1,3,1,3,2,2,2]
  // }
])
// 环境分析

const optionsTwo = ref(getStackingBar({xData:[],name:'报警次数',color:'#4FD6FF',type:'bar',barWidth:'26px',dataList:stackingList.value}))
// const optionsTwo = computed(()=>{
//   return getStackingBar({xData:[
//         // '隧道1', '隧道2', '隧道3', '隧道4', '隧道5',
//         // '隧道6', '隧道7', '隧道8', '隧道9', '隧道10',
//       ],name:'报警次数',color:'#4FD6FF',type:'bar',barWidth:'26px',dataList:stackingList.value})
// })

// 查询
const handleSearch = (value:any)=>{
  queryParams.value.params.startDate = value.startDate
  queryParams.value.params.endDate = value.endDate
  getEchartData({ attribute:"tunnel",type:"elapsedTime",orderBy:"DESC",groupType:"direction"},'/trafficAnalyze/countEmergency','事故多发路段分析')//事故多发路段分析
  getEchartData({ attribute:"tunnel",sourceType:"channel",structureType: "section",orderBy:"DESC",groupType:"section:channel"},'/trafficAnalyze/countAlertNum','环境分析')//环境分析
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
    if(title=='环境分析'){
      // const arr = [
      //   { "name": "阳信高速-猫兜岭1#隧道", "count": 1, "channelName": "B相电压", "id": 38, "channelCode": "phaseB" },
      //   { "name": "阳信高速-猫兜岭1#隧道", "count": 10, "channelName": "A相电压", "id": 38, "channelCode": "phaseA" },
      //   { "name": "阳信高速-猫兜岭1#隧道", "count": 2, "channelName": "D相电压", "id": 38, "channelCode": "phaseD" },
      //   { "name": "阳信高速-猫兜岭1#隧道", "count": 20, "channelName": "C相电压", "id": 38, "channelCode": "phaseC" },
      //   { "name": "1#隧道", "count": 3, "channelName": "B相电压", "id": 39, "channelCode": "phaseB" },
      //   { "name": "兜岭1#隧道", "count": 30, "channelName": "A相电压", "id": 39, "channelCode": "phaseA" },
      //   { "name": "1#隧道", "count": 4, "channelName": "D相电压", "id": 39, "channelCode": "phaseD" },
      //   { "name": "1#隧道", "count": 40, "channelName": "C相电压", "id": 39, "channelCode": "phaseC" }
      // ];//模拟假数据
      const arr = res.result || [];
      const { xData, seriesData } = processData(arr);// 处理数据
      optionsTwo.value = getStackingBar({xData:xData,name:'报警次数',color:'#4FD6FF',type:'bar',barWidth:'26px',dataList:seriesData})
    }else if(title=='事故多发路段分析'){
      const result = res.result || [];
      dataListTwo.value = result.length > 10 ? result.slice(0, 10) : result;
    }
  }else{if(res) ElMessage.error(res.message); }
}
const processData=(arr)=> {
  // 1. 按id分组，收集唯一的name（xData）
  const idGroups = new Map();
  arr.forEach(item => {
    if (!idGroups.has(item.id)) {
      idGroups.set(item.id, item.name);
    }
  });
  const xData = Array.from(idGroups.values());
  const sortedIds = Array.from(idGroups.keys()); // 保持id顺序与xData一致
  // 2. 按channelCode分组，收集count数据
  const channelMap = new Map();
  arr.forEach(item => {
    if (!channelMap.has(item.channelCode)) {
      channelMap.set(item.channelCode, {
        name: item.channelName,
        data: {}
      });
    }
    // 记录每个channel在对应id下的count值
    const channelInfo = channelMap.get(item.channelCode);
    channelInfo.data[item.id] = item.count;
  });

  // 3. 转换为目标seriesData格式（按id顺序填充data）
  const seriesData = <Array<any>>[];
  channelMap.forEach((info) => {
    // 按sortedIds的顺序提取数据，确保与xData顺序对应
    const data = sortedIds.map(id => info.data[id] || 0);
    seriesData.push({
      name: info.name,
      color: '', // 颜色留空，
      data: data
    });
  });

  // 4. 按channelCode排序（A相→B相→C相→D相）
  const codeOrder = ['phaseA', 'phaseB', 'phaseC', 'phaseD'];
  seriesData.sort((a, b) => {
    const codeA = arr.find(item => item.channelName === a.name)?.channelCode || '';
    const codeB = arr.find(item => item.channelName === b.name)?.channelCode || '';
    return codeOrder.indexOf(codeA) - codeOrder.indexOf(codeB);
  });

  return { xData, seriesData };
}
</script>

<style scoped lang="scss">
.TunnelOperation-feature{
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
// .el-table__empty-block{
//   min-height: 170px;
// }
</style>
