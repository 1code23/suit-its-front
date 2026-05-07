<template>
 <div class="app-container">
    <el-dialog v-model="dialogVisible" title="现场监控" width="80%">
    <el-tabs v-model="activeTab">
      <el-tab-pane label="现场图片" name="images">
        <CarouselComponent :carousels="carouselData" carouselWidth="48%" />
      </el-tab-pane>
      <el-tab-pane label="录像回放" name="videos">
        <CarouselComponent :carousels="pictureRecording" />
      </el-tab-pane>
      <el-tab-pane label="现场视频" name="live">
       <VideoSwitch
          :videoLists="[videoList1, videoList2]"
          :direction="layoutDirection"
          :width="blockWidth"
          :height="blockHeight"
        />
      </el-tab-pane>
    </el-tabs>
    </el-dialog>
    <MyCard title="" class="">
      <HeadTop title='边坡状态一览' :topData="topData" @click="dialogVisible=true"/>
      <div class="checkBox">
        <img src="../../../../../assets/img/police/test.png" alt="" style="width:100%;height:150px;">
      </div>
    </MyCard>
    <div class="disfr jsb ac dataBox">
      <div style="width: 49%;"> <MyCard title="" class="">
            <TitleHeader title="变电所能耗对比" />
            <StackedBarChart 
            ref="stackedBarChart"
            :statusOptions="statusOptions" 
            :typeOptions="typeOptions"
            :initialData="chartData"
            :statusTitle="statusTitle"
            :typeTitle="typeTitle"
            width="100%"
            height="400px"
            @fetchData="handleFetchData"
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
    <div class="disfr jsb dataBox">
        <div style="width: 49%;" class="detailBox"> 
            <MyCard title="" class="">
            <TitleHeader title="边坡检测详情" />
            </MyCard>
        </div>
        <div style="width: 49%;"> 
             <MyCard title="" class="">
            <TitleHeader title="测点组对比" />
            <ChartComponent
            ref="chartRef"
            :options="options"
            :show-date-selector="showDateSelector"
            :texts="texts"
            :width="chartWidth"
            :height="chartHeight"
            :initial-selected-option="selectedOption"
            :initial-selected-date="selectedDate"
            :initial-selected-text="selectedText"
            :data="zhexianData"
            @optionChange="handleOptionChange"
            @dateChange="handleDateChange"
            @textChange="handleTextChange"
            />
            </MyCard>
            <div class="mt24">
                <MyCard title="" class="">
            <TitleHeader title="指标趋势" />
 <ChartComponent
            ref="chartRef"
      :options="options"
      :show-date-selector="true"
      :texts="texts"
      :width="chartWidth"
      :height="chartHeight"
      :initial-selected-option="selectedOption"
      :initial-selected-date="selectedDate"
      :initial-selected-text="selectedText"
      :data="zhexianData"
      @optionChange="handleOptionChange"
      @dateChange="handleDateChange"
      @textChange="handleTextChange"
    />
            </MyCard>
            </div>
        </div>
    </div>
</div>
</template>

<script setup lang="ts">
import CarouselComponent from '@/components/MediaComponent/CarouselComponent.vue';
import VideoSwitch from '@/components/MediaComponent/VideoSwitch.vue';
// 图片使用start
// 视频列表
// 示例视频列表1
const videoList1 = ref([
  {
    thumbnail: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    title: '视频1标题',
    name: '视频1',
    src: 'https://media.w3.org/2010/05/sintel/trailer.mp4'
  },
  {
    thumbnail: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    title: '视频2标题',
    name: '视频2',
    src: 'https://media.w3.org/2010/05/sintel/trailer.mp4'
  }
]);

// 示例视频列表2
const videoList2 = ref([
  {
    thumbnail: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    title: '视频3标题',
    name: '视频3',
    src: 'https://media.w3.org/2010/05/sintel/trailer.mp4'
  },
  {
    thumbnail: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    title: '视频4标题',
    name: '视频4',
    src: 'https://media.w3.org/2010/05/sintel/trailer.mp4'
  }
]);
// 视频块的布局方向
const layoutDirection = ref('horizontal');//vertical //horizontal
// 视频块的宽度和高度
const blockWidth = ref('350px');
const blockHeight = ref('240px');
// 现场图片数据
const carouselData = [
  {
    items: [
      { type: 'image', src: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg' },
      { type: 'video', src: 'https://media.w3.org/2010/05/sintel/trailer.mp4' },
    ],
  },
  {
    items: [
      { type: 'image', src: 'https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg' },
    ],
  },
];
// 录像回放数据
const pictureRecording = [
  {
    items: [
      { type: 'video', src: 'https://media.w3.org/2010/05/sintel/trailer.mp4' },
      { type: 'video', src: 'https://media.w3.org/2010/05/sintel/trailer.mp4' },
    ],
  },
];
// 定义弹框显示状态
const dialogVisible = ref(false)
// 定义当前激活的标签
const activeTab = ref('images')
// 图片使用案例end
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
import TitleHeader from './components/TitleHeader.vue';
import StackedBarChart from './components/StackedBarChart.vue';
import ChartComponent from './components/ChartComponent.vue';
// import ChartComponent from './components/ChartComponent.vue';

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
// 堆叠柱状图start
// 定义测点状态选项数组，由父组件传递
const statusOptions = ref([
  { value: '1', label: '报警' },
  { value: '2', label: '正常' },
  { value: '3', label: '离线' },
]);

// 定义测点类型选项数组，由父组件传递
const typeOptions = ref([
  { value: '4', label: '土压力' },
  { value: '5', label: '土体深部位移' },
  { value: '6', label: '降雨量' },
  { value: '7', label: '锚杆拉力' },
]);

// 定义测点状态和测点类型的标题，由父组件传递
const statusTitle = ref('测点状态:');
const typeTitle = ref('测点类型:');

// 定义堆叠柱状图的初始数据
const chartData = ref([
  {
    name: '土压力',
    data: [
      { name: '周一', value: 120 },
      { name: '周二', value: 200 },
      { name: '周三', value: 150 },
      { name: '周四', value: 80 },
      { name: '周五', value: 70 },
      { name: '周六', value: 110 },
      { name: '周日', value: 130 },
    ],
    stack: 'total',
  },
  {
    name: '土体深部位移',
    data: [
      { name: '周一', value: 60 },
      { name: '周二', value: 90 },
      { name: '周三', value: 100 },
      { name: '周四', value: 40 },
      { name: '周五', value: 30 },
      { name: '周六', value: 110 },
      { name: '周日', value: 120 },
    ],
    stack: 'total',
  },
  {
    name: '降雨量',
    data: [
      { name: '周一', value: 30 },
      { name: '周二', value: 50 },
      { name: '周三', value: 60 },
      { name: '周四', value: 20 },
      { name: '周五', value: 10 },
      { name: '周六', value: 70 },
      { name: '周日', value: 90 },
    ],
    stack: 'total',
  },
  {
    name: '锚杆拉力',
    data: [
      { name: '周一', value: 40 },
      { name: '周二', value: 60 },
      { name: '周三', value: 80 },
      { name: '周四', value: 100 },
      { name: '周五', value: 120 },
      { name: '周六', value: 140 },
      { name: '周日', value: 160 },
    ],
    stack: 'total',
  },
]);

// 处理子组件请求数据的事件
const handleFetchData = (filters) => {
  console.log('选中的测点状态:', filters.status);
  console.log('选中的测点类型:', filters.types);
  chartData.value = []
  chartData.value = [
    {
      name: '报警',
      data: [ { name: '边坡1', value: 20 },
      { name: '边坡2', value: 20 },
      { name: '边坡3', value: 50 },
      { name: '边坡4', value: 80 },],
      stack: 'total',
    },
    {
      name: '正常',
      data: [ { name: '边坡1', value: 200 },
      { name: '边坡2', value: 20 },
      { name: '边坡3', value: 70 },
      { name: '边坡4', value: 10 },],
      stack: 'total',
    },
    {
      name: '离线',
      data: [ { name: '边坡1', value: 220 },
      { name: '边坡2', value: 10 },
      { name: '边坡3', value: 70 },
      { name: '边坡4', value: 60 },],
      stack: 'total',
    },
  ];
  stackedBarChart.value.updateData(chartData.value)
};

// 获取子组件的引用
const stackedBarChart = ref(null);
// 堆叠柱状图end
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
      label: '边坡名称',
      prop: 'name'
    },
    {
      label: '报警指标',
      prop: 'indexName'
    },
    {
      label: '报警测点',
      prop: 'alertCount3'
    },
    {
      label: '报警时间',
     prop: 'startDate',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '报警等级',
      prop: 'alertLevelNo',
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
  height: 100%;
  padding-bottom: 10px;
  :deep .el-dialog{
    width: 800px !important;
  }
  :deep(.el-card__body) {
    padding: 8px 10px 0px 10px !important;
  }
  :deep(.mxCard) {
    height: 370px !important;
    padding: 16px 0 5px 25px;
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
    .detailBox{
      :deep(.mxCard) {
        height: 1375px !important;
       box-sizing: border-box;
    }  
    }
  }
}
.mt24{
    margin-top: 24px;
}
</style>
