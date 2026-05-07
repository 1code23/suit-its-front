<template>
  <div :class="{ 'has-logo': showLogo }">
    <!-- <logo v-if="showLogo" :collapse="isCollapse" /> -->
    <!-- <div class="slider-top" style='height:50px'>
      <CollapseIcon/>
    </div> -->
    
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :background-color="variables.menuBg"
        :text-color="variables.menuText"
        :active-text-color="variables.menuActiveText"
        :unique-opened="false"
        :collapse-transition="false"
        mode="vertical"
      >
        <sidebar-item
          v-for="route in routes"
          :item="route"
          :key="route.path"
          :base-path="route.path" :isShowIcon="true"
          :is-collapse="isCollapse"
        />
      </el-menu>    
    </el-scrollbar>
    <div class="el-menubg"></div>
    <div class="tab" @click="toggleSideBar">
      <i class="icon iconfont icon-a-zu19141"></i>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'SideBar'
}
</script>
<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import CollapseIcon from '@/components/Layout/CollapseIcon.vue'
import SidebarItem from './SidebarItem.vue';
import Logo from './Logo.vue';
import variables from '@/styles/variables.module.scss';
import useStore from '@/store';

const { permission, setting, app } = useStore();

const route = useRoute();
const routes = computed(() => permission.routes);
const showLogo = computed(() => setting.sidebarLogo);
const isCollapse = computed(() => !app.sidebar.opened);

const activeMenu = computed(() => {
  const { meta, path } = route;
  // if set path, the sidebar will highlight the path you set
  if (meta.activeMenu) {
    return meta.activeMenu as string;
  }
  return path;
});

function toggleSideBar() {
  app.toggleSidebar();
}
</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.tab {
  position: absolute;
  top: calc(50% - 8px);
  width: 10px;
  right: -6px;
  z-index: 1000;
  cursor: pointer;
  color: var(--el-color-primary);
}
:deep(.nest-menu .el-menu-item) {
  // .svg-icon {
  //   display: none;
  // }
  // padding-left: 65px !important;
}
</style>
