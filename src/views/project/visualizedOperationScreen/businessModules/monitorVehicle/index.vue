<template>
  <div class="monitor-meteorology">
    <div class="monitor-meteorology-content">
      <el-tabs v-model="activeName" class="demo-tabs" @tab-click="handleChangetab">
    <el-tab-pane label="在途" name="first"><InTransit v-if="activeName=='first'"></InTransit></el-tab-pane>
    <el-tab-pane label="历史" name="second"><History v-if="activeName=='second'"></History></el-tab-pane>
  </el-tabs>
    </div>
  </div>
</template>
<script setup lang="ts">
// import InTransit from './realTimeAlarm.vue'
import InTransit from './components/InTransit.vue'
import History from './components/History.vue'
const form = ref<any>({ roadType: 0, tabPosition: 1, tabPositionBottom: 1 });
const radioList = ref([
  { value: 1, comp:InTransit,label:'在途'},
  { value: 2, comp: History,label:'历史' },

]);
const activeName = ref('first')
//组件显示
// const comId = ref(realTimeAlarm)
//组件切换回调
const handleChangetab = (item,event) => {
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
