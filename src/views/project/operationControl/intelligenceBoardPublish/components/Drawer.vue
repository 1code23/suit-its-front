<template>
  <div class="drawer">
    <div v-if="!drawer" @click="changeDrawerState(true)" class="float-btn">
      <span>展</span>
      <span>开</span>
      <svg t="1733818814505" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4257" width="14" height="14"><path d="M326.714 950.611l415.897-415.897c6.271-6.271 9.399-14.495 9.386-22.714 0.013-8.219-3.115-16.443-9.386-22.714L326.714 73.389c-12.516-12.516-32.809-12.516-45.325 0-5.712 5.712-8.808 13.044-9.307 20.516-0.048 0.67-0.082 1.36-0.082 2.095v832c0 0.735 0.034 1.425 0.083 2.095 0.499 7.473 3.595 14.804 9.307 20.516 12.515 12.516 32.808 12.516 45.324 0z" p-id="4258" fill="#8e8e8e"></path></svg>
    </div>
  </div>
  <el-drawer size="560" class="drawer-dialog" v-model="drawer" direction="rtl" :before-close="handleClose" :with-header="false" :close-on-click-modal="false" :append-to-body="false">
    <div @click="changeDrawerState(false)" class="float-btn show">
      <span>收</span>
      <span>起</span>
      <svg t="1733818814505" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4257" width="14" height="14"><path d="M326.714 950.611l415.897-415.897c6.271-6.271 9.399-14.495 9.386-22.714 0.013-8.219-3.115-16.443-9.386-22.714L326.714 73.389c-12.516-12.516-32.809-12.516-45.325 0-5.712 5.712-8.808 13.044-9.307 20.516-0.048 0.67-0.082 1.36-0.082 2.095v832c0 0.735 0.034 1.425 0.083 2.095 0.499 7.473 3.595 14.804 9.307 20.516 12.515 12.516 32.808 12.516 45.324 0z" p-id="4258" fill="#8e8e8e"></path></svg>
    </div>
    <div class="topTitle">
      <div style=" flex-grow: 1;display: flex;align-items: center;justify-content: center;padding-left:120px">发布队列</div>
      <el-button style="width: 120px;" @click="goRecord" type="primary">任务发布记录</el-button>
    </div>
    <PublishQueue ref="publishQueueRef" @setListAll="(value)=>emits('setListAll',value)" @handleSearch="()=>emits('handleSearch')" @handleRemoveEventWaves="()=>emits('handleRemoveEventWaves')"/>
  </el-drawer>
  <ConfigCommand ref="configCommandRef" @updateDataList="updateDataList" />
</template>

<script setup lang="ts">
import { ref, provide } from 'vue';
import PublishQueue from './PublishQueue.vue'
import ConfigCommand from './ConfigCommand.vue'
import { useRouter } from 'vue-router';
const router = useRouter();

const configCommandRef = ref<any>(null)
const publishQueueRef = ref<any>(null)
const drawer = ref<boolean>(true)
const emits = defineEmits(['setListAll','handleSearch','handleRemoveEventWaves'])
provide('getConfigCommandRef', () => configCommandRef.value)

const handleClose = (done: () => void) => {
  done()
}

const changeDrawerState = (result: boolean) => {
  drawer.value = result
}


// 获取发布队列列表
const updateDataList = async () => {
  await publishQueueRef.value?.getDeviceList()
  drawer.value=true
}
const goRecord = () => {
  router.push('/operationControl/intelligenceBoardRecord');
}
defineExpose({
  publishQueueRef,
  updateDataList
})
</script>

<style>
.drawer-dialog .el-drawer__body {
  padding: 0;
}
.drawer-dialog {
  overflow: initial !important;
  height: calc(100% - 120px) !important;
  /* margin-top: 80px; */
}
.drawer + .el-overlay {
  background-color: initial !important;
  left: initial !important;
  width: 590px !important;
  margin-top: 80px;
}
</style>
<style scoped lang="scss">
.float-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 30px;
    height: 78px;
    position: absolute;
    right: 20px;
    top: 50%;
    transform: translateY(-50%);
    background: #ffffff;
    border-radius: 8px 0 0 8px;
    box-shadow: -3px 2px 4px 0px rgba(0, 0, 0, .16);
    cursor: pointer;
    z-index: 2014;
    &.show {
      right: 560px;
    }
    span {
      font-size: 12px;
      font-weight: 400;
      color: #8e8e8e;
      line-height: 17px;
      transform: rotate(270deg);
      letter-spacing: 4px;
    }
    svg {
      margin-top: 6px;
    }
  }
.drawer-dialog {
  .nav-list {
    display: flex;
    align-items: center;
    line-height: 50px;
    background: #fafafa;
    font-size: 14px;
    font-weight: 700;
    color: #000000;
    text-align: center;
    .nav-item {
      flex: 1;
      flex-shrink: 0;
      cursor: pointer;
      &.active {
        color: #fff;
        background: #1156be;
        cursor: initial;
      }
    }
  }
  .topTitle{
    background-color: #fff;
    color: #1156be;
    display: flex;
    width: 100%;
    padding: 10px 0;
    border-bottom: 1px solid #e8e8e8;
  }
}
</style>
