<template>
  <div class="congestion-warning-content">
    <div class="time-wrapper">
      <div style="display: flex; align-items: center">
        <div class="time-title">更新时间：</div>
        <div class="time-value">{{ lastRefreshTime }}</div>
        <el-icon
          color="#4f7aff"
          size="16"
          class="time-refresh rotating"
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
          @click="handleAction"
          :style="getColorByWarningLevel(item.alertLevelNo)"
        >
          <a :style="getColorByWarningLevel(Number(item.alertLevelNo))">{{
            item.alertLevel
          }}</a>
          <span :style="getColorByWarningLevel(Number(item.alertLevelNo))"
            >{{ item.locationCount || 0 }}处</span
          >
          <span :style="getColorByWarningLevel(Number(item.alertLevelNo))"
            >{{ formatMToKm(item.congestLength) }}km</span
          >
        </el-checkbox>
      </div>
    </el-checkbox-group>
    <div class="congestion-title">拥堵预警路段</div>
    <div class="congestion-head">
      <div class="item-center">路段名称</div>
      <div class="item-center">拥堵指数</div>
      <div class="item-center">预警等级</div>
    </div>
    <!-- v-infinite-scroll="load" -->
    <div  class="congestion-list">
      <div
        class="congestion-item"
        v-for="item in state.tableData"
        :key="item.id"
        @click="handleClickCongestion(item)"
      >
        <div class="item-center">
          {{item?.structureName?.split('_')?.splice(1,Math.min(item?.structureName.split('_').length, 2)).join('>')}}>({{ item.startMileage||'--' }}~{{ item.endMileage||'--' }})
        </div>
        <div
          class="item-center"
          :style="getColorByWarningLevel(item.alertLevelNo)"
        >
          {{ item.alertValue }}
        </div>
        <div class="item-center">
           <el-tag
            :style="getTagTextBackType(item.alertLevelNo)"
            >{{ item.alertLevel }}</el-tag
          >
          <!-- <el-tag :type="getTagType(item.alertLevelNo)">{{
            item.alertLevel
          }}</el-tag> -->
        </div>
      </div>
      <div v-if="state.tableData.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
  </div>
  <el-dialog v-model="visible" :show-close="false" width="500">
    <template #header="{ close }">
      <div class="my-header">
        <div class="my-header-content">
          <el-icon style="padding-top: 3px"><Tickets /></el-icon>
          <span class="dialog-title">交通态势报警</span>
          <el-tag
            class="my-header-content-title"
            :type="getTagType(clickItem.warningLevel)"
            >{{ clickItem.warningLevel }}</el-tag
          >
        </div>

        <el-icon @click="close" class="el-icon--left"
          ><CircleCloseFilled
        /></el-icon>
      </div>
    </template>
    <p class="dialog-info" style="font-weight: bold">基础信息</p>
    <p class="dialog-info">拥堵路段:大旺东隧道1#</p>
    <p class="dialog-info">预警等级：{{ clickItem.warningLevel }}</p>
    <p class="dialog-info">预警开始时间:2024-12-14</p>
    <p class="dialog-info">预警结束时间:2024-14-14</p>
    <div style="width: 100%">
      <Echarts
        style="width: 450px"
        v-if="visible"
        :full-options="echartsOptions"
        :loading="loadingEcharts"
      >
      </Echarts>
    </div>
    <div>
      <div class="emergency-option">
        <span class="">预警处置</span>
        <div class="emergency-order">派发巡视工单</div>
        <a style="text-decoration: underline; color: #4f7aff">应急巡视工单</a>
        <div class="emergency-order">信息发布</div>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="visible = false">误报关闭</el-button>
        <el-button type="primary" @click="visible = false">
          无需处理
        </el-button>
        <el-button @click="visible = false"> 取消 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'congestionWarning'
};
</script>
<script setup lang="ts">
import { ref, onMounted,onBeforeUnmount, watch } from 'vue';
import { chartOption } from './components/echartsoptions';
import Echarts from './components/echarts.vue';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import useStore from '@/store';
import moment from 'moment';
import { ElMessage } from 'element-plus';
import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineData';
import { formatMToKm } from '@/utils/filter.ts';
import { getIcon,generalAlert} from '@/views/project/visualizedOperationScreen/components/iconConfig';
import { processTime } from '@/utils/date';
// import { trafficImg} from '@/views/project/visualizedOperationScreen/components/iconConfig';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const state = reactive({
  loading: false,
  queryParams: {
    currPage: 1,
    pageSize: 9999,
    params: {dealStatus:'unprocessed'},
    sortRule: ''
  } as any,
  total: 0,
  tableData: [] as any
});
const isClickDetail = ref(false)//是否点击详情
const getLineData= async (newCode)=>{
  clearLine()
  const minuteOffset = (newCode - 1) * 5;
  const lastDate = moment().add(minuteOffset, 'minutes').format('YYYY-MM-DD HH:mm:ss');
  // console.log(newCode,'拥堵预警',lastDate);
  const api = await proxy.$api();
  const res = await api.api.trafficIndexRest.getProjectTrafficIndex.request({projectId:app.projectId,lastDate:lastDate,trafficIndexType:'congestionPredict'});
  if (res && res.success) {
  // 画线
  notifyBDMap(handleBDLineData(res.result,'lineLayerData'))
  }else {
    if (res) ElMessage.error(res.message);
  }
}
//选中的预警级别
const checkedWarningLevel = ref<any>([]);
// #region 定时刷新
// 状态定时刷新
interface queryParamsTypeStatus {
    projectId?: number|undefined;
    sourceType:string,
}
const queryParamsStatus = ref<queryParamsTypeStatus>({
  sourceType: 'structure:future_congestion',
  projectId: app.projectId
})
const getDataStatus = async(value:queryParamsTypeStatus)=>{
  // await getList(value)
  await getCountRiskyRoads(value)
}
const {start:startStatus, stop:stopStatus,updateParams:updateParamsStatus} = refreshInterval<queryParamsTypeStatus>(
  getDataStatus,
  15000,
  queryParamsStatus.value
)

// 列表刷新
interface queryParamsType {
  // currPage: number,
  // pageSize: number,
  params: {
    alertCategory: string,
    dealStatus: string,
    projectId?: number|undefined;
    sourceType:string,
    alertLevelNo:string | null;
  },
  sortRule: string
}
const queryParams = ref<queryParamsType>({
  // currPage: 1,
  // pageSize: 9999,
  params: {
    alertCategory:'future',
    dealStatus:'unprocessed',
    projectId: app.projectId,
    sourceType:'structure:future_congestion',//来源类型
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


// 查询列表接口
async function getList(obj:queryParamsType) {

  state.loading = true;
  // state.queryParams.params.projectId = app.projectId;
  // state.queryParams.params.sourceType = 'structure:future_congestion'; //来源类型
  // state.queryParams.params.alertLevelNo = checkedWarningLevel.value.length
  //   ? checkedWarningLevel.value[0]
  //   : null;

  const api = await proxy.$api();
  // {...state.queryParams,currPage:page}
  const res = await api.api.opAlertRest.list.request(obj);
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
    totalPage.value = res.result?.totalPage;
    // 获取当前时间
    lastRefreshTime.value = new Date().toLocaleString();
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//选择事件
const handleAction = item => {
  // alertLevelNo
  console.log(item, 'item');
};
//获取拥堵汇总选项数据
async function getCountRiskyRoads(params:queryParamsTypeStatus) {
  // let params = {
  //   sourceType: 'structure:future_congestion',
  //   projectId: app.projectId
  // };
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
onMounted(() => {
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
  //获取列表
  startList()//列表刷新
  startStatus()//顶部复选框刷新
  getLineData(1)//绘制预测线路
});
const curStructureId = ref(null);

// 单个线路
async function addLinear(dataItem:any){
  let data={...dataItem,iconSrc: generalAlert, lat: dataItem.startLatitude,lng: dataItem.startLongitude,}
  handleDetail(data)
  // 下面是画线 暂时废弃
  return
  // eslint-disable-next-line no-unreachable
  clearLine()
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
          source: 'CongestionWarningDetail',
          key:'CongestionWarningDetail',
          operationType: MapOperationTypeEnum.ADD_DIALOG,
          dialogWidth: 600,
          data: { lng:res.result[0].path[indexLogLat].longitude, lat:res.result[0].path[indexLogLat].latitude, ...dataItem }
        });
      }
      // 画线
      notifyBDMap(handleBDLineData(res.result,'lineLayerData'))
    }else{
      ElMessage.error(res.message)
    }
}
const handleDetail = async (item: any) => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_AIM,
    data: item,
    key: '拥堵预警瞄准',
  });
  notifyBDMap({
    source: 'CongestionWarningDetail',
    key:'CongestionWarningDetail',
    operationType: MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth: 600,
    data: item
  });
  // const params = {
  //   array: true,
  //   method: "post",
  //   params: {
  //     // structureId:272,
  //     // startDate: '2025-04-20 09:32:44',
  //     // endDate: '2025-04-20 09:42:44'
  //     // structureId: item.structureId,
  //     // startDate: processTime(item.startDate, -10),
  //     // endDate: moment(item.startDate).format('YYYY-MM-DD HH:mm:ss')
  //   },
  //   path: "/trafficDirection/congestionLevelByNow"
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
  //   path: "/trafficDirection/congestionLevelByPredict"
  // };
  // try {
  //   const api = await proxy.$api();
  //   const [res, res1] = await Promise.all([
  //     api.api.dataWayDorisRest.transfer.request(params),
  //     api.api.dataWayDorisRest.transfer.request(obj)
  //   ]);
  //   // 检查两个接口是否都成功
  //   if (res.success && res1.success) {
  //     // item.xAxisData=item.id==192?['1yue','2yue','3yue']:['1月','2月','3月']
  //     // item.yAxisData=item.id==192?[1,2,3]:[10,27,5]
  //     // 处理res数据
  //     const resTimeData = res.result.map(item => {
  //       const hour = item.hour < 10 ? `0${item.hour}` : item.hour;
  //       const minute = item.minute < 10 ? `0${item.minute}` : item.minute;
  //       return `${item.date} ${hour}:${minute}`;
  //     });
  //     // 处理res1数据
  //     const res1TimeData = res1.result.map(item => {
  //       const hour = item.hour < 10 ? `0${item.hour}` : item.hour;
  //       const minute = item.minute < 10 ? `0${item.minute}` : item.minute;
  //       return `${item.date} ${hour}:${minute}`;
  //     });

  //     const resYData = res.result.map(item => {
  //       return item.avgCongestionLevel;
  //     });
  //     // 处理res1数据
  //     const res1YData = res1.result.map(item => {
  //       return item.avgCongestionLevel;
  //     });
  //     // 合并数据到item.xAxisData
  //     item.xAxisData = [...resTimeData, ...res1TimeData];
  //     item.yAxisData = [...resYData, ...res1YData];

  //     item.flagTime=moment(params.params.endDate).format('YYYY-MM-DD HH:mm')
  //     notifyBDMap({
  //       operationType: MapOperationTypeEnum.ADD_AIM,
  //       data: item,
  //       key: '拥堵预警瞄准',
  //     });
  //      notifyBDMap({
  //       source: 'CongestionWarningDetail',
  //       key:'CongestionWarningDetail',
  //       operationType: MapOperationTypeEnum.ADD_DIALOG,
  //       dialogWidth: 600,
  //       data: item
  //     });
  //   } else {
  //     // 至少一个接口失败
  //     const errorMsg = res.success ? res1.message : res.message;
  //     ElMessage.error(errorMsg || "接口请求失败");
  //   }
  // } catch (error: any) {
  //   // 处理请求异常
  //   ElMessage.error(error.message || "请求过程中发生错误");
  // }
};

// 多个id 获取所有线路
async function getRoadData(params){
 try {
  const api = await proxy.$api();
    const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(params);
    let geojsonData = { type: "FeatureCollection", features: []};
    let arr=[]
    if(!res.success){
    ElMessage.error(res.message)
    return
    }
    if(res.success&&Object.keys(res.result).length===0||!res.result){
      ElMessage.warning('路段暂无经纬度数据')
      return
    }
    notifyBDMap(handleBDLineData(res.result,'lineLayerData'))
  } catch (error) {
    ElMessage.error('获取数据失败，请重试。');
  }
}
// 清除画线
const clearLine = ()=>{
  if (notifyBDMap) {
    // REMOVE_ALLLINE_LAYERS
    notifyBDMap({
      operationType: MapOperationTypeEnum.REMOVE_LINE_LAYER,
      key:'lineLayerData'
    });
  }
}
// 清除弹框
const removeDialog=()=>{
  removeAimBtn()
  isClickDetail.value = false
  // 关闭弹框
  notifyBDMap({
    key:'CongestionWarningDetail',
    operationType: MapOperationTypeEnum.REMOVE_DIALOG,
  });
}

// 根据状态返回对应颜色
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
const getTagTextBackType = level => {
  switch (level) {
    case 1:
      return { color: '#FF4A4A',backgroundColor:'#ffdddd'};
    case 2:
      return { color: '#E37520',backgroundColor:'#ffcca4'};
    case 3:
      return { color: '#38D443',backgroundColor:'#c5ffc9'};
  }
};

// 定义函数，根据warningLevel返回对应的el-tag类型
const getTagType = level => {
  switch (level) {
    case 1:
      return 'danger';
    case 2:
      return 'warning';
    case 3:
      return 'success';
    default:
      return 'info';
  }
};

const visible = ref(false);
// 路段类型.map(item=>({value:item.code,label:item.name}))
const warningLevelOptions = ref<Array<any>>(
  app.dictMap['congestion_warning_level'].map(item => {
    return { alertLevelNo: item.code, name: item.name, alertLevel: item.name };
  })
);

//预警详细数据
const congestionData = reactive([]);
const clickItem = ref({ warningLevel: null });
const isCongestionEmpty: any = inject('tempData');

watch(isCongestionEmpty, (newVal, oldVal) => {
  if (newVal) {
    congestionData.length = 0;
  }
});

let loadingEcharts = ref(true);
//图表
const echartsOptions = reactive({
  options: {},
  init: false
});

// 事件详情相关按钮操作通知可视化操控屛主页面的方法
// const drawLines: any = inject('drawLines');
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');

const mapDialogCloseData: any = inject('mapDialogCloseData');//对话框操作后刷新列表
// 弹框关闭
watch(mapDialogCloseData, (newVal) => {
  removeAimBtn()
  isClickDetail.value = false
  // console.log('newVal',newVal)
  // clearLine()//清除线路
  // getList(1);
  stopList()
  updateParamsList({
    params: {
      alertCategory:'future',
      dealStatus:'unprocessed',
      projectId: app.projectId,
      sourceType:'structure:future_congestion',//来源类型
      alertLevelNo:checkedWarningLevel.value.length
      ? checkedWarningLevel.value[0]
      : null
    },
    sortRule: ''
  })
  startList()

});
//点击拥堵列表
const handleClickCongestion = item => {
  isClickDetail.value = true
  addLinear(item)
};
//加载更多
// 获取报警事件列表
const currentPage = ref(1);//当前页数
const totalPage = ref(1);//总页数
// const load = () => {
//    if(currentPage.value < totalPage.value){
//     currentPage.value += 1;
//     getList(currentPage.value);
//   }
// };


const handleWarningLevelChange = (value: string[]) => {
  if (value.length > 1) {
    checkedWarningLevel.value = [value[value.length - 1]];
  }
  // getList(1);
  stopList()
  updateParamsList({
    params: {
      alertCategory:'future',
      dealStatus:'unprocessed',
      projectId: app.projectId,
      sourceType:'structure:future_congestion',//来源类型
      alertLevelNo:checkedWarningLevel.value.length
      ? checkedWarningLevel.value[0]
      : null
    },
    sortRule: ''
  })
  startList()
};
const isRotating = ref(false);
// 用于记录最后刷新时间
const lastRefreshTime = ref('');
//刷新时间
const handleTimeRefresh = () => {
  if (isRotating.value) return;
  isRotating.value = true;
  checkedWarningLevel.value = [];

  removeDialog()//清除弹框
  // clearLine()//清除线路

  // getList(1);
  stopList()
  updateParamsList({
    params: {
      alertCategory:'future',
      dealStatus:'unprocessed',
      projectId: app.projectId,
      sourceType:'structure:future_congestion',//来源类型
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
// 在组件卸载前执行清理
onBeforeUnmount(() => {
  clearMapMarkers()//清除撒点
  // 清除所有轨迹
  if (notifyBDMap) {
    notifyBDMap({
      operationType: MapOperationTypeEnum.REMOVE_ALLLINE_LAYERS,
    });
  }
  removeDialog()//清除弹框
  clearLine()//清除线路

  stopList()//列表刷新清除
  stopStatus()//顶部复选框刷新清除
});
// 撒点
const setMapMarkers = ()=>{
  let tempMapData=state.tableData.map((item: any) => {
    return {
      ...item,
      lat: item.startLatitude,
      lng: item.startLongitude,
      // iconSrc: getIcon(item,'拥堵预警'),
      iconSrc: generalAlert,
      eventTypeList: ['click', 'mouseover', 'mouseout']
    };
  });
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_MARKERS,
    data: tempMapData,
    key: '拥堵预警',
    handleEvent: handleMarkerEvent
  });
}
// 清除撒点
const clearMapMarkers = () => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '拥堵预警',
    data:[]
  });
};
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
    key: '拥堵预警瞄准',
  });
}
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
    > div:nth-child(1) {
      flex: 1;
    }
    > div:nth-child(2) {
      flex: 1;
    }
    > div:nth-child(3) {
      flex: 1;
    }
    .item-center {
      text-align: center;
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
      >div{
        width:33.33%
      }
      align-items: center;
    }
  }
}
::v-deep .el-dialog .el-dialog__header {
  padding: 30px 36px 0px 36px;
}

.my-header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  .dialog-title {
    font-size: 16px;
  }

  // gap: 16px;
  .my-header-content {
    width: 400px;
    display: flex;
    height: 40px;
    display: flex;
    align-content: center;
  }
  .my-header-content-title {
    margin-left: 10px;
  }
}
.dialog-info {
  margin-top: 10px;
  font-size: 12px;
}
.emergency-option {
  display: flex;
  justify-content: space-between;
  margin: 10px 10px;
  .emergency-order {
    padding: 3px 10px;
    background: #4f7aff;
    color: #ffffff;
    // width: 100px;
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
// .dialog-footer{
// align-content: center;
// }
</style>
