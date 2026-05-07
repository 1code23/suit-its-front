<template>
  <el-button class="extendInfoBtn" type="primary" @click="btnClick">
    上传
  </el-button>
  <!-- 上传附件弹框 -->
  <el-dialog title="上传附件" v-model="visible" :destroy-on-close="true" :close-on-click-modal="false" draggable @close="close">
    <template #header>
      <div class="my-header">
        <i class="icon iconfont icon-fujian"></i>
        <h4>上传附件</h4>
      </div>
    </template>
    <el-upload
      :file-list="fileList"
      class="upload-file"
      action="#"
      ref="uploadRef"
      drag
      multiple
      :auto-upload="false"
      :on-change="handleChange" 
      :http-request="upload"
      :on-remove="handleRemove"
    >
      <el-icon class="el-icon--upload"><upload-filled /></el-icon>
      <span class="el-upload__button">
        将文件拖到此处，或 
        <el-button type="primary" round size="small">点击上传</el-button>
      </span>
    </el-upload>
    <template #footer>
      <div class="dialog-footer">
        <!-- <el-button @click="close">取 消</el-button> -->
        <el-button class="ll" type="primary" @click="uploadFile">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'ExtendInfoBtn'
}
</script>
<script setup lang="ts">
import { ElMessage, UploadUserFile } from 'element-plus';
import { getCurrentInstance, ref, watch } from 'vue';
const { proxy }: any = getCurrentInstance();

const props = defineProps({
  docId: {
    type: Number,
    default: 0
  }
})
const emits = defineEmits(['update:docId'])

  let visible = ref<boolean>(false);
  function btnClick() {
    visible.value = true;
  }

  function close() {
    visible.value = false;
  }

  // 批量上传文件
  let fileList = ref<UploadUserFile[]>([]);
  let formData = new FormData();
  let deleteFileId = [] as number[];
  const uploadRef = ref()
  async function uploadFile() {
    formData = new FormData()
    uploadRef.value.submit()
    if (deleteFileId && deleteFileId.length > 0) {
      formData.append('delIds', String(deleteFileId))
    } else {
      formData.append('delIds', String([]))
    }
    if (props.docId) {
      formData.append('docId', String(props.docId))
    }
    const api = await proxy.$api();
    const res = await api.api.docRest.uploadDoc.request(formData);
    if(res && res.success) {
      emits('update:docId', res.result.id)
      formData = new FormData()
      getFileListById(res.result.id)
      ElMessage.success(res.message)
    } else if(res) {
      ElMessage.error(res.message)
    }
  }

  watch(() => [props.docId, visible.value], ([newVal1, newVal2]) => {
    if(props.docId && visible.value) getFileListById(props.docId)
  }, {immediate: true})

  async function upload(file: any) {
    formData.append('attach', file.file);
  }

  // 删除文件
  function handleRemove(file: any) {
    if (file.status === 'success') {
      deleteFileId.push(file.id)
    }
  }

  function handleChange(file: any) {
    return true
  }

  // 根据docId获取文档列表
  async function getFileListById(docId: number) {
    fileList.value = [];
    const api = await proxy.$api();
    const res = await api.api.docRest.attachList.request({ docId });
    if(res && res.success) {
      fileList.value = res.result.map((item: any) => {
        return {
          ...item,
          name: item.originalFileName
        }
      });
    }else {
      ElMessage.error(res.message);
    }
  }
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
@import '@/styles/mixin.scss';

:deep(.upload-file) {
  margin-top: 5px;
}
:deep(.el-upload) {
  width: 100%;
  min-width: 350px;
  height: 70px;
}
:deep(.el-upload-list) {
  max-height: 400px;
  overflow-y: auto;
  @include scrollBar6;

  .el-upload-list__item {
    .el-upload-list__item-info {
      width: calc(100% - 25px);
    }
  }
}
:deep(.el-upload__button) {
  font-size: 14px;
  color: var(--el-text-color-disabled);
  .el-button {
    width: 64px;
    height: 22px;
    background-color: linear-gradient(180deg, #319CFF 0%, #0080F9 95%, #0080F9 100%);
    box-shadow: 0px 3px 6px 1px var(--box-shadow-button);
    border-radius: 11px;
    margin-left: 5px;
    span {
      font-size: 12px;
    }
  }
}
:deep(.el-upload-dragger) {
  height: 70px !important;
  border-radius: 5px;
  padding-top: 25px;
  padding-bottom: 25px;
  background-color: transparent;
  border: none;
  .el-upload__text {
    line-height: 15px;
    color: var(--el-text-color-disabled);
  }
}
:deep(.el-icon--upload) {
  font-size: 15px;
  color: var(--el-color-primary);
  margin-right: 5px;
}

.dialog-footer {
  .el-button:first-child {
    background-color: var(--el-color-primary) !important;
    border: 1px solid var(--el-color-primary);
  }
}

</style>