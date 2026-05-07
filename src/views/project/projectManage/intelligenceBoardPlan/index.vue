<template>
  <MyCard class="app-container">
      <div class="title-content">
        <div class="title">机电管控策略</div>
        <div @click="currentIndexNav = 0" :class="[currentIndexNav === 0 ? 'active' : '']" class="nav-item">常规管控</div>
        <div @click="currentIndexNav = 1" :class="[currentIndexNav === 1 ? 'active' : '']" class="nav-item">事件管控</div>
      </div>
      <div class="title-content" v-if="currentIndexNav === 1">
        <div @click="currentTwoIndexNav = 0" :class="[currentTwoIndexNav === 0 ? 'active' : '']" class="nav-item">单类设备策略</div>
        <div @click="currentTwoIndexNav = 1" :class="[currentTwoIndexNav === 1 ? 'active' : '']" class="nav-item">多类设备组合包</div>
        </div>
      <SingleClass v-if="currentTwoIndexNav === 0&&currentIndexNav===1" />
      <MoreClass v-if="currentTwoIndexNav === 1&&currentIndexNav===1" />
      <routineControl v-if="currentIndexNav===0"></routineControl>
  </MyCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import SingleClass from './components/SingleClass.vue'
import MoreClass from './components/MoreClass.vue'
import routineControl from './components/routineControl.vue'
const currentIndexNav = ref<any>(0)
const currentTwoIndexNav= ref<any>(0)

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
// 滚动
 :deep(.el-card__body){
    &>div:nth-child(3) {
      // height: calc(100% - 110px) !important;
      height: 100% !important;
      .el-table {
        height: 100%;
      }
      .treeTable {
        height: calc(100% + 60px);
      }
    }
  }
</style>
