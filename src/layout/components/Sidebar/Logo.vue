<template>
  <div class="sidebar-logo-container" :class="{ collapse: collapse }" @click="goBack">
    <transition name="sidebarLogoFade">
      <div
        v-if="collapse"
        key="collapse"
        class="sidebar-logo-link"
      >
        <img v-if="logo" :src="logo" class="sidebar-logo" />
        <div v-else class="sidebar-com">
          <h1 class="sidebar-title">上海城建信息</h1>
          <h2>Shanghai Urban-construction Information</h2>
        </div>
      </div>
      <div v-else key="expand" class="sidebar-logo-link">
        <img v-if="logo" :src="logo" class="sidebar-logo" />
        <!-- <h1 class="sidebar-title">suit-admin</h1> -->
        <div class="sidebar-com">
          <h1 class="sidebar-title">上海城建信息</h1>
          <h2>Shanghai Urban-construction Information</h2>
        </div>
      </div>
    </transition>
  </div>
</template>

<script lang="ts">
export default {
  name: 'Logo'
}
</script>
<script setup lang="ts">
import { reactive, toRefs } from 'vue';
import {sessionStorage} from "@/utils/storage";
import router, {resetRouter} from "@/router";
import useStore from '@/store';

const { app } = useStore();

const props = defineProps({
  collapse: {
    type: Boolean,
    required: true
  }
});

const state = reactive({
  isCollapse: props.collapse,
  logo: new URL(`../../../assets/logo.png`, import.meta.url).href
});

const { logo } = toRefs(state);
function goBack() {
  sessionStorage.remove('project');
  app.setProjectId(undefined);
  // 清空路由
  resetRouter()
  router.push({path: '/'})
}
</script>

<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.sidebarLogoFade-enter-active {
  transition: opacity 1.5s;
}

.sidebarLogoFade-enter,
.sidebarLogoFade-leave-to {
  opacity: 0;
}

.sidebar-logo-container {
  position: relative;
  width: 100%;
  height: 70px;
  line-height: 70px;
  background: var(--el-bg-color-dark);
  box-shadow: 2px 0px 6px 1px var(--box-shadow-primary);
  text-align: center;
  overflow: hidden;

  & .sidebar-logo-link {
    height: 100%;
    width: 100%;

    & .sidebar-logo {
      width: 28px;
      height: 28px;
      vertical-align: middle;
    }
    & .sidebar-com {
      position: relative;
      height: 40px;
      display: inline-block;
      & .sidebar-title {
      margin: 0;
      width: 144px;
      height: 16px;
      font-size: 16px;
      font-weight: 700;
      color: var(--el-text-color-base);
      line-height: 22px;
      vertical-align: middle;
      margin-left: 5px;
    }
    h2 {
      position: absolute;
      top: -18px;
      right: -62px;
      font-size: 12px;
      transform: scale(0.6);
      white-space:nowrap;
      font-weight: Regular;
      color: var(--el-text-color-base);
    }
    }
    
  }

  &.collapse {
    .sidebar-logo {
      margin-right: 0px;
    }
  }
}
</style>
