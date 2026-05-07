<template>
  <el-container>
    <el-aside :style="asStyle">
      <!-- :width="props.width" -->
      <span class="title" v-if="title !== ''">{{ title }}</span>
      <el-divider v-show="showDiv"/>
      <div class="aside_container" :style="asideStyle">
        <div v-if="props.isAdd">
          <el-button type="primary" size="small" class="add" @click="addHandle">
            <el-icon style="margin-right: 5px"><Plus /></el-icon>
            添加
          </el-button>
          <hr/>
        </div>
        <slot name="aside" :isExpand="isExpand"></slot>
        <div class="close expand" v-show="isShowExpand && isExpand" @click="clickHandle(false)">
          <i class="iconfont icon-you"></i>
        </div>
      </div>
    </el-aside>
    <el-main>
      <div class="main_container">
        <div class="mainTitle">
          <h4 v-if="props.mainTitle !== ''">{{ props.mainTitle }}</h4>
          <slot name="titleBtn"></slot>
        </div>
        <slot name="main"></slot>
        <div class="close collapse" v-show="isShowExpand && !isExpand" @click="clickHandle(true)">
          <i class="iconfont icon-you"></i>
        </div>
      </div>
    </el-main>
  </el-container>
</template>
<script lang="ts">
export default {
  name: 'Layout'
}
</script>
<script setup lang="ts">
import { computed, ref } from 'vue';

const props = defineProps({
  width: {
    type: String,
    default: '320px'
  },
  title: {
    type: String,
    default: ''
  },
  mainTitle: {
    type: String,
    default: ''
  },
  showDiv:{
    type: Boolean,
    default: false
  },
  isAdd: {
    type: Boolean,
    default: false
  },
  asideClass: {
    type: String,
    default: ''
  },
  isShowExpand: { // 是否可收缩
    type: Boolean,
    default: false
  },
  asidePadding: {
    type: String,
    default: '20px'
  }
})
const emits = defineEmits(['addProcess'])

  const asideStyle = computed(() => {
    return {
      height: props.title === '' ? '100%' : 'calc(100% - 47px)'
    }
  })

  const asStyle = computed(() => {
    return {
      width: newWidth.value,
      transition: 'width 0.2s',
      padding: newWidth.value === '320px' ? '20px' : 0
    }
  })

  // 添加树节点
  function addHandle() {
    emits('addProcess');
  }

  let isExpand = ref<boolean>(true);
  let newWidth = computed(() => {
    return isExpand.value ? props.width : '0px'
  });

  /**
   * 左侧树最大化 最小化
   * @param isExp
   */
   function clickHandle(isExp: boolean) {
    isExpand.value = isExp;
  }
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
@import '@/styles/mixin.scss';
.el-container {
  height: calc(100vh - 100px);
  box-shadow: 0px 0px 2px 0px var(--box-shadow-tab);

  .close {
    width: 33px;
    line-height: 26px;
    text-align: center;
    background: var(--el-bg-color-hover);
    position: absolute;
    cursor: pointer;
    bottom: 14px;

    i {
      display: inline-block;
      color: var(--el-color-primary);
      font-size: 12px;
    }
  }

  .el-aside {
    // width: 320px;
    // padding: 20px;
    height: calc(100% - 80px);
    position: relative;
    .el-divider{
      margin: 0px;
      margin-bottom: 10px;
    }
    .title {
      font-size: 16px;
      font-weight: 400;
      letter-spacing: 0.8px;
      display: inline-block;
      margin-bottom: 23px;
    }
    .aside {
      // height: calc(100% - 16px);

    }

    .aside_container {
      .add {
        position: relative;
        width: 100%;
        height: 32px;
        margin-bottom: 15px;
        box-shadow: 0px 3px 6px 1px rgba(0,85,255,0.16);
        opacity: 0.9;
      }
      hr {
        height: 1px;
        background-color: var(--el-bg-color-input) !important;
        color: var(--el-bg-color-input);
        margin-bottom: 15px;
        margin-top: 0;
        opacity: 0.3;
      }
    }

    .expand {
      border-radius: 13px 0px 0px 13px;
      right: 0;
      z-index: 2;

      i {
        transform: rotate(-90deg);
      }
    }
  }

  .el-main {
    background: var(--el-bg-color-input);
    position: relative;

    .main_container {
      width: 100%;
      height: 100%;
      overflow: auto;
      @include scrollBar6;

      .collapse {
        border-radius: 0px 13px 13px 0px;
        left: 0;
        z-index: 2;

        i {
          transform: rotate(90deg);
        }
      }

      .mainTitle {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      h4 {
        margin: 0;
      }
    }
  }
}
</style>
