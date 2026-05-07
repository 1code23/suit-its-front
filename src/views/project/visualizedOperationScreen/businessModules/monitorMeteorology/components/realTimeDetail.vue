<template>
  <div v-if="dialogVisible" :style="dialogStyle" class="video-alarm-dialog">
    <div class="my-header">
      <div class="my-header-left">
        <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
        <span class="dialog-title" :title="dialogInfo.name+ '('+ dialogInfo.startMileage + '~' + dialogInfo.endMileage + ')'">{{ dialogInfo.name }}({{ dialogInfo.startMileage }}~{{
            dialogInfo.endMileage
          }})</span
        >
      </div>
      <div class="my-header-right">
        <!-- <div class="tag-box">离线</div> -->
        <el-icon
          @click="closeDialog"
          color="#ffffff"
          size="24"
          class="el-icon--left"
          ><Close
        /></el-icon>
      </div>
    </div>
    <!-- 中间内容 -->
    <div class="form-content">
      <div style="display: flex; gap: 5px; flex-wrap: wrap; padding: 10px">
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/weather.png" alt="..." />
            <div class="list-item-content">
            <span class="list-item-content-item-text">{{dialogInfo.weatherConditionWeatherCondition}}</span>
            <span class="list-item-content-item-value"> 天气 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/realtime-temperature.png" alt="..." />
          <div class="list-item-content">
            <span class="list-item-content-item-text"
              >{{
                dialogInfo.weatherData?.airTemperature.toFixed(0) || '--'
              }}℃</span
            >
            <span class="list-item-content-item-value"> 实时温度 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/daily-rainfall.png" alt="..." />
          <div class="list-item-content">
            <span class="list-item-content-item-text">
              {{
                dialogInfo.weatherData?.hourlyRainfall.toFixed(0) || '--'
              }}mm</span
            >
            <span class="list-item-content-item-value"> 日降水量 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/wind-speed.png" alt="..." />
          <div class="list-item-content">
            <span class="list-item-content-item-text">
              {{
                dialogInfo.weatherData?.windSpeed?.toFixed(0) || '--'
              }}m/s</span
            >
            <span class="list-item-content-item-value">平均风速 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/visibility.png" alt="..." />
          <div class="list-item-content">
            <span class="list-item-content-item-text">
              {{
                dialogInfo.weatherData?.visibility?.toFixed(0) || '--'
              }}m</span
            >
            <span class="list-item-content-item-value"> 能见度</span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/dailymax-temperature.png" alt="..." />
          <div class="list-item-content">
            <span class="list-item-content-item-text">  {{
                dialogInfo.maxTemperature || '--'
              }}℃</span>
            <span class="list-item-content-item-value"> 日最高气温 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/dailymin-temperature.png" alt="..." />
          <div class="list-item-content">
            <span class="list-item-content-item-text"> {{
                dialogInfo.minTemperature || '--'
              }}℃</span>
            <span class="list-item-content-item-value"> 日最低气温 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/pavement-temperature.png" alt="..." />
          <div class="list-item-content">
            <span class="list-item-content-item-text"> {{
                dialogInfo.weatherData?.surfaceTemperature|| '--'
              }}℃</span>
            <span class="list-item-content-item-value"> 路面温度 </span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/ice-thickness.png" alt="..." />
          <div class="list-item-content">
            <span class="list-item-content-item-text">{{
                dialogInfo.weatherData?.iceThickness|| '--'
              }}mm</span>
            <span class="list-item-content-item-value">冰厚</span>
          </div>
        </div>
        <div class="list-item">
          <img class="imgSty" src="@/assets/images/project/visualizedOperationScreen/snow-depth.png" alt="..." />
          <div class="list-item-content">
            <span class="list-item-content-item-text">{{
                dialogInfo.weatherData?.snowThickness || '--'
              }}mm</span>
            <span class="list-item-content-item-value">雪厚</span>
          </div>
        </div>
      </div>
      <div style="padding: 10px">
        <div class="tab-radio-bottom">
          <el-tabs
            v-model="tabPositionBottom"
            class="demo-tabs"
            @tab-click="handleClick"
            style="font-size: 12px"
          >
            <el-tab-pane
              class="el-tabs__content"
              v-for="item in radioBottom"
              :name="item.type"
              :label="`${item.label}`"
              :key="item.type"
            ></el-tab-pane>
          </el-tabs>
        </div>
        <!-- 气象站实时数据 -->
        <div class="chart-box">
          <Echarts
            id="stationweatherecharts"
            style="width: 100%"
            v-if="visibleWeatherStation"
            :height="'260px'"
            :full-options="echartsOptionsWeatherStation"
            :loading="loadingEchartsWeatherStation"
          >
          </Echarts>
          <!-- <div v-if="!visibleWeatherStation" class="empty">
            <img src="@/assets/img/icon-null.png" alt="..." />
            <div>暂无数据</div>
          </div> -->
          <LineNoData  v-if="!visibleWeatherStation"/>
        </div>
        <!-- 24小时天气预报 -->
        <div class="chart-box">
          <div class="chart-title">24小时天气预报</div>
          <Echarts
            id="weatherecharts"
            style="width: 100%"
            v-if="visible"
            :height="'260px'"
            :full-options="echartsOptions"
            :loading="loadingEcharts"
          >
          </Echarts>
          <!-- <div v-if="!visible" class="empty">
            <img src="@/assets/img/icon-null.png" alt="..." />
            <div>暂无数据</div>
          </div> -->
          <LineNoData  v-if="!visible"/>
        </div>
        <!-- 一周天气预报 -->
        <div class="chart-box">
          <div class="chart-title">一周天气预报</div>
          <Echarts
            id="tendaysweatherecharts"
            style="width: 100%"
            v-if="visibletenday"
            :height="'260px'"
            :full-options="echartsOptionstenday"
            :loading="loadingEchartstenday"
          >
          </Echarts>
          <!-- <div v-if="!visibletenday" class="empty">
            <img src="@/assets/img/icon-null.png" alt="..." />
            <div>暂无数据</div>
          </div> -->
          <LineNoData  v-if="!visibletenday"/>
        </div>
      </div>
    </div>
  </div>
</template>
  <script setup lang="ts">
import { Tickets } from '@element-plus/icons-vue';
import { chartOption } from './echartsoptions';
import Echarts from '@/views/project/components/echarts/index.vue';
import weatherbg from '@/assets/images/project/visualizedOperationScreen/weatherbg.png';
import LineNoData from '@/components/LineNoData/index.vue';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
const { app } = useStore();
import useStore from '@/store';
const props = defineProps({
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: Object,
    required: true
  }
});
const tabPositionBottom = ref<any>('airTemperature');
const radioBottom = ref([
  { label: '温度', type: 'airTemperature' },
  { label: '降雨量', type: 'hourlyRainfall' },
  { label: '风力', type: 'windSpeed' },
  { label: '能见度', type: 'visibility' }
]);

const handleChangetab = item => {
  console.log(item, 'item');
  loadingEchartsWeatherStation.value = true;
  visibleWeatherStation.value = true;
  weatherStation(item.type);

  // switch (item.type) {
  //   case 'airTemperature':

  //     break;
  //   case 'hourlyRainfall':

  //     break;
  // }
};
const form = ref<any>({
  tabPosition: '速度',
  sliderValue: 0,
  roadSection: '',
  startinput: '',
  endinput: ''
});
let radiolist = ref([
  { id: 1, label: '天气' },
  { id: 2, label: '能见度' },
  { id: 3, label: '相对湿度' },
  { id: 4, label: '日降水量' },
  { id: 5, label: '实时温度' },
  { id: 6, label: '日最高温度' }
]);
//
const activeName = ref('first');

const handleClick = (tab: any, event: Event) => {
  loadingEchartsWeatherStation.value = true;
  visibleWeatherStation.value = true;
  // weatherStation(tab.props.type);
  weatherStation(tab.props.name);
};
const dialogVisible = ref<boolean>(true);
onMounted(() => {
  countWeatherData(); //获取24小时天气数据
  weatherStation('airTemperature'); //获取气象站今天和昨天的数据
});
watch(
  () => props.dialogInfo.id,
  (newId, oldId) => {
    // if (newId && newId !== oldId) {
      // 当id变化且不为空时，重新加载数据
      countWeatherData(); // 重新获取24小时天气数据
      weatherStation('airTemperature'); // 重新获取气象站数据

      // 重置图表状态（如显示加载中）
      loadingEcharts.value = true;
      loadingEchartsWeatherStation.value = true;
      visible.value = false;
      visibleWeatherStation.value = false;
    // }
  },
  { immediate: false } // 初始不执行（已有onMounted初始化）
);
//图表相关------
//图表展示
const visible = ref(false); //24小时
const visibletenday = ref(false); //一周
const visibleWeatherStation = ref(false); //气象站昨天与实时

//图表
const echartsOptions = reactive({
  options: {},
  init: false
});
const echartsOptionstenday = reactive({
  options: {},
  init: false
});
const echartsOptionsWeatherStation = reactive({
  options: {},
  init: false
});
//图表加载状态
const loadingEcharts = ref(true);
const loadingEchartstenday = ref(true);
const loadingEchartsWeatherStation = ref(true);

//初始图表
const initEchart = data => {
  visible.value = true;
  //初始化24H图表
  echartsOptions.options = chartOption.weatherOption(data, {
    chartTime: '24H',
    title: ''
  });
  loadingEcharts.value = false;
};
//初始七天图表
const initEchartTenday = data => {
  visibletenday.value = true;
  //初始化图表
  echartsOptionstenday.options = chartOption.tenDaysWeatherOption(data, {
    chartTime: 'tenD',
    title: '一周天预报'
  });
  loadingEchartstenday.value = false;
};
//初始气象站图表
const initEchartWeatherStation = (data, config) => {
  visibleWeatherStation.value = true;
  //初始化图表
  echartsOptionsWeatherStation.options = chartOption.weatherStation(data, {
    title: '',
    field: config
  });
  loadingEchartsWeatherStation.value = false;
};
const formatDate = date => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  const milliseconds = String(date.getMilliseconds()).padStart(3, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
}; //格式化时间
//获取天气
async function countWeatherData() {
  const currentDate = new Date();
  const beginTime = formatDate(currentDate);
  // 计算二十四小时后的时间
  const nextDayDate = new Date(currentDate.getTime() + 24 * 60 * 60 * 1000);
  const endTime = formatDate(nextDayDate);
  let params = {
    projectId: app.projectId,
    beginTime,
    endTime,
    period: '2H',
    statisticMethod: 'LAST',
    codeList: ['weatherCondition', 'temp'],
    psnList: [props.dialogInfo.weatherDeviceList[0]?.strPsn]
  };
  const api = await proxy.$api();
  const res = await api.api.trafficWeatherRest.countWeatherData.request(params);
  if (res && res.success) {
    initEchart(res.result);
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//获取一周天气（最高温度，最低温度）
async function fetchWeatherMaxAndMinData() {
  const currentDate = new Date();
  const beginTime = formatDate(currentDate);
  // 计算七天小时后的时间
  const nextDayDate = new Date(currentDate.getTime() + 24 * 60 * 60 * 1000 * 7);
  const endTime = formatDate(nextDayDate);
  const maxParams = {
    projectId: app.projectId,
    beginTime,
    endTime,
    period: '1D',
    statisticMethod: 'MAX',
    codeList: ['weatherCondition', 'temp'],
    psnList: [props.dialogInfo.weatherDeviceList[0]?.strPsn]
  }; //一周最高温度
  const minParams = {
    projectId: app.projectId,
    beginTime,
    endTime,
    period: '1D',
    statisticMethod: 'MIN',
    codeList: ['weatherCondition', 'temp'],
    psnList: [props.dialogInfo.weatherDeviceList[0]?.strPsn]
  }; //一周最低温度
  const api = await proxy.$api();
  try {
    const [maxRes, minRes] = await Promise.all([
      api.api.trafficWeatherRest.countWeatherData.request(maxParams),
      api.api.trafficWeatherRest.countWeatherData.request(minParams)
    ]);
    if (maxRes && maxRes.success) {
    } else {
      if (maxRes) ElMessage.error(maxRes.message);
    }
    if (minRes && minRes.success) {
    } else {
      if (minRes) ElMessage.error(minRes.message);
    }
    return { maxRes, minRes };
  } catch (error) {
    throw error;
  }
}
fetchWeatherMaxAndMinData()
  .then(({ maxRes, minRes }) => {
    const chartData = { dataone: maxRes.result, datatwo: minRes.result };
    initEchartTenday(chartData); //
  })
  .catch(error => {
    // 处理错误
  }); //请求一周最高温度和最低温度
//获取气象站温度数据
async function weatherStation(config?) {
  const currentDate = new Date() as any; //当前时间
  const startOfDay = new Date(currentDate) as any; // 创建当日0点时间对象
  startOfDay.setHours(0, 0, 0, 0); // 重置时分秒毫秒
  const elapsed = currentDate - startOfDay;
  const endTime = formatDate(currentDate);
  // 计算一天前的当前时间
  const nextDayDate = new Date(
    currentDate.getTime() - 24 * 60 * 60 * 1000 - elapsed
  );
  const beginTime = formatDate(nextDayDate);
  let params = {
    projectId: app.projectId,
    beginTime,
    endTime,
    period: '2H',
    statisticMethod: 'MEAN',
    codeList: config ? [config] : ['airTemperature'],
    psnList: [props.dialogInfo.awsDeviceList[0]?.strPsn]
  };
  const api = await proxy.$api();
  const res = await api.api.trafficWeatherRest.countWeatherData.request(params);
  if (res && res.success) {
    const yesterdayData = <any>[];
    const todayData = <any>[];
    res.result.forEach((item: any) => {
      const date = item.time.substring(6, 11);
      item[`${config}`] = item[`${config}`]?(parseFloat(item[`${config}`].toFixed(1))):0; //处理后端传过来的小数点
      if (date == beginTime.substring(6, 11)) {
        yesterdayData.push(item);
      } else if (date == endTime.substring(6, 11)) {
        todayData.push(item);
      }
    });
    const chartData = { dataone: yesterdayData, datatwo: todayData };
    initEchartWeatherStation(chartData, config || 'airTemperature');
    // initEchart(res.result);
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//刷新
const isRotating = ref(false);
//刷新时间
const handleTimeRefresh = () => {
  if (isRotating.value) return;
  isRotating.value = true;
  // 动画结束后重置状态
  setTimeout(() => {
    isRotating.value = false;
  }, 1000); // 2秒后结束（1秒/圈 × 2圈）
};
const emit = defineEmits(['closeDialog']);
const closeDialog = (isRefresh = false) => {
  dialogVisible.value = false;
  emit('closeDialog', { type: 'close', isRefresh: isRefresh });
};
</script>
  <style scoped lang="scss">
.chart-box {
  width: 100%;
  height: 280px;
  .chart-title {
    color: #676767;
    font-size: 12px;
  }
}
.video-alarm-dialog {
  width: 530px;
  min-height: 610px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  background-color: white;
  .my-header {
    height: 40px;
    width: 100%;
    line-height: 40px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding-left: 26px;
    background: #4f7aff;
    border-radius: 4px 4px 0px 0px;
    .dialog-title {
      font-size: 16px;
      color: #ffffff;
      margin-left: 4px;
      width: 400px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .el-icon--left {
      cursor: pointer;
    }
    .my-header-left {
      display: flex;
      align-items: center;
    }
    .my-header-right {
      display: flex;
      align-items: center;
    }
    .tag-box {
      background: #1e6ace;
      border-radius: 5px;
      color: #ffffff;
      font-size: 12px;
      width: 70px;
      height: 22px;
      line-height: 22px;
      text-align: center;
      margin-right: 10px;
    }
  }
}
.form-content {
  height: 520px !important;
  overflow-y: auto;
  // overflow: scroll;
  /* Webkit browsers (Chrome, Safari) */
  &::-webkit-scrollbar {
    width: 4px !important; /* 滚动条宽度 */
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1; /* 滚动条轨道背景颜色 */
  }

  &::-webkit-scrollbar-thumb {
    background: #c7c9cc !important; /* 滚动条滑块的颜色 */
    border-radius: 4px; /* 滑块圆角 */
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #c7c9cc !important; /* 滑块悬停时的颜色 */
  }

  /* Firefox */
  scrollbar-width: thin; /* 滚动条宽度 */
  scrollbar-color: #c7c9cc #f1f1f1 !important; /* 滑块颜色 轨道颜色 */
  .center-cont {
    width: 100%;
    display: flex;
    padding: 10px;
    color: #9d9d9d;
    .tag-box-center {
      background: #1e6ace;
      border-radius: 5px;
      color: #ffffff;
      font-size: 12px;
      width: 70px;
      height: 22px;
      line-height: 22px;
      text-align: center;
      margin-right: 10px;
      margin-left: 30px;
    }
  }
}

.list-item {
  width: 19%;
  margin-top:10px;
  // margin: calc((100% - 4 * 20%) / 8);
  padding: 10px 0px 0px 0px;
  background: #edf1ff;
  border-radius: 6px;
  box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
  cursor: pointer;
  position: relative;
  .imgSty{
    position: absolute;
    width: 40px;
    height: 30px;
    top: -10px;
  }
  .title-index {
    color: #4f7aff;
    font-size: 12px;
  }
  .list-item-title {
    display: flex;
    align-items: center;
    margin-bottom: 5px;

    .list-item-title-text {
      font-size: 14px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      font-weight: 700;
      text-align: left;
      color: #262626;
      margin: 0 10px;
    }

    .list-item-time {
      font-size: 12px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: left;
      color: #979797;
    }
  }

  .list-item-content {
    display: flex;
    align-items: center;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    margin-bottom: 5px;
    flex-flow: column;
    padding: 10px;
    .list-item-content-item-text {
      color: #979797;
    }

    .list-item-content-item-value {
      margin-top: 5px;
      color: #262626;
    }

    &:last-child {
      margin-bottom: 0;
    }
  }
}
:deep(.el-radio-group) {
  flex-wrap: nowrap;
}
:deep(.el-form-item--default) {
  margin: 10px 0px;
}
:deep(.el-radio-button__inner) {
  padding: 5px 10px;
}
.tab-radio-bottom {
  margin-bottom: 10px;
  // display: flex;
  // justify-content: center;
}
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 50%;
  div {
    margin-top: 5px;
    font-size: 12px;
    font-weight: 400;
    color: #262626;
    line-height: 17px;
  }
  img {
    width: 56px;
  }
}
:deep(.el-tabs__header .el-tabs__nav-wrap .el-tabs__item) {
  font-size: 12px;
  font-weight: 400;
  width: 40px;
  border: none;
}
:deep(.el-tabs__nav-wrap::after) {

  height: 0px !important;
}
</style>
