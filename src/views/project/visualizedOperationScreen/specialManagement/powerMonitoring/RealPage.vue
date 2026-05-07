<template>
 <div class="app-container">
    <div class="topBox1">
    <MyCard title="" class="">
      <HeadTop title='变电所状态一览' :topData="topData" style="padding: 16px 20px;"/>
      <div class="checkBox">
        <img src="../../../../../assets/img/police/test.png" alt="" style="width:100%;height:170px;">
      </div>
    </MyCard>
    </div>
    <div class="detailBox mt24">
      <MyCard title="" class="">
        <TitleHeader title="变电所详情" />
      </MyCard>  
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
        :columns="topRankColumns"
        :data="rankingList"
        :loading="false"
        :tooltip-effect="'light'"
        stripe/>
       </MyCard> 
       </div>
    </div>
</div>
</template>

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
import HeadTop from '@/views/project/visualizedOperationScreen/specialManagement/slopeSafety/components/HeadTop.vue';
import TitleHeader from '@/views/project/visualizedOperationScreen/specialManagement/slopeSafety/components/TitleHeader.vue';
import ChartComponent from '@/views/project/visualizedOperationScreen/specialManagement/slopeSafety/components/ChartComponent.vue';

// 定义 topData 数据
const topData = ref([
  {
    image: 'src/assets/img/cesium/roam.png', 
    title: '报警',
    backgroundColor: '#fff1f2',
    textColor: '#ff3338',
    additionalInfo: '2座', 
  },
  {
    image: 'src/assets/img/cesium/roam.png', 
    title: '正常',
    backgroundColor: '#f1fff1',
    textColor: '#15af15',
    additionalInfo: '14座', 
  },
  {
    image: 'src/assets/img/cesium/roam.png', 
    title: '离线',
    backgroundColor: '#f7f7f7',
    textColor: '#b5b5b5',
    additionalInfo: '14座', 
  },
  // 可以继续添加更多项
]);

// 实时报警start
const state = reactive({
    loading:false,
    rankingList: [
        {name: '边坡1', indexName: '土压力', alertCount3: '10', startDate: '2022-01-01 10:00:00', alertLevelNo: '1'}
    ],
    topRankColumns:[
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '变电所',
      prop: 'name'
    },
    {
      label: '报警对象',
      prop: 'alertCount3'
    },
    {
      label: '报警指标',
      prop: 'indexName'
    },
    {
      label: '报警等级',
      prop: 'alertLevelNo',
    },
     {
      label: '报警时间',
     prop: 'startDate',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
  ],
});
const {
  loading,
  topRankColumns,
  rankingList,
} = toRefs(state)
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
const chartWidth = ref('100%');
const chartHeight = ref('440px');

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
// 指标趋势end
onMounted(() => {
  setTimeout(() => {
    state.loading = true;
    state.
    state.loading = false;
  }, 1000);
});
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
.app-container {
  position: relative;
  margin-top: 30px !important;
  :deep(.el-card__body) {
    padding: 8px 10px 0px 10px !important;
  }
  :deep(.mxCard) {
    height: 300px !important;
  }
  .checkBox{
    margin-top: 20px;
  }
  .dataBox{
    margin-top: 24px;
    width: 100%;
    // padding: 16px 25px;
    :deep(.mxCard) {
        height: 674px !important;
        // min-width: 927px !important;
        padding: 16px 25px;
       box-sizing: border-box;
    }
    .MyCard{
      width: 100%;
    }
    .chart-container{
      background-color: #fff;
      box-shadow:none;
      margin-top: 20px;
    }
  }
}
.detailBox,.topBox{
   :deep(.mxCard) {
        padding: 16px 25px;
       box-sizing: border-box;
    } 
}
.detailBox{
  .MyCard{
      margin-top: 24px;
    }
}
.mt24{
  margin-top: 24px !important;
}
</style>
