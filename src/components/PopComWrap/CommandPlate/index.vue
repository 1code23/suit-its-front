<!-- 情报板页面 配置命令内容 -->
<template>
  <div class="command-plate-information-board">
    <el-dialog
      v-model="videoVisible"
      :title="`${info?.topTitle?info.topTitle:'配置命令内容'}`"
      width="1200" :before-close="() => handleClose(formRef)"
      align-center>
      <div class="pop-com-effect-display">
        <div class="top-con" v-if="info?.isShowTopText">
          <div class="con-item">
            <span class="item-name">设备名称</span>
            <span class="item-text" :title="info?.deviceName">{{ info?.deviceName||info?.name||'--' }}</span>
          </div>
          <div class="con-item">
            <span class="item-name">测控设备类型</span>
            <!-- info?.controlName|| -->
            <span class="item-text">{{info?.deviceTypeName||'--'}}</span>
          </div>
          <div class="con-item">
            <span class="item-name">设备编码</span>
            <span class="item-text">{{ info?.deviceCode||info?.code||'--' }}</span>
          </div>
          <div class="con-item">
            <span class="item-name">里程号</span>
            <!-- {{ info?.startMileage }}~{{ info?.endMileage }} -->
            <span class="item-text">{{ info?.mileage||info?.startMileage||'--' }}</span>
          </div>
        </div>
        <CommandBody :info="info" @closeDialog="()=>handleClose()"></CommandBody>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {ref,computed,defineModel} from 'vue'
import CommandBody from '@/components/PopComWrap/CommandPlate/Components/CommandBody/index.vue'
// const videoVisible = defineModel('videoVisible')
const props = defineProps({
  info: {
    type: Object,
    default: () => {
      return {
        isView:false//是否只是预览查看
      }
    }
  }
})
const emits = defineEmits(['closeDialog'])
const videoVisible = ref(true)
// 关闭
const handleClose = ()=>{
  emits('closeDialog',true)
}
watch(()=>props.info,(value)=>{
  console.log(value,'000000000A')
},{
  immediate:true,
  deep:true
})
onMounted(()=>{

})
</script>

<style scoped lang="scss">
.command-plate-information-board{
  :deep(.el-dialog) {
    width: 1200px !important;
    // max-height: calc(max-content - 100px) !important;
    // min-height: 800px;
    max-height: none;
    height: auto;
    // top: 44px;
    background: #fff !important;
    .el-dialog__header {
      padding: 13px 30px 13px 30px !important;
      background: #fafafa;
      .el-dialog__headerbtn {
        top: 16px;
      }
    }
    .el-dialog__body {
      // padding: 0 30px 30px 30px !important;
      padding: 0 30px 20px 30px !important;
      max-height: max-content;
      overflow-y: auto;
    }
    .el-dialog__footer {
      padding: 10px 30px !important;
    }
  }
  .pop-com-effect-display{
    padding-bottom: 10px;
    :deep(.el-button){
      width: auto;
    }
    .top-con{
      display: flex;
      flex-wrap: wrap;
      border-bottom: 1px solid #ccc;
      .con-item{
        width: 33.3%;
        .item-name{
          color:#888;
          display: inline-block;
          width: 90px;
          line-height: 40px;
        }
      }
      .item-text{
          overflow:hidden;
          display: inline-block;
          vertical-align: middle;
          text-overflow: ellipsis;
          white-space: nowrap;
          width: 280px;
        }
    }
  }
}

</style>
