<template>
  <div
    v-if="dialogVisible"
    :style="dialogStyle"
    style="
      width: 500px;
      border: 1px solid #ebeef5;
      border-radius: 4px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      padding-bottom: 20px;
      background-color: white;
    "
  >
<div class="my-header">
 <div class="my-header-left">
 <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
<span class="dialog-title">气象预警路段</span>
 <el-tag
          :color="getColorByWarningLevel(dialogInfo.alertLevelNo)"
          style="color: #ffffff;margin-left: 10px"
        >
          {{ dialogInfo.alertLevel }}
        </el-tag>
 </div>
<div class="my-header-right">
 <el-icon
 @click="closeDialog(false)"
 color="#ffffff"
 size="24"
 class="el-icon--left"
 ><Close
 /></el-icon>
 </div>
</div>
<div style="padding: 0px 20px 20px 20px;">
  <ContentPage :dialogInfo='dialogInfo'></ContentPage>
    <!-- <p class="dialog-info" style="font-weight: bold">基础信息</p>
    <div style="display: flex; gap: 1px">
        <div class="dialog-info-box-left">
          <div class="dialog-info-title">风险路段：</div>
          <div class="dialog-info-title">预警等级：</div>
          <div class="dialog-info-title">预警类型：</div>
          <div class="dialog-info-title">预警开始时间：</div>
          <div class="dialog-info-title">预警结束时间：</div>
          <div class="dialog-info-title">预警持续时间：</div>
        </div>
        <div class="dialog-info-box-right">
          <div class="dialog-info">
            {{ dialogInfo.name }}{{ dialogInfo.endMileage }}~{{
        dialogInfo.endMileage
      }}
          </div>
          <div class="dialog-info">{{ dialogInfo.alertLevel }}</div>
          <div class="dialog-info">{{   getName(dialogInfo.alertType,'meteorological_warning_type') }}</div>
        
          <div class="dialog-info">{{ formatTime(dialogInfo.startDate) }}</div>
          <div class="dialog-info">{{ formatTime(dialogInfo.endDate) }}</div>
          <div class="dialog-info">{{ durationText }}</div>
        </div>
        </div>
    <div>
      <div class="emergency-option">
        <span class="emergency-option-title">预警处置</span>
        <div style="display: flex">
          <div
            class="emergency-order"
            @click="updateEmergencyPatrolWorkOrderVisible(true)"
          >
            派发巡视工单
          </div>
          <div class="emergency-order" @click="informationDelivery">
            信息发布
          </div>
        </div>
      </div>
    </div> -->
    <div class="dialog-footer">
      <el-button type="primary" @click="reportIncident()">上报事件</el-button>
      <el-button type="primary" @click="handleless(2)">无需处置</el-button>
      <el-button @click="closeDialog(false)"> 取消 </el-button>
    </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import moment from 'moment';
import { watch } from 'vue';
import { ElIcon, ElTag, ElButton, ElMessageBox,ElMessage,dayjs } from 'element-plus';
import { Tickets, CircleCloseFilled } from '@element-plus/icons-vue';
// import Echarts from './components/echartsRiskWarning.vue';
import Echarts from '@/views/project/components/echarts/index.vue';
import ContentPage from '@/views/project/visualizedOperationScreen/businessModules/operationAlert/weatherWarningComponent/contentPage.vue'//气象预警
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { chartOption } from './components/echartsoptions';
const props = defineProps({
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: <any>Object,
    required: false
  }
});
const notifyVisualizedScreen: any = inject('notifyVisualizedScreen');
const { proxy }:any = getCurrentInstance();
import useStore from '@/store';
const { app } = useStore();
const getName = (value,dict) => {
  return value?app.dictMap[dict].find(item => item.code == String(value))
        ?.name
    : '';
};
const dialogVisible = ref<boolean>(true);
// const clickItem = ref({
//   id: 1,
//   sectionName: '路段01',
//   congestionIndex: '98',
//   alertLevel: '严重拥堵'
// });
//预警柱状图配置
const echartsOptions = reactive({
  options: {},
  init: false
});
//预警柱状图加载
let echartsloading = ref(true);
const clickItem = ref<any>({});
watch(props, (data: any) => {
  dialogVisible.value =true;
  initChat()//初始图表
});
//初始化图表
const initChat=()=>{
  echartsOptions.options = chartOption.weatherOption();
  echartsloading.value = false;
}
const notifyBDMap: any = inject('notifyBDMap');

const emit = defineEmits(['closeDialog']);
const closeDialog = (isRefresh = false) => {
  dialogVisible.value = false;
  emit('closeDialog',{type:'close',isRefresh:isRefresh});
};
// 格式化日期
function formatTime(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}
// 两个时间计算差值转为时分秒
const durationText = computed(() => {
  // const start = moment(props.dialogInfo.startDate);
  // const end = moment(props.dialogInfo.endDate);
  // const duration = moment.duration(end.diff(start));
  // const hours = duration.hours();
  // const minutes = duration.minutes();
  // const seconds = duration.seconds();
  // return `${hours}小时${minutes}分${seconds}秒`;
  const start = props.dialogInfo.startDate;
  const end = props.dialogInfo.endDate;
  if (!start || !end) return '时间无效';
  // 2. 统一时间格式解析（指定格式避免歧义）
  const startMoment = moment(start, 'YYYY-MM-DD HH:mm:ss.SSS');
  const endMoment = moment(end, 'YYYY-MM-DD HH:mm:ss.SSS');
  // 3. 验证时间是否解析成功
  if (!startMoment.isValid() || !endMoment.isValid()) {
    return '时间解析失败';
  }
  // 4. 计算时间差（毫秒）
  const diffMs = endMoment.diff(startMoment);
  // 5. 转换为时分秒
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
  return `${hours}小时${minutes}分${seconds}秒`;
});
// 根据状态返回对应颜色
const getColorByWarningLevel = level => {
  switch (level) {
    case 1:
      return 'red';
    case 2:
      return 'orange';
    case 3:
      return '#e9e320';
    case 4:
      return '#31b9ff';
  }
};
//派发巡视工单
const updateEmergencyPatrolWorkOrderVisible = (value: boolean) => {
  notifyVisualizedScreen(
      'EmergencyRescue',
      Object.assign(props.dialogInfo, {planEndTime: dayjs(new Date()).add(5, 'hour').valueOf(),
      emergencyOrderClass: 'em_inspection',dialogTitle: `【${props.dialogInfo.name}】派发巡视工单`})
    );
};
// 无需处置
const handleless = (type) => {
  let obj = {
    id: props.dialogInfo.alertId,
    alertStatus: type == 1 ? false : true, // 1误报关闭  2无需处理
    dealStatus: type == 1 ? 'processed' : 'unprocessed', // 处置类型 1误报关闭  2无需处理
    dealType: type == 1 ? 'false_positives' : 'unneeded' // 处置方式 1误报关闭  2无需处理
  };
  ElMessageBox.confirm('是否确定无需处置？', '提示', {
    customClass: 'info',
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    //处理处置
    handleSubmit(obj)
  });
};
//上报事件
const reportIncident= () => {
  notifyVisualizedScreen('emitEditEvents', Object.assign(props.dialogInfo,{ editFlag:false,dialogTitle:'上报事件' }));
};
// 信息发布按钮
const informationDelivery = () => {
  notifyBDMap({
    source: 'riskWarningSectionDetail',
    operationType: MapOperationTypeEnum.REMOVE_POLYLINE
  });
};
//处置处理
async function handleSubmit(obj) {
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.deal.request(obj);
  if (res && res.success) {
    // emits('refreshData');
    closeDialog(true)
    ElMessage.success('处置成功！');
  } else {
    if (res) ElMessage.error(res.message);
  }
}
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
// 跟随地图弹窗样式
// .my-header {
//   display: flex;
//   flex-direction: row;
//   justify-content: space-between;
//   .dialog-title {
//     margin:0 8px;
//     height: 16px !important;
//     display: flex;
//     align-items: center;
//   }
// .static-alert-class{
//   width: 53px;
// height: 16px;
// font-size: 12px;
// color: #ffffff;
// // padding: 3px;
// display: flex;
// align-items: center;
// justify-content: center;
// box-sizing: border-box;
// border-radius: 3px;
// }
//   .el-icon--left {
//     cursor: pointer;
//   }

//   // gap: 16px;
//   .my-header-content {
//     width: 400px;
//     display: flex;
//     height: 40px;
//     display: flex;
//     align-content: center;
//   }
//   .my-header-content-title {
//     margin-left: 10px;
//   }
// }
 .my-header {
 height: 40px;
 width: 100%;
 line-height: 40px;
 display: flex;
 flex-direction: row;
 justify-content: space-between;
 padding-left: 26px;
 background: #4f7aff;
 border-radius: 4px 4px 0px 0px;
 .dialog-title { font-size: 16px; color: #ffffff; margin-left: 4px; line-height: 1px;
 }
 .el-icon--left {
  cursor: pointer;
  margin-left: 10px;
 }
 .my-header-left { display: flex; align-items: center;
 }
 .my-header-right { display: flex; align-items: center;
 }
 .tag-box { background: #1e6ace; border-radius: 5px; color: #ffffff; font-size: 12px; width: 70px; height: 22px; line-height: 22px; text-align: center; margin-right: 10px;
 }
 }

 .dialog-info {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 11px;
  // padding-top: 6px;
  color: #262626;
  margin: 10px 0px;
  font-size: 12px;
}
.dialog-info-title {
  @extend .dialog-info;
  display: flex;
  justify-content: flex-end;
}
.dialog-info-box-left {
  width: 23%;
  background-color: #f5f8ff;
}
.dialog-info-box-right {
  width: 77%;
  background-color: #f5f8ff;
}
.emergency-option {
  display: flex;
  justify-content: space-between;
  margin: 10px 10px;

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
  align-content: center;
  margin-top: 40px;
  width: 100%;
  display: flex;
  justify-content: center;
}
</style>
