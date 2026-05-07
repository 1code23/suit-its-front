<template>
  <!-- 事件工单 -->
  <div class="event-work-order">
    <HeaderCom title="工单中心" />
    <div class="event-work-order-content">
      <div class="emergency-title">应急工单</div>
      <!-- <el-form label-width="auto" label-position="left">
        <CommonCheckboxGroup
          v-model="selectedEmergency"
          :options="emergencyOptions"
          label="应急工单"
          check-all-text="全部"
          :all-count="emergencyAllCount"
          @change="handleEmergencyChange"
        />
      </el-form> -->
      <div class="top-all-count">
        <div :class="`all-count ${(selectedEmergency.length==emergencyOptions.length)?'active':''}`" @click="handleEmergencyClick('all')">共<span class="blue">{{emergencyAllCount}}</span>起</div>
        <div class="right-count">
          <div class="count-row"  v-for="(item,index) in Math.ceil(emergencyOptions.length /2)" :key="item">
            <span :class="`count-row-item ${selectedEmergency.includes(emergencyOptions[index * 2].value)?'active':''}`" @click='handleEmergencyClick(emergencyOptions[index * 2])'>
              <span class="name">{{emergencyOptions[index * 2]?.label}}</span>
              <span class="text">
                <span class="blue">{{emergencyOptions[index * 2]?.count}}</span>起
              </span>
            </span>
            <span :class="`count-row-item ${selectedEmergency.includes(emergencyOptions[index * 2+1].value)?'active':''}`"  @click='handleEmergencyClick(emergencyOptions[index * 2 + 1])'>
              <span class="name">{{emergencyOptions[index * 2 + 1]?.label}}</span>
              <span class="text">
                <span class="blue">{{emergencyOptions[index * 2 + 1]?.count}}</span>起
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
    <div class="work-order-type">
      <el-checkbox
        v-model="workOrderTypeCheckAll"
        :indeterminate="workOrderTypeIsIndeterminate"
        @change="handleWorkOrderTypeCheckAllChange"
      >
        工单类型
      </el-checkbox>
      <el-checkbox-group
        v-model="checkedWorkOrderType"
        class="el-checkbox-group-custom"
        @change="handleWorkOrderTypeCheckedCitiesChange"
      >
        <el-checkbox
          v-for="item in workOrderTypeOptions"
          :key="item.code"
          :label="item.label"
          :value="item.code"
        >
          {{ item.label }}
        </el-checkbox>
      </el-checkbox-group>
      <el-divider style="margin-top: 5px; margin-bottom: 10px" />
      <!-- 时间 -->
      <div class="time-wrapper">
        <div style="display: flex; align-items: center">
          <div class="time-title">更新时间：</div>
          <div class="time-value">{{ lastRefreshTime }}</div>
          <el-icon
            color="#4f7aff"
            size="16"
            class="time-refresh"
            :class="{ rotating: isRotating }"
            @click="handleTimeRefreshWorkOrderList"
          >
            <Refresh />
          </el-icon>
        </div>
      </div>
    </div>
    <!-- 工单列表 -->
    <div class="work-order-list">
      <div
        class="work-order-item"
        v-for="item in emergencyWorkOrderList"
        :key="item.id"
        @click="handleWorkOrderDetail(item)"
      >
        <div class="work-order-item-left">
          <img :src="workOrderImg" alt="" />
          <div class="work-order-item-info">
            <div class="work-order-item-info-title">{{ item.name }}</div>
            <div class="work-order-item-info-content">
              {{ getOrderTypeName(item.emergencyOrderClass, 'order_type') }}
            </div>
            <!-- 处置时间 -->
            <div class="work-order-item-info-time">
              预计处置结束时间：<span style="color: #4f7aff"
                >{{getMinutesDifference(formatEmergencyStartTime(item.planEndTime))  }}分钟</span
              >
            </div>
          </div>
        </div>
        <div class="work-order-item-right">
          <div
            class="work-order-item-right-state"
            :style="{ background: WORK_ORDER_STATE[item.opEmergencyStatusName] }"
          >
            {{ item.opEmergencyStatusName }}
          </div>
        </div>
      </div>
      <template v-if='!emergencyWorkOrderList.length'>
        <div class="empty-content">
          <img src="@/assets/img/icon-null.png" alt="" />
          <div class="empty-content-text">暂无数据</div>
        </div>
      </template>
    </div>
    <!-- 缺陷联系工单 -->
    <div class="event-work-order-content">
      <!-- <el-form label-width="auto" label-position="left">
        <CommonCheckboxGroup
          v-model="selectedContact"
          :options="contactOptions"
          label="缺陷联系工单"
          check-all-text="全部"
          :all-count="contactAllCount"
          @change="handleContactChange"
        />
      </el-form> -->
      <div class="emergency-title">缺陷联系工单</div>
      <div class="top-all-count">
        <div class="count-row">
          <span :class="`count-row-item ${(selectedContact.length==contactOptions.length)?'active':''}`" @click="handleContactClick('all')">
            <span class="name">共</span>
            <span class="text">
              <span class="blue">{{contactAllCount}}</span>起
            </span>
          </span>
          <span :class="`count-row-item ${selectedContact.includes(item.value)?'active':''}`" v-for="(item,index) in contactOptions" :key="index" @click="handleContactClick(item)">
            <span class="name">{{item.label}}</span>
            <span class="text">
              <span class="blue">{{item.count}}</span>起
            </span>
          </span>
        </div>
      </div>
    </div>
    <div class="work-order-type" style="margin-top: 0px">
      <el-checkbox
        v-model="contactWorkOrderTypeCheckAll"
        :indeterminate="contactWorkOrderTypeIsIndeterminate"
        @change="handleContactWorkOrderTypeCheckAllChange"
      >
        工单类型
      </el-checkbox>
      <el-checkbox-group
        v-model="checkedContactWorkOrderType"
        class="el-checkbox-group-custom"
        @change="handleContactWorkOrderTypeCheckedCitiesChange"
      >
        <el-checkbox
          v-for="item in contactWorkOrderTypeOptions"
          :key="item.code"
          :label="item.label"
          :value="item.code"
        >
          {{ item.label }}
        </el-checkbox>
      </el-checkbox-group>
      <el-divider style="margin-top: 5px; margin-bottom: 10px" />
      <!-- 时间 -->
      <div class="time-wrapper">
        <div style="display: flex; align-items: center">
          <div class="time-title">更新时间：</div>
          <div class="time-value">{{ lastRefreshTimeDisease }}</div>
          <el-icon
            color="#4f7aff"
            size="16"
            class="time-refresh"
            :class="{ rotating: isRotatingContact }"
            @click="handleTimeRefreshContactWorkOrder"
          >
            <Refresh />
          </el-icon>
        </div>
      </div>
    </div>
    <!-- 工单列表 -->
    <div v-infinite-scroll="load" class="work-order-list">
      <div
        class="work-order-item"
        v-for="item in contactWorkOrderList"
        :key="item.id"
        @click="handleWorkOrderDetail(item, 'disease')"
      >
        <div class="work-order-item-left">
          <img :src="workOrderImg" alt="" />
          <div class="work-order-item-info">
            <div class="work-order-item-info-title">{{ item.name }}</div>
            <div class="work-order-item-info-content">
              {{ getOrderTypeName(item.type, 'order_type') }}
            </div>
          </div>
        </div>
        <div class="work-order-item-right">
          <div
            class="work-order-item-right-state"
            :style="{ background: WORK_ORDER_CODE[item.diseaseRepairStatus] }"
          >
            {{ getOrderTypeName(item.diseaseRepairStatus, 'disease_repair_status') }}
          </div>
        </div>
      </div>
      <template v-if='!contactWorkOrderList.length'>
        <div class="empty-content">
          <img src="@/assets/img/icon-null.png" alt="" />
          <div class="empty-content-text">暂无数据</div>
        </div>
      </template>
    </div>

  </div>
</template>
<script setup lang="ts">
import HeaderCom from '../../components/HeaderCom.vue';

import CommonCheckboxGroup from '@/views/project/visualizedOperationScreen/components/useCheckboxGroup/index.vue';
import type { CheckboxOptionInterface } from '@/views/project/visualizedOperationScreen/components/useCheckboxGroup/checkbox';
import { getIcon} from '@/views/project/visualizedOperationScreen/components/iconConfig';
import { CheckboxValueType } from 'element-plus';
import { formatEmergencyStartTime } from '@/utils/date'
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import workOrderImg from '@/assets/images/project/visualizedOperationScreen/work-order.png';
import { ElMessage } from 'element-plus';
import useStore from '@/store';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
const notifyHoverBDMap: any = inject('notifyHoverBDMap');
const mapDialogCloseData: any = inject('mapDialogCloseData');
//根据字典code获取字典值
const getOrderTypeName = (value, dict) => {
  return value ? app.dictMap[dict].find(item => item.code == value)?.name : '';
};
const diseaseIconList = ref([])//应急工单列表 icon 撒点
const defectIconList = ref([])//缺陷工单列表 icon 撒点
const lastRefreshTimeDisease=ref('')

const WORK_ORDER_STATE = {
  待处置: '#15AF15',
  处置中: '#FF8A33',
  归档: '#4f7aff',
  中止结束: '#9D9D9D',
  已完成: '#E8912E',
};
const WORK_ORDER_CODE = {
  disease_wait_repair: '#FF8A33',
  disease_in_repair: '#15AF15',
  disease_complete_repair: '#E8912E',
};
// 应急工单
const workOrderTypeCheckAll = ref(true);
const workOrderTypeIsIndeterminate = ref(false);
const checkedWorkOrderType = ref<any>(["em_rescue", "em_inspection", "em_maintain", "em_external"]);//应急工单类型
const workOrderTypeOptions = [
  {label:'应急救援工单',code:'em_rescue'},
  {label:'应急巡视工单',code:'em_inspection'},
  {label:'应急养护工单',code:'em_maintain'},
  {label:'应急外协工单',code:'em_external'},
];


const isRotating = ref(false);
const isRotatingContact= ref(false);

let lastRefreshTime=ref('')


const emergencyWorkOrderList:any = ref([]);
const contactWorkOrderTypeCheckAll = ref(true);
const contactWorkOrderTypeIsIndeterminate = ref(false);
const checkedContactWorkOrderType = ref<any>(["facility_disease", "device_disease"]);//缺陷i安息工单工单类型全选
const contactWorkOrderTypeOptions = [
  { label: '设施故障联系单', code: 'facility_disease' },
  { label: '设备故障联系单', code: 'device_disease' }
];

// 缺陷联系工单
const contactWorkOrderList:any = ref([]);
const detailDialogVisible = ref(false);
const diseaseDetailDialogVisible = ref(false);
const detailWorkOrder = ref({});
const diseaseDetailWorkOrder = ref({});
let preMarkerClickId:any = null //存储点击的id
let orderType:any = null//存储点击类型  disease 缺陷工单 为空应急工单
let markerHoverId:any = null//悬停id

// 工单选项
const emergencyOptions = ref([])
const emergencyAllCount = computed(() => {
  return emergencyOptions.value.reduce((total, item) => total + item.count, 0);
});
// 选中的应急值
const selectedEmergency = ref<string[]>(['em_unprocessed','em_processing']);
// 缺陷联系工单选项
const contactOptions= ref([])
// 选中的缺陷联系工单值
const selectedContact = ref<string[]>(["disease_wait_repair","disease_in_repair"]);
const contactAllCount = computed(() => {
  return contactOptions.value?.reduce((total, item) => total + item.count, 0);
});
// #region 定时刷新
// 应急和缺陷工单状态
const getStatusList = async()=>{
  await getOrderCountStatus()//应急工单统计
  await getStatisticsRepairStatus()//缺陷工单统计
}
const {start:startStatus, stop:stopStatus,updateParams:updateParamsStatus} = refreshInterval(
  getStatusList,
  60000,
  {}
)
// 应急列表刷新
interface queryParamsEmergencyType {
  currPage: number,
  pageSize: number,
  params: {
    projectId?: number|undefined;
    emergencyOrderClass:string[],
    opEmergencyStatus:string[]
  }
}
const queryParamsEmergency = ref<queryParamsEmergencyType>({
  currPage: 1,
  pageSize: 99999,
  params: {
    projectId: 1,
    emergencyOrderClass:checkedWorkOrderType.value,
    opEmergencyStatus:selectedEmergency.value
  }
})
const getDataListEmergency = async(value:queryParamsEmergencyType)=>{
  await getEmergencyWorkOrderList(value)
  clearMapMarkers()
  setMapMarkers([...defectIconList.value,...diseaseIconList.value])//撒点
}
const {start:startEmergency, stop:stopEmergency,updateParams:updateParamsEmergency} = refreshInterval<queryParamsEmergencyType>(
  getDataListEmergency,
  60000,
  queryParamsEmergency.value
)

// 缺陷列表刷新
interface queryParamsDiseaseType {
  currPage: number,
  pageSize: number,
  params: {
    diseaseRepairStatus: string[],
    type: string[],
    isClose: string,
    projectId?: number|undefined;
  }
}
const queryParamsDisease = ref<queryParamsDiseaseType>({
  currPage: 1,
  pageSize: 99999,
  params: {
    diseaseRepairStatus: selectedContact.value,
    type: checkedContactWorkOrderType.value,
    isClose: '0',
    projectId: 1
  }
})
const getDataListDisease = async(value:queryParamsDiseaseType)=>{
  await getOpDiseaseOrderRelateRest(value)
  clearMapMarkers()
  setMapMarkers([...defectIconList.value,...diseaseIconList.value])//撒点
}
const {start:startDisease, stop:stopDisease,updateParams:updateParamsDisease} = refreshInterval<queryParamsDiseaseType>(
  getDataListDisease,
  60000,
  queryParamsDisease.value
)

// #endregion 定时刷新

//获取应急工单统计
async function getOrderCountStatus() {
  let data = {
  projectId: 1
  };
  const api = await proxy.$api();
  const res = await api.api.opEmergencyOrderRest.countStatus.request(data);
  if (res && res.success) {
    // state.tableData = res.result.list;
    emergencyOptions.value = res.result?.map(item=>{
      return {label:item.opEmergencyStatusName,value:item.opEmergencyStatus,count:item.count}
    })
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//获取病害统计
async function getStatisticsRepairStatus() {
  let data = {
  projectId: 1
  };
  const api = await proxy.$api();
  const res = await api.api.opDiseaseOrderRelateRest.statisticsRepairStatus.request(data);
  if (res && res.success) {
    // state.tableData = res.result.list;
    console.log(res, 'ressss');
    contactOptions.value = res.result?.map(item=>{
      return {label:item.diseaseRepairStatusName,value:item.diseaseRepairStatus,count:item.count}
    })
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//获取工单列表
async function getEmergencyWorkOrderList(data:queryParamsEmergencyType) {
  // let data = {
  //   currPage: 1,
  //   pageSize: 99999,
  //   params: {
  //     projectId: 1,
  //     emergencyOrderClass:checkedWorkOrderType.value,
  //     opEmergencyStatus:selectedEmergency.value
  //   }
  // };
  const api = await proxy.$api();
  const res = await api.api.opEmergencyOrderRest.list.request(data);
  if (res && res.success) {
    // state.tableData = res.result.list;

    if(!checkedWorkOrderType.value.length){
      emergencyWorkOrderList.value =[]
    }else{
      emergencyWorkOrderList.value = res.result.list;
    }
    diseaseIconList.value = emergencyWorkOrderList.value.filter((item:any)=>item.mapPosition&&getIcon(item, '应急工单')).map((item:any)=>{
      return {
        ...item,
        lng:item.mapPosition.split(',')[0],
        lat:item.mapPosition.split(',')[1],
        iconSrc:getIcon(item, '应急工单'),
        eventTypeList: ['click', 'mouseover', 'mouseout']
      }
    })
     // 获取当前时间
    lastRefreshTime.value = new Date().toLocaleString();
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//获取病害列表
async function getOpDiseaseOrderRelateRest(data:queryParamsDiseaseType) {
  // let data = {
  //   currPage: 1,
  //   pageSize: 99999,
  //   params: {
  //     diseaseRepairStatus: selectedContact.value,
  //     type: checkedContactWorkOrderType.value,
  //     isClose: '0',
  //     projectId: 1
  //   }
  // };
  const api = await proxy.$api();
  const res = await api.api.opDiseaseOrderRelateRest.list.request(data);
  if (res && res.success) {

    if(!checkedContactWorkOrderType.value.length){
      contactWorkOrderList.value = []
    }else{
      contactWorkOrderList.value = res.result.list;
    }
    defectIconList.value = contactWorkOrderList.value.filter((item:any)=>item.mapPosition).map((item:any)=>{
      return {
        ...item,
        lng:item.mapPosition.split(',')[0],
        lat:item.mapPosition.split(',')[1],
        iconSrc:getIcon(item, '缺陷联系工单'),
        eventTypeList: ['click', 'mouseover', 'mouseout']
      }
    })

    // 获取当前时间
    lastRefreshTimeDisease.value = new Date().toLocaleString();
    // workList = (res.result.list || [])
  } else {
    if (res) ElMessage.error(res.message);
  }
}

// 时间刷新工单列表
const handleTimeRefreshWorkOrderList = () => {
  if (isRotating.value) return; // 如果正在旋转，则不触发新的旋转
  isRotating.value = true;
  // getEmergencyWorkOrderList()
  stopEmergency()
  updateParamsEmergency({
    currPage: 1,
    pageSize: 99999,
    params: {
      projectId: 1,
      emergencyOrderClass:checkedWorkOrderType.value,
      opEmergencyStatus:selectedEmergency.value
    }
  })
  startEmergency()
  // 动画结束后重置状态
  setTimeout(() => {
    isRotating.value = false;
  }, 1000); // 2秒后结束（1秒/圈 × 2圈）
};
// 时间刷新缺陷工单列表
const handleTimeRefreshContactWorkOrder=() => {
  if (isRotatingContact.value) return; // 如果正在旋转，则不触发新的旋转
  isRotatingContact.value = true;
  // getOpDiseaseOrderRelateRest()
  stopDisease()
  updateParamsDisease({
    currPage: 1,
    pageSize: 99999,
    params: {
      diseaseRepairStatus: selectedContact.value,
      type: checkedContactWorkOrderType.value,
      isClose: '0',
      projectId: 1
    }
  })
  startDisease()
  // 动画结束后重置状态
  setTimeout(() => {
    isRotatingContact.value = false;
  }, 1000); // 2秒后结束（1秒/圈 × 2圈）
};
//加载更多
const load = () => {};

// 缺陷联系工单工单类型 全选
const handleContactWorkOrderTypeCheckAllChange = (val: CheckboxValueType) => {
  checkedContactWorkOrderType.value = val
    ? contactWorkOrderTypeOptions.map(item => {
        return item.code;
      })
    : [];
  contactWorkOrderTypeIsIndeterminate.value = false;
  //获取列表
  // getOpDiseaseOrderRelateRest();
  stopDisease()
  updateParamsDisease({
    currPage: 1,
    pageSize: 99999,
    params: {
      diseaseRepairStatus: selectedContact.value,
      type: checkedContactWorkOrderType.value,
      isClose: '0',
      projectId: 1
    }
  })
  startDisease()
};
// 缺陷联系工单工单类型单个复选框选择
const handleContactWorkOrderTypeCheckedCitiesChange = (value: string[]) => {
  const checkedCount = value.length;
  contactWorkOrderTypeCheckAll.value =
    checkedCount === contactWorkOrderTypeOptions.length;
  contactWorkOrderTypeIsIndeterminate.value =
    checkedCount > 0 && checkedCount < contactWorkOrderTypeOptions.length;
  // getOpDiseaseOrderRelateRest();
  stopDisease()
  updateParamsDisease({
    currPage: 1,
    pageSize: 99999,
    params: {
      diseaseRepairStatus: selectedContact.value,
      type: checkedContactWorkOrderType.value,
      isClose: '0',
      projectId: 1
    }
  })
  startDisease()
};

// 应急工单工单类型单个复选框选择
const handleWorkOrderTypeCheckedCitiesChange = (value: string[]) => {
  const checkedCount = value.length;
  workOrderTypeCheckAll.value = checkedCount === workOrderTypeOptions.length;
  workOrderTypeIsIndeterminate.value =
    checkedCount > 0 && checkedCount < workOrderTypeOptions.length;
    // getEmergencyWorkOrderList();
    stopEmergency()
    updateParamsEmergency({
      currPage: 1,
      pageSize: 99999,
      params: {
        projectId: 1,
        emergencyOrderClass:checkedWorkOrderType.value,
        opEmergencyStatus:selectedEmergency.value
      }
    })
    startEmergency()
};
//应急工单工单类型 全选
const handleWorkOrderTypeCheckAllChange = (val: CheckboxValueType) => {
  checkedWorkOrderType.value = val ? workOrderTypeOptions.map(item => {
        return item.code;
      })
    : [];
  workOrderTypeIsIndeterminate.value = false;
  // getEmergencyWorkOrderList();
  stopEmergency()
  updateParamsEmergency({
    currPage: 1,
    pageSize: 99999,
    params: {
      projectId: 1,
      emergencyOrderClass:checkedWorkOrderType.value,
      opEmergencyStatus:selectedEmergency.value
    }
  })
  startEmergency()
};

// #region 撒点处理
// 点击列表详情
const handleWorkOrderDetail = (item: any, type?: string) => {
  orderType = type
  preMarkerClickId = item.id
  setActiveIcon(false)//瞄准 清除
  let itemCon
  handleHideDialog()//清除弹框
  if(!type){//应急工单
    // handleHideDialog('WorkOrderDetail')//清除弹框
    if(!item.mapPosition)return ElMessage.warning('经纬度为空')
    itemCon = diseaseIconList.value.find((itemCon:any)=>itemCon.id==item.id)
    nextTick(()=>{
      handleShowDialog(itemCon,'WorkOrderDetail')
    })
  }else{//缺陷联系工单
    // handleHideDialog('WorkOrderDiseaseDetail')//清除弹框
    if(!item.mapPosition)return ElMessage.warning('经纬度为空')
    itemCon = defectIconList.value.find((itemCon:any)=>itemCon.id==item.id)

    nextTick(()=>{
      handleShowDialog(itemCon,'WorkOrderDiseaseDetail')
    })
  }
  if(!itemCon) return
  setActiveIcon(true,itemCon)//瞄准 选中
  // 撒点
  // notifyBDMap({
  //   operationType: MapOperationTypeEnum.ADD_MARKERS,
  //   data: [itemCon],
  //   key: '工单中心',
  //   handleEvent: handleMarkerEvent
  // });
  // notifyBDMap({
  //   operationType: MapOperationTypeEnum.ADD_WAVES,
  //   data:itemCon,
  //   dialogStyle:{width:'800px'},
  //   key: '工单中心',
  // });
};
// 显示弹窗详情
const handleShowDialog = (item:any,source:string)=>{
  notifyBDMap({
    source,
    operationType:MapOperationTypeEnum.ADD_DIALOG,
    data:item,
    key:'雷达瞄准弹框',
    dialogWidth:700
  });
}
// 隐藏弹窗详情
const handleHideDialog = () => {
  notifyBDMap({
    data:{},
    operationType:MapOperationTypeEnum.REMOVE_DIALOG,
    key:'雷达瞄准弹框'
  });
};
// 目标选中/清除
const setActiveIcon = (isActive:boolean,item:any=null)=>{
  if(isActive){
    notifyBDMap({
      operationType:MapOperationTypeEnum.ADD_AIM,
      data:item,
      key: '雷达瞄准',
      handleEvent: handleMarkerEvent
    });
  }else{
    notifyBDMap({
      operationType:MapOperationTypeEnum.REMOVE_AIM,
      key: '雷达瞄准'
    });
  }
}
// 撒点
const setMapMarkers=(list:any)=>{
 // 撒点
 notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_MARKERS,
    data: list,
    key: '工单中心',
    handleEvent: handleMarkerEvent
  });
}
// 清除图标
const clearMapMarkers = () => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '工单中心',
  });
};
// 统一的事件处理函数
const handleMarkerEvent = async (
  item: any,
  eventType: 'click' | 'mouseover' | 'mouseout'
) => {
  switch (eventType) {
    case 'click':
      if (preMarkerClickId) {
        if (preMarkerClickId == item.id) {
          // 如果当前点击的标记和上一个相同，隐藏当前标记的弹窗
          handleHideDialog()
          setActiveIcon(false)
          preMarkerClickId = null;
        }else{
          // 隐藏上一个标记的弹窗，显示当前点击的标记的弹窗
          handleHideDialog()//清除所有弹框
          setActiveIcon(false)//瞄准 清除
          if(orderType){
            handleShowDialog(item,'WorkOrderDiseaseDetail')
          }else{
            handleShowDialog(item,'WorkOrderDetail')
          }
          setActiveIcon(true,item)//瞄准
          preMarkerClickId = item.id;
        }
      } else {
        if(orderType){
          handleShowDialog(item,'WorkOrderDiseaseDetail')
        }else{
          handleShowDialog(item,'WorkOrderDetail')
        }
        setActiveIcon(true,item)
        preMarkerClickId = item.id;
      }
      break;
    case 'mouseover':
      handleShowTip(item);
      markerHoverId = item.id;
      break;
    case 'mouseout':
      if (markerHoverId) {
        handleHideTip();
      }
      markerHoverId = null;
      break;
  }
};
// 显示悬停提示框
const handleShowTip = async (item: any) => {
  // const info = await getOpAlert(item.id);
  notifyHoverBDMap({
    visible: true,
    info:{
      lat:item.lat,
      lng:item.lng,
      name:item.name
    },
    style:{
      width: 200
    }
  });
};
// 隐藏悬停提示框
const handleHideTip = () => {
  notifyHoverBDMap({
    visible: false,
  });
};
// #endregion 撒点处理

// 应急工单状态选择
const handleEmergencyClick = (item:any)=>{
  if(item=='all'){
    if(selectedEmergency.value.length==emergencyOptions.value.length){
      selectedEmergency.value = []
    }else{
      selectedEmergency.value = emergencyOptions.value.map((itemCon:any)=>itemCon.value)
    }

  }else if(!selectedEmergency.value.includes(item.value)){
    selectedEmergency.value.push(item.value)
  }else{
    selectedEmergency.value.splice(selectedEmergency.value.indexOf(item.value),1)
  }

  handleEmergencyChange()
}
// 处理应急工单
const handleEmergencyChange = () => {
  // getEmergencyWorkOrderList();
  stopEmergency()
  updateParamsEmergency({
    currPage: 1,
    pageSize: 99999,
    params: {
      projectId: 1,
      emergencyOrderClass:checkedWorkOrderType.value,
      opEmergencyStatus:selectedEmergency.value
    }
  })
  startEmergency()
};

// 缺陷联系工单状态选择
const handleContactClick = (item:any)=>{
  if(item=='all'){
    if(selectedContact.value.length==contactOptions.value.length){
      selectedContact.value = []
    }else{
      selectedContact.value = contactOptions.value.map((itemCon:any)=>itemCon.value)
    }

  }else if(!selectedContact.value.includes(item.value)){
    selectedContact.value.push(item.value)
  }else{
    selectedContact.value.splice(selectedContact.value.indexOf(item.value),1)
  }

  handleContactChange()
}
// 处理缺陷联系工单变化
const handleContactChange = () => {
  // getOpDiseaseOrderRelateRest();
  stopDisease()
  updateParamsDisease({
    currPage: 1,
    pageSize: 99999,
    params: {
      diseaseRepairStatus: selectedContact.value,
      type: checkedContactWorkOrderType.value,
      isClose: '0',
      projectId: 1
    }
  })
  startDisease()
};
//处理某个时间据当前时间有多少分钟
const getMinutesDifference=(targetTime)=> {
  if (!targetTime){
    return 0
  }
    // 将当前时间转换为时间戳
    const currentTime = new Date().getTime();
    // 将目标时间字符串转换为 Date 对象
    const targetDate = new Date(targetTime.replace('：', ':'));
    // 将目标时间转换为时间戳
    const targetTimestamp = targetDate.getTime();
    // 计算时间差（毫秒）
    const timeDifference = targetTimestamp - currentTime;
    // 将时间差转换为分钟
    const minutesDifference = Math.floor(timeDifference / (1000 * 60));
    if (minutesDifference < 0) {
       return 0
    }
    return minutesDifference;
}
onBeforeUnmount(()=>{
  clearMapMarkers()//清除图标
  setActiveIcon(false)//清除目标选中
  handleHideDialog()//清除弹框

  stopStatus()//停止 工单状态定时器
  stopEmergency()//停止 应急定时器
  startDisease()//停止 缺陷联系工单定时器
})
onMounted(async() => {
  //获取列表
  startEmergency()
  startDisease()
  startStatus()//开始定时刷新 工单状态
  // await getEmergencyWorkOrderList();
  // await getOpDiseaseOrderRelateRest();
  // getStatisticsRepairStatus()
  // getOrderCountStatus()

});
watch(mapDialogCloseData, async () => {//弹框关闭
  preMarkerClickId = null//选中项的id 清除
  setActiveIcon(false)
});
</script>
<style scoped lang="scss">
.event-work-order {
  width: 100%;
  height: 100%;
  .empty-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 120px;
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
  .event-work-order-content {
    width: 100%;
    padding: 10px 20px;
    padding-bottom: 0;
    .top-all-count{
      padding: 10px 0;
      .blue{
        display: inline-block;
        color: #4F7AFF;
      }
      .all-count{
        display: inline-block;
        vertical-align: middle;
        color: #262626;
        width: 36px;
        height: 68px;
        font-size: 12px;
        line-height: 20px;
        background: #f3f3f3;
        border-radius: 6px;
        text-align: center;
        cursor: pointer;
        &.active{
          background: #e0ecfc;
        }
        .blue{
          // padding:5px 0;
          width:100%;
          writing-mode:none;
        }

      }
      .right-count{
        display: inline-block;
        vertical-align: middle;
        width:360px;
      }
      .count-row{
        height: 30px;
        line-height: 30px;
        display: flex;
        .count-row-item{
          border-radius: 6px;
          background: #f3f3f3;
          flex:1;
          margin-left: 4px;
          cursor: pointer;
          padding: 0 10px;
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #262626;
          &.active{
            background: #e0ecfc;
          }
          .text{
            .blue{
              padding-right: 5px;
            }
          }
        }
      }
      .count-row+.count-row{
        margin-top: 6px;
      }
    }
    .emergency-title {
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      font-weight: 700;
      text-align: left;
      color: #262626;
      font-size: 16px;
    }
    .emergency-content {
      display: flex;
      margin-top: 12px;
      font-size: 12px;
      color: #262626;
    }
    .emergency-left {
      width: 36px;
      height: 68px;
      background: #f3f3f3;
      border-radius: 6px;
      display: flex;
      flex-direction: column;
      justify-content: space-evenly;
      align-items: center;
    }
    .emergency-num {
      color: #4f7aff;
    }
    .emergency-right {
      flex: 1;
      display: flex;
      flex-wrap: wrap;
    }
    .emergency-item {
      width: calc(50% - 4px);
      height: 31px;
      padding: 0 14px;
      margin-left: 4px;
      background: #f3f3f3;
      border-radius: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }
  .work-order-type {
    padding: 0 20px;
  }
  .el-checkbox-group-custom {
    :deep(.el-checkbox) {
      margin-right: 7px;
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
  @keyframes rotate-animation {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
  .work-order-list {
    padding: 0 20px;
    margin-top: 12px;
    max-height: calc((100vh - 550px) / 2);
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
    .work-order-item {
      cursor: pointer;
      display: flex;
      padding: 10px 15px;
      margin-bottom: 12px;
      background: linear-gradient(114deg, #f2f7ff 8%, #e0ecfc 91%);
      border-radius: 6px;
      box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
      .work-order-item-left {
        display: flex;
        align-items: center;
        .work-order-item-info {
          font-family: Microsoft YaHei, Microsoft YaHei-Bold;
          color: #262626;
          margin-left: 10px;
          .work-order-item-info-title {
            font-size: 12px;
            font-weight: 700;
          }
          .work-order-item-info-content {
            font-size: 11px;
          }
          .work-order-item-info-time {
            font-size: 11px;
          }
        }
      }
      .work-order-item-right {
        flex: 1;
        display: flex;
        justify-content: flex-end;
        align-items: center;
        .work-order-item-right-state {
          font-size: 12px;
          color: #ffffff;
          padding: 2px 12px;
          border-radius: 5px;
          background: #15af15;
        }
      }
    }
  }
  .contact-item {
    display: flex;
    justify-content: space-around;
    align-items: center;
    width: 100%;
    height: 31px;
    font-size: 12px;
    color: #262626;
    background: #f3f3f3;
    border-radius: 6px;
    .contact-num {
      color: #4f7aff;
      font-size: 14px;
      font-weight: 700;
    }
    .contact-num-unit {
      font-size: 10px;
    }
  }
}
</style>
