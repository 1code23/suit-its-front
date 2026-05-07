<template>
  <div v-if="visible" class="congestion-warning-component">
    <div class="my-header">
      <div class="my-header-content">
        <el-icon style="padding-top: 3px;"><Tickets /></el-icon>
        <span class="dialog-title">交通态势报警</span>
        <el-tag
          class="my-header-content-title"
          :type="getTagType(clickItem.warningLevel)"
        >{{ clickItem.warningLevel }}</el-tag>
      </div>

      <el-icon @click="closeWarning" class="el-icon--left">
        <CircleCloseFilled />
      </el-icon>
    </div>

    <p class="dialog-info" style="font-weight: bold;">基础信息</p>
    <p class="dialog-info">拥堵路段: 大旺东隧道1#</p>
    <p class="dialog-info">预警等级: {{ clickItem.warningLevel }}</p>
    <p class="dialog-info">预警开始时间: 2024-12-14</p>
    <p class="dialog-info">预警结束时间: 2024-12-14</p> <!-- 修正日期格式 -->
    <div style="width: 100%">
      <Echarts
        style="width: 450px"
        v-if="visible"
        :full-options="echartsOptions"
        :loading="loadingEcharts"
      />
    </div>
    <div>
      <div class="emergency-option">
        <span>预警处置</span>
        <div class="emergency-order">派发巡视工单</div>
        <a style="text-decoration: underline; color: #4f7aff">应急巡视工单</a>
        <div class="emergency-order">信息发布</div>
      </div>
    </div>
    <div class="dialog-footer">
      <el-button @click="closeWarning">误报关闭</el-button>
      <el-button type="primary" @click="closeWarning">
        无需处理
      </el-button>
      <el-button @click="closeWarning"> 取消 </el-button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';
import { ElIcon, ElTag, ElButton } from 'element-plus';
import { Tickets, CircleCloseFilled } from '@element-plus/icons-vue';
import Echarts from './components/echarts.vue';

const props = defineProps({
  clickItem: {
    type: Object,
    required: true
  },
  echartsOptions: {
    type: Object,
    required: true
  },
  loadingEcharts: {
    type: Boolean,
    required: true
  },
  visible: {
    type: Boolean,
    required: true
  }
});

const emit = defineEmits(['update:visible']);

const getTagType = (warningLevel) => {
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

const closeWarning = () => {
  emit('update:visible', false);
};
</script>

<style scoped>
.congestion-warning-component {
  border: 1px solid #ebeef5;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  width: 500px;
  margin: 20px auto; /* 使组件居中显示 */
  background-color: #fff;
}

.my-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.my-header-content {
  display: flex;
  align-items: center;
}

.dialog-title {
  margin-left: 10px;
}

.dialog-info {
  margin: 10px 0;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
}
</style>
