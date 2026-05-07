<script setup lang="ts">
import {getCurrentInstance, h, reactive, ref, toRefs} from "vue";
import Evaluation from './evaluation.vue';
import MonitorReport from "./monitorReport.vue";

const state = reactive({
  activeName: '量化指标评价'
})

const {
  activeName
} = toRefs(state)

</script>

<template>
  <div class="app-container">
    <MyCard title="">
      <el-tabs v-model="activeName" class="tabs-header">
          <el-tab-pane label="量化指标评价" name="量化指标评价"></el-tab-pane>
          <el-tab-pane label="监测报告" name="监测报告"></el-tab-pane>
      </el-tabs>

      <template v-if="activeName === '量化指标评价'">
        <Evaluation />
      </template>
      <template v-else-if="activeName === '监测报告'">
        <MonitorReport />
      </template>
    </MyCard>
  </div>
</template>

<style scoped lang="scss">
.app-container{
  :deep(.el-card__body .tabs-header .el-tabs__item) {
      width: auto !important;
      color: #262626;
      font-size: 14px;
  }
  :deep(.indexEvaluationSearch) {
    .btn span:before {
      background: none!important;
      display: none;
      position: absolute;
      top: 0;
      left: 0;
      width: 0;
      height: 0;
    }
    .searchBarItem {
      display: flex;
      align-items: center;
      &:nth-child(2) {
        margin-left:10px;
      }
    }
    .flex .searchBarItem{
      font-size: 12px !important;
      margin-right: 10px !important;
      >label{
        display:flex;
        align-items: center;
        font-size: 14px!important;
        font-weight:100 !important;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      }
      input{
        font-size: 12px !important;
      }
      span{
        font-size: 12px !important;
      }
    }
  }

  #blue-btn {
    background-color: #4f7aff!important;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  }

  label {
    align-items: center!important;
  }
}
</style>
