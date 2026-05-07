<template>
  <div class="uploadP">
    <!-- 上传组件 -->
    <el-upload
      ref="singleUploadRef"
      action=""
      class="single-uploader"
      :show-file-list="false"
      :before-upload="handleBeforeUpload"
      :http-request="uploadImage" 
      :on-change="fileChange"
      :auto-upload="false"
    >
      <img v-if="imgUrl" :src="app.fileUrl + 'img/' + imgUrl" class="single-uploader__image" />
      <el-icon v-else class="single-uploader__plus">
        <Plus />
      </el-icon>

      <!-- 删除图标 -->
      <el-icon
        v-if="props.showClose && imgUrl"
        class="single-uploader__remove"
        @click.stop="handleRemove()"
      >
        <Close />
      </el-icon>
    </el-upload>
  </div>
</template>

<script setup lang="ts">
import { computed,getCurrentInstance, onMounted, ref  } from 'vue';
import { Plus, Close } from '@element-plus/icons-vue';
import useStore from '@/store';
import {
  ElMessage,
  UploadRawFile,
  UploadRequestOptions
} from 'element-plus';
import { uploadFile, deleteFile } from '@/api/system/file';

const { app } = useStore();
const { proxy }:any = getCurrentInstance();

const emit = defineEmits(['update:modelValue']);

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  /**
   * 是否显示右上角的删除图片按钮
   */
  showClose: {
    type: Boolean,
    default: false
  }
});

const imgUrl = computed<string | undefined>({
  get() {
    return props.modelValue;
  },
  set(val) {
    // imgUrl改变时触发修改父组件绑定的v-model的值
    emit('update:modelValue', val);
  }
});
/**
 * 自定义图片上传
 *
 * @param params
 */
async function uploadImage(options: UploadRequestOptions): Promise<any> {
  // const response = await uploadFile(options.file);
  // imgUrl.value = response.data;
}
  async function fileChange(file:any) {
    const ext = file.name.substring(file.name.lastIndexOf('.') + 1)
    const extension =
      ext === 'jpg' || ext === 'png' || ext === 'webp' || ext === 'gif'
    if (!extension) {
        ElMessage.error('只能上传图片')
        return false
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      ElMessage.error('上传图片不能大于2M');
      return false
    }
    const formdata = new FormData()
    formdata.append('attach', file.raw)
    const api = await proxy.$api();
    const res = await api.api.docRest.uploadImg.request(formdata);
    if (res.result) {
      imgUrl.value = res.result
    } else {
      ElMessage.error(res.message);
    }
    return true
  }
/**
 * 删除图片
 *
 * @param fileUrl
 */
async function handleRemove() { 
    // deleteFile(fileUrl);
    imgUrl.value = ''; // 这里会触发imgUrl的computed的set方法
}
/**
 * 在 before-upload 钩子中限制用户上传文件的格式和大小
 */
function handleBeforeUpload(file: UploadRawFile) {
  const testmsg = /^image\/(jpeg|png|jpg)$/.test(file.type)
  const isLt2M = file.size / 1024 / 1024 < 2;
  if(!testmsg) {
    ElMessage.warning('请上传图片');
  }
  if (!isLt2M) {
    ElMessage.warning('上传图片不能大于2M');
  }
  return true;
}
</script>

<style lang="scss" scoped>
// @use 'sass:map';
// @use '@/styles/elementVar.scss' as *;
.uploadP {
  width: 100%;
  height: 125px;
  border: 1px solid var(--el-border-color);
  border-radius: 4px;
  padding: 8px;
  .single-uploader {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
    text-align: center;
    width: 108px;
    height: 108px;
    &:hover {
      border-color: var(--el-color-primary);
    }

    :deep(.el-upload) {
      width: 108px !important;
      height: 108px !important;
    }

    .el-upload, .el-upload .el-icon.avatar-uploader-icon {
      width: 108px !important;
      height: 108px !important;
    }

    &__image {
      width: 146px;
      height: 146px;
      display: block;
    }

    &__plus {
      width: 146px;
      // height: 157px;
      height: 146px;
      font-size: 28px;
      // color: map.get($icon-color, '');
      color:var(--icon-color-default);
      text-align: center;
    }

    &__remove {
      font-size: 12px;
      color: var(--el-color-error) !important;
      margin-top: 0px !important;
      position: absolute;
      right: 0;
      top: 0;
      color: var(--el-color-primary);
    }
  }
}
</style>
