<template>
    <div
      v-if="dialogVisible"
      :style="dialogStyle"
      style="
        width: 500px;
        border: 1px solid #ebeef5;
        border-radius: 4px;
        box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
        padding: 20px;
        background-color: white;
      "
    >
      <div class="my-header">
        <div class="my-header-content">
          <el-icon color="#4f7aff"><Tickets /></el-icon>
          <span class="dialog-title">交通拥堵报警</span>
          <el-tag
            class="my-header-content-title"
            :type="getTagType(clickItem.warningLevel)"
            >{{ clickItem.warningLevel }}</el-tag
          >
        </div>
        <el-icon @click="closeDialog" color="#4f7aff" class="el-icon--left"
          ><CircleCloseFilled
        /></el-icon>
      </div>
      <p class="dialog-info" style="font-weight: bold">基础信息</p>
      <p class="dialog-info">拥堵路段:大旺东隧道1#</p>
      <p class="dialog-info">预警等级：{{ clickItem.warningLevel }}</p>
      <p class="dialog-info">预警开始时间:2024-12-14</p>
      <p class="dialog-info">预警结束时间:2024-14-14</p>
      <div style="width: 100%; margin-top: 10px">
        <Echarts
          style="width: 450px"
          v-if="dialogVisible"
          :full-options="echartsOptions"
          :loading="loadingEcharts"
         id="echarts">
        </Echarts>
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
            <div class="emergency-order">信息发布</div>
          </div>
        </div>
      </div>
      <div class="dialog-footer">
        <el-button type="primary" @click="falseAlarm">误报关闭</el-button>
        <el-button type="primary" @click="handleless">无需处理</el-button>
        <el-button @click="closeDialog"> 取消 </el-button>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { watch } from 'vue';
  import { ElIcon, ElTag, ElButton, ElMessageBox } from 'element-plus';
  import { Tickets, CircleCloseFilled } from '@element-plus/icons-vue';
  import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
  import Echarts from "@/views/project/visualizedOperationScreen/businessModules/earlyWarning/components/echarts.vue";
  const props = defineProps({
    dialogVisible: {
      type: Boolean,
      required: true,
      default: false
    },
    dialogStyle: {
      type: Object,
      required: true
    }
  });
  const notifyVisualizedScreen: any = inject('notifyVisualizedScreen');
  
  const dialogVisible = ref<boolean>(false);
  watch(props, (value: any) => {
    dialogVisible.value = value.dialogVisible;
  });
  const clickItem = reactive({
    id: 1,
    sectionName: '路段01',
    congestionIndex: '98',
    warningLevel: '严重拥堵'
  });
  let loadingEcharts = ref(false);
  //echarts数据，后面从接口获取
  let echartsData = reactive({
    xAxisData: [
      '10:00',
      '11:00',
      '12:00',
      '13:00',
      '14:00',
      '15:00',
      '16:00',
      '17:00',
      '18:00',
      '19:00',
      '20:00',
      '21:00'
    ],
    yAxisData: [5, 20, 36, 10, 10, 20, 5, 20, 36, 10, 10, 20]
  });
  //图表
  const echartsOptions = reactive({
    options: {
      title: { text: '预测拥堵趋势' },
      tooltip: {},
      xAxis: {
        data: echartsData.xAxisData
      },
      yAxis: {},
      series: [
        {
          name: '预测时间点',
          type: 'line',
          data: echartsData.yAxisData
        }
      ]
    },
    init: false
  });
  const notifyBDMap: any = inject('notifyBDMap');
  
  const emit = defineEmits<{
    (e: 'update:dialogVisible', value: boolean): void;
  }>();
  
  const closeDialog = () => {
    emit('update:dialogVisible', false);
  };
  
  const getTagType = warningLevel => {
    // 根据预警等级返回不同的类型，这里仅提供一个示例逻辑
    switch (warningLevel) {
      case '低':
        return 'success';
      case '中':
        return 'warning';
      case '高':
        return 'danger';
      default:
        return '';
    }
  };
  const updateEmergencyPatrolWorkOrderVisible = (value: boolean) => {
    notifyVisualizedScreen('EmergencyPatrol');
  };
  
  // 误报关闭
  const falseAlarm = () => {
    ElMessageBox.confirm('是否确定误报关闭？', '提示', {
      customClass: 'info',
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      dialogVisible.value = false;

      
      // operationType: MapOperationTypeEnum.ADD_WAVES,
      // mapData: item,
      // mapDatakey:'测试key',
      // isDialog:false


      // notifyBDMap('CongestionWarningDetail',MapOperationTypeEnum.REMOVE_POLYLINE)
      notifyBDMap({
        source: 'CongestionWarningDetail',
        operationType: MapOperationTypeEnum.ADD_WAVES,
        mapData: {},
        isDialog:true
      });
    });
  };
  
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
  // 跟随地图弹窗样式
  .my-header {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    .dialog-title {
      font-size: 16px;
      margin-left: 8px;
    }
  
    .el-icon--left {
      cursor: pointer;
    }
  
    // gap: 16px;
    .my-header-content {
      width: 400px;
      display: flex;
      height: 40px;
      display: flex;
      align-content: center;
    }
    .my-header-content-title {
      margin-left: 10px;
    }
  }
  .dialog-info {
    margin-top: 10px;
    font-size: 12px;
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
    margin-top: 20px;
    width: 100%;
    display: flex;
    justify-content: center;
  }
  </style>
