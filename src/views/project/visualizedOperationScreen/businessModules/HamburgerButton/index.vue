<template>

  <Hamburger
    :class="['sidebar-toggle', position]"
    :is-active="sidebarState"
    :color="getToggleColor(sidebarState)"
    @toggle-click="toggleSidebar"
  />
</template>
<script setup lang="ts">
const props = defineProps({
  sidebarState: {
    type: Boolean,
    default: true,
    required: true
  },
  position: {
    type: String,
    default: 'left',
    required: true
  }
});
// 切换侧边栏状态
const emit = defineEmits(['toggleSidebar']);
const toggleSidebar = () => {
  emit('toggleSidebar');
};
// 获取切换按钮颜色
const getToggleColor = (isActive: boolean) => {
  return isActive ? '#606266' : '#49b1f5';
};
</script>

<style scoped lang="scss">
// 折叠按钮样式
.sidebar-toggle {
  position: absolute;
  top: 13px;
  cursor: pointer;
  z-index: 2;
  padding: 0 !important;
  background: #fff;
  width: 30px;
  height: 36px;
  text-align: center;
  line-height: 2;
  transition: all 0.3s ease;
  &:hover {
    background: #4f7aff;
  }
  &.left {
    right: -30px;
    border-radius: 0px 8px 8px 0px;
  }

  &.right {
    left: -30px;
    border-radius: 8px 0px 0px 8px;
  }
}
</style>
