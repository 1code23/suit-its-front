<template>
  <div class="congestion-warning-content">
    <div class="time-wrapper">
      <div style="display: flex; align-items: center">
        <div class="time-title">更新时间：</div>
        <div class="time-value">{{ lastRefreshTime }}</div>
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
    <el-checkbox-group
      v-model="checkedWarningLevel"
      class="el-checkbox-group-custom"
      @change="handleWarningLevelChange"
    >
      <div class="checkbox-box">
        <el-checkbox
          v-for="item in warningLevelOptions"
          :key="item.name"
          :label="item.name"
          :value="item.alertLevelNo"
          :style="getColorByWarningLevel(Number(item.alertLevelNo))"
        >
          <a :style="{ color: item.styleColor }">{{
            getName(item.alertLevelNo)
          }}</a
          ><span>{{ item.locationCount || 0 }}处</span
          ><span :style="{ color: item.styleColor }"
            >{{ formatMToKm(item.congestLength) }}km</span
          >
        </el-checkbox>
      </div>
    </el-checkbox-group>
    <div class="congestion-title">风险预警路段</div>
    <div class="congestion-head">
      <div class="item-center">路段名称</div>
      <div class="item-center">风险指数</div>
      <div class="item-center">预警等级</div>
    </div>
    <div v-infinite-scroll="load" class="congestion-list">
      <div
        class="congestion-item"
        v-for="item in state.tableData"
        :key="item.id"
        @click="handleClickRiskWarning(item)"
      >
        <div class="item-center">
          {{item?.structureName?.split('_')?.splice(1,Math.min(item?.structureName.split('_').length, 2)).join('>')}}>({{ item.startMileage||'--' }}~{{ item.endMileage||'--' }})
        </div>
        <div
          :style="getColorByWarningLevel(item.alertLevelNo)"
          class="item-center"
        >
          {{ item.alertValue ? item.alertValue : '' }}
        </div>
        <div class="item-center">
          <!-- <el-tag :type="getTagType(item.alertLevelNo)">{{item.alertLevel }}</el-tag> -->
          <el-tag :color="getTagType(item.alertLevelNo)" :style="getTagtextType(item.alertLevelNo)">{{
            getName(item.alertLevelNo)
          }}</el-tag>
          <!-- <el-tag :color="item.alertColor" style="color: #ffffff">{{
            getName(item.alertLevelNo)
          }}</el-tag> -->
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
  name: 'congestionWarning'
};
</script>
  <script setup lang="ts">
import { ElMessage } from 'element-plus';
import {  onMounted,onBeforeUnmount,ref } from 'vue';
import useStore from '@/store';
import moment from 'moment';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineData';
import { getIcon,generalAlert} from '@/views/project/visualizedOperationScreen/components/iconConfig';
import { processTime } from '@/utils/date';
import { formatMToKm } from '@/utils/filter.ts';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
// // 定义predictionTime的类型接口
// interface PredictionTime {
//   title: string;
//   color: string;
//   code: number;
// }
// const props = defineProps({
//   predictionTime: {
//     type: Object as PropType<PredictionTime>,
//     default: () => ({
//       title: '当前',
//       color: '#6bdcee',
//       code: 1
//     })
//   }
// });
// watch(() => props.predictionTime.code,(newCode, oldCode) => {
//     // if (oldCode === undefined) return;
//     getLineData(newCode);
//   },{immediate: false}
// );
const getLineData=async (newCode)=>{
  clearLine()
  const minuteOffset = (newCode - 1) * 5;
  const lastDate = moment().add(minuteOffset, 'minutes').format('YYYY-MM-DD HH:mm:ss');
  // console.log(newCode,'风险预警',lastDate);
  const api = await proxy.$api();
  const res = await api.api.trafficIndexRest.getProjectTrafficIndex.request({projectId:app.projectId,lastDate:lastDate,trafficIndexType:'riskPredict'});
  if (res && res.success) {
    // 画线
    notifyBDMap(handleBDLineData(res.result,'lineLayerDataRisk'))
  }else {
    if (res) ElMessage.error(res.message);
  }
}
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
const drawLines: any = inject('drawLines');
const mapDialogCloseData: any = inject('mapDialogCloseData');//对话框操作后刷新列表
const getName = value => {
  return value
    ? app.dictMap['risk_warning_level'].find(item => item.code == String(value))
        .name
    : '';
};
// 定义计算属性，根据状态返回对应的类名
const getColorByWarningLevel = level => {
  switch (level) {
    case 1:
      return { color: '#B71414' };
    case 2:
      return { color: '#E37520' };
    case 3:
      return { color: '#4AA460' };
  }
};
const getTagType = level => {
  switch (level) {
    case 1:
      return '#ffdddd';
    case 2:
      return '#ffe0b2';
    case 3:
      return '#c5ffc9';
    default:
      return 'info';
  }
};
const getTagtextType = level => {
  switch (level) {
    case 1:
      return { color: '#FF4A4A'};
    case 2:
      return { color: '#FFB74A'};
    case 3:
      return { color: '#38D443'};
    default:
      return { color: '#fff'};
  }
};
const isClickDetail = ref(false)//是否点击详情
//选中的预警级别
const checkedWarningLevel = ref(['']);
//预警级别数据
const warningLevelOptions = ref<Array<any>>(
  app.dictMap['congestion_warning_level'].map(item => {
    return { alertLevelNo: item.code, name: item.name, alertLevel: item.name };
  })
);
const state = reactive({
  loading: false,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {dealStatus:'unprocessed'},
    sortRule: ''
  } as any,
  total: 0,
  tableData: [] as any
});
//列表刷线时间
const lastRefreshTime = ref('');
const isRotating = ref(false);

// #region 定时刷新
// 列表刷新
interface queryParamsType {
  currPage: number,
  pageSize: number,
  params: {
    alertCategory:string,
    dealStatus: string,
    projectId?: number|undefined;
    sourceType:string,
    alertLevelNo:string | null;
  },
  sortRule: string
}
const queryParams = ref<queryParamsType>({
  currPage: 1,
  pageSize: 9999,
  params: {
    alertCategory:'future',
    dealStatus:'unprocessed',
    projectId: app.projectId,
    sourceType:'structure:future_danger',
    alertLevelNo:checkedWarningLevel.value.length
    ? checkedWarningLevel.value[0]
    : null
  },
  sortRule: ''
})
const getDataList = async(value:queryParamsType)=>{
  await getList(value)
}
const {start:startList, stop:stopList,updateParams:updateParamsList} = refreshInterval<queryParamsType>(
  getDataList,
  15000,
  queryParams.value
)
// #endregion 定时刷新

//点击预警列表
const handleClickRiskWarning = (item:any) => {
  isClickDetail.value = true
  addLinear(item)
};
//点击筛选
const handleWarningLevelChange = (value: string[]) => {
  if (value.length > 1) {
    checkedWarningLevel.value = [value[value.length - 1]];
  }
  stopList()
  updateParamsList({
    currPage: 1,
    pageSize: 9999,
    params: {
      alertCategory:'future',
      dealStatus:'unprocessed',
      projectId: app.projectId,
      sourceType:'structure:future_danger',
      alertLevelNo:checkedWarningLevel.value.length
      ? checkedWarningLevel.value[0]
      : null
    },
    sortRule: ''
  })
  startList()
};
// 查询列表
async function getList(obj:queryParamsType) {
  state.loading = true;
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.list.request(obj);
  // 获取当前时间
  lastRefreshTime.value = new Date().toLocaleString();
  if (res && res.success) {
    state.tableData = res.result.list;
     if(res.result.list&&res.result.list.length>0){
      let params = res.result.list.map(item=>item.structureId)
      if(!isClickDetail.value){
        // clearLine()//清除线段
        // getRoadData(params)
        clearMapMarkers()//清除撒点
        nextTick(() => {
          setMapMarkers()//撒点
        })
      }
    }
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//获取风险汇总选项数据
async function getCountRiskyRoads() {
  let params = {
    sourceType: 'structure:future_danger',
    projectId: app.projectId
  };
  const api = await proxy.$api();
  const res = await api.api.trafficOpAlertRest.countRiskyCongestedRoads.request(
    params
  );
  if (res && res.success) {
    warningLevelOptions.value.forEach(item1 => {
      res.result?.forEach(item2 => {
        if (item1.alertLevelNo === item2.alertLevelNo.toString()) {
          Object.assign(item1, item2);
        }
      });
    });
  } else {
    state.loading = false;
    if (res) ElMessage.error(res.message);
  }
}
// 弹框关闭
watch(mapDialogCloseData, (newVal) => {
  removeAimBtn()//清除瞄准点
  isClickDetail.value = false
  // clearLine()//清除线路
  // getList(1);
  stopList()
  updateParamsList({
    currPage: 1,
    pageSize: 9999,
    params: {
      alertCategory:'future',
      dealStatus:'unprocessed',
      projectId: app.projectId,
      sourceType:'structure:future_danger',
      alertLevelNo:checkedWarningLevel.value.length
      ? checkedWarningLevel.value[0]
      : null
    },
    sortRule: ''
  })
  startList()
});
//加载更多
const load = () => {};
async function getRoadData(params){
 try {
  const api = await proxy.$api();
    const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(params);
    if(!res.success){
    ElMessage.error(res.message)
    return
    }
    if(res.success&&Object.keys(res.result).length===0||!res.result){
      ElMessage.warning('路段暂无经纬度数据')
      return
    }
    notifyBDMap(handleBDLineData(res.result,'lineLayerDataRisk'))
  } catch (error) {
    ElMessage.error('获取数据失败，请重试。');
  }
}
const curStructureId = ref(null);

async function addLinear(dataItem:any){
  let data={...dataItem,iconSrc: generalAlert, lat: dataItem.startLatitude,lng: dataItem.startLongitude,}
  handleDetail(data)
  // 下面是画线 暂时废弃
  return
  // eslint-disable-next-line no-unreachable
  clearLine()//清除画线
    // 接口数据start
    curStructureId.value = dataItem.structureId;
    const api = await proxy.$api();
    const res = await api.api.trafficStructureRest.getStructureMileagePath.request({id:dataItem.structureId});
    if(res.success){
      if(res.result.length==0){
        ElMessage.warning('路段暂无经纬度数据。');
        return
      }
      // 弹框
      if(res.success&&res.result.length>0){
        const length = res.result[0].path.length;
        let indexLogLat= length % 2 === 0? length / 2 : Math.ceil(length / 2);
        notifyBDMap({
          source: 'riskWarningSectionDetail',
          key:'riskWarningSectionDetail',
          operationType: MapOperationTypeEnum.ADD_DIALOG,
          dialogWidth: 600,
          data: { lng:res.result[0].path[indexLogLat].longitude, lat:res.result[0].path[indexLogLat].latitude, ...dataItem }
        });
      }
      // 画线
      notifyBDMap(handleBDLineData(res.result,'lineLayerDataRisk'))
    }else{
      ElMessage.error(res.message)
    }
}
// 清除画线
const clearLine = ()=>{
  if (notifyBDMap) {
    // REMOVE_ALLLINE_LAYERS
    notifyBDMap({
      operationType: MapOperationTypeEnum.REMOVE_LINE_LAYER,
      key:'lineLayerDataRisk'
    });
  }
}
// 关闭弹框
const removeDialog = ()=>{
  removeAimBtn()//清除瞄准点
  isClickDetail.value = false
  notifyBDMap({
    source: 'riskWarningSectionDetail',
    key:'riskWarningSectionDetail',
    operationType: MapOperationTypeEnum.REMOVE_DIALOG,
  });
}
//刷新时间
const handleTimeRefresh = () => {
  if (isRotating.value) return;
  isRotating.value = true;
  checkedWarningLevel.value = [];
  removeDialog()
  // clearLine()//清除线路
  stopList()
  updateParamsList({
    currPage: 1,
    pageSize: 9999,
    params: {
      alertCategory:'future',
      dealStatus:'unprocessed',
      projectId: app.projectId,
      sourceType:'structure:future_danger',
      alertLevelNo:checkedWarningLevel.value.length
      ? checkedWarningLevel.value[0]
      : null
    },
    sortRule: ''
  })
  startList()

  // 动画结束后重置状态
  setTimeout(() => {
    isRotating.value = false;
  }, 1000); // 2秒后结束（1秒/圈 × 2圈）
};
onBeforeUnmount(()=>{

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
  //查询列表
  if (notifyBDMap) {
    notifyBDMap({
      operationType: MapOperationTypeEnum.REMOVE_ALLLINE_LAYERS,
    });
    // 不要清除全部线路 否则整个阳信高速的线路也会给清除
    // notifyBDMap({
    //   operationType: MapOperationTypeEnum.REMOVE_LINE_LAYER,
    //   key:'lineLayerData'
    // });
    // notifyBDMap({
    //   operationType: MapOperationTypeEnum.REMOVE_LINE_LAYER,
    //   key:'lineLayerDataRisk'
    // });
  }
  startList()
  getLineData(1)//绘制预测线路
  //获取风险汇总选项数据
  getCountRiskyRoads();
});
const handleDetail = async (item: any) => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_AIM,
    data: item,
    key: '风险预警瞄准',
  });
  notifyBDMap({
    source: 'riskWarningSectionDetail',
    key:'riskWarningSectionDetail',
    operationType: MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth: 600,
    data: item
  });
  //  const params = {
  //   array: true,
  //   method: "post",
  //   params: {
  //     // structureId:272,
  //     // startDate: '2025-04-20 09:32:44',
  //     // endDate: '2025-04-20 09:42:44'
  //     structureId: item.structureId,
  //     startDate: processTime(item.startDate, -10),
  //     endDate: moment(item.startDate).format('YYYY-MM-DD HH:mm:ss')
  //   },
  //   path: "/trafficDirection/countRiskByNow"
  // };
  // // 构建第二个请求参数
  // const obj = {
  //   ...JSON.parse(JSON.stringify(params)),
  //   params: {
  //     ...params.params,
  //     // startDate: '2025-04-20 09:42:44',
  //     // endDate: '2025-04-20 10:12:44'
  //     startDate: moment(item.startDate).format('YYYY-MM-DD HH:mm:ss'),
  //     endDate: processTime(item.startDate, 30)
  //   },
  //   path: "/trafficDirection/countRiskByPredict"
  // };
  //  const radarParams = {
  //   ...JSON.parse(JSON.stringify(params)),
  //   params: {
  //     ...params.params,
  //     countType:"now",
  //   },
  //   path:'/trafficDirection/countRiskByPredict'
  // };
  // try {
  //   const api = await proxy.$api();
  //   const [res, resPrediction,resRadar] = await Promise.all([
  //     api.api.dataWayDorisRest.transfer.request(params),//实时
  //     api.api.dataWayDorisRest.transfer.request(obj),//预测
  //     api.api.dataWayDorisRest.transfer.request(radarParams)//雷达图
  //   ]);
  //   if (res.success && resPrediction.success && resRadar.success) {
  //     const resTimeData = res.result.map(item => {
  //       const hour = item.hour < 10 ? `0${item.hour}` : item.hour;
  //       const minute = item.minute < 10 ? `0${item.minute}` : item.minute;
  //       return `${item.date} ${hour}:${minute}`;
  //     });
  //     const resPredictionTimeData = resPrediction.result.map(item => {
  //       const hour = item.hour < 10 ? `0${item.hour}` : item.hour;
  //       const minute = item.minute < 10 ? `0${item.minute}` : item.minute;
  //       return `${item.date} ${hour}:${minute}`;
  //     });
  //     const resYData = res.result.map(item => {
  //       return item.avgComprehensiveRiskScore;
  //     });
  //     const resPredictionYData = resPrediction.result.map(item => {
  //       return item.avgComprehensiveRiskScore;
  //     });
  //     item.xAxisData = [...resTimeData, ...resPredictionTimeData];
  //     item.yAxisData = [...resYData, ...resPredictionYData];
  //     item.radarData=resRadar.result.length>0?([resRadar.result.avgRoadRiskScore||0,resRadar.result.avgVehicleRiskScore||0,resRadar.result.avgOperationRiskScore||0,resRadar.result.avgDriverRiskScore||0,resRadar.result.avgWeatherRiskScore||0]):[0,0,0,0,0]
  //     item.flagTime=moment(params.params.endDate).format('YYYY-MM-DD HH:mm')
  //     item.indicator= [
  //       { name: '道路', max: 50 },
  //       { name: '车辆', max: 50 },
  //       { name: '运行环境', max: 50 },
  //       { name: '驾驶员', max: 50 },
  //       { name: '气象环境', max: 50 }
  //     ]
  //     item.secure= [50, 50, 50, 50, 50]
  //     notifyBDMap({
  //   operationType: MapOperationTypeEnum.ADD_AIM,
  //   data: item,
  //   key: '风险预警瞄准',
  // });
  //  notifyBDMap({
  //   source: 'riskWarningSectionDetail',
  //   key:'riskWarningSectionDetail',
  //   operationType: MapOperationTypeEnum.ADD_DIALOG,
  //   dialogWidth: 600,
  //   data: item
  // });
  //   } else {
  //     // 至少一个接口失败
  //     // const errorMsg = res.success ? resPrediction.message : res.message;
  //     // ElMessage.error(errorMsg || "接口请求失败");
  //     // 收集所有失败的请求信息
  //     const errorMessages: string[] = [];
  //     if (!res.success) errorMessages.push(`实时数据请求失败: ${res.message || '未知错误'}`);
  //     if (!resPrediction.success) errorMessages.push(`预测数据请求失败: ${resPrediction.message || '未知错误'}`);
  //     if (!resRadar.success) errorMessages.push(`雷达图数据请求失败: ${resRadar.message || '未知错误'}`);
  //     // 显示所有错误信息
  //     ElMessage.error(errorMessages.join('; '));
  //   }
  // } catch (error: any) {
  //   // 处理请求异常
  //   ElMessage.error(error.message || "请求过程中发生错误");
  // }
};
// 撒点
const setMapMarkers = ()=>{
  let tempMapData=state.tableData.map((item: any) => {
    return {
      ...item,
      lat: item.startLatitude,
      lng: item.startLongitude,
      // iconSrc: getIcon(item,'风险预警'),
      iconSrc: generalAlert,
      eventTypeList: ['click', 'mouseover', 'mouseout']
    };
  });
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_MARKERS,
    data: tempMapData,
    key: '风险预警',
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
const removeAimBtn=()=>{
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_AIM,
    key: '风险预警瞄准',
  });
}
// 清除撒点
const clearMapMarkers = () => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '风险预警',
    data:[]
  });
};
// 导出方法，供父组件调用
defineExpose({
  getLineData
});
</script>
  <style scoped lang="scss">
.congestion-warning-content {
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
  @keyframes rotate-animation {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .el-checkbox-group-custom {
    // width: 50%;
    :deep(.el-checkbox) {
      margin-right: 7px;
      color: #31b9ff;
    }
    .checkbox-box {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      width: 100%;
      span {
        margin-left: 20px;
      }
    }
  }
  .congestion-title {
    margin: auto;
    text-align: center;
    background: #f2f7ff;
    padding: 5px 0px;
  }
  .congestion-head {
    display: flex;
    justify-content: space-between;
    background: #f2f7ff;
    margin-top: 5px;
    padding: 5px 10px;
    font-size: 12px;
    align-items: center;
    .item-center {
      text-align: center;
    }
    > div:nth-child(1) {
      flex: 1;
    }
    > div:nth-child(2) {
      flex: 1;
    }
    > div:nth-child(3) {
      flex: 1;
    }
  }
  .congestion-list {
    height: calc(100vh - 270px);
    overflow: auto;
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
      cursor: pointer;
      @extend .congestion-head;
      align-items: center;
      .cons-item {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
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
