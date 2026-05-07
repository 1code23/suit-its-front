<template>
  <div v-if="dialogVisible" :style="dialogStyles" class="video-alarm-dialog">
    <!-- 头部 -->
    <div class="my-header">
      <div class="my-header-left">
        <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
        <span  class="dialog-title" :title="(dialogInfo.title.includes('报警')||dialogInfo.showDefaultTitle||['隧道详情','特殊路段详情','重要枢纽详情'].includes(dialogInfo.title)) ? dialogInfo.title : dialogInfo.title + '报警'">{{ (dialogInfo.title.includes('报警')||dialogInfo.showDefaultTitle||['隧道详情','特殊路段详情','重要枢纽详情'].includes(dialogInfo.title)) ? dialogInfo.title : dialogInfo.title + '报警' }}</span>
        <span v-if="headerLeftStatus" class="header-left-status" :style="`background-color:${getColorByWarningLevel(headerLeftStatus)}`">{{ headerLeftStatus }}</span>
      </div>
      <div class="my-header-right">
        <div v-if="headerRightTag" class="tag-box" @click="lookVideoBtn(dialogInfo,'VideoMonitoring')">{{ headerRightTag }}</div>
        <div v-if="headerRightBtn" class="tag-box" @click="lookVideoBtn({...dialogInfo,plateNo:dialogInfo.vehiclePlate},'trajectoryMonitoring')">{{ headerRightBtn }}</div>
        <el-icon
          @click="closeDialog(false)"
          color="#ffffff"
          size="24"
          class="el-icon--left"
          ><Close
        /></el-icon>
      </div>
    </div>
    <!-- 中间详情内容 -->
    <component :is="activeOperationAlarmComponent" :dialogInfo="dialogInfo" />
    <!-- 底部按钮 -->
    <div class="dialog-footer">
      <el-button v-if="!dialogInfo.NoShowDispose" type="primary" class="theme-color" @click="handleClick(1)">误报关闭</el-button>
      <el-button class="theme-color" v-if="!dialogInfo.NoShowDispose&&(dialogInfo.title === '设备故障' || dialogInfo.title === '边坡安全' || dialogInfo.title === '电力系统' || dialogInfo.title === '设备指标')" type="primary" @click="handleActionButton('上报缺陷')">上报缺陷</el-button>
      <el-button class="theme-color" v-if="!dialogInfo.NoShowDispose&&(dialogInfo.title !== '设备故障' || dialogInfo.title === '边坡安全' || dialogInfo.title === '电力系统')" type="primary" @click="handleActionButton('上报事件')">上报事件</el-button>
      <el-button v-if="!dialogInfo.NoShowDispose" class="theme-color" type="primary" @click="handleClick(2)">无需处理</el-button>
      <el-button @click="closeDialog(false)"> 取消 </el-button>
    </div>
  </div>
</template>
<script lang="ts">
import VideoAlarmCardDetailDialog from './VideoAlarmCardDetailDialog.vue'; // 视频报警详情
import TrafficSituationCardDetailDialog from './TrafficSituationCardDetailDialog.vue'; // 交通态势详情
import EeteorologicalCardDetailDialog from './EeteorologicalCardDetailDialog.vue'; // 气象环境详情
import ImportantCarCardDetailDialog from './ImportantCarCardDetailDialog.vue'; // 重点车辆详情
import EquipmentFailureCardDetailDialog from './EquipmentFailureCardDetailDialog.vue'; // 设备故障详情
import EquipmentMetricsDetailDialog from './EquipmentMetricsDetailDialog.vue'; // 设备指标详情
import SlopeSafetyCardDetailDialog from './SlopeSafetyCardDetailDialog.vue'; // 边坡安全详情
import PowerSystemCardDetailDialog from './PowerSystemCardDetailDialog.vue'; // 电力系统详情
import TunnelDialog from '@/views/project/visualizedOperationScreen/specialManagement/intelligentTunnel/components/TunnelDialog.vue'
import CameraDialog from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/CameraDialog.vue'
export default {
  components: {
    TunnelDialog,
    CameraDialog,
    VideoAlarmCardDetailDialog,
    TrafficSituationCardDetailDialog,
    EeteorologicalCardDetailDialog,
    ImportantCarCardDetailDialog,
    EquipmentFailureCardDetailDialog,
    EquipmentMetricsDetailDialog,
    SlopeSafetyCardDetailDialog,
    PowerSystemCardDetailDialog
  }
};
</script>
<script setup lang="ts">
import { defineEmits,defineProps } from 'vue';
import { ElIcon, ElButton, ElMessageBox,ElMessage } from 'element-plus';
import {useDetailDialog} from './DetailDialog/useDetailDialog'
import { TypeComponents } from 'element-plus/es/utils';
const { proxy }:any = getCurrentInstance();
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyVisualizedScreen:any = inject('notifyVisualizedScreen');
const mapDialogTwo:any = inject('mapDialogTwo')

const props = defineProps({
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: Object,
    required: true
  }
});
const dialogStyles = computed(() => ({
  ...props.dialogStyle,
  minHeight: activeOperationAlarmComponent.value === 'CameraDialog' ? '200px' : '610px',
}));
const dialogVisible = ref<boolean>(true);
const {handleClick,handleActionButton} = useDetailDialog({dialogInfo:props.dialogInfo,dialogVisible:dialogVisible})
const emit = defineEmits(['closeDialog','videoBtn']);
const activeOperationAlarmComponent = ref('');
const headerLeftStatus = ref('');
const headerRightTag = ref('');
const headerRightBtn = ref('');
const setDetailComponent = (title: string) => {
  switch(title) {
    case ['隧道详情', '特殊路段详情', '重要枢纽详情'].includes(title) && title:
      activeOperationAlarmComponent.value = 'TunnelDialog';
      headerRightTag.value = '视频监控';
      headerLeftStatus.value = '';
      headerRightBtn.value = '';
      break;
    case '视频报警':
      activeOperationAlarmComponent.value = 'VideoAlarmCardDetailDialog';
      headerRightTag.value = '视频监控';
      headerLeftStatus.value = '';
      headerRightBtn.value = '';
      break;
    case '交通态势':
      activeOperationAlarmComponent.value = 'TrafficSituationCardDetailDialog';
      // headerRightTag.value = '严重拥堵';
      headerRightTag.value = '路段监控';
      headerLeftStatus.value = '';
      headerRightBtn.value = '';
      break;
    case '气象环境':
      activeOperationAlarmComponent.value = 'EeteorologicalCardDetailDialog';
      headerRightTag.value = '路段监控';
      headerRightBtn.value = '';
      // headerLeftStatus.value = '二级报警';
      headerLeftStatus.value = props.dialogInfo.alertLevel
      break;
    case '重点车辆':
      activeOperationAlarmComponent.value = 'ImportantCarCardDetailDialog';
      headerRightTag.value = '视频监控';
      headerRightBtn.value = '轨迹追踪';
      headerLeftStatus.value = '';
      break;
    case '设备故障':
      activeOperationAlarmComponent.value = 'EquipmentFailureCardDetailDialog';
      headerRightTag.value = '';
      headerRightBtn.value = '';
      headerLeftStatus.value = '二级报警';
      break;
    case '设备指标':
      activeOperationAlarmComponent.value = 'EquipmentMetricsDetailDialog';
      headerRightTag.value = '';
      headerRightBtn.value = '';
      headerLeftStatus.value = '二级报警';
      break;
    case '边坡安全':
      activeOperationAlarmComponent.value = 'SlopeSafetyCardDetailDialog';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      headerRightBtn.value = '';
      break;
    case '电力系统':
      activeOperationAlarmComponent.value = 'PowerSystemCardDetailDialog';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      headerRightBtn.value = '';
      break;
    case '摄像头':
      activeOperationAlarmComponent.value = 'CameraDialog';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      headerRightBtn.value = '';
      break;
    case '机电设备':
      activeOperationAlarmComponent.value = 'CameraDialog';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      headerRightBtn.value = '';
      break;
    case '运营人员':
      activeOperationAlarmComponent.value = 'CameraDialog';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      headerRightBtn.value = '';
      break;
    case '应急工单':
      activeOperationAlarmComponent.value = 'DiseaseDetail';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      headerRightBtn.value = '';
      break;
  }
};
// 根据状态返回对应颜色
const getColorByWarningLevel = level => {
  switch (level) {
    case '一级报警':
      return '#ffa54a';
    case '二级报警':
      return '#ffa54a';
    case '三级报警':
      return '#65bf6c'; //#65bf6c  e9e320
    case '四级报警':
      return '#31b9ff';
  }
};
// const handleActionButton = (item: string) => {
//    if(item === '上报缺陷'){
//     notifyVisualizedScreen('FacilityDiseases', Object.assign( props.dialogInfo,{ type: 'device_disease',diseaseLevel: 'non_urgent_disease',dialogTitle:'上报缺陷'}))
//   }
//   if(item === '上报事件'){
//     notifyVisualizedScreen('emitEditEvents', Object.assign(props.dialogInfo,{ editFlag:false,dialogTitle:'上报事件' }));
//   }
// }
// const handleClick = (type: number) => {
//   let obj = {
//     // id: props.dialogInfo.itemParams.id,
//     id: props.dialogInfo.id,
//     alertStatus: type != 1, // 1误报关闭  2无需处理
//     dealStatus: type === 1 ? 'processed' : 'unprocessed', // 处置类型 1误报关闭  2无需处理
//     dealType: type === 1 ? 'false_positives' : 'unneeded' // 处置方式 1误报关闭  2无需处理
//   };
//   let handleText = type === 1 ? '误报关闭' : '无需处理';
//   ElMessageBox.confirm(`是否确定${handleText}？`, '提示', {
//     confirmButtonText: '确定',
//     cancelButtonText: '取消',
//     type: 'warning'
//   }).then(() => {
//     handleSubmit(obj);
//   });
// }
const handleSubmit = async (obj) => {
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.deal.request(obj);
  if (res && res.success) {
    ElMessage.success('操作成功!');
    closeDialog(true);
    // todo误报关闭和无需处理情况下调用接口后需更新列表数据
  } else {
    ElMessage.success(res.messages[0].body);
  }
}
const closeDialog = (isRefresh = false) => {
  dialogVisible.value = false;
  emit('closeDialog', {type:'close',isRefresh:isRefresh});
};
const lookVideoBtn=(data:any,ComponentTypeName:string)=>{
  // emit('videoBtn', data);
  // mapDialogTwo({
  //   source: 'VideoMonitoring',//视频监控
  //   data:data,
  // });
  mapDialogTwo({
    source: ComponentTypeName,
    data:data,
  });
}

onBeforeUnmount(()=>{
  // 关闭页面关闭视频监控页面
  mapDialogTwo({
    source: '',
    data:'',
  });
})
onMounted(() => {
  setDetailComponent(props.dialogInfo.title);
})
</script>

<style scoped lang="scss">
.video-alarm-dialog {
  width: 500px;
  min-height: 610px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  background-color: white;
  .my-header {
    height: 40px;
    line-height: 40px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding-left: 26px;
    background: #4f7aff;
    border-radius: 4px 4px 0px 0px;
    .dialog-title {
      font-size: 16px;
      color: #ffffff;
      margin-left: 4px;
    }
    .el-icon--left {
      cursor: pointer;
    }
    .my-header-left {
      display: flex;
      align-items: center;
    }
    .my-header-right {
      display: flex;
      align-items: center;
    }
    .tag-box {
      background: #1e6ace;
      border-radius: 5px;
      color: #ffffff;
      font-size: 12px;
      width: 70px;
      height: 22px;
      line-height: 22px;
      text-align: center;
      margin-right: 10px;
      cursor: pointer;
    }
  }


  .emergency-option {
    display: flex;
    justify-content: space-between;
    margin: 10px 10px;
    padding-left: 16px;
    .emergency-order {
      cursor: pointer;
      padding: 3px 10px;
      background: #4f7aff;
      color: #ffffff;
      margin-left: 20px;
      // width: 100px;
    }
  }
  .dialog-footer {
    width: 100%;
    display: flex;
    justify-content: center;
    align-content: center;
    margin: 20px 0;
  }
  .header-left-status{
    display: inline-block;
    width: 60px;
    height: 22px;
    font-size: 12px;
    // background: #e95454;
    border-radius: 5px;
    color: #fff;
    text-align: center;
    line-height: 22px;
    margin-left: 10px;
  }
  .theme-color{
    background: #4f7aff;
    border: 1px solid #4f7aff;
  }
}
</style>
