
<template>
  <el-icon class="collapse-icon" @click="changeCollapse">
    <component :is="app.sidebar.opened ? 'expand' : 'fold'"></component>
  </el-icon>
</template>

<script setup lang="ts">
import useStore from '@/store';
const {app} = useStore()
const changeCollapse = () => app.toggleSidebar()
</script>

<style scoped lang="scss">
.collapse-icon {
  margin-right: 20px;
  font-size: 22px;
  color:#fff;
  cursor: pointer;
  position:absolute;
  right:-8px;
  margin-top:14px;
  z-index:999;
}
</style>
