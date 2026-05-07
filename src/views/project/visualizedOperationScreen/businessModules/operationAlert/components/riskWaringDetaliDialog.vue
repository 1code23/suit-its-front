<template>
  <div v-if="dialogVisible" :style="dialogStyle" class="video-alarm-dialog">
    <div class="my-header">
      <div class="my-header-left">
        <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
        <span class="dialog-title">风险路段</span>
      </div>
      <div class="my-header-right">
        <div class="tag-box">红色预警</div>
        <el-icon
          @click="closeDialog"
          color="#ffffff"
          size="24"
          class="el-icon--left"
          ><Close
        /></el-icon>
      </div>
    </div>
    <!-- 中间内容 -->
    <div class="form-content">
      <div class="btn-top" style="display: flex">
        <div class="emergency-order">派发巡视工单</div>
        <div class="emergency-order">信息发布</div>
      </div>
      <div class="content-top">
        <div class="content-top-left">
          <p class="dialog-info">事故位置:上行K12+000至K12+000（第1，2车道）</p>
          <p class="dialog-info">路段长度：11</p>
          <p class="dialog-info">拥堵开始事件:2024-12-14</p>
          <p class="dialog-info">预计结束时间:2024-14-14</p>
          <p class="dialog-info">重点风险因子:车辆</p>
          <p class="dialog-info">事故发生数:2.1起</p>
        </div>
        <div class="content-top-right">
          <Echarts
            id="riskRadar"
            style="width: 100%;"
            v-if="riskRadarvisible"
            :height="'300px'"
            :full-options="riskRadarechartsOptions"
            :loading="riskRadarEchartsloading"
          >
          </Echarts>
        </div>
      </div>
    </div>
  </div>
</template>
  <script setup lang="ts">
import { Tickets } from '@element-plus/icons-vue';
import { chartOption } from './echartsoptions';
import Echarts from '@/views/project/components/echarts/index.vue';
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: Object,
    required: true
  }
});
//风险详情预警雷达图展示
let riskRadarvisible = ref(false);
//风险详情预警雷达图配置
const riskRadarechartsOptions = reactive({
  options: {},
  init: false
});
//风险详情预警雷达图加载状态
let riskRadarEchartsloading = ref(true);

onMounted(() => {
  riskRadarvisible.value = true;
  riskRadarechartsOptions.options = chartOption.riskRadarOption();
  riskRadarEchartsloading.value = false;
});

const emit = defineEmits<{
  (e: 'update:dialogVisible', value: boolean): void;
}>();
const closeDialog = () => {
  emit('update:dialogVisible', false);
};
</script>
  <style scoped lang="scss">
.video-alarm-dialog {
  width: 638px;
  min-height: 610px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  background-color: white;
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
  .form-content {
    height: 420px !important;
    .btn-top {
      display: flex;
      gap: 10px;
      padding: 10px 20px;
      .emergency-order {
        cursor: pointer;
        padding: 5px 10px;
        background: #4f7aff;
        color: #ffffff;
      }
    }

    .content-top {
      width: 100%;
      //   background: #4f7aff;
      height: 300px;
      display: flex;
      justify-content: space-between;
      padding: 0 20px;
      .content-top-left {
        width: 60%;
        .dialog-info {
          margin-top: 15px;
          font-size: 12px;
        }
      }
      .content-top-right {
        width: 40%;
      }
    }
  }
}
</style>
  