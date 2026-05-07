<template>
  <!-- 历史车辆 -->
  <div class="operating-devices">
    <!-- 搜索 -->
    <div class="operating-devices-content">
      <SearchCom
        :time="currentTime"
        :showTimeDate="true"
        @timeRefresh="handleRefresh"
        @sort="handleSort"
        :totalCount="totalCount"
        :modelValue="searchValue"
        @update:modelValue="updateSearchValue"
        @refresh="handleRefresh"
      />
    </div>
    <!-- 列表 -->
    <div v-infinite-scroll="load" class="operating-device-list infinite-list">
      <div class="device-list">
        <div
          class="device-list-content"
          v-for="(item,indexs) in diviceList"
          :key="item.id"
          :class="{'selected': selectedIndex == indexs }"
        >
          <div class="device-list-content-left" @click="handleItemDetail(item,indexs)">
            <div class="device-list-cont">
              <img
                src="@/assets/images/project/visualizedOperationScreen/one-car.png"
                alt=""
              />
              <!-- <div class="long-text">{{item.plateNo}}</div> -->
              <el-tooltip>
                <template #content>
                  <div style="font-size: 12px">{{ item.plateNo }}</div>
                </template>
                <div class="long-text">{{ item.plateNo }}</div>
              </el-tooltip>
              <div class="list-item-content">
                <span :class="['list-item-content-item-subTitle',{ normalClass: !item.alertCount, alertClass: item.alertCount }]">{{!item.alertCount?'正常':'报警'}}</span>
                <!-- <span v-if="item.vehLabel&&item.vehLabel.split(',').length <=2"  class="list-item-content-item-subTitle dangerClass">{{item.vehLabel}}</span> -->
                  <div v-if="item.vehLabel&&item.vehLabel.split(',').length <= 2" style="display: flex;align-items: center;">
                    <div
                      v-for="(label, idx) in item.vehLabel.split(',')"
                      :key="idx"
                      class="subTitle dangerClass"
                      >
                      <!-- {{ label }} -->{{typeFilterChange(app.dictMap['traffic_car_tag'],label)}}
                    </div>
                  </div>
                </div>

              <!-- <span>{{ item.name }}</span> -->
              <!-- <el-tag
                :color="DEVICE_STATUS[item.deviceState]?.color"
                style="color: #ffffff"
              >
                {{ DEVICE_STATUS[item.deviceState]?.label }}
              </el-tag> -->
            </div>
            <div>
              <span class="font-info">驶出出口:{{item.endStructureName}}</span>
            </div>
            <div>
              <span class="font-info"
                >驶出时间：{{item.currentLocationTime ? moment(item.currentLocationTime).format('YYYY-MM-DD HH:mm:ss') : '无数据' }}</span
              >
            </div>
          </div>
           <div class="device-list-content-center">
           <div v-if="item.vehLabel&&item.vehLabel.split(',').length > 2">
             <div
              v-for="(label, idx) in item.vehLabel.split(',')"
              :key="idx"
              class="subTitle dangerClass"
              style="margin-bottom: 5px;"
              >
              <!-- {{ label }} -->{{typeFilterChange(app.dictMap['traffic_car_tag'],label)}}
            </div>
          </div>
          </div>
          <div
            class="device-list-content-right"
            @click="goTrajectory(item)"
          > 轨迹追踪
          </div>
        </div>
      </div>
      <div v-if="diviceList.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
    <div class="time-wrapper">
      <div style="display: flex; align-items: center">
         <el-icon
          color="#4f7aff"
          size="16"
          class="time-refresh"
          :class="{ rotating: isRotating }"
          @click="handleRefresh"
        >
         <!-- @click="handleTimeRefresh" -->
          <Refresh />
        </el-icon>
        <div class="time-title">更新时间：</div>
        <div class="time-value">{{ currentTime }}</div>
      </div>
      <div class="total-count">
        共<span class="total-count-value">{{ totalCount }}</span>条记录
      </div>
    </div>
  </div>
</template>
    <script setup lang="ts">
import SearchCom from './searchCom.vue';
import CardStatusCardCom from '../../../components/CardStatusCardCom.vue';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
import useStore from '@/store';
import Echarts from '@/views/project/components/echarts/index.vue';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import { oneCarAlert,oneCarNotAlert} from '@/views/project/visualizedOperationScreen/components/iconConfig';
import moment from 'moment';
const { app } = useStore();
import { typeFilterChange } from '@/utils/filter.ts';
const DEVICE_STATUS = {
  '1': { label: '正常', color: '#15af15' },
  '2': { label: '故障', color: '#ff0000' },
  '0': { label: '离线', color: '#c8c8c8' }
};
let echartsData = reactive({
  operationStatusOption: <any>[
  ]
});


// 搜索
const todayStart = new Date();
todayStart.setHours(0, 0, 0, 0);
const searchValue = ref({selectedDate:new Date(),startTime: todayStart.getTime(), endTime:new Date().getTime()});
// const searchValue = ref({selectedDate:new Date(),startTime:moment(new Date()).valueOf(), endTime:moment(new Date()).valueOf()});
// const searchValue = ref({selectedDate:new Date()});
const updateSearchValue = (value: any) => {
  currentPage.value = 1;
  searchValue.value = value;
  // getList(1);
  stopStatus()//统计定时结束
  updateParamsStatus({//统计参数更新
    queryType:'history',
   ...searchValue.value
    // projectId: app.projectId,
    // deviceCategoryCodes: ['E_SP_SXJ']
  })
  startStatus()//统计定时开始
  // getList(1);
  stopList()//列表定时结束
  updateParamsList({//列表参数更新
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      // projectId: app.projectId,
      // deviceCategoryCodes: ['E_SP_SXJ'],
      queryType:'history',
      ...searchValue.value
    }
  })
  startList()//列表定时开始
};
// 刷新
const handleRefresh = () => {
  currentPage.value = 1;
  // getList(1);
  stopList()//列表定时结束
  updateParamsList({//列表参数更新
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      // projectId: app.projectId,
      // deviceCategoryCodes: ['E_SP_SXJ'],
      queryType:'history',
      ...searchValue.value
    }
  })
  startList()//列表定时开始
};
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
//点击弹出详情
const handleItemDetail = async (item: any,index:number) => {
  clearMapMarkers()//清除撒点
  selectedIndex.value = index;
  let tempData={ ...item,lng: item.longitude, lat:item.latitude, iconSrc: item.alertCount?oneCarAlert:oneCarNotAlert}
  notifyBDMap({
    source: 'VehicleOperationDetails',
    operationType: MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth:230,
    data: tempData
  });
  setMapMarkers(tempData)
};
const goTrajectory =(tempMapData:any)=>{
   notifyBDMap({
    operationType:'SECONDARYPAGE',
    data: {...tempMapData,curSourceType:'history'},
    key: '历史车辆',
    isShowMapMode:false
  });
}
onBeforeUnmount(()=>{
  clearMapMarkers()
  cancelLineApi()
  stopStatus()//统计定时结束
  stopList()//列表定时结束
  handleHideDialog()//清除弹框
})
const handleHideDialog = () => {
  notifyBDMap({
    data:{},
    operationType:MapOperationTypeEnum.REMOVE_DIALOG,
    key:'历史车辆'
  });
};
onMounted(() => {
  //获取列表
  // getList();
  // startStatus()//统计定时开始
  currentPage.value = 1
  startList()//列表定时开始
});
const selectedIndex = ref(0);
// 设备列表数据
const currentPage = ref(1); //当前页数
const totalPage = ref(1); //总页数
const totalCount = ref(0); //总条数
const diviceList = ref([]);
const prevCurrentPage = ref(1); //记录下接口请求页码 与上次调用接口是否相同
// 获取状态数据
const currentTime = ref('');
// #region 定时刷新
// 设备总数刷新
interface queryParamsTypeStatus {
  projectId?: number|undefined,
  deviceCategoryCodes: string[],
  queryType:string,
}
const queryParamsStatus = ref<queryParamsTypeStatus>({
  // projectId: app.projectId,
  // deviceCategoryCodes: ['E_SP_SXJ']
  queryType:'history',
})
const getStatus = async(value:queryParamsTypeStatus) => {
  // await getStatisticsDeviceFault(value)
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
      // projectId?: number|undefined,
      // deviceCategoryCodes: string[],
      queryType: string,
      plateNo?: string|undefined,
    }
  }
  const queryParamsList = ref<queryParamsTypeList>({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      // projectId: app.projectId,
      // deviceCategoryCodes: ['E_SP_SXJ'],
      queryType:'history',
      ...searchValue.value
    }
  })
  const getDataList = async(value: queryParamsTypeList)=>{
    await getList(value)
  }
  const {start:startList, stop:stopList,updateParams:updateParamsList} = refreshInterval<queryParamsTypeList>(
    getDataList,
    1000*60,
    queryParamsList.value
  )
// #endregion 定时刷新

// 获取设备运行列表数据
let controller:any
const getList = async (obj:queryParamsTypeList) => {
  clearMapMarkers()
  handleHideDialog()//清除弹框
  try {
  cancelLineApi()
  controller = new AbortController()
  const { signal } = controller
  const api = await proxy.$api();
  // const res = await api.api.opDiseaseOrderRelateRest.getDeviceList.request(obj,{signal});
  const res = await api.api.trafficVehicleRes.vehicleTrackingList.request(obj,{signal});
  if (currentPage.value === 1) {
      diviceList.value = res.result.list || [];
  } else {
    if(prevCurrentPage.value!=currentPage.value){//定时刷新接口页码不相同时
      prevCurrentPage.value = currentPage.value
      diviceList.value = [...diviceList.value, ...(res.result.list || [])];
    }else{//页码相同还取原来的值
      diviceList.value = [...diviceList.value]
    }
  }
  if(diviceList.value.length>0){
    handleItemDetail({...diviceList.value[0]},0)
  }
  totalCount.value=res.result.total
  totalPage.value=res.result.totalPage
  currentTime.value=new Date().toLocaleString()
  // diviceList.value = res.result?.list||[]
  // diviceList.value = res.result.list?.map(item => {
  //   // const parts = item.name?.split(/[_-]/);//截取设备名
  //   // const partx = item.name?.split('-')//截取空间
  //   // const space =partx[0];
  //   // const extractedName = `${parts[parts.length - 2]}-${
  //   //   parts[parts.length - 1]
  //   // }`;
  //   return {
  //     ...item,
  //     // name: extractedName,
  //     // space: space,

  //     // cardType: '摄像头',
  //     // NoShowDispose:true,
  //     // showDefaultTitle:true,
  //     // lng:item?.longitude,
  //     // lat:item?.latitude,
  //     // iconSrc:item?.deviceState? getIcon(item, '摄像头'):'',
  //     // eventTypeList: ['click', 'mouseover', 'mouseout']
  //   };
  // });
  const listPoint  = diviceList.value.filter((item:any) => item.longitude && item.latitude)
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
// 获取设备运行列表数据
// const getList = async (page = 1) => {
//   let obj = {
//     currPage: page,
//     pageSize: 20,
//     params: {
//       projectId: app.projectId,
//       deviceCategoryCodes: ['E_SP_SXJ'],
//       ...searchValue.value,
//       selectedDate:moment(searchValue.value.selectedDate).format('YYYY-MM-DD HH:mm:ss')
//     }
//   };
//   console.log('params11111111111',obj);

//   const api = await proxy.$api();
//   const res = await api.api.opDiseaseOrderRelateRest.getDeviceList.request(obj);
//   totalCount.value=res.result.total
//   currentTime.value=new Date().toLocaleString().replace(/\//g, '-');
//   diviceList.value = res.result.list?.map(item => {
//     const parts = item.name?.split(/[_-]/);//截取设备名
//     const partx = item.name?.split('-')//截取空间
//     const space =partx[0];
//     const extractedName = `${parts[parts.length - 2]}-${
//       parts[parts.length - 1]
//     }`;
//     return {
//       ...item,
//       name: extractedName,
//       space: space
//     };
//   });
// };

const load = () => {
  if (currentPage.value < totalPage.value) {
    currentPage.value += 1;
    // getList(currentPage.value);
    stopList()//列表定时结束
    updateParamsList({//列表参数更新
      currPage: currentPage.value,
      pageSize: 20,
      params: {
        queryType:'history',
        ...searchValue.value
      }
    })
    startList()//列表定时开始
  }
  // if (currentPage.value < totalPage.value) {
  //   currentPage.value += 1;
  //   getList(currentPage.value);
  // }
};
// 时间刷新
const isRotating = ref(false);
const handleTimeRefresh = () => {
  if (isRotating.value) return; // 如果正在旋转，则不触发新的旋转
  isRotating.value = true;
  getList(1);
  // 动画结束后重置状态
  setTimeout(() => {
    isRotating.value = false;
  }, 1000); // 2秒后结束（1秒/圈 × 2圈）
};
// 撒点
const setMapMarkers = (tempMapData)=>{
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_MARKERS,
    data: [tempMapData],
    key: '历史车辆',
    // handleEvent: handleMarkerEvent
  });
}
// 清除撒点
const clearMapMarkers = () => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '历史车辆',
    data:[]
  });
};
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
    // padding: 0 20px;
    margin-top: 20px;
  }

  .operating-device-list {
    width: 100%;
    margin-top: 18px;
    // padding-left: 20px;
    // padding-right: 10px;
    height: calc(100vh - 370px);
    .device-list {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      .device-list-content {
        width: 99%;
        background: linear-gradient(114deg,#f2f7ff 8%, #e0ecfc 91%);
        border-radius: 5px;
        box-shadow: 3px 3px 6px 0px rgba(0,0,0,0.07);
        display: flex;
        justify-content: space-between;
        .device-list-content-left {
          padding: 10px;
          cursor: pointer;
        }
        .device-list-content-center {
        display: flex;
        flex-direction: column; // 让子元素纵向排列
        justify-content: space-around; // 均匀分配垂直方向的空间，使子元素高度平均
        // 如果希望子元素高度严格平均且填满容器，也可结合 align-items 和 flex 属性，如下：
        // align-items: stretch;
        // flex: 1;
        padding: 10px; // 可根据需要调整内边距
        }
        .device-list-content-right {
          width: 40px;
          background: #4f7aff;
          writing-mode: vertical-rl;
          display: flex;
          color: #ffffff;
          font-size: 14px;
          border-top-right-radius: 5px;
          border-bottom-right-radius: 5px;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          .imgBox{
            width: 103px;
            height: 60px;
          }
          .track-text{
           background: #92ADFF;
            width: 18px;
            height: 60px;
            display: flex;
            writing-mode: vertical-rl;
            justify-content: center;
            align-items: center;
            color: #ffffff;
            font-size: 10px;
            border-top-right-radius: 4px;
            border-bottom-right-radius: 4px;
          }
        }
        .device-list-cont {
          display: flex;
          justify-content: start;
          align-items: center;
          gap:10px;
          font-size: 12px;
          margin-bottom: 5px;
        }
        .device-img {
          width: 20px;
          height: 20px;
          margin-right: 5px;
        }
      }
       .selected {
      background: #acc4f1;
      .long-text,.font-info,.noimg{
        color: #fff !important;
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
.long-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  font-size: 12px;
  color: #262626;
  font-weight: 700;
}
.font-info{
  color: #828282;
  font-size: 11px
}
.time-wrapper {
    margin-top: 13px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    color: #262626;
    .time-refresh {
      margin: 0 10px 0 0;
      cursor: pointer;
      &.rotating {
        animation: rotate-animation 1s linear 2; // 旋转2次，每次1秒
      }
    }
    .total-count {
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-size: 12px;
      color: #262626;
      margin-right: 10px;
    }
    .time-title {
      font-size: 12px;
      color: #787878;
    }
  }
  .list-item-content {
    display: flex;
    align-items: center;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    margin-bottom: 3px;
    .list-item-content-item-subTitle{
      font-size: 11px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: left;
      color: #fff;
      border-radius: 5px;
      padding: 1px 8px;
      margin:0 5px;
    }
    .dangerClass {
      background: #e3882d;
    }
.normalClass{
  background: #15af15;
}
.alertClass{
  background: #ff4a4a;
}
    &:last-child {
      margin-bottom: 0;
    }
  }
      .subTitle{
      font-size: 11px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: center;
      color: #fff;
      border-radius: 5px;
      padding: px 8px;
      margin: 0 5px 0px 0;
      width: 60px;
      height: 17px;
    }
    .dangerClass {
      background: #e3882d;
    }
</style>

