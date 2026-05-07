<template>
  <div style="padding-bottom: 0px;">
    <!-- <nav-buttons class="nav-buttons-center"></nav-buttons> -->
    <NavPanel class="nav-buttons-center" :isScreenHome="false"/>
<!--    <div class="disfr jc topBox">-->
<!--      <div class="toggle-buttons">-->
<!--        <span-->
<!--          :class="{ active: currentView === 'energy' }"-->
<!--          @click="changeView('energy')"-->
<!--          class="rounded-toggle"-->
<!--        >-->
<!--          实时能耗-->
<!--        </span>-->
<!--        <div class="toggle-separator"></div>-->
<!--        <span-->
<!--          :class="{ active: currentView === 'operation' }"-->
<!--          @click="changeView('operation')"-->
<!--          class="rounded-toggle"-->
<!--        >-->
<!--          实时运行-->
<!--        </span>-->
<!--      </div>-->
<!--    </div>-->
    <div class="app-container" v-if="currentView === 'energy'">
      <div class="NHBox">
        <MyCard title="" class="">
        <HeadTop title="能耗状态一览" :topData="topData" />
<!--        <div class="checkBox">-->
<!--          <img-->
<!--            src="../../../../../assets/img/police/test.png"-->
<!--            alt=""-->
<!--            style="width: 100%; height: 150px"-->
<!--          />-->
<!--        </div>-->
      </MyCard>
      </div>
      <div class="disfr jsb dataBox">
        <div style="width: 49%">
          <MyCard title="" class="">
            <TitleHeader title="变电所能耗对比" />
            <GradientRoundedBarChart
              title=""
              :containerStyle="chartContainerStyle"
              :chartStyle="chartAreaStyle"
              :chartXData="chartXData"
              :chartYData="chartYData"
              :legendNames="legendNames"
            />
          </MyCard>
        </div>
        <div style="width: 49%">
          <MyCard title="" class="">
            <TitleHeader title="变电所能耗趋势" />
            <AreaChart
              title=""
              :containerStyle="{ width: '100%', height: '600px' }"
              :chartStyle="{ width: '100%', height: '100%' }"
              :chartXData="chartAreaXData"
              :chartYData="chartAreaYData"
              :legendNames="legendAreaNames"
            />
          </MyCard>
        </div>
      </div>
      <div class="disfr jsb mt24 tableBox">
        <div class="w70p disfr ac jsb">
            <div class="leftBox">
                <MyCard title="" class="">
            <TitleHeader title="分项能耗" />
            <div style="width: 100%;">
             <NestedHalfRingChart :data="typeEnergyStatistics" :width="chartWidth" :height="chartHeight" />
             </div>
          </MyCard>
            </div>
             <div class="rightBox">
                <MyCard title="" class="">
            <TitleHeader title="区域能耗" />
             <!-- <NestedHalfRingChart :data="chartRadionData" /> -->
             <div style="width: 100%;">
             <NestedHalfRingChart :data="areaEnergyStatistics" :width="chartWidth" :height="chartHeight" />
             </div>
          </MyCard>
            </div>
        </div>
        <div class="w28p">
          <MyCard title="" class="">
            <TitleHeader title="能耗报警" />
            <table-list
              :columns="topRankColumns"
              :data="rankingList"
              :loading="false"
              :tooltip-effect="'light'"
              stripe
            />
          </MyCard>
        </div>
      </div>
      <div class="disfr jsb ac dataBox">
        <div style="width: 49%;"> <MyCard title="" class="">
          <TitleHeader title="指标趋势" />
          <ChartComponent
            ref="chartRef"
            :options="options"
            :nameOptionsArray="nameOptionsArray"
            :show-date-selector="true"
            :show-name-selector="true"
            :texts="texts"
            :width="chartWidth"
            :height="chartHeight"
            :initial-selected-option="selectedOption"
            :name-selected-option="nameOption"
            :initial-selected-date="selectedDate"
            :initial-selected-text="selectedText"
            :data="zhexianData"
            @optionChange="handleOptionChange"
            @nameChange="handleNameOptionChange"
            @dateChange="handleDateChange"
            @textChange="handleTextChange"
          />

        </MyCard> </div>
        <div style="width: 49%;">
          <MyCard title="" class="">
            <TitleHeader title="实时报警" />
            <table-list
              :columns="topRankColumns1"
              :data="rankingList1"
              :loading="loading"
              :tooltip-effect="'light'"
              stripe/>
            <Pagination 
              :total="total" 
              :limit="queryParams.pageSize" 
              :page="queryParams.currPage" 
              :pageSizes="pageSizes"
              @pagination="currentChange">
            </Pagination>
          </MyCard>
        </div>
      </div>
    </div>
    <div v-if="currentView === 'operation'">
     <RealPage />
    </div>
       <!-- 普通弹窗 -->
    <component :is="activeDialogComponent" :info="activeDialogInfo" @closeDialog="ordinaryDialogCloseCallback"></component>
  </div>
</template>
<script lang="ts">
import emitEditEvents from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EventReporting.vue'; // 事件上报
export default {
  components: {
    emitEditEvents
  }
}
</script>
<script setup lang="ts">
import {
  getCurrentInstance,
  onMounted,
  provide,
  ref,
  toRefs,
  nextTick,
  reactive
} from 'vue';
import HeadTop from './components/HeadTop.vue';
import StackedBarChart from '@/views/project/visualizedOperationScreen/specialManagement/slopeSafety/components/StackedBarChart.vue';
import TitleHeader from '@/views/project/visualizedOperationScreen/specialManagement/slopeSafety/components/TitleHeader.vue';
import GradientRoundedBarChart from './components/GradientRoundedBarChart.vue';
import AreaChart from './components/AreaChart.vue';
import NestedHalfRingChart from './components/NestedHalfRingChart.vue';
import RealPage from './RealPage.vue';
import NavPanel from "@/views/project/visualizedOperationScreen/home/navPanel.vue";
import roamImg from '@/assets/img/cesium/roam.png';
import ChartComponent
  from '@/views/project/visualizedOperationScreen/specialManagement/slopeSafety/components/ChartComponent.vue';
import useStore from '@/store';
import { ElMessage, dayjs } from 'element-plus';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { paginationObject } from '@/types';
import moment from 'moment';
import { h } from 'vue';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
// 实时报警start

const state = reactive({
  loading: false,
  rankingList1: [] as any[],
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      projectId: app.projectId,
      sourceType: 'channel:BDS',
      dealStatus: 'unprocessed' // 只显示未处理的报警
    }
  } as any,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  topRankColumns1: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, (state.queryParams.currPage - 1) * state.queryParams.pageSize + scope.$index + 1);
      },
      width: 70
    },
    {
      label: '变电所名称',
      prop: 'structureName'
    },
    {
      label: '报警设备',
      prop: 'deviceName'
    },
    {
      label: '报警指标',
      prop: 'indexName',
      width: 100
    },
    {
      label: '报警等级',
      prop: 'alertLevelNo',
      width: 100,
      render(scope: any) {
        const levelItem = app.dictMap['power_alarm_level']?.find(
          (item: any) => item.code == scope.row.alertLevelNo
        );
        return levelItem ? levelItem.name : scope.row.alertLevelNo || '';
      }
    },
    {
      label: '报警开始时间',
      prop: 'startDate',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    }
  ] as TableColumnCtx[]
});
const {
  loading,
  topRankColumns1,
  rankingList1,
  queryParams,
  total,
  pageSizes
} = toRefs(state);

// 分页方法
function currentChange(val: any) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  getRealTimeAlertList();
}

// 获取实时报警列表
async function getRealTimeAlertList() {
  state.loading = true;
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.list.request(state.queryParams);
  if (res && res.success) {
    state.rankingList1 = res.result.list || [];
    state.total = res.result.total || 0;
    state.loading = false;
  } else {
    state.loading = false;
    if (res) ElMessage.error(res.message);
  }
}
// 实时报警end

// 指标趋势start
// 定义传递给子组件的选项、是否显示日期选择框和文字数组
const options = ref([
  { value: 'option1', label: '选项一' },
  { value: 'option2', label: '选项二' },
  { value: 'option3', label: '选项三' },
]);
const nameOptionsArray = ref([
  { value: 'o', label: '选1' },
  { value: 'op2', label: '选2' },
  { value: 'op3', label: '选3' },
]);
const showDateSelector = ref(false); // 控制是否显示日期选择框
const texts = [
  { value: '1', label: '土压力' },
  { value: '2', label: '土压力变化速率' },
];
// 定义图表的宽度和高度

// 初始选中的选项、日期和文字
const selectedOption = ref('');
const nameOption = ref('');
const selectedDate = ref([new Date(2010, 9, 1), new Date(2010, 10, 1)]);
const selectedText = ref('1');

// 定义图表数据
let chartRef = ref(null);
const zhexianData = ref({
  xAxisData: [],
  yAxisData: [],
});

// 切换日期选择框显示的函数
function toggleDateSelector() {
  showDateSelector.value = !showDateSelector.value;
}

// 处理选项变化
function handleOptionChange(value) {
  selectedOption.value = value;
//   fetchData();
  zhexianData.value.yAxisData = [120,2,32,423,5,226,75];
  if(chartRef.value){
    chartRef.value.updateChart(zhexianData.value)
  }
}
function handleNameOptionChange(value) {
  nameOption.value = value;
//   fetchData();
  zhexianData.value.yAxisData = [120,2,32,423,5,226,75];
  if(chartRef.value){
    chartRef.value.updateChart(zhexianData.value)
  }
}

// 处理日期变化
function handleDateChange(value) {
  selectedDate.value = value;
//   fetchData();
  zhexianData.value.yAxisData = [12,2,3,43,5,6,75];
  if(chartRef.value){
    chartRef.value.updateChart(zhexianData.value)
  }
}

// 处理文字变化
function handleTextChange(value) {
  selectedText.value = value;
//   fetchData();
  zhexianData.value.yAxisData = [1,2,3,4,5,6,7];
  if(chartRef.value){
    chartRef.value.updateChart(zhexianData.value)
  }
}

// 模拟数据请求
async function fetchData() {
  // 这里用一个模拟函数代替真实的数据请求
  const response = await new Promise(resolve => {
    setTimeout(() => {
      resolve({
        xAxisData: ['00:00', '01:00', '02:00', '03:00', '04:00', '05:00', '06:00'],
        yAxisData: [820, 932, 901, 933, 1290, 1330, 1320],
      });
    }, 500);
  });
  // 更新图表数据
  zhexianData.value = response;
  if(chartRef.value){
    chartRef.value.updateChart(zhexianData.value)
  }
}

// 初始化数据请求
fetchData();

// region 获取能耗状态一览数据
const topData = ref([
  {
    image: roamImg,
    title: '累计能耗',
    backgroundColor: 'linear-gradient(130deg,#e0efff 1%, rgba(218,236,255,0.08) 45%, rgba(223,238,255,0.80) 100%)',
    textColor: '#4F7AFF',
    additionalInfo: '0 ',
    info3: 'Kw.h'
  },
  {
    image: roamImg,
    title: '今日总能耗',
    backgroundColor: 'linear-gradient(129deg,#ffe9c7, rgba(255,242,222,0.99), rgba(255,241,219,0.00) 61%, rgba(255,231,194,0.84) 100%)',
    textColor: '#FFB038',
    additionalInfo: '0',
    info3: 'Kw.h'
  },
  {
    image: roamImg,
    title: '报警变电所',
    backgroundColor: 'linear-gradient(129deg,#ffeff2, rgba(255,211,220,0.04) 53%, rgba(255,244,246,0.80) 100%)',
    textColor: '#FF5576',
    additionalInfo: '0',
    info3: '座'
  },
  {
    image: roamImg,
    title: '正常变电所',
    backgroundColor: 'linear-gradient(128deg,#6c6cea, #f1f1ff, rgba(223,223,255,0.04) 60%, rgba(243,243,255,0.87) 100%)',
    textColor: '#7575ff',
    additionalInfo: '0',
    info3: '座'
  },
  // {
  //   image: roamImg,
  //   title: '离线变电所',
  //   backgroundColor: 'linear-gradient(129deg,rgba(31,199,197,0.07) 7%, rgba(236,255,255,0.26) 58%, rgba(31,199,197,0.22) 100%)',
  //   textColor: '#48d2d0',
  //   additionalInfo: '14座'
  // }
  // 可以继续添加更多项
]);

const getTopStatistics = async () => {
  const res1 = await getEnergyStatistics()
  const res2 = await getAlertStatistics()
  topData.value.map((item:any, key: any) =>{
    switch(key){
      case 0:
        item.additionalInfo = res1.result.totalData || 0
        break;
      case 1:
        item.additionalInfo = res1.result.todayData || 0
        break;
      case 2:
        item.additionalInfo = res2.result.abnormalNumber || 0
        break;
      case 3:
        item.additionalInfo = res2.result.normalNumber || 0
        break;
    }
  })
}

const getEnergyStatistics = async () => {
  let params = {
    "array": false,
    "method": "post",
    "params":{
    },
    "path": "/trafficElectricity/countStationDataIndex"
  }
  const api = await proxy.$api();
  return await api.api.dataWayDorisRest.transfer.request(params);
}

const getAlertStatistics = async () => {
  let params = {
    "array": false,
    "method": "post",
    "params":{
      "sourceTypes":["channel:BDS","channel:fault"],
      "projectId": 1,
      "structureType": "substation",
      "dealStatus":"unprocessed"
    },
    "path": "/trafficOpAlert/countStructureAlert"
  }
  const api = await proxy.$api();
  return await api.api.datawayRest.transfer.request(params);
}
// endregion

// region变电所能耗对比
const chartContainerStyle = ref({
  width: '100%',
  height: '600px'
});
const chartAreaStyle = ref({
  width: '100%',
  height: '100%'
});
const chartXData = ref([])
const chartYData = ref([]);
const legendNames = ref(['能耗']);
const countStationData = async () => {
  let params = {
    "array": true,
    "method": "post",
    "params":{
    },
    "path": "/trafficElectricity/countStationData"
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(params);
  if(res && res.success){
    const result = res.result;
    const yData = []
    result.forEach((item:any) => {
      chartXData.value.push(item.station_name);
      yData.push(item.data);
    })
    chartYData.value.push(yData);
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// endregion

// region 变电所能耗趋势
const countStationDataByDate = async () => {
  let params = {
    "array": true,
    "method": "post",
    "params":{
    },
    "path": "/trafficElectricity/countStationDataByDate"
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(params);
  if(res && res.success){
    const result = res.result;
    const yData:any[] = []
    result.forEach((item:any) => {
      chartAreaXData.value.push(dayjs(item.recordTime).format('YYYY-MM-DD'));
      yData.push(item.todayData);
    })
    chartAreaYData.value.push(yData);
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// endregion

// region 变电所分项能耗
const countTypeEnergyDataStatistics = async () => {
  let params = {
    "array": true,
    "method": "post",
    "params":{
    },
    "path": "/trafficElectricity/getItemLastData"
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(params);
  if(res && res.success){
    const result = res.result;
    if(result.length > 0){
      for (const resultKey in result[0]) {
        const item = typeEnergyStatistics.value.find((item:any) => item.code === resultKey)
        item && (item.value = result[0][resultKey]);
      }
    }
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// endregion
const countAreaEnergyDataStatistics = async () => {
  let params = {
    "array": true,
    "method": "post",
    "params":{
    },
    "path": "/trafficElectricity/getPartitionLastData"
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(params);
  if(res && res.success){
    const result = res.result;
    if(result.length > 0){
      for (const resultKey in result[0]) {
        const item = areaEnergyStatistics.value.find((item:any) => item.code === resultKey)
        item && (item.value = result[0][resultKey]);
      }
    }
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// region 区域能耗


onMounted(() => {
  getTopStatistics()
  countStationData()
  countStationDataByDate()
  countTypeEnergyDataStatistics()
  countAreaEnergyDataStatistics()
  getRealTimeAlertList() // 获取实时报警列表
})

// 阴影柱形图数据

// 模拟的数据
const chartAreaYData = ref<any>([]);
const chartAreaXData = ref<any>([])
const legendAreaNames = ref(['能耗']);
// 实时报警数据
const topRankColumns = ref([
  {
    label: '序号',
    render(scope: any) {
      return h('span', {}, scope.$index + 1);
    },
    width:50,
  },
  {
    label: '变电所',
    prop: 'name',
    width: 80
  },
  {
    label: '报警指标',
    prop: 'indexName',
    width: 80
  },
  {
    label: '报警等级',
    prop: 'alertLevelNo',
    width: 80
  },
  {
    label: '报警时间',
    prop: 'startDate',
    viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
  }
]);

const rankingList = ref([
  {
    name: 'XXX变电所',
    indexName: '能耗',
    alertLevelNo: '一级',
    startDate: '2025-12-01 10:00:00'
  },
  {
    name: 'XXX变电所',
    indexName: '能耗',
    alertLevelNo: '一级',
    startDate: '2025-12-11 14:00:05'
  }
]);
const chartRadionData = ref([
  { value: 1048, name: '空调用电' },
  { value: 735, name: '动力用电' },
  { value: 580, name: '照明用电' },
  { value: 484, name: '其它用电' }
]);

const typeEnergyStatistics = ref([
  { value: 0, name: '空调用电',code: 'airConditioning' },
  { value: 0, name: '动力用电',code: 'power'  },
  { value: 0, name: '照明用电',code: 'lighting'  },
  { value: 0, name: '其它用电',code: 'other'  }
])
const areaEnergyStatistics = ref([
  { value: 0, name: '收费站',code: 'tollStation' },
  { value: 0, name: '服务区',code: 'serviceArea'  },
  { value: 0, name: '隧道',code: 'tunnel'  }
])

const chartWidth = '100%';
const chartHeight = '420px';
// 切换类型
const currentView = ref('energy'); // 初始视图为'energy'
const changeView = (view: string) => {
  currentView.value = view;
};
// 普通弹窗相关start
let activeDialogComponent = ref('');
let activeDialogInfo = ref({})
// 定义notifyVisualizedScreen事件, 可打开普通弹窗及弹窗内容展示
const notifyVisualizedScreen = (source: any, content?: any) => {
  if(source==='eventItemClickDetailData'){
    activeDialogInfo.value = content
    return
  }
  activeDialogComponent.value = source;
  activeDialogInfo.value = content
};
provide('notifyVisualizedScreen', notifyVisualizedScreen);

// 普通弹窗关闭事件
const ordinaryDialogCloseData = ref({});
const ordinaryDialogCloseCallback=(callbackData: any) => {
  activeDialogComponent.value = '';
  ordinaryDialogCloseData.value={ ...callbackData };
};
provide('ordinaryDialogCloseData',ordinaryDialogCloseData);
// 普通弹窗相关end
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
.nav-buttons-center{
  position: absolute;
  right:27px;
}
.app-container {
  position: relative;
  margin-top: 10px !important;
  padding-bottom:10px;
  height:87vh;
  :deep(.el-card__body) {
    padding: 8px 10px 0px 10px !important;
  }
  :deep(.mxCard) {
    height: 260px !important;
  }
  .checkBox {
    margin-top: 20px;
  }
  .dataBox {
    margin-top: 24px;
    width: 100%;
    padding: 6px 10px;
    :deep(.mxCard) {
      height: 674px !important;
      //   min-width: 927px !important;
      padding: 16px 25px;
      box-sizing: border-box;
    }
    .MyCard {
      width: 100%;
    }
  }
  .tableBox{
    width: 100%;
    padding: 6px 10px;
    :deep(.mxCard) {
      height: 500px !important;
      padding: 16px 25px;
    }
    .leftBox{
        width: 49%;
    }
     .rightBox{
        width: 49%;
    }
    .w70p {
    width: 70% !important;
    }
    .w28p {
    width: 28% !important;
    }
  }
}
.mt24 {
  margin-top: 24px;
}
.NHBox{
   :deep(.mxCard) {
      padding: 16px 25px;
      box-sizing: border-box;
    }
}
.topBox {
  margin: 15px 0;
  .toggle-buttons {
    display: flex;
    border: 1px solid #ccc; /* 边框样式 */
    border-radius: 20px; /* 圆角 */
    overflow: hidden; /* 确保子元素的圆角生效 */
  }
  .rounded-toggle {
    padding: 10px 20px; /* 调整内边距 */
    flex: 1; /* 使两个标签宽度相等 */
    text-align: center; /* 文字居中 */
    cursor: pointer; /* 鼠标悬停样式 */
    transition: background-color 0.3s, color 0.3s; /* 添加过渡效果 */
  }
  .rounded-toggle.active {
    background-color: #4f7aff; /* 激活时的背景颜色 */
    color: white; /* 激活时的文字颜色 */
  }
  .rounded-toggle:not(.active) {
    background-color: #edf1ff; /* 未激活时的背景颜色 */
    color: #8c8c8c; /* 未激活时的文字颜色 */
  }
  .toggle-separator {
    width: 1px; /* 分隔线宽度 */
    background-color: #ccc; /* 分隔线颜色 */
  }
}
:deep(.el-table--border .el-table__inner-wrapper tr td:first-child .cell){
  padding: 0 5px 0 15px !important;
}
:deep(.el-table--border .el-table__inner-wrapper tr:first-child th:first-child .cell){
  padding: 0 5px 0 10px !important;
}
</style>
