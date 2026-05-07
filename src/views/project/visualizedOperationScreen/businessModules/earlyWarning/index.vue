<template>
    <div class="early-warning-content">
    <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleClick">
    <el-tab-pane label="拥堵预警" name="congestionWarning"><congestion-warning></congestion-warning></el-tab-pane>
    <el-tab-pane label="风险预警" name="riskWarning"><risk-warning></risk-warning></el-tab-pane>
    <el-tab-pane label="气象预警" name="weatherWarning"><weather-warning></weather-warning></el-tab-pane>
  </el-tabs>
</div>
</template>
<script lang="ts">
export default {
    name: 'earlyWarning'
};
</script>
<script setup lang="ts">
import { ref } from 'vue'
//拥堵预警
import CongestionWarning from './congestionWarning.vue';
//风险预警
import RiskWarning from './riskWarning.vue';
import WeatherWarning from './weatherWarning.vue';

const activeName = ref('congestionWarning')

const handleClick = (tab, event) => {
  console.log(tab, event)
}

</script>
<style scoped lang="scss">
.early-warning-content{
    width: 100%;
    height: 100%;
    padding: 0px 20px;
    padding-top: 20px;
}
</style>