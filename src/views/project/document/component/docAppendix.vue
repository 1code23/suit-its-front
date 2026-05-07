<template>
  <div class="doc_list">
    <div class="content">
      <div class="top">
        <span class="title">附件</span>
        <span class="btn" @click="uploadAttachments">添加附件</span>
      </div>
      <div class="doclists">
        <div
          class="item"
          v-for="(item, index) in dataList"
          :key="index"
        >
          <div class="left">
            <svg class="icon" aria-hidden="true">
              <use :xlink:href="getNowIcon(item.originalFileName)"></use>
            </svg>
          </div>
          <div class="right">
            <div class="upper">
              <span class="name" :title="item.originalFileName">{{ item.originalFileName }}</span>
              <span class="length">{{ caculateSize(item.length) }}</span>
            </div>
            <div class="lower">
              <span @click="previewAttach(item)">预览</span>
              <span @click="deleteAttach(item)">删除</span>
              <span @click="downloadAttach(item)">下载</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="close" @click="close()">
      <i class="iconfont icon-you"></i>
    </div>
  </div>

  <el-dialog v-if="isPreview" v-model="isPreview" class="dialog_attach_preview">
    <template #header>
          <div class="my-header">
            <i class="icon iconfont icon-yulan1"></i>
            <h4>预览</h4>
          </div>
        </template>
    <iframe :src=previewSrc class="frame" frameborder="0"></iframe>
  </el-dialog>



</template>
<script lang="ts">
export default {
  name: 'DocAppendix'
}
</script>
<script setup lang="ts">

import { getCurrentInstance,PropType,reactive,ref,toRefs,onMounted,watch} from 'vue';
import { ElMessage } from 'element-plus'
import {api} from '@/api/api';
import useStore from '@/store';
import {caculateSize,getNowIcon} from '@/utils'
let previewSrc = ref<any>()
const { app, user } = useStore();
const { proxy }:any = getCurrentInstance();


let isPreview = ref<boolean>(false);
const props = defineProps({
  dataList: {
    type: Array as PropType<any[]>,
    default: () => []
  },
  docId:{
    type:Number,
    required:false
  }
})
  const emits = defineEmits(['closePannel','uploadAttachments','getdataList'])

  //点击添加附件
  function uploadAttachments() {
    emits('uploadAttachments',true)
  }

  //预览附件
  function previewAttach(item:any){
    isPreview.value = true
    previewSrc.value = app.fileUrl+'preview/'+item.fileName
  }
  //下载附件
  function downloadAttach(item:any){
    window.open(app.fileUrl + 'doc/' + item.fileName)
  }
  //删除附件
  async function deleteAttach(item:any){
    const api = await proxy.$api();
    const res1 = await api.api.docRest.deleteAttach.request({id:item.id});
    if(res1&&res1.success){
      ElMessage.success(res1.message);
      emits('getdataList')
    }else{
      ElMessage.error(res1.message);
    }
  }


  // 关闭面板
  function close() {
    emits('closePannel');
  }

  //修改iframae内的样式
  // function loadFrame(){

  //   const iframe = document.getElementsByClassName('frame')
  //   const doc = iframe[0].ownerDocument
  //   console.log(iframe,doc,'doc')
  //   const video = doc.getElementsByClassName('video')

  //   iframeCSS(video)
  //   console.log(iframe,doc,'iframe')

  // }
  // function iframeCSS(val){
  //   console.log(val)
  //   val.style.margin='0'
  //   // val.style.max-width='none'
  // }
</script>
<style lang="scss" scoped>
.doc_list {
  height: 100%;

  .content {
    padding: 20px 16px 10px 16px;
    height: calc(100% - 40px);
    .top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      .title {
        font-size: 16px;
        font-family: var(--el-font-family-bold);
        color: var(--el-text-color-regular);
      }
      .btn {
        cursor: pointer;
        font-size: 14px;
        font-weight: 400;
        color: var(--el-color-primary);
      }
    }

    .doclists {
      max-height: calc(100% - 44px);
      overflow-y: auto;
      .item {
        display: flex;
        margin-bottom: 20px;
        .left {
          width: 44px;
          height: 44px;
          margin-right: 8.5px;
          .icon{
            height: 40px;
            width: 30px;
          }
        }
        .right {

          width: 200px;
          font-size: 14px;
          font-weight: 400;
          .upper {
            width: 220px;
            .name {
              color: var(--el-text-color-regular);
              white-space:nowrap;
              text-overflow:ellipsis;
              overflow:hidden;
              width: 150px;
              display: inline-block;
            }
            .length {
              color: var(--el-text-color-placeholder);
              float: right;
            }
          }
          .lower {
            color: var(--el-color-primary);
            cursor: pointer;

            span {
              display: inline-block;
              margin-right: 14px;
            }
          }
        }
      }
    }
  }

  .close {
    width: 33px;
    line-height: 26px;
    text-align: center;
    background: var(--el-bg-color-hover);
    border-radius: 0px 13px 13px 0px;
    position: absolute;
    bottom: 12px;
    cursor: pointer;

    i {
      transform: rotate(90deg);
      display: inline-block;
      color: var(--el-color-primary);
    }
  }
}
.dialog_attach_preview{
  :deep(.el-dialog__body){
    overflow-y:hidden !important;
  }
  .frame{
  height: 100%;
  width: 100%;

}
}

</style>
