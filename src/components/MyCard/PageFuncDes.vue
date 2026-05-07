<template>
  <!-- 页面功能说明 -->
  <div class="pageFuncDes-container" v-show="show">
    <el-row>
      <el-col :span="1" class="name">
        <div>功能说明</div>
      </el-col>
      <el-col :span="23" class="contentDiv">
        <div class="content">{{ content }}</div>
        <div class="close">
          <i class="iconfont icon-close1" @click="close(true)"></i>
          <div class="tips" @click="close(false)">不再显示</div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>
<script lang="ts">
export default {
  name: 'PageFuncDescript'
}
</script>
<script setup lang="ts">
import { onBeforeMount, ref } from 'vue';
import { localStorage } from '@/utils/storage';

const props = defineProps({
  content: {
    type: String,
    default: '页面功能说明页面功能说明页面功能说明页面功能说明页面功能说明页面功能页面功能说明页面功能说明页面功能说明页面功能说明页面功能说明说明页面功能说明页面功能说明页面功能说明页面功能说明页面功能说明页面功能说明页面功能说明页面功能说明页面功能说明'
  },
  pageKey: {
    type: String,
    default: ''
  },
  isVisible: {
    type: Boolean,
    default: true
  }
})
const emits = defineEmits(['update:isVisible'])

  let show = ref<boolean>(true);
  onBeforeMount(() => {
    // 判断localStorage中是否存有当前页面的功能说明是否要显示的值
    const isShow = localStorage.get(props.pageKey)
    if(isShow === null || isShow === undefined) {
      show.value = true
    } else {
      show.value = isShow
    }
    emits('update:isVisible', show.value)
  })

  // 关闭功能说明的框
  function close(isNoShowAgain: boolean) {
    show.value = false;
    localStorage.set(props.pageKey, isNoShowAgain)
    emits('update:isVisible', show.value)
  }
</script>
<style scoped lang="scss">
// @use '@/styles/variables.module.scss' as *;
.pageFuncDes-container {
  width: 100%;
  padding: 15px 20px;

  .el-row { 
    border: 1px solid var(--el-color-primary);
    border-radius: 4px;

    .el-col {
      padding: 10px;
      text-align: center;
    }

    .name {
      color: #FFFFFF;
      background: var(--el-color-primary-light-3);
    }

    .contentDiv {
      display: flex;
      justify-content: space-between;
      padding-top: 0;
      padding-right: 0;

      .content {
        color: var(--el-color-primary);
        text-align: left;
        padding-top: 10px;
        padding-right: 10px;
      }

      .close {
        width: 35px;
        height: 25px;
        line-height: 23px;
        color: #FFFFFF;
        border-radius: 4px;
        background: var(--el-color-primary);
        text-align: center;
        cursor: pointer;
        position: relative;

        &:hover {
          .tips { 
            display: block;
          }
        }

        i {
          font-size: 14px;
        }

        .tips {
          display: none;
          color: var(--el-text-color-primary);
          padding: 3px 5px;
          position: absolute;
          width: 80px;
          left: -20px;
          top: 25px;
          cursor: pointer;
          background: #FFFFFF;
          font-size: 14px;
          box-shadow: 0px 3px 6px 0px var(--box-shadow-primary);

          &:hover {
            display: block;
          }
        }
      }
    }
  }
}
</style>