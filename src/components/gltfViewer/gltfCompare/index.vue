<template>
  <el-dialog :title="title" draggable :modelValue="visible" @update:modelValue="updateShow" @close="close" class="gltf-compare el-dialog_two">
      <template #header>
        <div class="my-header">
          <h4>{{ title }}</h4>
        </div>
      </template>
      <div class="viewer-container">
        <div class="viewer-item">
          <p>原始效果</p>
          <div class="gltf-viewer">
            <GltfViewer :url="oldUrl"></GltfViewer>
          </div>
        </div>
        <div class="viewer-item">
          <p>最新参数效果</p>
          <div class="gltf-viewer">
            <GltfViewer :url="url"></GltfViewer>
          </div>
        </div>
      </div>
    </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'gltfCompare'
}
</script>
<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: '查看减面效果'
  },
  oldUrl: {
    type: String,
    default: ''
  },
  url: {
    type: String,
    default: ''
  },
  visible: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['close','update:visible'])

onMounted(() => {
  
  })
function updateShow(val: boolean) {
  emit('update:visible', val)
}
function close() { 
  emit('close', false)
}

  onUnmounted(() => {
  })

</script>
<style rel="stylesheet/scss" lang="scss" scoped>
.gltf-compare {
  .viewer-container {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    justify-content:space-between;
    margin-bottom: 30px;
    .viewer-item {
      p {
        margin-bottom: 14px;
      }
      .gltf-viewer {
        width: 440px;;
        height: 440px;
        position: relative;
      }
    }
  }
}
</style>