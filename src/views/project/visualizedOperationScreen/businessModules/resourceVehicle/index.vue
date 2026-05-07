<template>
  <!-- 运营车辆 -->
  <div class="operating-devices">
    <HeaderCom title="运营车辆" />
    <div class="calendar" @click="calendarBtn">
      <div><el-icon style="margin-right:6px"><Calendar /></el-icon>查看工作日历</div>
    </div>
    <!-- 工作状态 -->
    <div class="operating-devices-content-echart">
      <Echarts
        id="echartsStaff"
        style="width: 50%"
        v-if="visible"
        :height="'170px'"
        :full-options="echartsOptions"
        :loading="loadingEcharts"
      >
      </Echarts>
      <div class="legend">
        <div class="legend-normal">
          <div>{{ operationsVehicle.idle }}</div>
          <div style="color: #61abee">空闲</div>
        </div>
        <div class="legend-fault">
          <div>{{ operationsVehicle.work }}</div>
          <div style="color: #ff6d63">工作中</div>
        </div>
      </div>
      <!-- -->
    </div>
    <!-- 搜索 -->
    <div class="operating-devices-content">
      <SearchCom
        :time="currentTime"
        @timeRefresh="handleRefresh"
        @sort="handleSort"
        :totalCount="totalCount"
        :modelValue="searchValue"
        :isTimeRefresh="true"
        @update:modelValue="updateSearchValue"
        @refresh="handleRefresh"
      />
    </div>
    <!-- 列表 -->
    <div v-infinite-scroll="load" class="operating-device-list infinite-list">
      <div class="device-list">
        <div
          class="device-list-content"
          v-for="item in vehicleList"
          :key="item.id"
        >
          <div class="device-list-info">
            <img class="device-list-image" :src="getImg(item.fileName)" />
            <div class="device-list-content-left">
              <div class="device-list-cont">
                <span>{{ item.licensePlate }}</span>
                <el-tag
                  :color="WORK_STATUS[item.workStatus].color"
                  style="color: #ffffff"
                >
                  {{ WORK_STATUS[item.workStatus].label }}
                </el-tag>
              </div>
              <div>
                <span style="color: #898a8c; font-size: 12px"
                  >车辆类型：{{ item.vehicleType }}</span
                >
              </div>
              <div>
                <span style="color: #898a8c; font-size: 12px"
                  >单位：{{ item.orgName }}</span
                >
              </div>
            </div>
          </div>
          <div
            class="device-list-content-right"
            @click="handleItemDetail(item)"
          >
            详情
          </div>
        </div>
      </div>
      <div v-if="vehicleList.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
  </div>
</template>
      <script setup lang="ts">
import HeaderCom from '../../components/HeaderCom.vue';
import SearchCom from './components/searchCom.vue';
import { chartOption } from '@/views/project/visualizedOperationScreen/businessModules/resourceStaff/components/echartsoptions';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
import Echarts from '@/views/project/components/echarts/index.vue';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import useStore from '@/store';
const { app } = useStore();
import {getImg} from '@/utils/index'
const WORK_STATUS = {
  '0': { color: '#15af15', label: '空闲中' },
  '1': { color: '#ff0000', label: '工作中' }
};
onBeforeUnmount(()=>{
  cancelLineApi()
  stopStatus()//车辆统计停止刷新
  stopList()//列表停止刷新
})
onMounted(() => {
  // getList();
  startList()//列表开始刷新
  // initEchart(echartsData.operationStatusOption);
  // getCountStructSize();
  startStatus()//车辆统计刷新
});
//图表展示
const visible = ref(false);
//图表
const echartsOptions = reactive({
  options: {},
  init: false
});
//图表加载状态
const loadingEcharts = ref(true);
//初始图表
const initEchart = data => {
  visible.value = true;
  //初始化图表
  echartsOptions.options = chartOption.deviceOption(data, '运营车辆');
  loadingEcharts.value = false;
};
// 搜索
const searchValue = ref({});
const updateSearchValue = (value: any) => {
  currentPage.value = 1;
  searchValue.value = value;
  getStatusList();
  // getList(1);
  stopList()//列表停止刷新
  updateParamsList({//列表参数更新
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      ...searchValue.value
    }
  })
  startList()//列表开始刷新
};
// 刷新
const handleRefresh = () => {
  currentPage.value = 1;
  // getList(1);
  stopList()//列表停止刷新
  updateParamsList({//列表参数更新
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      ...searchValue.value
    }
  })
  startList()//列表开始刷新
};
// 获取目录下的文档列表
async function getDocInfo(id: any) {
  const api = await proxy.$api();
  const res = await api.api.docRest.attachList.request({ docId: id });
  if (res && res.success) {
    return res.result[0].fileName;
  }
  return [];
}
//弹窗内容
// const detailWorkOrder = ref();
// const detailDialogVisible = ref(false);
//关闭弹窗
// const handleClose = () => {
//   detailDialogVisible.value = false;
// };
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
//点击弹出详情
const handleItemDetail = async (item: any) => {
  // detailWorkOrder.value = item;
  // detailDialogVisible.value = true;
  if(!item.lat||!item.lng){
    ElMessage.warning('暂无经纬度数据')
    return
  }
  notifyBDMap({
    source: 'VehicleDetails',
    operationType: MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth:600,
    data: item
  });
   notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_AIM,
    data: item,
    key: '雷达瞄准',
  });
};
const calendarBtn=(item)=>{
  // notifyVisualizedScreen('calendarVehicleDetail');
  notifyVisualizedScreenSP('VehicleCalendarLook', item);
}
const notifyVisualizedScreenSP: any = inject('notifyVisualizedScreenSP');
const notifyVisualizedScreen: any = inject('notifyVisualizedScreen');
// 设备列表数据
const currentPage = ref(1); //当前页数
const totalPage = ref(1); //总页数
const totalCount = ref(0); //总条数
const vehicleList = ref<any>([]);
const operationsVehicle = ref<any>({ idle: null, work: null });

// #region 定时刷新
  // 车辆状态定时刷新
interface queryParamsTypeStatus {
  projectId?: number|undefined,
}
const queryParamsStatus = ref<queryParamsTypeStatus>({
  projectId: app.projectId,
})
const getStatus = async(value:queryParamsTypeStatus) => {
  await getCountStructSize(value)
};
const {start:startStatus, stop:stopStatus,updateParams:updateParamsStatus} = refreshInterval<queryParamsTypeStatus>(
  getStatus,
  60000,
  queryParamsStatus.value
)
// 列表定时刷新
  interface queryParamsTypeList {
    currPage: number,
    pageSize: number,
    params: {
      projectId?: number|undefined,
    }
  }
  const queryParamsList = ref<queryParamsTypeList>({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      ...searchValue.value
    }
  })
  const getDataList = async(value: queryParamsTypeList)=>{
    await getList(value)
  }
  const {start:startList, stop:stopList,updateParams:updateParamsList} = refreshInterval<queryParamsTypeList>(
    getDataList,
    60000,
    queryParamsList.value
  )
// #endregion 定时刷新

//获取人员统计
async function getCountStructSize(params:queryParamsTypeStatus) {
  // let params = {
  //   projectId: app.projectId
  // };
  const api = await proxy.$api();
  const res =
    await api.api.operationsManagementRest.operationalVehicles.request(params);
  if (res && res.success) {
    // //初始化图表
    initEchart(convertObjectToArray(res.result));
    operationsVehicle.value = res.result;
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//处理接口返回数据与图表映射
const convertObjectToArray = obj => {
  const mapping = {
    idle: '空闲',
    work: '工作中'
  };
  return Object.entries(obj).map(([key, value]) => ({
    value,
    name: mapping[key] || key
  }));
};
// 获取状态数据
const currentTime = ref('');
const getStatusList = async () => {};


// 获取设备运行列表数据
let controller:any
const getList = async (obj:queryParamsTypeList) => {
  // let obj = {
  //   currPage: page,
  //   pageSize: 20,
  //   params: {
  //     projectId: app.projectId,
  //     ...searchValue.value
  //   }
  // };
  try {
  cancelLineApi()
  controller = new AbortController()
  const { signal } = controller
  const api = await proxy.$api();
  const res = await api.api.operationsManagementRest.listVehicles.request(obj,{signal});
  // vehicleList.value = res.result.list;
    clearMapMarkers();
    if(currentPage.value==1){
      vehicleList.value=[]
    }
    totalPage.value = res.result.totalPage;
    vehicleList.value = vehicleList.value.concat(res.result.list.map((item: any) => {
      return {
        ...item,
        cardType: '运营车辆',
        NoShowDispose:true,
        showDefaultTitle:true,
        // lng:item.longitude?Number(item.longitude):'',
        // lat:item.latitude?Number(item.latitude):'',
        lng:item.mapPosition?Number(item.mapPosition.split(',')[0]):'',
        lat:item.mapPosition?Number(item.mapPosition.split(',')[1]):'',
        // lng:111.788205,
        // lat:22.648484,
        iconSrc: getIcon(item, '运营车辆'),
        eventTypeList: ['click', 'mouseover', 'mouseout']
      }
    }));
    notifyBDMap({
      operationType: MapOperationTypeEnum.ADD_MARKERS,
      data: vehicleList.value ,
      key: '运营车辆',
      handleEvent: handleMarkerEvent
    });
  totalCount.value = res.result.total;
  currentTime.value = new Date().toLocaleString();
  // const docIdList =[...new Set(vehicleList.value.map(item=>{
  //     return item.docId
  // }).filter(it=>{
  //   return it!=null
  // }))]

  // vehicleList.value.forEach((ele, index) => {
  //   if (ele.docId == null) return;
  //   vehicleList.value[index].image= getDocInfo(ele.docId);
  // });
  // console.log(vehicleList.value, 'res');
  //
  } catch (error) {
    // ElMessage.error('获取数据失败，请重试。');
  }
};
// 取消接口请求
const cancelLineApi = () => {
  // 如果数据量大接口慢 取消未请求成功的接口
  if (!controller) return
  controller.abort()
}
// 上次显示详情弹窗的 markerId
let preMarkerClickId: any = null;
// 当前悬停窗的 Id
let markerHoverId: any = null;
import { getIcon} from '@/views/project/visualizedOperationScreen/components/iconConfig';

// 点击撒点事件
const handleMarkerEvent = async (
  item: any,
  eventType: 'click' | 'mouseover' | 'mouseout'
) => {
  switch (eventType) {
    case 'click':
    console.log('统一的事件处理函数',item,eventType);
      if (preMarkerClickId) {
        if (preMarkerClickId == item.id) {
          // 如果当前点击的标记和上一个相同，隐藏当前标记的弹窗
          handleHideDialog('vehicleDetail');
          preMarkerClickId = null;
        } else {
          // 隐藏上一个标记的弹窗，显示当前点击的标记的弹窗
          handleHideDialog('vehicleDetail');
          handleShowDialog(item);
          preMarkerClickId = item.id;
        }
      } else {
        handleShowDialog(item);
        preMarkerClickId = item.id;
      }
      break;
    case 'mouseover':
      markerHoverId = item.id;
      console.log('鼠标移入标记：', item);
      break;
    case 'mouseout':
      if (markerHoverId) {
        console.log('鼠标移出标记00000');
      }
      markerHoverId = null;
      console.log('鼠标移出标记：', item);
      break;
  }
};
// 显示弹窗详情
const handleShowDialog = async (item: any) => {
  removeAimBtn()
  notifyBDMap({
    source: 'vehicleDetail',
    operationType:MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth:600,
    data:item
  });
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_AIM,
    data: item,
    key: '雷达瞄准',
  });
};
// 隐藏弹窗详情
const handleHideDialog = (source: string) => {
  notifyBDMap({
    source,
    data:{},
    operationType:MapOperationTypeEnum.REMOVE_DIALOG,
    isDialog: false
  });
};
// 移除雷达瞄准
const removeAimBtn=()=>{
 notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_AIM,
    key: '雷达瞄准',
  });
}
const handleSort = () => {};
const load = () => {
  if (currentPage.value < totalPage.value) {
    currentPage.value += 1;
    // getList(currentPage.value);
    stopList()//列表停止刷新
    updateParamsList({//列表参数更新
      currPage: currentPage.value,
      pageSize: 20,
      params: {
        projectId: app.projectId,
        ...searchValue.value
      }
    })
    startList()//列表开始刷新
  }
};
// 清空地图撒点数据
const clearMapMarkers = () => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '运营车辆',
    data:[]
  });
};
// 在组件卸载前执行清理
onBeforeUnmount(() => {
  handleHideDialog('vehicleDetail');
  clearMapMarkers();
  removeAimBtn()
});
</script>
      <style scoped lang="scss">
.operating-devices {
  width: 100%;
  height: 100%;
  .calendar{
    position: absolute;
    top:55px;
    right: 20px;
    font-size: 12px;
    cursor: pointer;
    div{
      width: 111px;
      height: 30px;
      background: #4f7aff;
      border-radius: 2px;
      font-weight: 400;
      text-align: center;
      line-height: 30px;
      color: #ffffff;
    }
  }
  .inspection-devices {
    width: 100%;
    margin: 10px 0px;
    padding: 0 20px;
    .inspection-devices-content {
      width: 100%;
      background: #4f7aff;
      color: #ffffff;
      text-align: center;
      padding: 5px 0;
    }
  }
  .operating-devices-content {
    width: 100%;
    padding: 0 20px;
    margin-top: 20px;
  }
  .operating-devices-content-echart {
    display: flex;
    margin-top: 10px;
    .legend {
      display: flex;
      height: 170px;
      justify-content: center;
      align-items: center;
      flex-direction: column;
      align-content: center;
      gap: 10px;
      .legend-normal {
        width: 160px;
        height: 30px;
        display: flex;
        justify-content: center;
        gap: 10px;
        color: #ffffff;
        align-items: center;
        background-image: url('@/assets/images/project/visualizedOperationScreen/device-normal.png');
        background-size: contain;
        background-repeat: no-repeat;
        background-position: center;
      }
      .legend-fault {
        width: 160px;
        height: 30px;
        display: flex;
        color: #ffffff;
        justify-content: center;
        align-items: center;
        gap: 10px;
        background-image: url('@/assets/images/project/visualizedOperationScreen/device-fault.png');
        background-size: contain;
        background-repeat: no-repeat;
        background-position: center;
      }
    }
  }
  .operating-device-list {
    width: 100%;
    margin-top: 10px;
    padding-left: 20px;
    padding-right: 20px;
    height: calc(100vh - 390px);
    .device-list {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 20px;
      .device-list-content {
        width: 100%;
        // padding: 10px;
        border-radius: 5px;
        background: #e5ebff;
        display: flex;
        justify-content: space-between;
        border-radius: 5px;
        .device-list-info {
          display: flex;
          .device-list-image {
            width: 66px;
            height: 89px;
            margin: 11px;
            object-fit: contain;
          }
        }
        .device-list-content-left {
          padding: 10px;
        }
        .device-list-content-right {
          width: 40px;
          background: #4f7aff;
          writing-mode: vertical-rl;
          display: flex;
          color: #ffffff;
          border-top-right-radius: 5px;
          border-bottom-right-radius: 5px;
          justify-content: center;
          align-items: center;
          cursor: pointer;
        }
        .device-list-cont {
          display: flex;
          justify-content: start;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          margin-bottom: 5px;
        }
        .device-img {
          width: 20px;
          height: 20px;
          margin-right: 5px;
        }
      }
    }
  }
  .infinite-list {
    overflow-x: hidden;
    overflow-y: auto;
    // height: calc(100vh - 470px);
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

