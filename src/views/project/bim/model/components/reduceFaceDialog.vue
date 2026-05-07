<template>
  <!-- 编码详情 -->
  <el-dialog :title="'减面'" v-model="visible" draggable :close-on-click-modal="false" @close="close">
    <template #header>
      <div class="my-header">
        <i class="icon iconfont icon-jian-mianxing"></i>
        <h4>减面</h4>
      </div>
    </template>
    <div class="status">
      <span class="label">操作：</span>
      <el-button type="primary" size="large" @click="reduceBySceneHandle" :disabled = '!!Number(status === 2)'>减面</el-button>
    </div>

    <div class="status">
      <span class="label">状态：</span>
      <el-tag :type="statusType[status.toString()]" size="large">
        {{ ReductionStatus[status.toString()] }}
      </el-tag>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'CodeDetailDialog'
}
</script>
<script setup lang="ts">
import { getSceneReduceStatus, reduceByScene } from '@/api/system/bimFolder';
import {computed, getCurrentInstance, onBeforeUnmount, ref, watch} from 'vue';
const { proxy }:any = getCurrentInstance();

const props = defineProps({
  dialogVisible: {
    type: Boolean,
    default: false
  },
  sceneId: {
    type: Number,
    default: 0
  }
})
const emits = defineEmits(['update:dialogVisible'])

  const visible = computed(() => {
    return props.dialogVisible
  })

watch(
  visible,
  async value => {
    if(value) {
      updateStatus()
    }
  },
  {
    // 初始化立即执行
    immediate: true
  }
);

  function close(){
    emits("update:dialogVisible", false);
  }

  const ReductionStatus = {
    '0': '未减面',
    '1': '已减面',
    '-1': '减面失败',
    '2': '减面中'
  }

  const statusType = {
    '0': 'warning',
    '1': 'success',
    '-1': 'error',
    '2': ''
  }

  // 获取减面状态
  let status = ref<number>(0)
  async function getReduceStatus() {
    const res: any = await getSceneReduceStatus(props.sceneId)
    if(res) {
      status.value = res.reduceStatus
    }
  }

  // 执行减面动作
  let interVal = null as any;
  async function reduceBySceneHandle(){
    await reduceByScene(props.sceneId, true)
    updateStatus()
  }

  async function updateStatus() {
    await getReduceStatus();
    // if(status.value === 2) {
    //   interVal = setInterval(() => {
    //     if(status.value === 2) {
    //       getReduceStatus();
    //     } else {
    //       if(interVal) clearInterval(interVal)
    //       interVal = null;
    //     }
    //   }, 10000)
    // }
  }

  onBeforeUnmount(() => {
    if(interVal) clearInterval(interVal)
  })


</script>
<style lang="scss" scoped>
.status {
  line-height: 60px;
  font-size: 18px;

  .label {
    color: var(--el-text-color-primary);
  }

  .el-tag {
    font-size: 18px;
  }

}
</style>
