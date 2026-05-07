<template>
  <MyCard class="app-container">
    <div class="title-content">
      <div class="title">算法中心</div>
      <div @click="currentIndexNav = 0" :class="[currentIndexNav === 0 ? 'active' : '']" class="nav-item">预测算法</div>
      <div @click="currentIndexNav = 1" :class="[currentIndexNav === 1 ? 'active' : '']" class="nav-item">智能诱导发布算法</div>
    </div>

    <PredictionAlgorithm v-if="currentIndexNav === 0" />
    <PublishingAlgorithm v-if="currentIndexNav === 1" />
  </MyCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import PredictionAlgorithm from './components/PredictionAlgorithm.vue'
import PublishingAlgorithm from './components/PublishingAlgorithm.vue'

const currentIndexNav = ref<any>(0)

</script>

<style scoped lang="scss">
:deep(.el-card__body) {
  padding: 0!important;
  .el-tabs .el-tabs__header .el-tabs__nav-wrap .el-tabs__item {
    width: initial;
    padding-left: 20px;
    padding-right: 20px;
    margin-right: initial;
  }
  .title-content {
    height: 49px;
    display: flex;
    align-items: center;
    line-height: 49px;
    border-bottom: 1px solid #d9d9d9;
    .title {
      margin: 0 30px 0 20px;
      font-size: 14px;
      font-weight: 700;
      color: #262626;
    }
    .nav-item {
      margin: 0 30px 0 20px;
      font-size: 14px;
      font-weight: 400;
      color: #8c8c8c;
      cursor: pointer;
      &.active {
        cursor: initial;
        color: #4f7aff;
        position: relative;
        &::after {
          content: "";
          position: absolute;
          bottom: 12px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #4f7aff;
        }
      }
    }
  }
}
</style>
