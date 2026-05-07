<template>
  <div :class="classObj" class="app-wrapper">
    <div
      v-if="device === 'mobile' && sidebar.opened"
      class="drawer-bg"
      @click="handleClickOutside"
    />
    <Sidebar v-if="!KSHCKP_ZHGSDP.includes(currentPath)" :class="[projectStatus?'sidebar-container-project':'sidebar-container']" />
    <navbar v-if="!ZHGSDP.includes(currentPath)" :has-sidebar="!KSHCKP_ZHGSDP.includes(currentPath)" :class="[projectStatus?'navbar-project':'']" />

    <div :class="[ !KSHCKP_ZHGSDP.includes(currentPath)?'main-container':'main-container-nosidebar', needTagsView ? 'hasTagsView':'',currentPath.includes('visualizedOperationScreen2')?'visualizedOperationScreen2Style':'']">

    <app-main :has-breadcrumb="!KSHCKP_ZHGSDP.includes(currentPath)" class="app-main" />

    </div>
  </div>
</template>

<script setup lang="ts">
import {computed, ref, watch, watchEffect} from 'vue';
import { useWindowSize } from '@vueuse/core';
import { AppMain, Navbar, KSHCKP_ZHGSDP, ZHGSDP } from './components/index';
import Sidebar from './components/Sidebar/index.vue';

import useStore from '@/store';
import {useRoute} from "vue-router";

const { width } = useWindowSize();
const WIDTH = 992;

const { app, setting } = useStore();

const sidebar = computed(() => app.sidebar);
const device = computed(() => app.device);
const needTagsView = computed(() => setting.tagsView);
const fixedHeader = computed(() => setting.fixedHeader);
const showSettings = computed(() => setting.showSettings);
const projectStatus = computed(() => app.projectStatus);

const classObj = computed(() => ({
  hideSidebar: !sidebar.value.opened,
  openSidebar: sidebar.value.opened,
  withoutAnimation: sidebar.value.withoutAnimation,
  mobile: device.value === 'mobile'
}));
const route = useRoute();
const currentPath = ref(route.path);

// 监听路由变化
watch(route, (newRoute) => {
  currentPath.value = newRoute.path; // 更新当前路径
});

watchEffect(() => {
  if (width.value < WIDTH) {
    app.toggleDevice('mobile');
    app.closeSideBar(true);
  } else {
    app.toggleDevice('desktop');
  }
});

function handleClickOutside() {
  app.closeSideBar(false);
}
</script>

<style lang="scss" scoped>
@import '@/styles/mixin.scss';
// @use '@/styles/variables.module.scss' as *;

.app-wrapper {
  @include clearfix;
  position: relative;
  height: 100%;
  width: 100%;

  &.mobile.openSidebar {
    position: fixed;
    top: 0;
  }
}

.drawer-bg {
  background: var(--el-color-black);
  opacity: 0.3;
  width: 100%;
  top: 0;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100% - #{var(--sideBarWidth)});
  transition: width 0.28s;
}

.hideSidebar .fixed-header {
  width: calc(100% - 54px);
}

.mobile .fixed-header {
  width: 100%;
}

.navbar-project{
  background: linear-gradient(90deg,#0f3d8b 11%, #0c3881) !important;
}
.visualizedOperationScreen2Style{
  overflow: hidden;
}
</style>
