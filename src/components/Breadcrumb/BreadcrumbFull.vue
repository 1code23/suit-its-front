<template>
  <div class="bread">
    <!-- 上级、下级 -->
    <i class="iconfont icon-you upper" @click="upper"></i>
    <i class="iconfont icon-you lower" @click="lower"></i>
    <!-- 刷新 -->
    <i class="iconfont icon-a-lujing20400" @click="refresh"></i>
    <!-- 分割线 -->
    <el-divider direction="vertical" />
    <!-- 面包屑 -->
    <el-breadcrumb :separator-icon="ArrowRight">
      <el-breadcrumb-item v-for="(item, index) in dataList" :key="index" @click="breadcrumbClick(item)">
        {{ item.name }}
      </el-breadcrumb-item>
    </el-breadcrumb>
  </div>
</template>
<script lang="ts">
export default {
  name: 'BreadcrumbFull'
}
</script>
<script setup lang="ts">
import { ArrowRight } from '@element-plus/icons-vue'
import { PropType } from 'vue'

const props = defineProps({
  dataList: {
    type: Array as PropType<any[]>,
    default: () => []
  },
  currentLevel: {
    type: Number,
    default: 1
  }
})
const emits = defineEmits(['refresh', 'upper', 'lower', 'breadcrumbClick'])

  // 刷新
  function refresh() {
    emits('refresh')
  }

  // 上级
  function upper() {
    emits('upper')
  }
  
  // 下级
  function lower() {
    emits('lower')
  }

  // 面包屑点击
  function breadcrumbClick(val: any) {
    emits('breadcrumbClick', val)
  }
</script>
<style lang="scss" scoped>
.bread {
  width: 100%;
  height: 30px;
  background: rgba(26,153,255,0.10);
  border: 1px solid var(--el-color-primary);
  border-radius: var(--el-border-radius-base);
  display: flex;
  align-items: center;
  padding-left: 10px;

  i {
    display: inline-block;
    font-size: 12px;
    cursor: pointer;
  }
  .upper {
    transform: rotate(-90deg);
  }
  .lower {
    transform: rotate(90deg);
  }

  .icon-a-lujing20400 {
    margin: 0 20px 0 15px;
  }

  :deep(.el-breadcrumb) {
    line-height: 30px;

    .el-breadcrumb__item {
      cursor: pointer;

      .el-breadcrumb__inner {
        font-size: 14px;
        font-weight: 400 !important;
        color: var(--el-text-color-disabled);
      }

      i {
        color: var(--el-text-color-disabled);
      }

      &:last-child {
        .el-breadcrumb__inner {
          color: var(--el-color-primary);
        }
      }
    }
  }

  :deep(.el-divider--vertical) {
    border-left: 1px solid var(--el-color-primary);
  }
}
</style>