<template>
  <div class="weather-warning-content">
    <el-checkbox-group v-model="checkedWarningLevel" class="el-checkbox-group-custom"
      @change="handleWarningLevelChange">
      <div class="checkbox-box">
        <el-checkbox v-for="item in warningLevelOptions" :key="item.alertLevelNo" :label="item.alertLevel"
          :value="item.alertLevelNo" :style="{ color: getCheckColorByWarningLevel((Number(item.alertLevelNo))) }">
          <a>{{ item.alertLevel || 0 }}</a><span>{{ item.countNum || 0 }}处</span>
        </el-checkbox>
      </div>
    </el-checkbox-group>
    <el-divider />
    <!-- 选项组 -->
    <div class="operating-vehicles-content" style="margin-top: 0px">
      <CheckboxGroupTwoCom v-model="selectedQuestionTypes" :options="ruestionTypesoptions" check-all-text="预警类型"
        @change="handleCheckedChange" />
    </div>
    <el-divider />
    <div class="time-wrapper">
      <div style="display: flex; align-items: center">
        <div class="time-title">更新时间：</div>
        <div class="time-value">{{ lastRefreshTime }}</div>
        <el-icon color="#4f7aff" size="16" class="time-refresh" :class="{ rotating: isRotating }"
          @click="handleTimeRefresh">
          <Refresh />
        </el-icon>
      </div>
    </div>
    <div class="congestion-list">
      <div class="congestion-item" v-for="(item, index) in state.tableData" :key="item.id"
        @click="handleClickCongestion(item)">
        <div style="font-weight: bold">
          {{ String(index + 1).padStart(2, '0') }}
        </div>
        <div class="cons-item">
          <span class="item-center" style="">{{ item.name }}({{ item.endMileage }}~{{ item.endMileage }})</span>
          <el-tag :style="getWeatherTagType(item.alertType)">
            {{ getName(item.alertType) }}
          </el-tag>
        </div>
        <div class="item-center">
          <el-tag :style="getColorByWarningLevel(item.alertLevelNo)">{{ item.alertLevel }}</el-tag>
        </div>
      </div>
      <div v-if="state.tableData.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'weatherWarning'
};
</script>
<script setup lang="ts">
import { MapOperationTypeEnum } from "@/views/project/visualizedOperationScreen/components/layerEnum";
import CheckboxGroupTwoCom from '@/views/project/visualizedOperationScreen/components/useCheckboxGroup/CheckboxGroupTwoCom.vue';
import useStore from '@/store';
import { ElMessage } from 'element-plus';
import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineData';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import { getIcon, generalAlert } from '@/views/project/visualizedOperationScreen/components/iconConfig';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
const drawLines: any = inject('drawLines');
const mapDialogCloseData: any = inject('mapDialogCloseData');//对话框操作后刷新列表

const isClickDetail = ref(false)//是否点击详情

//定义predictionTimesType类型
interface warningLevelOptionsType {
  alertLevelNo: number | string;
  alertLevel: number | string;
  countNum: number | string
}
//天气预警总数据
const warningLevelOptions = ref<warningLevelOptionsType[]>(app.dictMap['meteorological_warning_level'].map(
  item => {
    return { alertLevelNo: item.code, alertLevel: item.name };
  }
));
//气象预警类型
const ruestionTypesoptions = app.dictMap['meteorological_warning_type'].map(
  item => {
    return { value: item.code, label: item.name };
  }
);
//传字典值返回字典name
const getName = data => {
  return data
    ? app.dictMap['meteorological_warning_type'].find(item => item.code == data)
      ?.name
    : '';
};
// 根据状态返回对应颜色
const getCheckColorByWarningLevel = level => {
  switch (level) {
    case 1:
      return '#B71414';
    case 2:
      return '#E37520';
    case 3:
      return '#EFDB26';
    case 4:
      return '#4AA460';
  }
};

// 根据状态返回对应颜色
const getWeatherTagType = type => {
  return { color: '#38D443', backgroundColor: '#ddffe0' };

};

// 根据状态返回对应颜色
const getColorByWarningLevel = level => {
  switch (level) {
    case 1:
      return { color: '#ffffff', backgroundColor: '#ff4a4a' };//红
    case 2:
      return { color: '#ffffff', backgroundColor: '#ff8b31' };//橙
    case 3:
      return { color: '#ffffff', backgroundColor: '#e9e320' };//黄
    case 4:
      return { color: '#ffffff', backgroundColor: '#31b9ff' };//蓝
  }
};
//刷新操作时间
const lastRefreshTime = ref('');
//选中的预警级别
const checkedWarningLevel = ref<any>([]);

//列表参数
const state = reactive({
  queryParams: {
    sortRule: '',
    alertLevelNo: [],
    dealStatus: 'unprocessed'
  } as any,
  total: 0,
  tableData: [] as any
});
// 选中的预警值
const selectedQuestionTypes = ref<any>([]);

//刷新动画变量
const isRotating = ref(false);
// 临时数据
const route = ref({
  locationList: [],
  timeList: [
    '10:00',
    '11:00',
    '12:00',
    '13:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
    '19:00',
    '20:00',
    '21:00'
  ],
  predictData: [50, 21, 36, 10, 10, 20, 5, 20, 36, 10, 10, 20],
  realData: [50, 20, 36, 10, 20, 20, 5, 10, 16, 20, 10, 20]
})

// #region 定时刷新
// 列表刷新
interface queryParamsType {
  sortRule: string,
  alertLevelNo: string[],
  dealStatus: string,
  projectId?: number | undefined;
  sourceType: string,
  alertLevelNoList: string[] | null,
  alertTypeList: string[]
}
const queryParams = ref<queryParamsType>({
  sortRule: '',
  alertLevelNo: [],
  dealStatus: 'unprocessed',
  projectId: app.projectId,
  sourceType: 'channel:future_weather',
  alertLevelNoList: checkedWarningLevel.value.length
    ? checkedWarningLevel.value
    : null,
  alertTypeList: selectedQuestionTypes.value
})
const getDataList = async (value: queryParamsType) => {
  await getList(value)
}
const { start: startList, stop: stopList, updateParams: updateParamsList } = refreshInterval(
  getDataList,
  15000,
  queryParams.value
)
// #endregion 定时刷新
//预警级别数据
const handleCheckedChange = (values: (string | number)[]) => {
  // getList();
  stopList()
  updateParamsList({
    sortRule: '',
    alertLevelNo: [],
    dealStatus: 'unprocessed',
    projectId: app.projectId,
    sourceType: 'channel:future_weather',
    alertLevelNoList: checkedWarningLevel.value.length
      ? checkedWarningLevel.value
      : null,
    alertTypeList: selectedQuestionTypes.value
  })
  startList()
};
//请求接口数据
async function getList(obj: queryParamsType) {

  const api = await proxy.$api();
  const res =
    await api.api.trafficOpAlertRest.countAlertByFutureWeather.request(obj);
  if (res && res.success) {
    state.tableData = res.result.futureWeatherList;
    // warningLevelOptions.value=
    warningLevelOptions.value.forEach(item1 => {
      res.result.countLevelList?.forEach(item2 => {
        if (item1.alertLevelNo === item2.alertLevelNo.toString()) {
          Object.assign(item1, item2);
        }
      });
    });
    if (res.result.futureWeatherList && res.result.futureWeatherList.length > 0) {
      let params = res.result.futureWeatherList.map(item => item.id)
      if (!isClickDetail.value) {
        // clearLine()//清除线段
        // getRoadData(params)
        clearMapMarkers()//清除撒点
        getmarkData(params, res.result.futureWeatherList)
        // nextTick(() => {
        //   setMapMarkers()//撒点
        // })
      }
    }
    // 获取当前时间
    lastRefreshTime.value = new Date().toLocaleString();
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 清除画线
const clearLine = () => {
  if (notifyBDMap) {
    // REMOVE_ALLLINE_LAYERS
    notifyBDMap({
      operationType: MapOperationTypeEnum.REMOVE_LINE_LAYER,
      key: 'lineLayerDataWeather'
    });
  }
}
// 关闭弹框
// 关闭弹框
const removeDialog = () => {
  removeAimBtn()//清除瞄准点
  isClickDetail.value = false
  notifyBDMap({
    source: 'CongestionWarningDetail',
    key: 'CongestionWarningDetail',
    operationType: MapOperationTypeEnum.REMOVE_DIALOG,
  });
}

watch(mapDialogCloseData, (newVal) => {
  removeAimBtn()
  isClickDetail.value = false
  stopList()
  updateParamsList({
    ...queryParams.value
  });
  // startList()
});
//选中预警级别回调
const handleWarningLevelChange = (value: number[]) => {
  if (value.length > 1) {
    checkedWarningLevel.value = [value[value.length - 1]];
  }
  stopList()
  updateParamsList({
    sortRule: '',
    alertLevelNo: [],
    dealStatus: 'unprocessed',
    projectId: app.projectId,
    sourceType: 'channel:future_weather',
    alertLevelNoList: checkedWarningLevel.value.length
      ? checkedWarningLevel.value
      : null,
    alertTypeList: selectedQuestionTypes.value
  })
  // startList()
};
async function getRoadData(params) {
  try {
    const api = await proxy.$api();
    const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(params);
    if (!res.success) {
      ElMessage.error(res.message)
      return
    }
    if (res.success && Object.keys(res.result).length === 0 || !res.result) {
      ElMessage.warning('路段暂无经纬度数据')
      return
    }
    notifyBDMap(handleBDLineData(res.result, 'lineLayerDataWeather'))
  } catch (error) {
    ElMessage.error('获取数据失败，请重试。');
  }
}
const curStructureId = ref(null);
async function addLinear(dataItem: any) {
  // let data={...dataItem,iconSrc: generalAlert, lat: dataItem.startLatitude,lng: dataItem.startLongitude,}
  // handleDetail(data)
  // 路段id找经纬度聚焦点 弹框展示start
  let data = addLatLngToDataItem(dataItem, latLngData)
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_AIM,
    data: data,
    key: '气象预警瞄准',
  });
  notifyBDMap({
    source: 'weatherWarningDetail',
    key: 'weatherWarningDetail',
    operationType: MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth: 600,
    data: data
  });
  // 路段id找经纬度聚焦点 弹框展示end
  // 下面是画线 暂时废弃
  return
  // eslint-disable-next-line no-unreachable
  clearLine()//清除画线
  // 接口数据start
  curStructureId.value = dataItem.id;
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.getStructureMileagePath.request({ id: dataItem.id });
  if (res.success) {
    if (res.result.length == 0) {
      ElMessage.warning('路段暂无经纬度数据。');
      return
    }
    // 弹框
    if (res.success && res.result.length > 0) {
      const length = res.result[0].path.length;
      let indexLogLat = length % 2 === 0 ? length / 2 : Math.ceil(length / 2);
      notifyBDMap({
        source: 'weatherWarningDetail',
        key: 'weatherWarningDetail',
        operationType: MapOperationTypeEnum.ADD_DIALOG,
        dialogWidth: 600,
        data: { lng: res.result[0].path[indexLogLat].longitude, lat: res.result[0].path[indexLogLat].latitude, ...dataItem }
      });
    }
    // 画线
    notifyBDMap(handleBDLineData(res.result, 'lineLayerDataWeather'))
  } else {
    ElMessage.error(res.message)
  }
}
//刷新时间
const handleTimeRefresh = () => {
  if (isRotating.value) return;
  isRotating.value = true;
  checkedWarningLevel.value = [];
  selectedQuestionTypes.value = [];
  // getList();
  removeDialog()
  stopList()
  updateParamsList({
    sortRule: '',
    alertLevelNo: [],
    dealStatus: 'unprocessed',
    projectId: app.projectId,
    sourceType: 'channel:future_weather',
    alertLevelNoList: checkedWarningLevel.value.length
      ? checkedWarningLevel.value
      : null,
    alertTypeList: selectedQuestionTypes.value
  })
  // startList()

  // 动画结束后重置状态
  setTimeout(() => {
    isRotating.value = false;
  }, 1000); // 2秒后结束（1秒/圈 × 2圈）
};
//点击预警列表
const handleClickCongestion = item => {
  isClickDetail.value = true
  addLinear(item)
};
onBeforeUnmount(() => {
  stopList()
  // 清除所有轨迹
  if (notifyBDMap) {
    notifyBDMap({
      operationType: MapOperationTypeEnum.REMOVE_ALLLINE_LAYERS,
    });
  }
  // clearLine()//清除画线
  removeDialog()//关闭弹框
  clearMapMarkers()//清除撒点
})
onMounted(() => {
  // getList();
  if (notifyBDMap) {
    notifyBDMap({
      operationType: MapOperationTypeEnum.REMOVE_ALLLINE_LAYERS,
    });
    // 不要清除全部线路 否则整个阳信高速的线路也会给清除
    notifyBDMap({
      operationType: MapOperationTypeEnum.REMOVE_LINE_LAYER,
      key:'lineLayerData'
    });
    notifyBDMap({
      operationType: MapOperationTypeEnum.REMOVE_LINE_LAYER,
      key:'lineLayerDataRisk'
    });
  }
  startList()
});
const handleDetail = (item: any) => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_AIM,
    data: item,
    key: '气象预警瞄准',
  });
  notifyBDMap({
    source: 'CongestionWarningDetail',
    key: 'CongestionWarningDetail',
    operationType: MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth: 600,
    data: item
  });
};
// 撒点
const setMapMarkers = () => {
  let tempMapData = state.tableData.map((item: any) => {
    return {
      ...item,
      lat: item.startLatitude,
      lng: item.startLongitude,
      // iconSrc: getIcon(item,'气象预警'),
      iconSrc: generalAlert,
      eventTypeList: ['click', 'mouseover', 'mouseout']
    };
  });
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_MARKERS,
    data: tempMapData,
    key: '气象预警',
    handleEvent: handleMarkerEvent
  });
}
const handleMarkerEvent = async (
  item: any,
  eventType: 'click' | 'mouseover' | 'mouseout'
) => {
  switch (eventType) {
    case 'click':
      handleDetail(item);
      break;
    // case 'mouseover':
    //   handleShowTip(item);
    //   markerHoverId = item.id;
    //   break;
    // case 'mouseout':
    //   if (markerHoverId) {
    //     handleHideTip();
    //   }
    //   markerHoverId = null;
    //   break;
  }
};
// 移除雷达瞄准
const removeAimBtn = () => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_AIM,
    key: '气象预警瞄准',
  });
}
// 清除撒点
const clearMapMarkers = () => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '气象预警',
    data: []
  });
};
// 根据路段id获取经纬度数据
const latLngData = ref({})
async function getmarkData(params, arr) {
  try {
    const api = await proxy.$api();
    const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(params);
    if (!res.success) {
      ElMessage.error(res.message)
      return
    }
    if (res.success && Object.keys(res.result).length === 0 || !res.result) {
      ElMessage.warning('路段暂无经纬度数据')
      return
    }
    // 处理经纬度数据并添加到arr中
    if (res.result && arr && arr.length > 0) {
      latLngData.value = res.result
      arr.forEach(item => {
        const id = item.id.toString();
        if (res.result[id] && res.result[id].length > 0 && res.result[id][0].path && res.result[id][0].path.length > 0) {
          const firstPoint = res.result[id][0].path[0];
          item.lat = firstPoint.latitude;
          item.lng = firstPoint.longitude;
          item.iconSrc = generalAlert;
          item.eventTypeList = ['click', 'mouseover', 'mouseout']
        }
      });
      notifyBDMap({
        operationType: MapOperationTypeEnum.ADD_MARKERS,
        data: arr,
        key: '气象预警',
        handleEvent: handleMarkerEvent
      });
    }
    // notifyBDMap(handleBDLineData(res.result,'lineLayerDataWeather'))
  } catch (error) {
    ElMessage.error('获取数据失败，请重试。');
  }
}
function addLatLngToDataItem(dataItem, latLngData) {
  // 检查参数有效性
  if (!dataItem || typeof dataItem !== 'object' || !dataItem.id || !latLngData) {
    return dataItem;
  }
  const id = dataItem.id.toString(); // 将ID转为字符串用于对象键匹配
  // 检查latLngData中是否存在对应ID的数据
  if (latLngData[id] &&
    Array.isArray(latLngData[id]) &&
    latLngData[id].length > 0 &&
    latLngData[id][0].path &&
    Array.isArray(latLngData[id][0].path) &&
    latLngData[id][0].path.length > 0) {

    // 提取第一个路径点的经纬度
    const firstPathPoint = latLngData[id][0].path[0];
    const lat = firstPathPoint.latitude;
    const lng = firstPathPoint.longitude;
    // 返回添加了经纬度的新对象
    return {
      ...dataItem,
      iconSrc: generalAlert,
      eventTypeList: ['click', 'mouseover', 'mouseout'],
      lat,
      lng
    };
  }
  // 未找到匹配数据，返回原始对象
  return dataItem;
}

</script>
<style lang="scss" scoped>
.weather-warning-content {
  width: 100%;
  height: 100%;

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

  .el-checkbox-group-custom {
    :deep(.el-checkbox) {
      margin-right: 7px;
    }

    .checkbox-box {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      width: 100%;

      span {
        margin-left: 10px;
      }
    }
  }
}

.congestion-head {
  display: flex;
  justify-content: space-between;
  background: #f2f7ff;
  // align-items: center;
  align-content: center;
  margin-top: 5px;
  padding: 5px 10px;
  font-size: 12px;

  >div:nth-child(1) {
    flex: 0.1;
  }

  >div:nth-child(2) {
    flex: 1;
  }

  >div:nth-child(3) {
    flex: 1;
  }
}

.congestion-list {
  height: calc(100vh - 480px);
  width: 100%;
  margin: 0 auto;
  overflow-y: auto;

  // 自定义滚动条样式
  &::-webkit-scrollbar {
    width: 6px;
    background-color: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #c7c9cc;
    border-radius: 3px;
  }

  &::-webkit-scrollbar-track {
    background-color: transparent;
    border-radius: 3px;
  }

  .congestion-item {
    @extend .congestion-head;
    align-items: center;

    .cons-item {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .item-center {
      text-align: center;
    }
  }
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
</style>
