<template>
  <div
    class="presuppositionalStructure"
    :class="{ presuppositionalStructur2: isSecondWay }"
  >
    <el-dialog
      v-model="dialogVisible"
      width="540"
      :draggable="true"
      :modal="false"
      :show-close="false"
      :close-on-click-modal="false"
    >
      <template #header>
        <header class="header">
          <el-button
            v-if="storageLevelId.length > 1"
            type="primary"
            size="small"
            class="back-btn"
            @click="handleBackClick"
            ><el-icon size="16"><ArrowLeft /></el-icon>返回</el-button
          >
          <component
            :is="activeTabComponent"
            :modelValue="curTabSelected"
            :tabs="['构件信息卡', '设备操作日志','维修记录信息']"
            @update:modelValue="updateTabSelected"
          />
          <el-icon
            class="el-icon-close-custom"
            color="#fff"
            size="24"
            @click="closeDialog"
            ><Close
          /></el-icon>
        </header>
      </template>
      <main class="main">
        <component
          :is="activeOperationAlarmComponent"
          :isSecondWay="isSecondWay"
          :deviceDetail="deviceDetail"
          @handleControlAction="handleControlAction"
          @handleCameraClick="handleCameraClick"
          @recordBtnMaintenance='recordBtnMaintenance'
        />
      </main>
    </el-dialog>
  </div>
</template>
<script setup lang="ts">
import { Close, ArrowLeft } from '@element-plus/icons-vue';
import { defineEmits, defineProps, ref, watch, getCurrentInstance } from 'vue';
import { api } from '@/api/api';
import useStore from '@/store';
import TabSwitch from './TabSwitch.vue';
import TabSwitch1 from './TabSwitch1.vue';
import DeviceLog from './DeviceLog.vue';
import PresuppositionalCard from './PresuppositionalCard.vue';
import MaintenanceRecord from './MaintenanceRecord.vue';
const { app } = useStore();
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  deviceId: {
    type: Number,
    required: true,
    default: 0
  }
});
const dialogVisible = ref(props.dialogVisible);
const { proxy }: any = getCurrentInstance();
let Api = {} as any;
watch(
  () => props.dialogVisible,
  async newVal => {
    // console.log('props.dialogVisible000', newVal);
    dialogVisible.value = newVal;
    if (newVal) {
      try {
        Api = await proxy.$api();
        await getDevice(props.deviceId);
      } catch (error) {
        console.error('获取设备详情失败:', error);
      }
    }
  },
  { deep: true, immediate: true }
);
const isSecondWay = ref(false);
const curTabSelected = ref('构件信息卡');
const activeTabComponent = ref<any>(TabSwitch);
const activeOperationAlarmComponent = ref(PresuppositionalCard);
const deviceDetail = ref<any>({});
const activeOperationAlarmComponentObj = {
  构件信息卡: PresuppositionalCard,
  设备操作日志: DeviceLog,
  维修记录信息: MaintenanceRecord,
};

const setActiveTabComponent = () => {
  activeTabComponent.value = isSecondWay.value ? TabSwitch1 : TabSwitch;
};
const handleControlAction = async (item: any) => {
  isSecondWay.value = true;
  setActiveTabComponent();
  await getDevice(item.id);
};
const setActiveOperationAlarmComponent = () => {
  activeOperationAlarmComponent.value =
    activeOperationAlarmComponentObj[curTabSelected.value];
};

const updateTabSelected = (tab: string) => {
  curTabSelected.value = tab;
  setActiveOperationAlarmComponent();
};
const emit = defineEmits(['closeDialog', 'handleCameraClick','recordBtnMaintenance']);
// 存储设备ID,用于判断是否显示 返回按钮
const storageLevelId = ref<number[]>([]);
const closeDialog = () => {
  isSecondWay.value = false;
  activeTabComponent.value = TabSwitch;
  curTabSelected.value = '构件信息卡';
  activeOperationAlarmComponent.value = PresuppositionalCard;
  deviceDetail.value = {};
  storageLevelId.value = [];
  emit('closeDialog');
};
const handleCameraClick = (item: any) => {
  emit('handleCameraClick', item);
};
const recordBtnMaintenance = (item: any) => {
  emit('recordBtnMaintenance', item);
};

// 查询设备详情
async function getDevice(paramsId: number) {
  try {
    const res = await Api.api.deviceRest.getDevice.request({ id: paramsId });
    if (!res?.success) return;

    // 更新存储ID
    if (!storageLevelId.value.includes(paramsId)) {
      storageLevelId.value.push(paramsId);
    }

    // 设置基础设备信息
    deviceDetail.value.model1 = res.result;

    // 并行获取channels数据
    const channelsData = await channels(paramsId);
    deviceDetail.value.model2 = channelsData;

    // 并行获取所有测量点配置
    const controlConfigPromises = channelsData.map(channel =>
      getMeasureAndConfigFunction(channel.measurePointId)
    );
    const controlConfigs = await Promise.all(controlConfigPromises);

    // 更新配置数据
    deviceDetail.value.model2 = channelsData.map((channel, index) => ({
      ...channel,
      controlConfigList: controlConfigs[index]
    }));
    console.log('deviceDetail.value.model20000', deviceDetail.value.model2);
    // 并行获取其他相关数据
    await Promise.all([
      getEecordExtList(res.result.id),
      getdeviceTypeRest(res.result.deviceTypeId)
    ]);
  } catch (error) {
    console.error('设备详情请求失败:', error);
    // 考虑添加错误处理逻辑，如显示错误提示
  }
}

async function getMeasureAndConfigFunction(measurePointId: number) {
  try {
    const api = await proxy.$api();
    const res = await api.api.deviceTypeRest.getMeasureAndConfig.request({
      id: measurePointId
    });
    return res?.success ? res.result?.controlConfigList ?? [] : [];
  } catch (error) {
    console.error('获取测量点配置失败:', error);
    return [];
  }
}
// 返回按钮点击事件
const handleBackClick = () => {
  if (storageLevelId.value.length > 0) {
    storageLevelId.value.pop();
    getDevice(storageLevelId.value[storageLevelId.value.length - 1]);
    if (storageLevelId.value.length === 1) {
      isSecondWay.value = false;
      activeTabComponent.value = TabSwitch;
    }
  }
  curTabSelected.value = '构件信息卡';
  activeOperationAlarmComponent.value = PresuppositionalCard;
};

interface ChannelData {
  id: number;
  value?: string | number;
  [key: string]: any;
}

interface ChannelDetail {
  id: number;
  data?: {
    value: string | number;
  };
  configList?: any[];
}

async function channels(deviceId: number): Promise<ChannelData[]> {
  try {
    // 获取基础通道数据
    const channelsResponse = await Api.api.deviceRest.channels.request({
      deviceId
    });
    if (!channelsResponse?.success) {
      return [];
    }

    const baseChannelData: ChannelData[] = channelsResponse.result;
    if (!baseChannelData?.length) {
      return [];
    }

    // 获取通道详情数据
    const channelIds = baseChannelData.map(channel => channel.id);
    const channelDetails = await channelsDetail(channelIds);

    // 合并数据
    return baseChannelData.map(channel => ({
      ...channel,
      value:
        channelDetails.find(detail => detail.id === channel.id)?.data?.value ??
        '--',
      configList:channelDetails.find(detail => detail.id === channel.id)?.configList??[]
    }));
  } catch (error) {
    console.error('获取通道数据失败:', error);
    return [];
  }
}

async function channelsDetail(ids: number[]): Promise<ChannelDetail[]> {
  try {
    const response = await Api.api.monitorRest.multiChannelLastData.request({
      ids
    });

    if (!response?.success) {
      console.warn('获取通道详情响应异常');
      return [];
    }

    return response.result;
  } catch (error) {
    console.error('获取通道详情失败:', error);
    return [];
  }
}

async function getEecordExtList(paramsId: number) {
  const queryForm = {
    code: 'Device',
    id: paramsId
  };
  const api = await proxy.$api();
  const res = await api.api.assetRest.recordExtList.request(queryForm);
  if (res && res.success) {
    deviceDetail.value.viewRelationData = await getNearDeviceList()

    const controlRelationItem = res.result.find(
      item => item.code === 'control_relation'
    );
    if (controlRelationItem) {
      deviceDetail.value.controlRelationData = await getLinkedAssetList(
        controlRelationItem.id
      );
    } else {
      deviceDetail.value.controlRelationData = [];
    }
    deviceDetail.value.controlRelationData.forEach(async (item: any) => {
      item.modelData = await channels(item.id);
    });
    const monitorRelationItem = res.result.find(
      item => item.code === 'monitor_relation'
    );
    if (monitorRelationItem) {
      deviceDetail.value.monitorRelationData = await getLinkedAssetList(
        monitorRelationItem.id
      );
    } else {
      deviceDetail.value.monitorRelationData = [];
    }
    deviceDetail.value.monitorRelationData.forEach(async (item: any) => {
      item.modelData = await channels(item.id);
    });
    console.log(
      ' deviceDetail.value.monitorRelationData',
      deviceDetail.value.monitorRelationData
    );
  }
}
// 资源实体关联查询
async function getLinkedAssetList(id: number) {
  const api = await proxy.$api();
  const res = await api.api.assetRest.linkedAssetList.request({ id });
  if (res && res.success) {
    return res.result;
  } else {
    console.log(res);
    return [];
  }
}

async function getNearDeviceList() {
  const params = {
    "currPage": 1,
    "pageSize": 400,
    "params": {
      "chkDevStatus":false, //是否检查设备状态:true:是,false:否
      "coverageDistance":150,  //查找范围米
      "deviceTypeCodes":["E_SP_GQS",'E_SP_YSXJ','E_SP_QJ_GDQ','E_SP_QJ_DJQ','E_SP_QJ_CPS','E_SP_QJ_ZPS','E_SP_QJ_YJS','E_SP_BQS','E_SP_QJS'], //查找设备code
      "startStructureId": deviceDetail.value.model1.structureId,  //设备所在空间id
      "projectId": deviceDetail.value.model1.projectId,
    }
  }
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.nearDeviceList.request(params);
  if(res && res.success) {
    return res.result.list;
  } else {
    console.log(res);
    return [];
  }
}

async function getdeviceTypeRest(id: number) {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.get.request({ id });
  if (res && res.success) {
    if (res.result?.docId) {
      const imgList = await getImgList(res.result.docId);
      deviceDetail.value.imgList = imgList;
    } else {
      deviceDetail.value.imgList = [];
    }
    return res.result;
  } else {
    console.log(res);
    return [];
  }
}

interface AttachmentItem {
  fileName: string;
  id: number;
  originalFileName: string;
}

interface ImageItem {
  url: string;
  id: number;
  name: string;
}

async function getImgList(docId: number): Promise<ImageItem[]> {
  try {
    const api = await proxy.$api();
    const res = await api.api.docRest.attachList.request({ docId });

    if (!res?.success) {
      console.warn('获取图片列表失败');
      return [];
    }

    return (res.result as AttachmentItem[]).map(item => ({
      url: `${app.fileUrl}img/${item.fileName}`,
      id: item.id,
      name: item.originalFileName
    }));
  } catch (error) {
    console.error('获取图片列表出错:', error);
    return [];
  }
}
</script>
<style lang="scss" scoped>
.presuppositionalStructure {
  width: 540px;
  background: #ffffff;
  border-radius: 4px;
  box-shadow: 0px 3px 6px 0px rgba(0, 0, 0, 0.16);
  z-index: 2000;
  overflow: hidden;
  border-radius: 4px;
  >:deep(div:first-child){
    pointer-events: none!important;
  }
  :deep(.el-dialog){
    pointer-events: auto!important;
    width: 540px!important;
  }
  :deep(.el-dialog__header) {
    padding: 0 !important;
  }
  :deep(.el-dialog__body) {
    padding: 0 !important;
    overflow: hidden !important;
    max-height: none!important;
    p{
      font-size: inherit;
      color: inherit;
    }
  }
  .header {
    position: relative;
    display: flex;
    align-items: center;
    height: 40px;
    padding: 0 28px;
    background: #4f7aff;
    border-radius: 4px 4px 0px 0px;
    .el-icon-close-custom {
      position: absolute;
      right: 10px;
      top: 8px;
      cursor: pointer;
    }
  }
  .main {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  .back-btn {
    height: 29px;
    color: #ffffff;
    font-size: 12px !important;
    margin-left: -20px;
    margin-right: 10px;
    background-color: transparent;
  }
}
.presuppositionalStructur2 {
  background-image: url('@/assets/images/project/realtimeMonitorControl/presuppositional-bg-1.png');
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  :deep(.el-dialog) {
    background-image: url('@/assets/images/project/realtimeMonitorControl/presuppositional-bg-1.png') !important;
    background-size: 100% 100% !important;
    background-repeat: no-repeat !important;
    background-position: center !important;
  }
  .header {
    margin-top: 18px;
    margin-left: 20px;
    background: none;
    .el-icon-close-custom {
      top: 0px;
    }
  }
}
</style>
