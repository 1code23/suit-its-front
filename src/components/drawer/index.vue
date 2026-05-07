<template>
  <div class="drawer" :style="drawStyle">
    <div :class="maskClass" @click="closeByMask"></div>
    <div :class="mainClass" :style="mainStyle" class="main">
      <div class="drawer-body">
        <slot />
      </div>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'drawer'
}
</script>
<script setup lang="ts">
import { computed, onMounted, getCurrentInstance } from 'vue'

const { proxy }: any = getCurrentInstance();

const props = defineProps({
  // 是否打开
  display: {
    type: Boolean,
    default: false
  },

  // 标题
  title: {
    type: String,
    default: '标题'
  },

  // 是否显示关闭按钮
  closable: {
    type: Boolean,
    default: true
  },

  // 是否显示遮罩
  mask: {
    type: Boolean,
    default: false
  },

  // 是否点击遮罩关闭
  maskClosable: {
    type: Boolean,
    default: true
  },

  // 宽度
  width: {
    type: String,
    default: '320px'
  },

  // 是否在父级元素中打开
  inner: {
    type: Boolean,
    default: false
  },
  position: {
    type: String,
    default: 'right'
  }
})
const emit = defineEmits(['update:display'])

  const drawStyle: any = computed(() => {
    return {
      width: props.display ? props.width : '0',
      height: props.display ? '100%' : '0',
      right: props.position === 'left' ? null : '0',
      opacity: '1',
      // opacity: props.display ? '1' : '0'
      transition: 'width 0.6s'
    }
  })
  const maskClass = computed(() => {
    return {
      'mask-show': props.mask && props.display,
      'mask-hide': !(props.mask && props.display),
      inner: props.inner
    }
  })
  const mainClass = computed(() => {
    return {
      'main-show': props.display,
      'main-hide': !props.display,
      inner: props.inner
    }
  })
  const mainStyle = computed(() => {
    if (props.position === 'left') {
      return {
        width:'100%',
        // left: props.display ? '0' : `-${props.width}`,
        opacity: props.display ? '1' : '0',
        transition: 'opacity 0.6s'
      }
    } else {
      return {
        width: '100%',
        // right: props.display ? '0' : `-${props.width}`,
        opacity: props.display ? '1' : '0',
        transition: 'opacity 0.6s'
      }
    }
  })

  // 初始化
  onMounted(() => {
    if (props.inner) {
      const box = proxy.$el.parentNode
      box.style.position = 'relative'
    }
  })

  function closeByMask() {
    props.maskClosable && emit('update:display', false)
  }

  function closeByButton() {
    emit('update:display', false)
  }
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.drawer {
  position: absolute;
  top: 0;
  /* 遮罩 */
  .mask-show {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10;
    background-color: rgba(0, 0, 0, 0.5);
    opacity: 1;
    // transition: opacity 0.5s;
  }

  .mask-hide {
    // opacity: 0;
    // transition: opacity 0.5s;
  }

  /* 滑块 */
  .main {
    position: fixed;
    top: 0;
    height: 100%;
    background-color: rgba(245, 248, 255, 0.75);
  }

  .main-show {
    opacity: 1;
  }

  .main-hide {
    opacity: 1;
  }

  /* 某个元素内部显示 */
  .inner {
    position: absolute;
    box-shadow: inset 0px 5px 10px -7px var(--box-shadow-tab);
  }

  /* 其它样式 */
  .drawer-head {
    display: flex;
    justify-content: space-between;
    height: 45px;
    line-height: 45px;
    padding: 0 15px;
    font-size: 14px;
    font-weight: bold;
    border-bottom: 1px solid #eee;

    .close-btn {
      display: inline-block;
      cursor: pointer;
      height: 100%;
      padding-left: 20px;
    }
  }

  .drawer-body {
    height: 100%;
    font-size: 14px;
  }
}
</style>
