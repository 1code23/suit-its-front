<template>
  <!-- 拥堵预警传送门 -->
  <div>
    <congestion-forecast :activeName='activeName' v-if="activeName != 'weatherWarning'"
      :predictionTimes="predictionTimes" @timeTagClick='timeTagClick'></congestion-forecast>
    <div class="early-warning-content">
      <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
        <el-tab-pane label="拥堵预警" name="congestionWarning"><congestion-warning ref="warningComponent"
            v-if="activeName == 'congestionWarning'"></congestion-warning></el-tab-pane>
        <el-tab-pane label="风险预警" name="riskWarning"><risk-warning ref="warningComponent"
            v-if="activeName == 'riskWarning'"></risk-warning></el-tab-pane>
        <el-tab-pane label="气象预警" name="weatherWarning"><weather-warning v-if="activeName == 'weatherWarning'">
          </weather-warning></el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'earlyWarning'
};
</script>
<script setup lang="ts">
import { ref } from 'vue';
//拥堵预警
import CongestionWarning from './congestionWarning.vue';
//风险预警
import RiskWarning from './riskWarning.vue';
import WeatherWarning from './weatherWarning.vue';
import CongestionForecast from './components/congestionForecast.vue';
const activeName = ref('congestionWarning');
// 预测时间数组
const predictionTimes = ref([
  { title: '当前', color: '#6bdcee', code: 1 },
  { title: '5分钟后', color: '#48d469', code: 2 },
  { title: '10分钟后', color: '#58a5f2', code: 3 },
  { title: '15分钟后', color: '#e9e320', code: 4 },
  { title: '20分钟后', color: '#f2cb5f', code: 5 },
  { title: '25分钟后', color: '#e37520', code: 6 },
  { title: '30分钟后', color: '#b71414', code: 7 }
]);
const handleClick = (tab, event) => {
  console.log(tab, event);
};
const warningComponent = ref(null)
const timeTagClick = (time) => {
  // console.log(time,'预测时间切换了');
  warningComponent.value ? warningComponent.value.getLineData(time.code) : ''
}
</script>
<style scoped lang="scss">
.early-warning-content {
  width: 100%;
  height: 100%;
  padding: 0px 20px;
  padding-top: 4px;
}

:deep(.el-tabs__item.is-active) {
  color: #4f7aff;
}

/* 修改选中选项卡下方的下划线颜色和样式  */
:deep(.el-tabs__active-bar) {
  background-color: #4f7aff;
  height: 4px;
  margin-bottom: 3px;
}

:deep(.el-tabs__nav-wrap::after) {
  background-color: #bfbfbf;
  height: 2px;
}
</style>