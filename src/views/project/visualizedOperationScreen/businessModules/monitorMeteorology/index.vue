<template>
  <div class="monitor-meteorology">
    <!-- <HeaderCom title="气象环境" /> -->
    <div class="monitor-meteorology-content">
      <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleChangetab">
    <el-tab-pane label="实时监测" name="first"><realTimeAlarm v-if="activeName=='first'"></realTimeAlarm></el-tab-pane>
    <el-tab-pane label="气象预警" name="second"><weatherWarning v-if="activeName=='second'"></weatherWarning></el-tab-pane>
  </el-tabs>
    </div>
  </div>
</template>
<script setup lang="ts">
import HeaderCom from '../../components/HeaderCom.vue';
import realTimeAlarm from './realTimeAlarm.vue'
import weatherWarning from '@/views/project/visualizedOperationScreen/businessModules/operationAlert/weatherWarning.vue'; // 气象预警
const form = ref<any>({ roadType: 0, tabPosition: 1, tabPositionBottom: 1 });
const radioList = ref([
  { value: 1, comp:realTimeAlarm,label:'实时监测'},
  { value: 2, comp: weatherWarning,label:'气象预警' },

]);
const activeName = ref('first')
//组件显示
// const comId = ref(realTimeAlarm)
//组件切换回调
const handleChangetab = (item,event) => {
  console.log(item,'气象预警')
  console.log(event,'气象预警')
  
    // comId.value=item.comp
};
</script>
<style scoped lang="scss">
.monitor-meteorology {
  width: 100%;
  height: 100%;
  .monitor-meteorology-content {
    padding: 0px 20px;
    padding-top: 4px;
    .tab-radio-top {
      margin-bottom: 10px;
      display: flex;
      justify-content: start;
    }
  }
  :deep(.el-radio-button__inner) {
    padding: 5px 10px;
    font-size: 12px;

  }
:deep(.el-tabs__item.is-active){
color:#4f7aff
}
/* 修改选中选项卡下方的下划线颜色和样式  */
:deep(.el-tabs__active-bar) {
  background-color: #4f7aff; 
  height: 4px; 
  margin-bottom: 3px;
}
}
:deep(.el-tabs__nav-wrap::after) {
  background-color:#bfbfbf;
  height: 2px;
}
</style>
