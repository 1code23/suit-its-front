<template>
  <section class="app-main">
    <Breadcrumb v-if="hasBreadcrumb" id="breadcrumb-container" class="breadcrumb-container" />
    <router-view v-slot="{ Component, route }">
      <transition name="fade-slide" mode="out-in" :appear="true">
        <keep-alive :include="cachedViews">
          <div>
            <component :is="Component" :key="route.fullPath" />
          </div>
        </keep-alive>
      </transition>
    </router-view>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import useStore from '@/store';
const props = defineProps({
  hasBreadcrumb: {
    type: Boolean,
    default: true
  }
})
const { tagsView } = useStore();

const cachedViews = computed(() => tagsView.cachedViews);
</script>

<style lang="scss" scoped>
.app-main {
  /* 50= navbar  50  */
  /* 70= navbar  70  */
  min-height: calc(100vh - 50px);
  width: 100%;
  // position: relative;
  // top: 70px;
  overflow: hidden;
  background: linear-gradient(180deg,#f2f4f5, #ebeef5);
}

.fixed-header + .app-main {
  padding-top: 70px;
}

.hasTagsView {
  .app-main {
    /* 84 = navbar + tags-view = 50 + 34 */
    /* 70 = navbar = 70 */
    min-height: calc(100vh - 50px);
  }

  .fixed-header + .app-main {
    padding-top: 50px;
  }
}
</style>

<style lang="scss">
// fix css style bug in open el-dialog
.el-popup-parent--hidden {
  .fixed-header {
    padding-right: 15px;
  }
}
</style>
