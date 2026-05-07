<template>
  <el-dialog class="el-dialog_two zh-dialog" title="文件转换" :modelValue="visible" @close="showMsgClose" draggable>
    <template #header>
      <div class="my-header">
        <i class="icon iconfont icon-zhuanhuan"></i>
        <h4>文件转换</h4>
      </div>
    </template>
    <div class="chooseFile" >
      <div class="leftBox">
        <div class="leftNum" v-for="(p,index) in lineHeight" :key="index">{{ index + 1 }}</div>
      </div>
      <div ref="msgRef" class="rightBox" style="white-space: pre-wrap">{{ transMsg.consoleContent }}</div>
    </div>
     
  </el-dialog>
</template>
<script lang="ts">
export default {
name: 'showMsgDialog'
}
</script>
<script setup lang="ts">
import { PropType, computed, ref,  watch } from 'vue';
import { BimAttachItem } from '@/types';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  transMsg: {
    type: Object as PropType <BimAttachItem>,
    default: () => {}
  },
  isChange:{
    type: Boolean,
    default: false
  }
})

let msgRef=ref()
const lineHeight = computed(() => {
  if(props.transMsg && props.transMsg.consoleContent) {
    return props.transMsg.consoleContent.split("\n").length + 10
  } else {
    return 0
  }
})
const emits = defineEmits(['update:visible'])

function showMsgClose() {
    emits('update:visible', false);
}

</script>
<style lang="scss">
.zh-dialog {
  background: var(--el-bg-color-input) !important;
  .el-dialog__body {
    margin-bottom: 0 !important;
    width: 972px !important;
    height: 530px !important;
    
  }
}
.chooseFile {
  background-color:  rgba(255, 255, 255, 0.7);
  margin-bottom: 40px;
  height: 490px ;
  overflow: auto;
  display: flex;
  border-radius: 8px;

  .leftBox{
    width: 40px;
    height: 100%;
    .leftNum{
      padding:0 2px; 
      height:22px; 
      width: 100%; 
      background: var(--el-bg-color-input);
      line-height: 22px;
      font-size: 14px; 
      text-align: center; 
    }
  }
.rightBox{
     padding:0 4px;  
     padding-left: 11px;
     width:100%; 
     height:100%; 
     font-size: 14px;
     line-height: 22px;
}
}
</style>
<style lang="scss" scoped>
.el-dialog_two{
  //标题设置
  .el-dialog__header{
    h4{
      height: 20px !important;
    }
  }
  // 保存按钮
  .el-button{
  margin-left: 817px !important;
  border: none !important;
  }
}
</style>
