<template>
  <div class="videoMonitoring">
    <el-dialog v-model="dialogVisible" width="500" title="视频监控" :show-close="false" :close-on-click-modal="false" draggable @close="handleClose">
      <template #header>
        <div class="my-header">
          <span>视频监控</span>
          <el-icon @click="handleClose" color="#fff" style="cursor: pointer"><CloseBold /></el-icon>
        </div>
      </template>
      <div class="body-con">
        <SceneVideo :deviceId="deviceId"></SceneVideo>
      </div>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import SceneVideo from "@/components/MediaComponent/SceneVideo.vue";
import {CloseBold} from "@element-plus/icons-vue";
const props = defineProps({
  info: {
    type: Object,
    default: () => {}
  }
})
const emits = defineEmits(['closeDialog'])

const dialogVisible = ref(true)

const deviceId = ref()
const handleClose = ()=>{
  emits('closeDialog')
}

onMounted(()=>{
  deviceId.value = props.info.id;
})
</script>

<style lang="scss" scoped>
.videoMonitoring{
  display:inline-block;
  background: #fff;
  border:1px solid #ccc;
  position: absolute;
  z-index: 999;
  left:500px;
  top:0;
  border-radius: 4px;

  :deep .el-dialog{
    overflow-x: auto;
    pointer-events: auto;
    position: absolute;
    right:450px;
    bottom:0
  }
  .my-header{
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    color: #fff !important;
    width: 100%;
    background: #4f7aff;
  }
  :deep .el-dialog__header{
    background: #4f7aff;
    padding: 10px !important;
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    color: #fff !important;
  }
  :deep .el-dialog .el-dialog__header .my-header i{
    color: #fff !important;
  }
  :deep .el-overlay {
    pointer-events: none; /* 使蒙版不影响鼠标事件 */
    background-color: transparent;
  }
  .body-con{
    padding: 20px;
  }
}
</style>
