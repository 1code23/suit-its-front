<template>
  <!-- 摄像头 -->
  <div class="operating-vehicles">
    <HeaderCom title="摄像头" />
    <!-- 工作状态 -->
    <div class="operating-vehicles-content">
      <WorkStatusCom :work-data="workStatus" />
    </div>
    <!-- 搜索 -->
    <div class="operating-vehicles-content">
      <SearchCom :time="currentTime" @timeRefresh="handleRefresh" :totalCount='totalCount' v-model:modelValue="searchValue" placeholder="请输入摄像头名称进行搜索" :isTimeRefresh="true" @update:modelValue="updateSearchValue" @refresh="handleRefresh" />
    </div>
    <!-- 列表 -->
    <div v-infinite-scroll="load" class="operating-vehicles-list infinite-list">
      <CardStatusCardCom v-for="item in vehicleList" :key="item.title" :card-type="item.cardType" :title="item.name" :content="item.content" :status="item.status" :current-situation="item.currentSituation" :itemInfoData="item" @itemClick="itemClick"/>
      <div v-if="vehicleList.length === 0" class="empty ">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import HeaderCom from '../../components/HeaderCom.vue';
import WorkStatusCom from '../../components/WorkStatusCom.vue';
import SearchCom from '../../components/SearchCom.vue';
import CardStatusCardCom from '../../components/CardStatusCardCom.vue';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
import useStore from '@/store';
import { compareMileage } from '@/utils/index.ts'
import moment from 'moment';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';

import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
const mapDialogCloseData: any = inject('mapDialogCloseData');
const ordinaryDialogCloseData: any = inject('ordinaryDialogCloseData');

const { app, visualScreen } = useStore();
const props = defineProps({
  itemData:{
    type:Object,
    default:{}
  },
  activeDialogDetailInfo:{
    type:Object,
    default:{}
  }
})
// 工作状态 数据
const workStatus = ref([
  {
    title: '正常',
    value: '-',
    code:1
  },
  {
    title: '故障',
    value: '-',
    code:2
  },
  {
    title: '离线',
    value: '-',
    code:0
  },
]);
// 搜索
const searchValue = ref('');

// 摄像头列表数据
const currentPage = ref(1);//当前页数
const totalPage = ref(1);//总页数
const totalCount = ref(0);//总条数
const vehicleList = ref([]);//摄像头列表数据

// 获取状态数据
const currentTime=ref('');


// #region 定时刷新
// 摄像头状态列表刷新
interface queryParamsType {
  currPage: number,
  pageSize: 20,
  params: {
    projectId?: number|undefined;
    coverageDistance:number,
    deviceTypeCodes:string[],// E_JT_ZSQ
    startMileageId:number,
    deviceName:string,
    chkDevStatus:number
  }
}
const queryParams = ref<queryParamsType>({
  currPage: currentPage.value,
  pageSize: 20,
  params: {
    projectId: app.projectId,
    coverageDistance:3000,
    deviceTypeCodes:["E_SP_GQS",'E_SP_YSXJ','E_SP_QJ_GDQ','E_SP_QJ_DJQ','E_SP_QJ_CPS','E_SP_QJ_ZPS','E_SP_QJ_YJS','E_SP_BQS','E_SP_QJS'],// E_JT_ZSQ
    startMileageId:visualScreen.layerInteractionData.mileageId,
    deviceName:searchValue.value,
    chkDevStatus:1
  }
})
const getDataList = async(value:queryParamsType)=>{
  await getStatusList(value)
}
const {start:startCamera, stop:stopCamera,updateParams:updateParamsCamera} = refreshInterval<queryParamsType>(
  getDataList,
  60000,
  queryParams.value
)
// #endregion 定时刷新

// 查询
const updateSearchValue = (value: string) => {
  currentPage.value=1;
  searchValue.value = value;

  stopCamera()
  updateParamsCamera({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      coverageDistance:3000,
      deviceTypeCodes:["E_SP_GQS",'E_SP_YSXJ','E_SP_QJ_GDQ','E_SP_QJ_DJQ','E_SP_QJ_CPS','E_SP_QJ_ZPS','E_SP_QJ_YJS','E_SP_BQS','E_SP_QJS'],// E_JT_ZSQ
      startMileageId:visualScreen.layerInteractionData.mileageId,
      deviceName:searchValue.value,
      chkDevStatus:1
    }
  })
  startCamera()
};
// 刷新
const handleRefresh = () => {
  currentPage.value=1;
  searchValue.value = ''

  stopCamera()
  updateParamsCamera({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      coverageDistance:3000,
      deviceTypeCodes:["E_SP_GQS",'E_SP_YSXJ','E_SP_QJ_GDQ','E_SP_QJ_DJQ','E_SP_QJ_CPS','E_SP_QJ_ZPS','E_SP_QJ_YJS','E_SP_BQS','E_SP_QJS'],// E_JT_ZSQ
      startMileageId:visualScreen.layerInteractionData.mileageId,
      deviceName:searchValue.value,
      chkDevStatus:1
    }
  })
  startCamera()
};

// 获取摄像头状态和列表 api
const getStatusList = async (obj:queryParamsType) => {
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.nearDeviceList.request(obj);
  clearMapMarkers();
  if (res && res.success) {
    if(res.result){
      workStatus.value[0].value=res.result.exp?.countData?.normal
      workStatus.value[1].value=res.result.exp?.countData?.fault
      workStatus.value[2].value=res.result.exp?.countData?.offline
      if(res.result.list.length==0||currentPage.value==1){
        vehicleList.value=[]
      }
      if(res.result.list&&res.result.list.length>0){
        vehicleList.value = vehicleList.value.concat(res.result.list.map((item: any) => {
          return {
            ...item,
            cardType: '摄像头',
            title: '摄像头',
            status: workStatus.value.find(s => s.code == item.deviceState)?.title,
            content: [
              {
                label: compareMileage(item.startMileage, visualScreen.layerInteractionData.mileage, item.direction)[0],
                value: compareMileage(item.startMileage, visualScreen.layerInteractionData.mileage, item.direction)[1],
              }
            ],
            NoShowDispose:true,
            showDefaultTitle:true,
            lng:item.longitude,
            lat:item.latitude,
            iconSrc: getIcon(item, '摄像头'),
            eventTypeList: ['click', 'mouseover', 'mouseout']
          }
        }));
         notifyBDMap({
          operationType: MapOperationTypeEnum.ADD_MARKERS,
          data: vehicleList.value,
          key: '摄像头',
          handleEvent: handleMarkerEvent
        });
      }
    }else{
      vehicleList.value=[]
    }
    currentTime.value = moment().format('YYYY-MM-DD HH:mm:ss')
    totalPage.value = res.result?.totalPage;
    totalCount.value = res.result?.total;
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 加载更多数据
const load = () => {
  if(currentPage.value < totalPage.value){
    currentPage.value += 1;
    stopCamera()
    updateParamsCamera({
      currPage: currentPage.value,
      pageSize: 20,
      params: {
        projectId: app.projectId,
        coverageDistance:3000,
        deviceTypeCodes:["E_SP_GQS",'E_SP_YSXJ','E_SP_QJ_GDQ','E_SP_QJ_DJQ','E_SP_QJ_CPS','E_SP_QJ_ZPS','E_SP_QJ_YJS','E_SP_BQS','E_SP_QJS'],// E_JT_ZSQ
        startMileageId:visualScreen.layerInteractionData.mileageId,
        deviceName:searchValue.value,
        chkDevStatus:1
      }
    })
    startCamera()
  }
};
// 撒点相关start

let tempMapData: any = [];
// 上次显示详情弹窗的 markerId
let preMarkerClickId: any = null;
// 当前悬停窗的 Id
let markerHoverId: any = null;
import { getIcon} from '@/views/project/visualizedOperationScreen/components/iconConfig';
let aimData
const itemClick = async (item: any) => {
  if(!item?.longitude||!item?.latitude){
    ElMessage.warning('暂无经纬度信息')
    return
  }
  handleShowDialog(item);
}
// 移除雷达瞄准
const removeAimBtn=()=>{
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_AIM,
    key: '雷达瞄准',
  });
}
// 显示弹窗详情
const handleShowDialog = async (item: any) => {
  removeAimBtn()
  notifyBDMap({
    source: 'CammerDeviceEventDetailDialog',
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
          handleHideDialog('CammerDeviceEventDetailDialog');
          preMarkerClickId = null;
        } else {
          // 隐藏上一个标记的弹窗，显示当前点击的标记的弹窗
          handleHideDialog('CammerDeviceEventDetailDialog');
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
// 清空地图撒点数据
const clearMapMarkers = () => {
  tempMapData = [];
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '摄像头',
    data:[]
  });
};

watch(mapDialogCloseData, async (newVal) => {
 removeAimBtn()
});

watch(ordinaryDialogCloseData, (newVal) => {
 if(ordinaryDialogCloseData.value.isRefresh){
  currentPage.value = 1
  stopCamera()
  updateParamsCamera({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      coverageDistance:3000,
      deviceTypeCodes:["E_SP_GQS",'E_SP_YSXJ','E_SP_QJ_GDQ','E_SP_QJ_DJQ','E_SP_QJ_CPS','E_SP_QJ_ZPS','E_SP_QJ_YJS','E_SP_BQS','E_SP_QJS'],// E_JT_ZSQ
      startMileageId:visualScreen.layerInteractionData.mileageId,
      deviceName:searchValue.value,
      chkDevStatus:1
    }
  })
  startCamera()
 }
});
// 在组件卸载前执行清理
onBeforeUnmount(() => {
  handleHideDialog('CammerDeviceEventDetailDialog');
  clearMapMarkers();
  removeAimBtn()

  stopCamera()
});
// 撒点相关end

onMounted(async() => {
  // console.log('camera', visualScreen.layerInteractionData)
  startCamera()
})
</script>
<style scoped lang="scss">
.operating-vehicles {
    width: 100%;
    height: 100%;
    .operating-vehicles-content {
      width: 100%;
      padding: 0 20px;
      margin-top: 20px;
    }
    .operating-vehicles-list{
      width: 100%;
      margin-top: 10px;
      padding-left: 20px;
      padding-right: 20px;
      // height: calc(100vh - 350px);
    }
    .infinite-list {
    overflow-x: hidden;
    overflow-y: auto;
    height: calc(100vh - 355px);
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

