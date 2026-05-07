<template>
  <!-- 事件工单 -->
  <div class="event-work-order">
    <HeaderCom title="事件工单" />
    <div class="event-work-order-content">
      <!-- <div class="emergency-title">应急工单</div>
      <div class="emergency-content">
        <div class="emergency-left">
          共 <span class="emergency-num">6</span> 起
        </div>
        <div class="emergency-right">
          <div class="emergency-item">
            <span class="emergency-item-state">待处置</span>
            <span> <span class="emergency-num">1</span> 起</span>
          </div>
          <div class="emergency-item">
            <span class="emergency-item-state">处置未到达</span>
            <span> <span class="emergency-num">1</span> 起</span>
          </div>
          <div class="emergency-item">
            <span class="emergency-item-state">处置中已到达</span>
            <span> <span class="emergency-num">1</span> 起</span>
          </div>
          <div class="emergency-item">
            <span class="emergency-item-state">已完成</span>
            <span> <span class="emergency-num">1</span> 起</span>
          </div>
        </div>
      </div> -->
      <el-form  label-width="auto" labelPosition="top" style="margin-bottom:10px">
        <CommonCheckboxGroup :showCheckAll="false" v-if="emergencyOptions.length > 0" v-model="selectedEmergency" :options="emergencyOptions" label="应急工单" check-all-text="全部"
        :all-count="emergencyAllCount" @change="handleEmergencyChange" />
      </el-form>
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
          :label="item.name"
          :value="item.code"
        >
          {{ item.name }}
        </el-checkbox>
      </el-checkbox-group>
      <el-divider style="margin-top:5px;margin-bottom:10px;" />
      <!-- 时间 -->
      <div class="time-wrapper">
        <div style="display: flex; align-items: center">
          <div class="time-title">更新时间：</div>
          <div class="time-value">{{externalRefreshTime}}</div>
          <el-icon
            color="#4f7aff"
            size="16"
            class="time-refresh"
            :class="{ rotating: isRotating }"
            @click="handleTimeRefresh('external')"
          >
            <Refresh />
          </el-icon>
        </div>
      </div>
    </div>
    <!-- 工单列表 -->
    <div class="work-order-list">
    <!-- <div class="work-order-list" :style="{ height: visualScreen.layerInteractionData.isSourceSpecial ? 'calc((100vh - 770px) / 2)' : 'calc((100vh - 520px) / 2)' }"> -->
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
            <div class="work-order-item-info-content"> {{ getOrderTypeName(item.emergencyOrderClass, 'order_type') }}</div>
            <!-- 处置时间 -->
            <div class="work-order-item-info-time">
              预计处置结束时间：<span style="color: #4f7aff">{{getMinutesDifference(formatEmergencyStartTime(item.planEndTime))  }}分钟</span>
            </div>
          </div>
        </div>
        <div class="work-order-item-right">
          <div class="work-order-item-right-state" :style="{ background: WORK_ORDER_STATE[item.opEmergencyStatusName] }">
            {{ item.opEmergencyStatusName }}
          </div>
        </div>
      </div>
      <div v-if="emergencyWorkOrderList.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
    <!-- 缺陷联系工单 -->
    <div class="event-work-order-content">
      <!-- <div class="emergency-title" style="margin-bottom:12px">缺陷联系工单</div>
      <el-row :gutter="10">
        <el-col :span="6">
          <div class="contact-item">
            共 <span class="contact-num">6</span> 起
          </div>
        </el-col>
        <el-col :span="6">
          <div class="contact-item">
            待维修 <span class="contact-num">1</span> 起
          </div>
        </el-col>
        <el-col :span="6">
          <div class="contact-item">
            已完成 <span class="contact-num">1</span> 起
          </div>
        </el-col>
        <el-col :span="6">
          <div class="contact-item">
            维修中 <span class="contact-num">1</span> 起
          </div>
        </el-col>
      </el-row> -->
      <el-form label-width="auto" label-position="top" style="margin-bottom:10px">
        <CommonCheckboxGroup :showCheckAll="false" v-if="contactOptions.length > 0" v-model="selectedContact" :options="contactOptions" label="缺陷联系工单" check-all-text="全部"
        :all-count="contactAllCount" @change="handleContactChange" />
      </el-form>
    </div>
    <div class="work-order-type" style="margin-top:0px">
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
          :label="item.name"
          :value="item.code"
        >
          {{ item.name }}
        </el-checkbox>
      </el-checkbox-group>
      <el-divider style="margin-top:5px;margin-bottom:10px;" />
      <!-- 时间 -->
      <div class="time-wrapper">
        <div style="display: flex; align-items: center">
          <div class="time-title">更新时间：</div>
          <div class="time-value">{{diseaseRefreshTime}}</div>
          <el-icon
            color="#4f7aff"
            size="16"
            class="time-refresh"
            :class="{ rotating: isRotating }"
            @click="handleTimeRefresh('disease')"
          >
            <Refresh />
          </el-icon>
        </div>
      </div>
    </div>
    <!-- 工单列表 -->
    <div class="work-order-list">
    <!-- <div class="work-order-list" :style="{ height: visualScreen.layerInteractionData.isSourceSpecial ? 'calc((100vh - 770px) / 2)' : 'calc((100vh - 520px) / 2)' }"> -->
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
            <div class="work-order-item-info-content">{{ getOrderTypeName(item.type, 'order_type') }}</div>
            <!-- 处置时间 -->
            <!-- <div class="work-order-item-info-time">
              预计处置结束时间：<span style="color: #4f7aff">{{ item.dealTime }}分钟</span>
            </div> -->
          </div>
        </div>
        <div class="work-order-item-right">
          <div class="work-order-item-right-state" :style="{ background: WORK_ORDER_STATE[getOrderTypeName(item.diseaseRepairStatus, 'disease_repair_status')] }">
            {{ getOrderTypeName(item.diseaseRepairStatus, 'disease_repair_status') }}
          </div>
        </div>
      </div>
      <div v-if="contactWorkOrderList.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
     <DiseaseDetail :dialogVisible="diseaseDetailDialogVisible" :detailWorkOrder="diseaseDetailWorkOrder" @update:dialogVisible="handleClose"></DiseaseDetail>
    <EmergencyDetail :dialogVisible="emergencyDetailDialogVisible" :detailWorkOrder="emergencyDetailWorkOrder" @update:dialogVisible="handleClose"></EmergencyDetail>
  </div>
</template>
<script setup lang="ts">
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import HeaderCom from '../../components/HeaderCom.vue';
import { CheckboxValueType } from 'element-plus';
import workOrderImg from '@/assets/images/project/visualizedOperationScreen/work-order.png';
import CommonCheckboxGroup from '@/views/project/visualizedOperationScreen/components/useCheckboxGroup/index.vue';
import type { CheckboxOptionInterface } from '@/views/project/visualizedOperationScreen/components/useCheckboxGroup/checkbox';
import DiseaseDetail from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/diseaseDetail.vue'; // 病害工单查看（最新的详情）
import EmergencyDetail from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/emergencyDetail.vue'; // 应急外协工单查看（最新的详情）
import { formatEmergencyStartTime,getFormattedDateTime } from '@/utils/date'
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import { ElMessage } from 'element-plus';
import useStore from '@/store';
import { re } from 'mathjs';
const { proxy }: any = getCurrentInstance();
const { app, visualScreen } = useStore();
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
const mapDialogCloseData: any = inject('mapDialogCloseData');
const ordinaryDialogCloseData: any = inject('ordinaryDialogCloseData');
const props = defineProps({
  activeDialogDetailInfo:{
    type:Object,
    default:{}
  }
})
const workOrderTypeCheckAll = ref(false);
const workOrderTypeIsIndeterminate = ref(true);
const checkedWorkOrderType = ref(app.dictMap[
  'external_work_order'
].map(item => {
  return item.code;
}));
const workOrderTypeOptions = app.dictMap['external_work_order']//外协工单类型
const WORK_ORDER_STATE = {
  '待处置': '#FF8A33',
  '处置中': '#15AF15',
  '归档': '#E8912E',
  '待维修': '#FF8A33',
  '维修中': '#15AF15',
  '中止结束': '#9D9D9D',
  '已完成': '#9D9D9D'
};
const isRotating = ref(false);

// 应急工单列表
const diseaseRefreshTime=ref();
const emergencyWorkOrderList = ref([]);
const contactWorkOrderTypeCheckAll = ref(true);
const contactWorkOrderTypeIsIndeterminate = ref(true);
const checkedContactWorkOrderType = ref(["facility_disease","device_disease"]);//缺陷工单的工单类型
const contactWorkOrderTypeOptions = app.dictMap['disease_work_order'];

// 缺陷联系工单列表
const externalRefreshTime=ref();
const contactWorkOrderList = ref([]);
const emergencyDetailDialogVisible = ref(false);
const diseaseDetailDialogVisible = ref(false);
const emergencyDetailWorkOrder = ref({});
const diseaseDetailWorkOrder = ref({});

// 应急选项
const emergencyOptions = ref([])

// 选中的应急值
const selectedEmergency = ref<string[]>(['em_unprocessed','em_processing']);
// 缺陷联系工单选项
const contactOptions = ref([])
// 选中的缺陷联系工单值
const selectedContact = ref<string[]>(["disease_wait_repair","disease_in_repair"]);

const emergencyAllCount = computed(() => {
  return emergencyOptions.value.reduce((total, item) => total + item.count, 0);
});
//根据字典code获取字典值
const getOrderTypeName = (value, dict) => {
  return value ? app.dictMap[dict].find(item => item.code == value)?.name : '';
};

// #region 定时刷新
// 状态定时刷新
const getStatusList = async()=>{
  await getOrderCountStatus()//应急工单统计
  await getStatisticsRepairStatus()//缺陷工单统计
}
const {start:startStatus, stop:stopStatus} = refreshInterval(
  getStatusList,
  60000,
  {}
)
// 应急工单列表定时刷新
interface queryParamsTypeEmergency {
  currPage: number,
  pageSize: number,
  params: {
    isClose: string,
    projectId?: number|undefined;
    emergencyOrderClass:string[],
    opEmergencyStatus:string[],
    sourceType: string,
    sourceId: number,
  }
}
const queryParamsEmergency = ref<queryParamsTypeEmergency>({
  currPage: 1,
  pageSize: 99999,
  params: {
    isClose: '0',
    projectId: 1,
    emergencyOrderClass:checkedWorkOrderType.value,
    opEmergencyStatus:selectedEmergency.value,
    sourceType: 'op_emergency',
    sourceId: visualScreen.layerInteractionData.id,
  }
})
const getDataListEmergency = async(value:queryParamsTypeEmergency)=>{
  await getEmergencyWorkOrderList(value)
}
const {start:startEmergency, stop:stopEmergency,updateParams:updateParamsEmergency} = refreshInterval<queryParamsTypeEmergency>(
  getDataListEmergency,
  60000,
  queryParamsEmergency.value
)

// 缺陷工单列表定时刷新
interface queryParamsTypeDisease {
  currPage: number,
  pageSize: number,
  params: {
    diseaseRepairStatus: string[],
    type: string[],
    isClose: string,
    projectId?: number|undefined;
    sourceType: string,
    sourceId: number,
  }
}
const queryParamsDisease = ref<queryParamsTypeDisease>({
  currPage: 1,
  pageSize: 99999,
  params: {
    diseaseRepairStatus: selectedContact.value,
    type: checkedContactWorkOrderType.value,
    isClose: '0',
    projectId: 1,
    sourceType: 'op_emergency',
    sourceId: visualScreen.layerInteractionData.id,
  }
})
const getDataListDisease = async(value:queryParamsTypeDisease)=>{
  await getOpDiseaseOrderRelateRest(value)
}
const {start:startDisease, stop:stopDisease,updateParams:updateParamsDisease} = refreshInterval<queryParamsTypeDisease>(
  getDataListDisease,
  60000,
  queryParamsDisease.value
)
// #endregion 定时刷新

const init=()=>{
  stopStatus()
  startStatus()

  // 应急工单列表
  stopEmergency()
  startEmergency()

  // 缺陷工单列表
  stopDisease()
  startDisease()
  //  // 获取工单统计
  // getStatisticsRepairStatus();
  // getOrderCountStatus();
  // //获取列表
  // getEmergencyWorkOrderList();
  // getOpDiseaseOrderRelateRest();
  workOrderTypeCheckAll.value = checkedWorkOrderType.value.length === workOrderTypeOptions.length;
  workOrderTypeIsIndeterminate.value = checkedWorkOrderType.value.length > 0 && checkedWorkOrderType.value.length < workOrderTypeOptions.length;

  contactWorkOrderTypeCheckAll.value = checkedContactWorkOrderType.value.length === contactWorkOrderTypeOptions.length;
  contactWorkOrderTypeIsIndeterminate.value = checkedContactWorkOrderType.value.length > 0 && checkedContactWorkOrderType.value.length < contactWorkOrderTypeOptions.length;
}
//获取工单统计
async function getOrderCountStatus() {
  let data = {
  projectId: 1,
  sourceType: 'op_emergency',
  sourceId: visualScreen.layerInteractionData.id,
  };
  const api = await proxy.$api();
  const res = await api.api.opEmergencyOrderRest.countStatus.request(data);
  if (res && res.success) {
    let arr=app.dictMap['emergency_order_status']
    arr.forEach(option => {
      const matchedResult = res.result?.find(item => item.opEmergencyStatus == option.code);
      option.count = matchedResult ? matchedResult.count : 0;
      option.value = option.code;
      option.label = option.name;
    });
    emergencyOptions.value=arr;
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//获取病害统计
async function getStatisticsRepairStatus() {
  let data = {
  projectId: 1,
  sourceType: 'op_emergency',
  sourceId: visualScreen.layerInteractionData.id,
  };
  const api = await proxy.$api();
  const res = await api.api.opDiseaseOrderRelateRest.statisticsRepairStatus.request(data);
  if (res && res.success) {
    let arr=app.dictMap['disease_repair_status']
    arr.forEach(option => {
      const matchedResult = res.result?.find(item => item.diseaseRepairStatus == option.code);
      option.count = matchedResult ? matchedResult.count : 0;
      option.value = option.code;
      option.label = option.name;
    });
    contactOptions.value=arr;
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//获取工单列表
async function getEmergencyWorkOrderList(data:queryParamsTypeEmergency) {
  // console.log(visualScreen.layerInteractionData,'visualScreen数据');
  // let data = {
  //   currPage: 1,
  //   pageSize: 99999,
  //   params: {
  //     isClose: '0',
  //     projectId: 1,
  //     // opEmergencyType:checkedWorkOrderType.value,
  //     emergencyOrderClass:checkedWorkOrderType.value,
  //     opEmergencyStatus:selectedEmergency.value,
  //     sourceType: 'op_emergency',
  //     sourceId: visualScreen.layerInteractionData.id,
  //   }
  // };
  const api = await proxy.$api();
  const res = await api.api.opEmergencyOrderRest.list.request(data);
   clearMapMarkers();
  if (res && res.success) {
    // state.tableData = res.result.list;
    // emergencyWorkOrderList.value = res.result.list;
   emergencyWorkOrderList.value=res.result.list.map((item:any)=>{//tempMapData
      return {
        ...item,
        cardType: '应急工单',
        NoShowDispose:true,
        showDefaultTitle:true,
        lng:item.mapPosition?item.mapPosition.split(",")[0]:'',
        lat:item.mapPosition?item.mapPosition.split(",")[1]:'',
        iconSrc: getIcon(item, '应急工单'),
        eventTypeList: ['click', 'mouseover', 'mouseout']
      }
    });
    notifyBDMap({
      operationType: MapOperationTypeEnum.ADD_MARKERS,
      data: emergencyWorkOrderList.value.filter(item => item.lat && item.lng),
      key: '应急工单',
      handleEvent: handleMarkerEvent
    });
    externalRefreshTime.value = getFormattedDateTime();
  } else {
    if (res) ElMessage.error(res.message);
  }
}
//获取缺陷工单列表
async function getOpDiseaseOrderRelateRest(data:queryParamsTypeDisease) {
  // let data = {
  //   currPage: 1,
  //   pageSize: 99999,
  //   params: {
  //     diseaseRepairStatus: selectedContact.value,
  //     type: checkedContactWorkOrderType.value,
  //     isClose: '0',
  //     projectId: 1,
  //     sourceType: 'op_emergency',
  //     sourceId: visualScreen.layerInteractionData.id,
  //   }
  // };
  const api = await proxy.$api();
  const res = await api.api.opDiseaseOrderRelateRest.list.request(data);
   clearMapMDisease();
  if (res && res.success) {
    // contactWorkOrderList.value = res.result.list;
    contactWorkOrderList.value=res.result.list.map((item:any)=>{//tempMapData
      return {
        ...item,
        cardType: '缺陷联系工单',
        NoShowDispose:true,
        showDefaultTitle:true,
        lng:item.mapPosition?item.mapPosition.split(",")[0]:'',
        lat:item.mapPosition?item.mapPosition.split(",")[1]:'',
        iconSrc: getIcon(item, '缺陷联系工单'),
        eventTypeList: ['click', 'mouseover', 'mouseout']
      }
    });
    notifyBDMap({
      operationType: MapOperationTypeEnum.ADD_MARKERS,
      data: contactWorkOrderList.value.filter(item => item.lat && item.lng),
      key: '缺陷联系工单',
      handleEvent: handleMarkerEvent
    });
    diseaseRefreshTime.value = getFormattedDateTime();
  } else {
    if (res) ElMessage.error(res.message);
  }
}
const handleWorkOrderTypeCheckAllChange = (val: CheckboxValueType) => {
  checkedWorkOrderType.value = val ? workOrderTypeOptions.map(item => {return item.code;}): [];
  workOrderTypeIsIndeterminate.value = false;
  // getEmergencyWorkOrderList();
  stopEmergency()
  updateParamsEmergency({
    currPage: 1,
    pageSize: 99999,
    params: {
      isClose: '0',
      projectId: 1,
      emergencyOrderClass:checkedWorkOrderType.value,
      opEmergencyStatus:selectedEmergency.value,
      sourceType: 'op_emergency',
      sourceId: visualScreen.layerInteractionData.id,
    }
  })
  startEmergency()
};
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
        isClose: '0',
        projectId: 1,
        emergencyOrderClass:checkedWorkOrderType.value,
        opEmergencyStatus:selectedEmergency.value,
        sourceType: 'op_emergency',
        sourceId: visualScreen.layerInteractionData.id,
      }
    })
    startEmergency()
};
// 时间刷新
const handleTimeRefresh = (type: string) => {
  if (isRotating.value) return; // 如果正在旋转，则不触发新的旋转
  isRotating.value = true;
  // 动画结束后重置状态
  setTimeout(() => {
    isRotating.value = false;
    if (type === 'external') {
      // getEmergencyWorkOrderList();
      stopEmergency()
      updateParamsEmergency({
        currPage: 1,
        pageSize: 99999,
        params: {
          isClose: '0',
          projectId: 1,
          emergencyOrderClass:checkedWorkOrderType.value,
          opEmergencyStatus:selectedEmergency.value,
          sourceType: 'op_emergency',
          sourceId: visualScreen.layerInteractionData.id,
        }
      })
      startEmergency()
    } else {
      // getOpDiseaseOrderRelateRest();
      stopDisease()
      updateParamsDisease({
        currPage: 1,
        pageSize: 99999,
        params: {
          diseaseRepairStatus: selectedContact.value,
          type: checkedContactWorkOrderType.value,
          isClose: '0',
          projectId: 1,
          sourceType: 'op_emergency',
          sourceId: visualScreen.layerInteractionData.id,
        }
      })
      startDisease()
    }
  }, 1000); // 2秒后结束（1秒/圈 × 2圈）
};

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
      projectId: 1,
      sourceType: 'op_emergency',
      sourceId: visualScreen.layerInteractionData.id,
    }
  })
  startDisease()
};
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
      projectId: 1,
      sourceType: 'op_emergency',
      sourceId: visualScreen.layerInteractionData.id,
    }
  })
  startDisease()
};

const handleClose = () => {
  emergencyDetailDialogVisible.value = false;
  diseaseDetailDialogVisible.value = false;
};
const handleWorkOrderDetail = (item: any, type?: string) => {
  if (!item.mapPosition) {
    ElMessage.warning('暂无经纬度信息')
    return
  }
  // let currentItem
  if (type) {
    emergencyDetailDialogVisible.value = false;
    // diseaseDetailDialogVisible.value = true;
    diseaseDetailWorkOrder.value = item;
    // currentItem = contactWorkOrderList.value.find(i => i.id === item.id);
  } else {
    diseaseDetailDialogVisible.value = false;
    // emergencyDetailDialogVisible.value = true;
    emergencyDetailWorkOrder.value = item;
    // currentItem = emergencyWorkOrderList.value.find(i => i.id === item.id);
  }
  //  const currentItem = emergencyWorkOrderList.value.find(i => i.id === item.id);
  handleShowDialog(item);
};


// 处理应急变化
const handleEmergencyChange = (values: (string | number)[]) => {
  // getEmergencyWorkOrderList();
  stopEmergency()
  updateParamsEmergency({
    currPage: 1,
    pageSize: 99999,
    params: {
      isClose: '0',
      projectId: 1,
      emergencyOrderClass:checkedWorkOrderType.value,
      opEmergencyStatus:selectedEmergency.value,
      sourceType: 'op_emergency',
      sourceId: visualScreen.layerInteractionData.id,
    }
  })
  startEmergency()
};
// 处理缺陷联系工单变化
const handleContactChange = (values: (string | number)[]) => {
  //  getOpDiseaseOrderRelateRest();
  stopDisease()
  updateParamsDisease({
    currPage: 1,
    pageSize: 99999,
    params: {
      diseaseRepairStatus: selectedContact.value,
      type: checkedContactWorkOrderType.value,
      isClose: '0',
      projectId: 1,
      sourceType: 'op_emergency',
      sourceId: visualScreen.layerInteractionData.id,
    }
  })
  startDisease()
};
const contactAllCount = computed(() => {
  return contactOptions.value.reduce((total, item) => total + item.count, 0);
});
//处理某个时间据当前时间有多少分钟
const getMinutesDifference=(targetTime)=> {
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
  return minutesDifference<=0?0:minutesDifference;
}
// 撒点相关start

let tempMapData: any = [];
// 上次显示详情弹窗的 markerId
let preMarkerClickId: any = null;
// 当前悬停窗的 Id
let markerHoverId: any = null;
import { getIcon} from '@/views/project/visualizedOperationScreen/components/iconConfig';
let aimData
// 移除雷达瞄准
const removeAimBtn=()=>{
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_AIM,
    key: '雷达瞄准',
  });
}
// 显示弹窗详情
import aimFailureGreen from '@/assets/bdMap/aimG.png';
import { start } from 'repl';
const handleShowDialog = async (item: any) => {
  let url=item.cardType=='应急工单'?'opEmergencyOrderRest':'opDiseaseOrderRelateRest'
  const api = await proxy.$api();
  const res = await api.api[url].getInfo.request({id:item.id});
  if (res && res.success) {
 removeAimBtn()
  notifyBDMap({
    dialogWidth:800,
    source: 'emergencyDefectsDialogDetail',
    operationType:MapOperationTypeEnum.ADD_DIALOG,
    data:{...res.result,
    lng:res.result.mapPosition?res.result.mapPosition.split(",")[0]:'',
    lat:res.result.mapPosition?res.result.mapPosition.split(",")[1]:'',
    cardType: item.cardType,//应急工单 缺陷联系工单
    NoShowDispose:true,
    showDefaultTitle:true,
    iconSrc: getIcon(item, item.cardType),//应急工单 缺陷联系工单
    eventTypeList: ['click', 'mouseover', 'mouseout']
    }
  });
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_AIM,
    // data: {...item,iconSrc:getIcon(item, '雷达瞄准')},
    data: {...res.result,lng:res.result.mapPosition?res.result.mapPosition.split(",")[0]:'',
        lat:res.result.mapPosition?res.result.mapPosition.split(",")[1]:''},
    key: '雷达瞄准',
  });
  }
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
          handleHideDialog('emergencyDefectsDialogDetail');
          preMarkerClickId = null;
        } else {
          // 隐藏上一个标记的弹窗，显示当前点击的标记的弹窗
          handleHideDialog('emergencyDefectsDialogDetail');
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
// 清空地图撒点数据应急工单
const clearMapMarkers = () => {
  // emergencyWorkOrderList.value = [];
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '应急工单',
    data:[]
  });
};
// 清空地图撒点数据缺陷联系工单
const clearMapMDisease = () => {
  // contactWorkOrderList.value = [];
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '缺陷联系工单',
    data:[]
  });
};

watch(mapDialogCloseData, async (newVal) => {
 removeAimBtn()
});

watch(ordinaryDialogCloseData, (newVal) => {
 if(ordinaryDialogCloseData.value.isRefresh){
  init();
 }
});
// 在组件卸载前执行清理
onBeforeUnmount(() => {
  handleHideDialog('emergencyDefectsDialogDetail');
  clearMapMarkers();
  clearMapMDisease();
  removeAimBtn()

  stopStatus()
  stopDisease()
  stopEmergency()

});
onMounted(() => {
  // console.log('eventWorkerOrder', visualScreen.layerInteractionData)
 init()
});
// 撒点相关end
</script>
<style scoped lang="scss">
.event-work-order {
  width: 100%;
  height: 100%;
  .event-work-order-content {
    width: 100%;
    padding: 10px 20px;
    padding-bottom:0;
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
    max-height: calc((100vh - 530px) / 2);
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
  .contact-item{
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
    }
  }
}
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 16%;
  height: 100%;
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
