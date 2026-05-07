<template>
  <el-dialog
    v-model="dialogVisible"
    :custom-class="'video-alarm-dialog'"
    :style="dialogStyles"
    :close-on-click-modal="false"
    :show-close="false"
    @close="handleClose"
  >
    <template #header="{   }">
        <div class="my-header">
            <div style="display: flex;
        justify-content: center;
        align-content: center;">
                <el-icon color="#fff" size="20px"><Tickets /></el-icon>
                {{ dialogInfo.alarmType=='超速'?'报警查看':'报警处置' }}
            </div>
            <div style="display: flex;
                justify-content: center;
                align-content: center;">
                <el-button 
                    class="videoLookBtn" 
                    type="primary" 
                    @click="lookVideoBtn(dialogInfo)"
                    >
                视频监控
                </el-button>
              <el-icon @click="handleClose" color="#fff"  style="margin-top: 5px;cursor: pointer;"><Close /></el-icon>
            </div>
        </div>
    </template>
    <!-- <ImportantCarCardDetailDialog :dialogInfo="dialogInfo" /> -->
    <!-- 底部按钮 -->
    <template #footer>
      <div class="dialog-footer">
        <el-button 
          v-if="!dialogInfo.NoShowDispose" 
          type="primary" 
          class="theme-color" 
          @click="handleClick(1)"
        >
          误报关闭
        </el-button>
        <el-button 
          class="theme-color" 
          v-if="!dialogInfo.NoShowDispose&&(dialogInfo.title === '设备故障' || dialogInfo.title === '边坡安全' || dialogInfo.title === '电力系统')" 
          type="primary" 
          @click="handleActionButton('上报缺陷')"
        >
          上报缺陷
        </el-button>
        <el-button 
          class="theme-color" 
          v-if="!dialogInfo.NoShowDispose&&(dialogInfo.title !== '设备故障' || dialogInfo.title === '边坡安全' || dialogInfo.title === '电力系统')" 
          type="primary" 
          @click="handleActionButton('上报事件')"
        >
          上报事件
        </el-button>
        <el-button 
          v-if="!dialogInfo.NoShowDispose" 
          class="theme-color" 
          type="primary" 
          @click="handleClick(2)"
        >
          无需处理
        </el-button>
        <el-button @click="handleClose">取消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, inject } from 'vue';
import { ElIcon, ElButton, ElMessageBox, ElMessage } from 'element-plus';
import { useDetailDialog } from './DetailDialog/useDetailDialog';
import { getCurrentInstance } from 'vue';
import { Close, Tickets } from '@element-plus/icons-vue';
// 引入子组件

import ImportantCarCardDetailDialog from './ImportantCarCardDetailDialog.vue';

// 定义 props
const props = defineProps({
  dialogInfo: {
    type: Object,
    default: () => ({})
  },
  dialogStyle: {
    type: Object,
    default: () => ({ width: '500px' })
  }
});

// 定义 emits
const emit = defineEmits(['close', 'update:visible']);

// 状态管理
const dialogVisible = ref(false);
const activeOperationAlarmComponent = ref('');
const headerLeftStatus = ref('');
const headerRightTag = ref('');

// 注入外部方法
const { proxy }: any = getCurrentInstance();
const notifyVisualizedScreen: any = inject('notifyVisualizedScreen');
const mapDialogTwo: any = inject('mapDialogTwo');

// 样式计算
const dialogStyles = computed(() => ({
  ...props.dialogStyle,
  minHeight: activeOperationAlarmComponent.value === 'CameraDialog' ? '200px' : '610px',
}));

// 详情组件切换
const setDetailComponent = (title: string) => {
  switch (title) {
    case '隧道详情':
    case '特殊路段详情':
    case '重要枢纽详情':
      activeOperationAlarmComponent.value = 'TunnelDialog';
      headerRightTag.value = '视频监控';
      headerLeftStatus.value = '';
      break;
    case '视频报警':
      activeOperationAlarmComponent.value = 'VideoAlarmCardDetailDialog';
      headerRightTag.value = '视频监控';
      headerLeftStatus.value = '';
      break;
    case '交通态势':
      activeOperationAlarmComponent.value = 'TrafficSituationCardDetailDialog';
      headerRightTag.value = '路段监控';
      headerLeftStatus.value = '';
      break;
    case '气象环境':
      activeOperationAlarmComponent.value = 'EeteorologicalCardDetailDialog';
      headerRightTag.value = '路段监控';
      headerLeftStatus.value = props.dialogInfo.alertLevel;
      break;
    case '重点车辆':
      activeOperationAlarmComponent.value = 'ImportantCarCardDetailDialog';
      headerRightTag.value = '视频监控';
      headerLeftStatus.value = '';
      break;
    case '设备故障':
      activeOperationAlarmComponent.value = 'EquipmentFailureCardDetailDialog';
      headerRightTag.value = '';
      headerLeftStatus.value = '二级报警';
      break;
    case '边坡安全':
      activeOperationAlarmComponent.value = 'SlopeSafetyCardDetailDialog';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      break;
    case '电力系统':
      activeOperationAlarmComponent.value = 'PowerSystemCardDetailDialog';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      break;
    case '摄像头':
    case '机电设备':
    case '运营人员':
      activeOperationAlarmComponent.value = 'CameraDialog';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      break;
    case '应急工单':
      activeOperationAlarmComponent.value = 'DiseaseDetail';
      headerRightTag.value = '';
      headerLeftStatus.value = '';
      break;
    default:
      activeOperationAlarmComponent.value = 'VideoAlarmCardDetailDialog';
      headerRightTag.value = '视频监控';
      headerLeftStatus.value = props.dialogInfo.alertLevel || '一级报警';
  }
};

// 报警级别颜色映射
const getColorByWarningLevel = (level: string) => {
  const colorMap: Record<string, string> = {
    '一级报警': '#ff4a4a',
    '二级报警': '#ffa54a',
    '三级报警': '#65bf6c',
    '四级报警': '#31b9ff'
  };
  return colorMap[level] || '#ff4a4a';
};

// 操作方法
const { handleClick, handleActionButton } = useDetailDialog({
  dialogInfo: props.dialogInfo,
  dialogVisible
});

// 提交处理
const handleSubmit = async (obj: any) => {
  try {
    const api = await proxy.$api();
    const res = await api.api.opAlertRest.deal.request(obj);
    if (res?.success) {
      ElMessage.success('操作成功!');
      handleClose(true);
    } else {
      ElMessage.error(res?.messages?.[0]?.body || '操作失败');
    }
  } catch (err) {
    ElMessage.error('网络错误，请重试');
  }
};

// 关闭弹窗
const handleClose = (isRefresh = false) => {
  dialogVisible.value = false;
  emit('close', { type: 'close', isRefresh });
  emit('update:visible', false);
};

// 视频监控
const lookVideoBtn = (data: any) => {
  mapDialogTwo({
    source: 'VideoMonitoring',
    data
  });
};

// 初始化
onMounted(() => {
//   setDetailComponent(props.dialogInfo.title);
});

// 暴露方法
defineExpose({
  open: () => { dialogVisible.value = true; },
  close: handleClose
});
</script>

<style scoped lang="scss">
.video-alarm-dialog {
  .el-dialog__header {
    padding: 0;
    border-bottom: none;
  }
  .el-dialog__body {
    padding: 10px 0;
  }
  .el-dialog__footer {
    padding: 15px 20px;
    border-top: 1px solid #f0f0f0;
  }

  .my-header {
    height: 40px;
    line-height: 40px;
    display: flex;
    justify-content: space-between;
    padding: 0 26px;
    background: #4f7aff;
    border-radius: 4px 4px 0 0;

    .my-header-left {
      display: flex;
      align-items: center;
      gap: 8px;

      .dialog-title {
        font-size: 16px;
        color: #ffffff;
        font-weight: 500;
      }

      .header-left-status {
        display: inline-block;
        width: 60px;
        height: 22px;
        font-size: 12px;
        border-radius: 5px;
        color: #fff;
        text-align: center;
        line-height: 22px;
      }
    }

    .my-header-right {
      display: flex;
      align-items: center;
      gap: 10px;

      .tag-box {
        background: #1e6ace;
        border-radius: 5px;
        color: #ffffff;
        font-size: 12px;
        width: 70px;
        height: 22px;
        line-height: 22px;
        text-align: center;
        cursor: pointer;
      }

      .el-icon--left {
        cursor: pointer;
      }
    }
  }
  .dialog-footer {
    display: flex;
    justify-content: center;
    gap: 10px;
    .theme-color {
      background: #4f7aff;
      border: 1px solid #4f7aff;
    }
  }
  
}
.el-dialog .el-dialog__footer .el-button:first-child {
    background: #4f7aff !important;
    border: 1px solid #4f7aff !important; 
  }
  .my-header{
    color: #fff !important;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
  }
.videoLookBtn{
    background: #1e6ace;
    border: 1px solid #1e6ace;
    color: #fff;
    font-size: 14px;
}
.el-icon{
    width: 20px;
    height: 20px;
    background: #4f7aff;
    padding: 0;
    color: #fff !important;
    margin-left: 8px;
}
</style>