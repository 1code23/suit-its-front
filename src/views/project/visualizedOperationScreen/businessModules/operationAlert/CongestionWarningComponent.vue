<template>
  <div
    v-if="dialogVisible"
    style="
      width: 500px;
      border: 1px solid #ebeef5;
      border-radius: 4px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      padding-bottom: 20px;
      background-color: white;
    "
    :style="dialogStyle"
  >
    <div class="my-header">
      <div class="my-header-left">
        <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
        <span class="dialog-title">拥堵预警路段</span>
        <el-tag
          :color="getColorByWarningLevel(dialogInfo.alertLevelNo)"
          style="color: #ffffff; margin-left: 10px"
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
    <div style="padding: 0px 20px 20px 20px">
      <ContentPage :dialogInfo="dialogInfo" :dialogStyle="dialogStyle"></ContentPage>
      <div class="dialog-footer">
        <el-button type="primary" @click="falseAlarm(1)">误报关闭</el-button>
        <el-button type="primary" @click="falseAlarm(2)">无需处理</el-button>
        <el-button @click="closeDialog(false)"> 取消 </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import ContentPage from '@/views/project/visualizedOperationScreen/businessModules/operationAlert/CongestionWarningComponent/contentPage.vue'
import moment from 'moment';
import { watch } from 'vue';
import {
  ElIcon,
  ElTag,
  ElButton,
  ElMessageBox,
  ElMessage,
  dayjs
} from 'element-plus';
import { Tickets, CircleCloseFilled } from '@element-plus/icons-vue';
import Echarts from './components/echarts.vue';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
const props = defineProps({
  dialogInfo: {
    type: Object,
    required: true
  },
  dialogStyle: {
    type: Object,
    required: true
  }
});
const notifyVisualizedScreen: any = inject('notifyVisualizedScreen');
const notifyVisualizedScreenWrap: any = inject('notifyVisualizedScreenWrap');
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
const { app } = useStore();
// 'risk_warning_level'
const getName = (value,dict) => {
  return value
    ? app.dictMap[dict].find(item => item.code == String(value))
        ?.name
    : '';
};

const dialogVisible = ref<boolean>(true);

let loadingEcharts = ref(false);

const echartsData = reactive({
  xAxisData: [],
  yAxisData: []
});
// 监听dialogInfo的变化，更新echarts数据
// watch(
//   () => props.dialogInfo,
//   (newVal) => {
//     if (newVal && newVal.xAxisData && newVal.yAxisData) {
//       echartsData.xAxisData = newVal.xAxisData;
//       echartsData.yAxisData = newVal.yAxisData;
//       // 数据更新后重新初始化ECharts
//       echartsOptions.options.xAxis.data = echartsData.xAxisData;
//       echartsOptions.options.series[0].data = echartsData.yAxisData;
//       echartsOptions.options.series[0].markLine.data[0].xAxis=newVal.flagTime
//       // echartsOptions.options.series[0].markLine.data[0].xAxis='2025-04-20 09:43'
//     }
//   },
//   { deep: true }
// );
//图表
const echartsOptions = reactive({
  options: {
    color:['#1890ff'],
    title: {
      top: '0',
      left: 'left',
      text: `预测拥堵趋势`,
      textStyle: {
        align: 'left',
        color: '#262626',
        fontSize: 12
      }
    },
    tooltip: {trigger:'axis'},
    xAxis: {
      data: echartsData.xAxisData
    },
    yAxis: {
      name:'拥堵指数'
    },
    series: [
      {
        name: '拥堵指数',
        type: 'line',
        data: echartsData.yAxisData,
        z: 2,  // 设置数据点的层级
        markLine: {
          z: 1,  // 设置标记线的层级，使其低于数据点
          silent: true,  // 禁用标记线的交互
          data: [
            {
              name: '预测开始时间',
              xAxis: '六月',//标记线对应的x轴
              lineStyle: {
                type: 'solid',
                color: '#555',
                width: 1,
                symbol: 'none',
                opacity: 0.8
              },
              symbol: 'none',// 取消端点标记
              symbolSize: 0,// 标记大小设为0
              label: {
                formatter: '预测开始时间',
                position: 'end',
                show: true,
                color: '#555'
              }
            }
          ]
        }
      }
    ]
  },
  init: false
});
const emit = defineEmits(['closeDialog']);
const closeDialog = (isRefresh = false) => {
  dialogVisible.value = false;
  emit('closeDialog', { type: 'close', isRefresh: isRefresh });
};
// 格式化日期
function formatTime(dateString) {
  if (!dateString) return ' ';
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
  const start = moment(props.dialogInfo.startDate);
  const end = moment(props.dialogInfo.endDate);
  const duration = moment.duration(end.diff(start));
  const hours = duration.hours();
  const minutes = duration.minutes();
  const seconds = duration.seconds();
  return `${hours}小时${minutes}分${seconds}秒`;
});
const getAlertLevelClass = (alertLevel: string) => {
  // 根据预警等级返回不同的class，这里仅提供一个示例逻辑
  switch (alertLevel) {
    case 'red':
      return 'alarm-level-1';
    case 'orange':
      return 'alarm-level-2';
    case 'yellow':
      return 'alarm-level-3';
    case 'blue':
      return 'alarm-level-4';
    case 'green':
      return 'alarm-level-5';
    case 'gray':
      return 'alarm-level-7';
    default:
      return '';
  }
};
// 根据状态返回对应颜色
const getColorByWarningLevel = level => {
  switch (level) {
    case 1:
      return 'red';
    case 2:
      return 'orange';
    case 3:
      return '#65bf6c'; //#65bf6c  e9e320
    case 4:
      return '#31b9ff';
  }
};
const getTagType = warningLevel => {
  // 根据预警等级返回不同的类型，这里仅提供一个示例逻辑
  switch (warningLevel) {
    case 1:
      return 'danger';
    case 2:
      return 'warning';
    case 3:
      return 'success';
    default:
      return 'info';
  }
};
const updateEmergencyPatrolWorkOrderVisible = (value: boolean) => {
  notifyVisualizedScreenWrap(
    'EmergencyRescue',
    Object.assign(props.dialogInfo, {
      planEndTime: dayjs(new Date()).add(5, 'hour').valueOf(),
      emergencyOrderClass: 'em_inspection',
      dialogTitle: `【${props.dialogInfo.structureName}】派发巡视工单`
    })
  );
};

// 误报关闭
const falseAlarm = type => {
  let obj = {
    id: props.dialogInfo.id,
    alertStatus: type == 1 ? false : true, // 1误报关闭  2无需处理
    dealStatus: type == 1 ? 'processed' : 'unprocessed', // 处置类型 1误报关闭  2无需处理
    dealType: type == 1 ? 'false_positives' : 'unneeded' // 处置方式 1误报关闭  2无需处理
  };
  ElMessageBox.confirm(`是否确定${type==1?'误报关闭':'无需处理'}？`, '提示', {
    // customClass: 'info',
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    //
    handleSubmit(obj);
  });
};
//处置处理
async function handleSubmit(obj) {
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.deal.request(obj);
  if (res && res.success) {
    // emits('refreshData');
    closeDialog();
    ElMessage.success('处置成功！');
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 无需处置
const handleless = () => {
  ElMessageBox.confirm('是否确定无需处置？', '提示', {
    customClass: 'info',
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    dialogVisible.value = false;
  });
};

</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';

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
  .dialog-title {
    font-size: 16px;
    color: #ffffff;
    margin-left: 4px;
    line-height: 1px;
  }
  .el-icon--left {
    cursor: pointer;
    margin-left: 10px;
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
.dialog-info {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 11px;
  // padding-top: 6px;
  color: #262626;
  margin: 10px 0px;
  font-size: 12px;
  height: 16px;
}
.dialog-info-box-left {
  width: 23%;
  background-color: #f5f8ff;
}
.dialog-info-box-right {
  width: 77%;
  background-color: #f5f8ff;
}

.dialog-info-title {
  @extend .dialog-info;
  display: flex;
  justify-content: flex-end;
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
