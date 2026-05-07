<template>
  <!-- 雷达 -->
  <div class="operating-devices">
    <HeaderCom title="雷达" />
    <!-- 工作状态 -->
    <div class="operating-devices-content-echart">
      <Echarts
        id="echarts"
        style="width: 50%"
        v-if="visible"
        :height="'170px'"
        :full-options="echartsOptions"
        :loading="loadingEcharts"
      >
      </Echarts>
      <div class="legend">
        <div class="legend-normal">
          <div>{{ charLegend.normal }}</div>
          <div style="color: #61abee">正常</div>
        </div>
        <div class="legend-fault">
          <div>{{ charLegend.fault }}</div>
          <div style="color: #ff6d63">故障</div>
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
    <div v-infinite-scroll="load"
        :infinite-scroll-distance="8"
        :infinite-scroll-immediate="false"
        :infinite-scroll-delay="200" class="operating-device-list infinite-list">
      <div class="device-list">
        <div
          class="device-list-content"
          v-for="item in diviceList"
          :key="item.id"
        >
          <div class="device-list-content-left">
            <div class="device-list-cont">
              <el-tooltip content="ss">
                <template #content>
                  <div style="font-size: 14px">{{ item.name }}</div>
                </template>
                <div class="long-text">{{ item.name }}</div>s
              </el-tooltip>
              <!-- <span>{{ item.name }}</span> -->
              <el-tag
                :color="DEVICE_STATUS[item.deviceState]?.color"
                style="color: #ffffff"
              >
                {{ DEVICE_STATUS[item.deviceState]?.label }}
              </el-tag>
            </div>
            <div>
              <span style="color: #898a8c; font-size: 14px">{{
                item.roadsection
              }}</span>
            </div>
            <div>
              <span style="color: #898a8c; font-size: 14px"
                >{{ item.space }}</span
              >
            </div>
            <div>
              <span style="color: #898a8c; font-size: 14px"
                >里程号：{{ item.startMileage }}~{{ item.endMileage }}</span
              >
            </div>
            <div>
              <span style="color: #898a8c; font-size: 14px"
                >供应商：{{ item.manufacturer }}</span
              >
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
      <div v-if="diviceList.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
  </div>
</template>
    <script setup lang="ts">
import HeaderCom from '../../components/HeaderCom.vue';
import SearchCom from './components/searchCom.vue';
import CardStatusCardCom from '../../components/CardStatusCardCom.vue';
import { chartOption } from './components/echartsoptions';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
import useStore from '@/store';
import Echarts from '@/views/project/components/echarts/index.vue';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import { getIcon} from '@/views/project/visualizedOperationScreen/components/iconConfig';
import {deviceSetPoint} from '../components/deviceSetPoint'
const {clearMapMarkers,  setActiveIcon, handleShowDialog, handleHideDialog, handleMarkerEvent} = deviceSetPoint('雷达')
const mapDialogCloseData: any = inject('mapDialogCloseData');
const { app } = useStore();

const DEVICE_STATUS = {
  '1': { label: '正常', color: '#15af15' },
  '2': { label: '故障', color: '#ff0000' },
  '0': { label: '离线', color: '#c8c8c8' }
};
let echartsData = reactive({
  operationStatusOption: <any>[
  ]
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
  echartsOptions.options = chartOption.deviceOption(data,'设备总数');
  loadingEcharts.value = false;
};
// 搜索
const searchValue = ref({});
const updateSearchValue = (value: any) => {
  currentPage.value = 1;
  searchValue.value = value;
  // getStatisticsDeviceFault();
  stopStatus()
  updateParamsStatus({
    projectId: app.projectId,
    deviceCategoryCodes: ['E_JT_BLD']
  })
  startStatus()
  // getList(1);
  stopList()
  updateParamsList({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      deviceCategoryCodes: ['E_JT_BLD'],
      ...searchValue.value
    }
  })
  startList()
};
// 刷新
const handleRefresh = () => {
  currentPage.value = 1;
  // getList(1);
  stopList()
  updateParamsList({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      deviceCategoryCodes: ['E_JT_BLD'],
      ...searchValue.value
    }
  })
  startList()
};
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
//点击弹出详情
const handleItemDetail = async (item: any) => {
  // notifyBDMap({
  //   source: 'MonitorCameraDetail',
  //   operationType: MapOperationTypeEnum.ADD_DIALOG,
  //   dialogWidth:600,
  //   data: { lng: 111.023808, lat: 22.214962 ,...item,curDetailType:'radar'}
  // });
  handleShowDialog(item)
};
onBeforeUnmount(() => {
  cancelLineApi()
  stopStatus()
  stopList()

  clearMapMarkers()//清除图标
  setActiveIcon(false)//清除目标选中
  handleHideDialog()//清除弹框
});
onMounted(() => {
  // getStatisticsDeviceFault();
  startStatus()
  //获取列表
  // getList();
  startList()
});
// 设备列表数据
const currentPage = ref(1); //当前页数
const totalPage = ref(1); //总页数
const totalCount = ref(0); //总条数
const diviceList = ref<any[]>([]);
const diviceListExt = ref<any[]>([]);
const prevCurrentPage = ref(1); //记录下接口请求页码 与上次调用接口是否相同
// 获取状态数据
const currentTime = ref('');

// #region 定时刷新
// 设备总数刷新
interface queryParamsTypeStatus {
  projectId?: number|undefined,
  deviceCategoryCodes: string[],
}
const queryParamsStatus = ref<queryParamsTypeStatus>({
  projectId: app.projectId,
  deviceCategoryCodes: ['E_JT_BLD']
})
const getStatus = async(value:queryParamsTypeStatus) => {
  await getStatisticsDeviceFault(value)
};
const {start:startStatus, stop:stopStatus,updateParams:updateParamsStatus} = refreshInterval<queryParamsTypeStatus>(
  getStatus,
  60000,
  queryParamsStatus.value
)
// 列表刷新
  interface queryParamsTypeList {
    currPage: number,
    pageSize: number,
    params: {
      projectId?: number|undefined,
      deviceCategoryCodes: string[],
    }
  }
  const queryParamsList = ref<queryParamsTypeList>({
    // currPage: currentPage.value,
    // pageSize: 20,
    // params: {
    //   projectId: app.projectId,
    //   deviceCategoryCodes: ['E_JT_BLD'],
    //   ...searchValue.value
    // }
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      deviceCategoryCodes: ['E_JT_BLD'],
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
// 获取设备运行列表数据
let controller:any
const getList = async (obj:queryParamsTypeList) => {
  // let obj = {
  //   currPage: page,
  //   pageSize: 20,
  //   params: {
  //     projectId: app.projectId,
  //     deviceCategoryCodes: ['E_JT_BLD'],
  //     ...searchValue.value
  //   }
  // };
  try {
  cancelLineApi()
  controller = new AbortController()
  const { signal } = controller
  const api = await proxy.$api();
  const res = await api.api.opDiseaseOrderRelateRest.getDeviceList.request(obj,{signal});
  totalCount.value=res.result.total
  currentTime.value=new Date().toLocaleString()
  totalPage.value = res.result?.totalPage || 0;

  if (currentPage.value=== 1) {
    diviceListExt.value = res.result?.list || [];
  } else {
    if(prevCurrentPage.value!=currentPage.value){//定时刷新接口页码不相同时
      prevCurrentPage.value = currentPage.value
      diviceListExt.value  = [...diviceListExt.value , ...(res.result.list || [])];
    }else{//页码相同还取原来的值
      diviceListExt.value  = [...diviceListExt.value ]
    }
  }

  diviceList.value = diviceListExt.value?.map(item => {
    const parts = item.name?.split(/[_-]/);//截取设备名
    const partx = item.name?.split('-')//截取空间
    const space =partx[0];
    const extractedName = `${parts[parts.length - 2]}-${
      parts[parts.length - 1]
    }`;
    return {
      ...item,
      name: extractedName,
      space: space,

      cardType: '雷达瞄准',
      NoShowDispose:true,
      showDefaultTitle:true,
      lng:item?.longitude,
      lat:item?.latitude,
      iconSrc:item?.deviceState? getIcon(item, '雷达瞄准'):'',
      eventTypeList: ['click', 'mouseover', 'mouseout']
    };
  });

  const listPoint  = diviceList.value.filter((item:any) => item.longitude && item.latitude)
  clearMapMarkers()//清除撒点
  nextTick(()=>{
    // 撒点
    notifyBDMap({
      operationType: MapOperationTypeEnum.ADD_MARKERS,
      data: listPoint,
      key: '雷达',
      handleEvent: handleMarkerEvent
    });
  })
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
const charLegend=ref({})

// 获取设备列表统计数据
const getStatisticsDeviceFault = async (obj:queryParamsTypeStatus) => {
  // let obj = {
  //   projectId: app.projectId,
  //   deviceCategoryCodes: ['E_JT_BLD']
  // };
  const api = await proxy.$api();
  const res = await api.api.opDiseaseOrderRelateRest.statisticsDeviceFault.request(obj);
  charLegend.value=res.result
  echartsData.operationStatusOption = convertObjectToArray(res.result)
  //初始化图表Echarts
  initEchart(echartsData.operationStatusOption);
};
//将返回的数据转换成Echarts格式
const convertObjectToArray=(obj)=> {
    const keyToNameMap = {
        "fault": "故障",
        "normal": "正常"
    };
    return Object.entries(obj).map(([key, value]) => {
        return {
            value: value,
            name: keyToNameMap[key],
        };
    });
}
const load = () => {
  if (currentPage.value < totalPage.value) {
    currentPage.value += 1;
    // getList(currentPage.value);
    stopList()
    updateParamsList({
      currPage: currentPage.value,
      pageSize: 20,
      params: {
        projectId: app.projectId,
        deviceCategoryCodes: ['E_JT_BLD'],
        ...searchValue.value
      }
    })
    startList()
  }
};
// 点击右上角×关闭弹框
watch(mapDialogCloseData, async () => {
  setActiveIcon(false)
});
</script>
    <style scoped lang="scss">
.operating-devices {
  width: 100%;
  height: 100%;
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
        width: 150px;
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
        width: 150px;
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
    // height: calc(100vh - 450px);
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
    height: calc(100vh - 450px);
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
.long-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  font-size: 14px;
}
</style>

