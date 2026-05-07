<template>
  <div id="ogl-viewer" ref="container">
      <div class="dropzone"></div>
      <div class="spinner"></div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'gltfViewer'
}
</script>
<script setup lang="ts">
import { onMounted, reactive, toRefs, watch, onBeforeUnmount, onUnmounted, ref, nextTick, onBeforeMount } from 'vue'

const props = defineProps({
  url: {
    type: String,
    default: ''
  }
})

const state = reactive({
  viewer: {} as any
})

const {
  viewer,
} = toRefs(state)

const container = ref()

function loadOgl(url: string) {
  viewer.value.view(`${url}?${new Date().getTime()}`, '', new Map(), 'ogl')
}
onBeforeMount(() => {
  
})

onMounted(() => {
  // console.log(container.value)
  // console.log(new (window as any).ViewerApp(container.value, (window as any).location))
  viewer.value = new (window as any).ViewerApp(container.value, (window as any).location)
  })

  // 监听改变
  watch(
    () => props.url,
    (newVal) => {
      nextTick(() => {
      if (viewer.value && newVal) {
        loadOgl(newVal)
      }
    })
    },
    {
      deep: true,
      immediate: true
    }
  )

  onUnmounted(() => {
  })

  onBeforeUnmount(() => {
    viewer.value = null
  })

</script>
<style rel="stylesheet/scss" lang="scss" scoped>
#ogl-viewer {
    width: 100%;
    height: 100%;
    position: relative;
    
    .dropzone {
        width: 100%;
        height: 100%;
        display: flex;
        flex-grow: 1;
        flex-direction: column;
        justify-content: center;
        align-items: center;
    }

:deep(.dropzone) {
    .viewer {
        width: 100%;
        height: 100%;
        flex-grow: 1;
        flex-shrink: 1;
        position: absolute;
        top: 0;
        overflow: hidden;
        canvas {
            width: 100%;
            height: 100%;
        }
    }

    .gui-wrap {
        position: absolute;
        top: 0;
        right: 0;
    }

    .dg li.gui-stats:not(.folder) {
        height: auto;
    }
}
    
    /******************************************************************************
    * CSS Spinner
    *
    * http://tobiasahlin.com/spinkit/
    */

    .spinner {
        width: 40px;
        height: 40px;
        position: absolute;
        left: 50%;
        top: 50%;
        margin: -20px;

        background-color: var(--el-bg-color-dark);

        border-radius: var(--el-border-radius-circle);
        -webkit-animation: sk-scaleout 1.0s infinite ease-in-out;
        animation: sk-scaleout 1.0s infinite ease-in-out;
    }

    @-webkit-keyframes sk-scaleout {
        0% { -webkit-transform: scale(0) }
        100% {
            -webkit-transform: scale(1.0);
            opacity: 0;
        }
    }

    @keyframes sk-scaleout {
        0% {
            -webkit-transform: scale(0);
            transform: scale(0);
        } 100% {
            -webkit-transform: scale(1.0);
            transform: scale(1.0);
            opacity: 0;
        }
    }
}
</style>