
<template>
<el-dialog v-model="visible" title="上传附件"  @close="close">
  <template #header>
    <div class="my-header">
      <i class="icon iconfont icon-a-lujing20387"></i>
      <h4>{{ title }}</h4>
    </div>
  </template>
  <el-form  ref="formRef" label-position="top" requireAsteriskPosition="right">
    <el-row>
      <el-col :span="24">
        <el-form-item >
          <el-upload
            class="upload-demo"
            name="attach"
            ref="uploadId"
            drag
            :show-file-list="false"
            action="string"
            multiple
            style="width: 95%;"
            :on-change="loadFiles"
            :auto-upload="false"
          >
          <el-icon class="el-icon--upload"><upload-filled /></el-icon>
            <div class="el-upload__text">
            将文件拖到此处或点击上传
            <div class="uploadType">
              <em class="type" @click="getTypeIndex(1)" style="margin-right: 21px;">文件</em>
              <em class="type" @click="getTypeIndex(2)" >文件夹</em>
            </div>

          </div>
          </el-upload>
        </el-form-item>
      </el-col>
      <el-col :span="24">
      </el-col>
    </el-row>
  </el-form>
  <div style="color:#999999;margin-top: 10px;">
    <span>传输列表  ({{uploadFiles.length}})</span>
  </div>
  <div>
    <el-scrollbar height="120px">
    <div v-for="item in uploadFiles" :key="item['uid']" class="scrollbar-demo-item" >
        <svg class="filetypeIcon" aria-hidden="true">
              <use :xlink:href="getNowIcon(item.name)"></use>
        </svg>
      <span class="scrollbar-demo-item-name" :title="item.name"> {{ item.name }}</span>

      <div  class="scrollbar-demo-item-size">
        {{caculateSize(item.size)}}
      </div>
    </div>
    </el-scrollbar>
  </div>
  <template #footer>
    <div class="dialog-footer">
      <el-button @click="cancelUpload"  >取 消</el-button>
      <el-button type="primary" @click="uploadSave">确定</el-button>
    </div>
  </template>
</el-dialog>

</template>
<scirpt lang="ts">
export default {
  name: 'uploadDialog'
}
</scirpt>
<script setup lang="ts">
import { getCurrentInstance,computed, toRefs, ref ,reactive, onMounted, nextTick} from 'vue'
import { ElLoading, ElMessage } from 'element-plus';
import {api} from '@/api/api';
import {caculateSize,getNowIcon} from '@/utils'
const { proxy }:any = getCurrentInstance();
const props = defineProps({
  title: {
    type: String,
    default: '附件'
  },
  dialogVisible: {
    type: Boolean,
    default: false
  },
  cateId: {
    type: Number,
    required:true
  },
  docId:{
    type:Number,
    required:true
  },
  projectId:{
    type:Number,
    required:true
  }
})
let uploadFiles = ref<any>([])
const state = reactive({
  formData:new FormData,
})
const emits = defineEmits(['update:dialogVisible',"getDataList"])
//取消上传附件
function cancelUpload() {
  emits("update:dialogVisible", false);
  uploadFiles.value = []
}
function getTypeIndex(Typeindex:number){
  nextTick(()=>{
    const Ele:any = document.querySelector(".el-upload__input");
    Typeindex===1 ? Ele["webkitdirectory"] = false : Ele["webkitdirectory"] = true
  })
}

function close(){
  emits("update:dialogVisible", false);
}
const visible = computed(() => {
    return props.dialogVisible
  })

const loadFiles = (file:any)=> {
  let fileClone = new File([file.raw],file.name)
  uploadFiles.value.push(fileClone)
}

//点击确定上传附件
async function uploadSave(){
  state.formData = new FormData()
  const loading = ElLoading.service({lock:true,text:'附件上传中',background:'rgba(0, 0, 0, 0.7)'})
  if(uploadFiles.value.length !== 0){
    uploadFiles.value.forEach((item:any)=>{
      state.formData.append('attach',item)
    })
    state.formData.append('docId', String(props.docId))
    state.formData.append('docCategoryId', String(props.cateId))
    state.formData.append('projectId', String(props.projectId))
    const api = await proxy.$api();
    const res = await api.api.docRest.uploadDoc.request(state.formData);
    if(res && res.success){
      loading.close()
      ElMessage.success(res.message);
      emits('getDataList')
      emits("update:dialogVisible", false);
    } else {
      loading.close()
    }
    uploadFiles.value = []
  }else{
    loading.close()
    emits("update:dialogVisible", false);
  }
}
</script>

<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.upload-demo {
      width: 420px !important;
      min-height: 120px !important;
      :deep(.el-upload) {
        width: 420px !important;
        height: 130px !important;
        border-radius: 5px;
      }
      :deep(.el-upload-list) {
        margin: 0;
        .el-upload-list__item:hover {
          .el-upload-list__item-name {
            color: var(--el-color-primary);
            .el-icon {
              color: var(--el-color-primary);
            }
          }
        }
        .el-upload-list__item {
          margin-bottom: 0;
          // margin-top: 20px;
          background: var(--el-bg-color-input);
          border-radius: 4px 4px 4px 4px;
          .el-upload-list__item-name {
            line-height: 36px;
            .el-icon {
              font-size: 12px;
            }
            color: var(--el-text-color-regular);
          }
          .el-icon--close {
            font-size: 15px;
            color: var(--el-color-primary);
          }
        }
      }
      :deep(.el-upload__button) {
        font-size: 14px;
        color: var(--el-text-color-placeholder);
        .el-button {
          width: 64px;
          height: 22px;
          background-color: linear-gradient(180deg, #319CFF 0%, #0080F9 95%, #0080F9 100%);
          box-shadow: 0px 3px 6px 1px var(--box-shadow-button);
          border-radius: 11px 11px 11px 11px;
          margin-left: 5px;
          span {
            font-size: 12px;
          }
        }
      }
      :deep(.el-upload-dragger) {
        height: 150px !important;
        // padding: 20px 10px ;
        border:1px dotted;
        border-radius: 2px;
        padding-top: 10px;
        padding-bottom: 25px;
        background-color: transparent;
        border: none;
        .el-upload__text {
          line-height: 15px;
          color: var(--el-text-color-disabled);
        }
        .uploadType{
          margin-top: 10px;
          .type{
            text-decoration: underline;
          }
        }
      }
      :deep(.el-icon--upload) {
        height: 46px;
        margin-top: 5px;
      }
    }
    .scrollbar-demo-item{

      .filetypeIcon {
        height: 25px;
        width: 15px;
        margin-right: 10px;
      }
      .scrollbar-demo-item-name{
        font-size: 14px;
        line-height: 25px;
        width: 300px;
        white-space:nowrap;
        overflow:hidden;
        text-overflow:ellipsis;
        display: inline-block;
      }
      .scrollbar-demo-item-size{
        float: right;
        margin-right: 10px;

      }
    }
  :deep(.el-scrollbar__wrap){
    height: 130px !important;
    margin-top: 5px;
  }
  .scrollbar-demo-item:hover{
    color: var(--el-color-primary);
  }
</style>
