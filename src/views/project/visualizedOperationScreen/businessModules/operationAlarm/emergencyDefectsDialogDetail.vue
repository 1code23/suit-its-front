<template>
  <div :style="dialogStyles" class="video-alarm-dialog">
  <!-- <div v-if="dialogVisible" :style="dialogStyles" class="video-alarm-dialog"> -->
    <!-- 头部 -->
    <div class="my-header">
      <div class="my-header-left">
        <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
        <span  class="dialog-title">{{ dialogInfo.cardType}}</span>
        <span v-if="headerLeftStatus" class="header-left-status">{{ headerLeftStatus }}</span>
      </div>
      <div class="my-header-right">
        <div v-if="headerRightTag" class="tag-box">{{ headerRightTag }}</div>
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
    <!-- <div class="dialog-footer">
      <el-button @click="closeDialog(false)"> 取消 </el-button>
    </div> -->
  </div>
</template>
<script lang="ts">
import peopleDetail from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/peopleDetail.vue'; //运营人员详情
import CameraDialog from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/CameraDialog.vue'
import defectDetail from './defectDetail.vue'; // 应急工单查看（最新的详情）
import emergencyDetail from './emergencyDetail.vue'; // 缺陷联系工单查看（最新的详情）
export default {
  components: {
    CameraDialog,
    defectDetail,
    emergencyDetail,
    peopleDetail
  }
};
</script>
<script setup lang="ts">
import { defineEmits,defineProps } from 'vue';
import { ElIcon, ElButton, ElMessageBox,ElMessage } from 'element-plus';
const { proxy }:any = getCurrentInstance();
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyVisualizedScreen:any = inject('notifyVisualizedScreen');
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
const emit = defineEmits(['closeDialog']);
const activeOperationAlarmComponent = ref('');
const headerLeftStatus = ref('');
const headerRightTag = ref('');

const setDetailComponent = (cardType: string) => {
  switch(cardType) {
    case '摄像头':
      activeOperationAlarmComponent.value = 'CameraDialog';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      break;
    case '机电设备':
      activeOperationAlarmComponent.value = 'CameraDialog';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      break;
    case '运营人员':
      activeOperationAlarmComponent.value = 'peopleDetail';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      break;
    case '应急工单':
      activeOperationAlarmComponent.value = 'defectDetail';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      break;
    case '缺陷联系工单':
      activeOperationAlarmComponent.value = 'emergencyDetail';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      break;
  }
};
const handleActionButton = (item: string) => {
   if(item === '上报缺陷'){
    notifyVisualizedScreen('FacilityDiseases', Object.assign( props.dialogInfo,{ type: 'device_disease',diseaseLevel: 'non_urgent_disease',dialogTitle:'上报缺陷'}))
  }
  if(item === '上报事件'){
    notifyVisualizedScreen('emitEditEvents', Object.assign(props.dialogInfo,{ editFlag:false,dialogTitle:'上报事件' }));
  }
}
const handleClick = (type: number) => {
  let obj = {
    // id: props.dialogInfo.itemParams.id,
    id: props.dialogInfo.id,
    alertStatus: type != 1, // 1误报关闭  2无需处理
    dealStatus: type === 1 ? 'processed' : 'unprocessed', // 处置类型 1误报关闭  2无需处理
    dealType: type === 1 ? 'false_positives' : 'unneeded' // 处置方式 1误报关闭  2无需处理
  };
  let handleText = type === 1 ? '误报关闭' : '无需处理';
  ElMessageBox.confirm(`是否确定${handleText}？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    handleSubmit(obj);
  });
}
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
onMounted(() => {
  console.log('运营人员详情');
  setDetailComponent(props.dialogInfo.cardType);
})
</script>

<style scoped lang="scss">
.video-alarm-dialog {
  width: 900px;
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
      line-height: 1px;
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
    background: #e95454;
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
