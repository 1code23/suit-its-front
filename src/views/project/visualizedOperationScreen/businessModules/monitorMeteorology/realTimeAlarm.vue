<!-- 实时监测 -->
<template>
  <div class="tab-content">
    <div class="tab-radio-bottom">
      <el-radio-group v-model="tabPositionBottom">
        <div style="display: flex; flex-wrap: nowrap">
          <el-radio-button
            v-for="item in radioBottom"
            :key="item.type"
            :value="item.type"
            @click="handleChangetab(item)"
            >{{ item.label }}</el-radio-button
          >
        </div>
      </el-radio-group>
    </div>
    <div style="display: flex;">
    <Echarts
      id="realecharts"
      style="width: 300px"
      v-if="visible"
      :height="'140px'"
      :full-options="echartsOptions"
      :loading="loadingEcharts"
    >
    </Echarts>
    <div  v-if="visible" class="checkbox-group-container">
    <div class="all-checkbox-container">
      <el-checkbox
        v-model="checkAll"
        :indeterminate="isIndeterminate"
        @change="handleCheckAllChange"
      >
        全部
      </el-checkbox>
    </div>
    <div class="legend-checkbox-container">
      <el-checkbox-group
        v-model="checkedlegends"
        @change="handleCheckedlegendsChange"
      >
        <el-checkbox
          v-for="(legend, index) in legends"
          :key="index"
          :label="legend.name"
          :disabled="legend.disabled"
        >
          <span :style="{ backgroundColor: legend.color,color:'#ffffff',padding:'2px 4px',borderRadius:'2px' }">{{ legend.name }}</span>
          <span style="margin-left: 10px">{{ legend.value }}</span>
          <span style="margin-left: 10px">{{ legend.percentage }}%</span>
        </el-checkbox>
      </el-checkbox-group>
    </div>
  </div>
  </div>

    <el-form :model="modelform" label-width="auto" label-position="left">
      <!-- <el-form-item label="路段类型：">
        <el-checkbox-group v-model="modelform.roadType">
          <el-checkbox v-for="item in roadTypeList" :key="item" :value="item">
            {{ item }}
          </el-checkbox>
        </el-checkbox-group>
      </el-form-item> -->
      <el-form-item>
        <div class="grading"><span class="grading-span">分级筛选：</span></div>
        <div class="grading-slider">
          <el-slider
            v-if="tabPositionBottom == 'airTemperature'"
            :range="true"
            show-stops
            :format-tooltip="formatRangeTooltip"
            :min="rangeValue.min"
            :step="sliderStep"
            :max="rangeValue.max"
            v-model="modelform.sliderValue"
            @change="handleChnageSlider"
          />
          <!-- 雨量Slider选择器 -->
          <mySlider
            v-if="tabPositionBottom == 'hourlyRainfall'"
            :rain-levels="rainConfig"
            :initialRange="[0, 5]"
            @range-change="handleRangeChange"
          />
          <!--风力Slider选择器 -->
          <mySlider
            v-if="tabPositionBottom == 'windSpeed'"
            :rain-levels="windConfig"
            :initialRange="[0, 12]"
            @range-change="handleWindChange"
          />
          <!--能见度Slider选择器 -->
          <mySlider
            v-if="tabPositionBottom == 'visibility'"
            :rain-levels="visibilityConfig"
            :initialRange="[0, 6]"
            @range-change="handleVisibilityChange"
          />
        </div>
      </el-form-item>
      <!-- 分段选择器 -->
      <component :is="comId"></component>
      <!-- <ColorScale/> -->
    </el-form>
    <!-- 列表 -->
    <div>
      <div class="time-wrapper" style="font-size: 12px; margin-top: 10px">
        <div style="display: flex; align-items: center">
          <div class="time-title">更新时间：</div>
          <div class="time-value">{{ currentTime }}</div>
          <el-icon
            color="#4f7aff"
            size="16"
            class="time-refresh"
            :class="{ rotating: isRotating }"
            @click="handleTimeRefresh"
          >
            <Refresh />
          </el-icon>
        </div>
      </div>
      <RealTimeList
        :list-data="currentWeatherlist"
        @itemClick="handleItemDetail"
      ></RealTimeList>
    </div>
  </div>
</template>
<script setup lang="ts">
import moment from 'moment';
import { chartOption } from './components/echartsoptions';
import { ref, reactive, onMounted } from 'vue';
//温度
import ColorScale from './components/temperatureColorScale.vue';
import rainfallColorScale from './components/rainfallColorScale.vue';
import windColorScale from './components/windColorScale.vue';
import RealTimeList from './components/realTimeList.vue';
import VisibilityColorScale from './components/visibilityColorScale.vue';
import Echarts from '@/views/project/components/echarts/index.vue';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineData';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
const { app } = useStore();
import mySlider from './components/myslider.vue'; //引入自定义滑块组件
import { debounce, cloneDeep } from 'lodash-es';
import useStore from '@/store';
import { color } from 'echarts';
const mapDialogCloseData: any = inject('mapDialogCloseData');
let controller:any = new AbortController()
const { signal } = controller

const isSelectDetail = ref(false)//是否点击详情
const priceRange = ref(0);
//组件显示
const comId = ref(ColorScale);
//筛选范围
const rangeValue = ref({ min: -15, max: 45 });
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
// const notifyBDMapOnPolyline: any = inject('notifyBDMapOnPolyline');

const currentWeatherlist = ref<any>([]);
const currentWeatherlistClone = ref<any>([]);
const sliderStep = ref(5);
const currentTime=ref('')

// #region 定时刷新
const {start:startList, stop:stopList,updateParams:updateParamsList} = refreshInterval(
  getlist,
  60000,
  {}
)
// #endregion 定时刷新
//获取列表
async function getlist() {
  let params = {
    projectId: app.projectId
  };
  const api = await proxy.$api();
  const res =
    await api.api.trafficOpAlertRest.countAlertByCurrentWeather.request(params);
  if (res && res.success) {
    currentWeatherlist.value = res.result;
    if(!isSelectDetail.value){
      getStructureMileagePathByIds(res.result.map((item:any)=>item.id))//画全部线
    }

    let count = 0;
    for (let i = 0; i < res.result.length; i++) {
      if (res.result[i].opAlertList.length > 0) {
        count++;
      }
    }
    echartsData.value = [
      { value: res.result.length - count, name: '正常' },
      { value: count, name: '报警' }
    ];
    //图例
  legends.value=[
  {
    name: '正常',
    value: res.result.length - count,
    percentage: `${((res.result.length - count) / res.result.length * 100).toFixed(2)}`,
    color: '#15af15',
    disabled: false
  },
  {
    name: '报警',
    value: count,
    percentage: `${(count / res.result.length * 100).toFixed(2)}`,
    color: '#ff3338',
    disabled: false
  }
]
    initEchart(echartsData.value);
    currentTime.value = new Date().toLocaleString();
    // echartsData[0].value=
    // echartsData[1].value=count
    currentWeatherlistClone.value = cloneDeep(currentWeatherlist.value);
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//筛选
const handleChnageSlider = value => {
  console.log(value,'valuesss')
  if(value[0]==rangeValue.value.min&&value[1]==rangeValue.value.max){
    // getlist()
    stopList()
    startList()
   }
  //执行温度筛选
  currentWeatherlist.value = filterDataByTempRange(
    currentWeatherlistClone.value,
    value
  );
};
// 对筛选函数进行防抖处理，这里设置延迟时间为 300 毫秒
const debouncedFilter = debounce(tempRange => {
  currentWeatherlist.value = filterDataByTempRange(
    currentWeatherlistClone.value,
    tempRange
  );
}, 500);
//筛选(降雨量，风力，能见度)范围的数据（纯前端条件筛选，后端接口没处理）
const filterDataByTempRange = (data, tempRange) => {
  const [minTemp, maxTemp] = tempRange;
  //最大和最小情况
  if(minTemp==0&&maxTemp==Infinity){
    // getlist()
    stopList()
    startList()
  }
  return data.filter(item => {
    if (
      item.weatherData &&
      typeof item.weatherData[tabPositionBottom.value] === 'number'
    ) {
      return (
        item.weatherData[tabPositionBottom.value] >= minTemp &&
        item.weatherData[tabPositionBottom.value] <= maxTemp
      );
    }
    return false;
  });
};
//查询条件
const modelform = ref<any>({
  roadType: '',
  sliderValue: [-15, 45],
  tabPosition: '1'
});
const echartsData = ref([
  { value: 489, name: '正常' },
  { value: 735, name: '报警' }
]);
//环形图展示
const visible = ref(false);
//环形图加载
let loadingEcharts = ref(true);
const tabPositionBottom = ref<any>('airTemperature');
const radioBottom = ref([
  { comp: ColorScale, label: '温度', type: 'airTemperature' },
  { comp: rainfallColorScale, label: '降雨量', type: 'hourlyRainfall' },
  { comp: windColorScale, label: '风力', type: 'windSpeed' },
  { comp: VisibilityColorScale, label: '能见度', type: 'visibility' }
]);
// //点击列表详情
// const handleItemDetail = async (item: any) => {
//   notifyBDMapOnPolyline({
//     source: 'monitorMeteorologyDetail',
//     operationType: MapOperationTypeEnum.ADD_POLYLINE,
//     isDialog: true,
//     mapData: dataList.value,
//     dialogInfo: item
//   });
// };
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
//点击弹出详情
// const handleItemDetail = async (item: any) => {
//   console.log('item', item)
//   const psnList = item?.weatherDeviceList.filter((item:any)=>item?.strPsn)
//   if(!psnList||!psnList.length){
//     ElMessage.warning('该路段无气象监测设备')
//     return
//   }
//   isSelectDetail.value = true//点击详情
//   getStructureMileagePath(item)
//   // addDialog({ lng: 111.023808, lat: 22.214962, ...item })
// };
const handleItemDetail = async (item: any) => {
  if (!item.awsDeviceList || item.awsDeviceList.length <= 0 || !item.weatherDeviceList || item.weatherDeviceList.length <= 0) {
    ElMessage.warning('该路段无气象监测设备');
    return;
  }
  const obj = {
    projectId: 1,
    beginTime: moment().startOf('day').format('YYYY-MM-DD HH:mm:ss.SSS'),
    endTime: moment().endOf('day').format('YYYY-MM-DD HH:mm:ss.SSS'),
    period: "1H",
    statisticMethod: "LAST",
    codeList: ["weatherCondition"],
    psnList: [item.weatherDeviceList[0].strPsn]
  };
  const dataItem = { ...item, maxTemperature: 0, minTemperature: 0, weatherConditionWeatherCondition: 0 };
  try {
    const [res, resWeather] = await Promise.all([
      proxy.$api().then(api => api.api.trafficWeatherRest.getWeatherStationData.request({ psn: item.awsDeviceList[0].strPsn })),
      proxy.$api().then(api => api.api.trafficWeatherRest.countWeatherData.request(obj))
    ]);
    if (res?.success && resWeather?.success) {
      dataItem.maxTemperature = res.result.maxTemperature || 0;
      dataItem.minTemperature = res.result.minTemperature || 0;
      dataItem.weatherConditionWeatherCondition = getCurrentWeatherCondition(resWeather.result) || '--';
      // 执行后续逻辑（仅在双接口成功时）
      isSelectDetail.value = true; // 标记选中详情
      getStructureMileagePath(dataItem); // 调用路径获取方法
    } else {
      if (!res?.success && res?.message) ElMessage.error(res.message);
      if (!resWeather?.success && resWeather?.message) ElMessage.error(resWeather.message);
    }
  } catch (error) {
    ElMessage.error('获取气象数据失败，请稍后重试');
  }
};
const handleChangetab = item => {
  // getlist();
  stopList()
  startList()
  comId.value = item.comp;
  switch (item.type) {
    case 'airTemperature':
      rangeValue.value = { min: -15, max: 45 };
      modelform.value.sliderValue = [-15, 45];
      break;
    case 'hourlyRainfall':
      rangeValue.value = { min: 0, max: 250 };
      modelform.value.sliderValue = [0, 250];
      break;
  }
};
//自定义显示slider悬浮内容
const formatRangeTooltip: any = val => {
  return `
     ${modelform.value.sliderValue[0]}-${modelform.value.sliderValue[1]}℃
  `;
};
//雨量范围配置
const rainConfig = ref([
  { name: '小雨', min: 0, max: 10 },
  { name: '中雨', min: 10, max: 25 },
  { name: '大雨', min: 25, max: 50 },
  { name: '暴雨', min: 50, max: 100 },
  { name: '大暴雨', min: 100, max: 250 },
  { name: '特大暴雨', min: 250, max: Infinity }
]);
//风力范围配置
const windConfig = ref<any>([
  { name: '0级', min: 0, max: 0.3 },
  { name: '1级', min: 0.3, max: 1.6 },
  { name: '2级', min: 1.6, max: 3.4 },
  { name: '3级', min: 3.4, max: 5.5 },
  { name: '4级', min: 5.5, max: 8.0 },
  { name: '5级', min: 8.0, max: 10.8 },
  { name: '6级', min: 10.8, max: 13.9 },
  { name: '7级', min: 13.9, max: 17.2 },
  { name: '8级', min: 17.2, max: 20.8 },
  { name: '9级', min: 20.8, max: 24.5 },
  { name: '10级', min: 24.5, max: 28.5 },
  { name: '11级', min: 28.5, max: 36.9 },
  { name: '12级', min: 36.9, max: Infinity }
]);
//雨量范围配置
const visibilityConfig = ref([
  { name: '<=50', min: 0, max: 50 },
  { name: '50-200', min: 50, max: 200 },
  { name: '200-500', min: 200, max: 500 },
  { name: '200-1000', min: 500, max: 1000 },
  { name: '1000-10000', min: 1000, max: 10000 },
  { name: '>=10000', min: 10000, max: Infinity }
]);
//雨量筛选回调
const handleRangeChange = range => {
  //执行雨量筛选
  debouncedFilter(range);
};
//风级筛选回调
const handleWindChange = wind => {
  debouncedFilter(wind);
};
//能见度筛选回调
const handleVisibilityChange = visibility => {
  debouncedFilter(visibility);
};
//图表
const echartsOptions = reactive({
  options: {},
  init: false
});

//初始图表
const initEchart = data => {
  visible.value = true;
  //初始化图表
  echartsOptions.options = chartOption.realTimeAlarmOption(data);
  loadingEcharts.value = false;
};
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
//图表图例选择相关---
const legends = ref<any>([]);

const checkAll = ref(true);
const checkedlegends = ref<any>(['正常','报警']);
const isIndeterminate = ref(false);
//图例'全部'选中
const handleCheckAllChange = (val) => {
  if (val) {
    checkedlegends.value = legends.value.map((legend) => legend.name);
  } else {
    checkedlegends.value = [];
  }
  isIndeterminate.value = false;
  if (val.includes('报警')) {
  currentWeatherlist.value = currentWeatherlistClone.value.filter(item => item.opAlertList.length > 0)
  }else{
    // getlist()
    stopList()
    startList()
  }
};
//图例按钮组选中
const handleCheckedlegendsChange = (val) => {
  if (val.includes('报警')) {
  currentWeatherlist.value = currentWeatherlistClone.value.filter(item => item.opAlertList.length > 0)
  }else{
    // getlist()
    stopList()
    startList()
  }
  checkedlegends.value = val;
  if (val.length === 0) {
    checkAll.value = false;
    isIndeterminate.value = false;
  } else if (val.length === legends.value.length) {
    checkAll.value = true;
    isIndeterminate.value = false;
  } else {
    isIndeterminate.value = true;
    checkAll.value = false;
  }
};
// #region 画线
// 获取经纬度 路段画线 多个id
async function getStructureMileagePathByIds(ids:Array<number>){
  if(!ids.length) return
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(ids,{signal});
  clearLine()
  if(res.success){
    if(!isSelectDetail.value){//全部画线信息
      if(res.success&&Object.keys(res.result).length===0||!res.result){
        ElMessage.warning('路段暂无经纬度数据')
        return
      }
      // 清除轨迹
      if (notifyBDMap) {
        clearLine()
      }
      // notifyBDMap(handleBDLineData(res.result,form.value.tabPosition==1?'服务水平':'拥堵度'))
      notifyBDMap(handleBDLineData(res.result,'实时监测'))
    }
  }else{
    ElMessage.error(res.message)
  }
}
// 单个画线
async function getStructureMileagePath(dataItem:any){
  clearLine()//清除画线
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.getStructureMileagePath.request({id:dataItem.id});
  if(res.success){
    if(res.result.length==0){
      ElMessage.warning('路段暂无经纬度数据。');
      return
    }
    // 弹框
    if(res.success&&res.result.length>0){
      const length = res.result[0].path.length;
      let indexLogLat= length % 2 === 0? length / 2 : Math.ceil(length / 2);
       addDialog({ lng:res.result[0].path[indexLogLat].longitude||111.023808, lat:res.result[0].path[indexLogLat].latitude||22.214962, ...dataItem })
    }
    // 画线
    notifyBDMap(handleBDLineData(res.result,'实时监测'))
  }
}
// 清除线段
function clearLine(){
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_LINE_LAYER,
    // key:form.value.tabPosition==1?'服务水平':'拥堵度'
    key:'实时监测'
  });
}
// 打开
function addDialog(item:any){
  notifyBDMap({
    source: 'monitorMeteorologyDetail',
    operationType: MapOperationTypeEnum.ADD_DIALOG,
    data: item
  });
}
// 清除弹框
function removeDialog(){
  notifyBDMap({
    source: 'monitorMeteorologyDetail',
    operationType: MapOperationTypeEnum.REMOVE_DIALOG,
    key:'实时监测'
  });
}
// 取消请求画多个线的接口
function cancelAllLineApi(){
  if(!controller){
    return
  }
  controller.abort();
}
// #endregion 画线

onMounted(() => {
  // getlist();
  startList()
});
onBeforeUnmount(()=>{
  stopList()

  cancelAllLineApi()
  clearLine()
  removeDialog()
})

// 点击弹框X
watch(mapDialogCloseData, async () => {
  clearLine()//清除画线
  isSelectDetail.value = false
});
function getCurrentWeatherCondition(
  weatherRecords: Array<{ time: string; weatherCondition: number }>,
): string {
  try {
    // 1. 获取当前小时数（0-23）
    const currentHour = new Date().getHours();

    // 2. 查找当前小时对应的天气代码
    const targetRecord = weatherRecords.find(record => {
      // 从时间字符串提取小时（如"2025-07-31 14:00:00.000" → 14）
      const timeSegment = record.time.split(' ')[1]; // 提取"14:00:00.000"
      const recordHour = Number(timeSegment.split(':')[0]); // 提取14
      return recordHour === currentHour;
    });

    if (!targetRecord) {
      console.warn(`未找到${currentHour}点对应的天气记录`);
      return '未知天气';
    }

    // 3. 转换天气代码为名称
    const weatherCode = targetRecord.weatherCondition.toString();
    const weatherItem = app.dictMap['temp_type'].find(item => item.code === weatherCode);
    return weatherItem?.name || '未知天气';
  } catch (error) {
    console.error('获取天气信息失败:', error);
    return '未知天气';
  }
}
</script>
<style scoped lang="scss">
.tab-content {
  width: 100%;
  font-size: 12px !important;
  .tab-radio-bottom {
    margin-bottom: 10px;
    display: flex;
    justify-content: center;
  }

  :deep(.el-checkbox) {
    margin-right: 5px;
  }
  :deep(.el-form-item--default) {
    margin-top: 0px;
  }
  :deep(.el-radio-button__inner){
    padding:10px 33px!important;
    font-size: 12px;
  }
  // :deep(.el-tabs .el-tabs__header .el-tabs__nav-wrap .el-tabs__item){
  //   font-size: 14px!important;
  // }
  :deep(.el-form-item__label) {
    font-size: 12px;
  }
  :deep(.el-checkbox__label) {
    font-size: 12px;
  }
  .grading-slider {
    width: 100%;
    padding: 0px 10px;
  }
  .grading {
    .grading-span {
      font-size: 12px;
      font-weight: bold;
    }
  }

  .time-wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    color: #262626;
    .time-refresh {
      margin: 0 10px;
      cursor: pointer;
      &.rotating {
        animation: rotate-animation 1s linear 2; // 旋转2次，每次1秒
      }
    }
  }
}
.checkbox-group-container {
  margin-top: 10px;
  display: flex;
  flex-direction: column;
}
.legend-checkbox-container {
  display: flex;
  flex-direction: column;
}

</style>
