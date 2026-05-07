<template>
  <!-- 实时事件 -->
  <div class="real-time-events">
    <HeaderCom title="机电设备" />
    <div class="traffic-event-content">
      <el-form :model="form" label-width="auto" label-position="left" class="electromechanical-equipment-form-item">
        <el-form-item label="设备状态：">
          <el-checkbox-group v-model="form.deviceStates" @change="initData()">
            <el-checkbox v-for="item in equipmentList" :key="item.code" :value="item.code" name="type">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>

        <el-form-item label="设备类型：">
          <el-checkbox-group v-model="form.deviceTypeCodes" @change="initData()">
            <el-checkbox v-for="item in deviceTypeList" :key="item.code" :value="item.code" name="type">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>

      </el-form>
      <!-- 查询 -->
      <SearchCom
        v-model:modelValue="searchValue"
        placeholder="请输入设备名称进行搜索"
        :isTimeRefresh="true"
        :isSort="false"
        :totalCount="totalCount"
        :time="currentTime"
        :defaultSortOrder="sortRule"
        @update:modelValue="updateSearchValue"
        @refresh="handleRefresh"
        @timeRefresh="handleRefresh"
        @sort="handleSort"
      />

      <!-- 列表内容 -->
      <div v-infinite-scroll="load" class="list-content infinite-list">
      <!-- <div v-infinite-scroll="load" class="list-content infinite-list" :style="{ height: listHeight }"> -->
        <div class="itemBox" v-for="item in equipmentDataSource" :key="item.id" @click="itemClick(item)">
          <div class="">
            <div class="equipment-status-text"><span class="labelClass">设备名称：</span> {{ item.equipmentName }}</div>
            <div class="equipment-status-text"><span class="labelClass"> 所在位置:</span>{{ item.address }}</div>
            <!-- <div class="equipment-status-text"><span class="labelClass">距离事件位置:</span>{{ item.accidentLocation }} <span style="color: #4F7AFF;">{{item.accidentDistance}}</span> </div> -->
            <div class="equipment-status-text"><span class="labelClass">距离事件位置:</span>{{ item.content.length>0?item.content[0].label:'' }} <span style="color: #4F7AFF;">{{item.content.length>0?item.content[0].value:''}}</span> </div>
            <!-- <div class="equipment-status-text"><span class="labelClass">设备状态:</span>{{ item.equipmentStatus }}</div> -->
            <div class="equipment-status-text" style="display: flex;align-items: center;"><span class="labelClass">设备状态:</span><div class="status" :style="{ background: statusColor[item.equipmentStatus] }">{{ item.equipmentStatus }}</div></div>
          </div>
        </div>
          <div v-if="equipmentDataSource.length === 0" class="empty ">
          <img src="@/assets/img/icon-null.png" alt="..." />
          <div>暂无数据</div>
          </div>
      </div>

    </div>
  </div>
</template>
<script setup lang="ts">
import HeaderCom from '../../components/HeaderCom.vue';
import SearchCom from '../../components/SearchCom.vue';
const { proxy }: any = getCurrentInstance();
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { ElMessage } from 'element-plus';
import useStore from '@/store';
import { formatEmergencyStartTime } from '@/utils/date'
import { compareMileage } from '@/utils/index.ts'

import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';

// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
const mapDialogCloseData: any = inject('mapDialogCloseData');
const ordinaryDialogCloseData: any = inject('ordinaryDialogCloseData');

import moment from 'moment';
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
const searchValue = ref('');


// 设备状态
const equipmentList = ref([{code:1,name:'正常'},{code:2,name:'故障'},{code:0,name:'离线'}]);
const statusColor = {
  '正常': '#15af15',
  '故障': '#E95454',//FFAF46
  '离线': '#B9B9B9',
}
// 设备类型
const deviceTypeList = ref([{code:'E_JT_BXB',name:'可变情报板'},{code:'E_JT_ZSQ',name:'车道指示器'},{code:'E_TF_SFJ',name:'射流风机'},{code:'E_JT_XHD',name:'交通信号灯'}]);
const form = reactive({
  deviceStates: [0,1,2],//设备状态
  controlStatus: [],//管控状态
  deviceTypeCodes: ['E_JT_BXB','E_JT_ZSQ','E_TF_SFJ','E_JT_XHD'],//设备类型
  road: '',
  startPile: '',
  endPile: '',
  startAccidentDistance: '',
  endAccidentDistance: ''
});


// 列表数据
const currentPage = ref(1);//当前页数
const totalPage = ref(1);//总页数
const totalCount = ref(0);//总条数
const equipmentDataSource = ref([]);
// 获取状态数据
const currentTime=ref('');
const sortRule=ref('desc');

// #region 定时刷新
// 摄像头状态列表刷新
interface queryParamsType {
  currPage: number,
  pageSize: number,
  params: {
    projectId?: number|undefined;
    coverageDistance:number,
    deviceTypeCodes:string[],
    startMileageId:number,
    deviceName:string,
    deviceStates:number[],
    chkDevStatus:number
  }
}
const queryParams = ref<queryParamsType>({
  currPage: currentPage.value,
  pageSize: 20,
  params: {
    projectId: app.projectId,
    coverageDistance:3000,
    deviceTypeCodes:form.deviceTypeCodes,
    startMileageId:visualScreen.layerInteractionData.mileageId,
    deviceName:searchValue.value,
    deviceStates:form.deviceStates,
    chkDevStatus:1
  }
})
const getDataList = async(value:queryParamsType)=>{
  await getStatusList(value)
}
const {start:startEquipment, stop:stopEquipment,updateParams:updateParamsEquipment} = refreshInterval<queryParamsType>(
  getDataList,
  60000,
  queryParams.value
)
// #endregion 定时刷新

// 查询
const updateSearchValue = (value: string) => {
  currentPage.value = 1;
  searchValue.value = value;
  stopEquipment()
  updateParamsEquipment({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      coverageDistance:3000,
      deviceTypeCodes:form.deviceTypeCodes,
      startMileageId:visualScreen.layerInteractionData.mileageId,
      deviceName:searchValue.value,
      deviceStates:form.deviceStates,
      chkDevStatus:1
    }
  })
  startEquipment()
};
// 重置
const handleRefresh = async () => {
  currentPage.value = 1;
  searchValue.value = '';
  form.deviceStates = [0,1,2]
  form.deviceTypeCodes = ['E_JT_BXB','E_JT_ZSQ','E_TF_SFJ','E_JT_XHD']
  stopEquipment()
  updateParamsEquipment({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      coverageDistance:3000,
      deviceTypeCodes:form.deviceTypeCodes,
      startMileageId:visualScreen.layerInteractionData.mileageId,
      deviceName:searchValue.value,
      deviceStates:form.deviceStates,
      chkDevStatus:1
    }
  })
  startEquipment()

};
// 排序
const handleSort= (data) => {
sortRule.value=data.sortRule;
  currentPage.value = 1
  stopEquipment()
  updateParamsEquipment({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      coverageDistance:3000,
      deviceTypeCodes:form.deviceTypeCodes,
      startMileageId:visualScreen.layerInteractionData.mileageId,
      deviceName:searchValue.value,
      deviceStates:form.deviceStates,
      chkDevStatus:1
    }
  })
  startEquipment()
}
const getStatusList = async (obj:queryParamsType) => {
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.nearDeviceList.request(obj);
  if (res && res.success) {
    if(!res.result||res.result.list.length==0||currentPage.value==1){
      equipmentDataSource.value=[]
    }
    if(res.result&&res.result.list&&res.result.list.length>0){
    equipmentDataSource.value = equipmentDataSource.value.concat(res.result.list.map((item: any) => {
      return {
         ...item,
        isChecked: false,
        // address: item.structureName+item.startMileage,
        address: item.name?item.name.split('-')[0] : '',
        content: [
          {
            label: compareMileage(item.startMileage, visualScreen.layerInteractionData.mileage, item.direction)[0],
            value: compareMileage(item.startMileage, visualScreen.layerInteractionData.mileage, item.direction)[1],
          }
        ],
        equipmentName: item.name,
        equipmentStatus: equipmentList.value.find((i:any)=>i.code==item.deviceState)?.name || '---', // item.deviceState //1正常 2故障 0离线
      title:'机电设备',
          cardType:'机电设备',
          showDefaultTitle:true,
          NoShowDispose:true,
          lng:item.longitude,
          lat:item.latitude,
          status: workStatus.find(s => s.code == item.deviceState)?.title,
          iconSrc: getIcon(item, '机电设备'),
          eventTypeList: ['click', 'mouseover', 'mouseout']
      }
    }));
        notifyBDMap({
          operationType: MapOperationTypeEnum.ADD_MARKERS,
          data: equipmentDataSource.value,
          key: '机电设备',
          handleEvent: handleMarkerEvent
    });
    }else{
      equipmentDataSource.value=[]
    }
    currentTime.value = moment().format('YYYY-MM-DD HH:mm:ss')
    totalPage.value = res.result?.totalPage;
    totalCount.value = res.result?.total;
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 模拟加载更多
const load = () => {
   if(currentPage.value < totalPage.value){
    currentPage.value += 1;
    stopEquipment()
    updateParamsEquipment({
      currPage: currentPage.value,
      pageSize: 20,
      params: {
        projectId: app.projectId,
        coverageDistance:3000,
        deviceTypeCodes:form.deviceTypeCodes,
        startMileageId:visualScreen.layerInteractionData.mileageId,
        deviceName:searchValue.value,
        deviceStates:form.deviceStates,
        chkDevStatus:1
      }
    })
    startEquipment()
  }
};
// 撒点相关start

let tempMapData: any = [];
// 上次显示详情弹窗的 markerId
let preMarkerClickId: any = null;
// 当前悬停窗的 Id
let markerHoverId: any = null;
// import img1 from '@/assets/bdMap/aimFailureRed.png'
import img1 from '@/assets/bdMap/type2.png'
import { getIcon,workStatus} from '@/views/project/visualizedOperationScreen/components/iconConfig';
let aimData
const itemClick = async (item: any) => {
  if(!item?.longitude||!item?.latitude){
    ElMessage.warning('暂无经纬度信息')
    return
  }
  preMarkerClickId = item.id;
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
   equipmentDataSource.value = [];
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '机电设备',
    data:[]
  });
};

watch(mapDialogCloseData, async (newVal) => {
 removeAimBtn()
});

watch(ordinaryDialogCloseData, (newVal) => {
 if(ordinaryDialogCloseData.value.isRefresh){
  currentPage.value = 1
  stopEquipment()
  updateParamsEquipment({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      coverageDistance:3000,
      deviceTypeCodes:form.deviceTypeCodes,
      startMileageId:visualScreen.layerInteractionData.mileageId,
      deviceName:searchValue.value,
      deviceStates:form.deviceStates,
      chkDevStatus:1
    }
  })
  startEquipment()
 }
});
// 在组件卸载前执行清理
onBeforeUnmount(() => {
  handleHideDialog('CammerDeviceEventDetailDialog');
  clearMapMarkers();
  removeAimBtn()

  stopEquipment()
});
// 撒点相关end

const initData=()=>{
  currentPage.value = 1
  startEquipment()
}
onMounted(async() => {
  // console.log('camera', visualScreen.layerInteractionData)
  initData()
})
</script>
<style scoped lang="scss">
.real-time-events {
  width: 100%;
  height: 100%;

  .traffic-event-content {
    padding: 0px 20px;
    padding-top: 0px;
  }

  .traffic-event-form-item {
    margin-top: 0px;

    ::v-deep .el-form-item__label-wrap {
      .el-form-item__label {
        font-weight: 400;
      }
    }

    .traffic-event-checkbox-group-custom {
      ::v-deep .el-checkbox {
        margin-right: 8px;
      }
    }
  }

  .pile-column-wrapper {
    display: flex;
    align-items: center;
    width: 100%;

    ::v-deep .el-select {
      width: auto;
      flex: 1;
    }
  }

  .el-form-item-custom {
    margin-top: 8px;

    ::v-deep .el-form-item__label-wrap {
      .el-form-item__label {
        font-weight: 400;
      }
    }
  }

  .list-content {
    margin-top: 10px;
    .list-item {
      display: flex;
      margin-bottom: 12px;
      .list-item-left{
        margin-top: 3px;
      }
      .list-item-right{
        display: flex;
        flex: 1;
        margin-left: 8px;
        padding: 10px;
        height: 100px;
        background: linear-gradient(114deg,#f2f7ff 8%, #e0ecfc 91%);
        border-radius: 6px;
        box-shadow: 3px 3px 6px 0px rgba(0,0,0,0.07);
      }
      .list-item-right-info{
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        width: 112px;
        font-size: 12px;
        line-height: 20px;
        margin-right: 10px;
        .equipment-status-btn{
          width: 50px;
          height: 20px;
          margin-bottom: 3px;
          background:  #CECECE;
          border-radius: 5px;
          color: #fff;
          font-size: 12px;
          text-align: center;
          line-height: 19px;
          color: #262626;
          &.active{
            background: #15af15;
          }
        }
      }
      .list-item-right-content{
        flex: 1;
        display: flex;
        flex-direction: column;
        .equipment-status-box{
          font-family: Microsoft YaHei, Microsoft YaHei-Regular;
          font-size: 12px;
          color: #262626;
          display: flex;
          text-align: right;
          .left-box{
            flex: 2;
          }
          .right-box{
            flex: 1;
          }
        }
        .equipment-status-img-box{
          width: 100%;
          flex: 1;
          margin-top: 5px;
          display: flex;
          align-items: center;
          justify-content: center;

          img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
          }
        }
      }
     }
    .itemBox{
      background-color: #ebf3fd;
      padding: 8px;
      border-radius: 10px;
      font-size: 14px;
      color: #000;
      margin-bottom: 10px;
      cursor: pointer;
      .labelClass{
        color: #262626;
      }
        .status{
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-size: 12px;
    height: 20px;
    padding: 0 5px;
    text-align: center;
    line-height: 19px;
    border-radius: 5px;
    color: #fff;
    margin-top: 2px;
    min-width: 34px;
  }
    }
  }
  .select-all-and-reset{
    margin-top: 16px;
    margin-bottom: 12px;
  }
  .infinite-list {
    height: calc(100vh - 340px);
    overflow: auto;
    padding-right: 5px;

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
  .electromechanical-equipment-form-item{
    margin-top: 20px;
    :deep(.el-form-item){
      margin-top: 0px;
      .el-form-item__label{
        font-weight: 400;
      }
    }
  }
  .pile-column-wrapper{
    display: flex;
    align-items: center;
    width: 100%;
    .pile-column-item{
      flex: 1;
    }
  }
}
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 20%;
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
