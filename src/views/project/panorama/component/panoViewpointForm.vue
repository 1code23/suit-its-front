
<template>
  <div class="container">
    <div class="title">
      视口
    </div>
    <el-form :model="viewpointForm" :rules="rules" ref="formRef">
      <el-form-item label="名称：" prop="name">
        <el-input 
          v-model="viewpointForm.name" 
          placeholder="请输入名称" 
          clearable 
          maxlength="30"
        />
      </el-form-item>
    </el-form>
    <div class="img">
      <span class="label">预览</span>
      <div class="imgDiv">
        <img :src="imgUrl" alt="">
      </div>
    </div>
    <div class="btnList">
      <el-button color="#EEF2F7" @click="close()">取消</el-button>
      <el-button type="primary" @click="saveViewpoint()">保存</el-button>
    </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'panoViewpointForm'
}
</script>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, PropType, ref } from 'vue';
import { api } from '@/api/api';
import { ElForm, ElMessage } from 'element-plus';
import { dataURLtoBlob } from '@/utils';
import { sessionStorage } from '@/utils/storage';
import { PanoramaViewpoint } from '@/types';
import useStore from '@/store';
const {proxy}: any = getCurrentInstance();
const { app } = useStore();

const props = defineProps({
  imgUrl: {
    type: String,
    default: ''
  },
  viewpointForm: {
    type: Object as PropType<api.PanoramaViewpoint>,
    default: () => {}
  },
  panoViewpoint: {
    type: Object as PropType<PanoramaViewpoint>,
    default: () => {}
  }
})

const emits = defineEmits(['getLookat', 'close', 'getPanoImage', 'getViewpointList']);

  let viewpointForm = computed(() => {
    return props.viewpointForm
  })
  const formRef = ref(ElForm);
  const rules = {
    name: [{ required: true, message: '请输入名称', trigger: 'blur' }]
  }
  let panorama = ref<any>({});
  onMounted(() => {
    panorama.value = sessionStorage.get('panoramaImgMsg');
    if(!viewpointForm.value.id) emits('getPanoImage');
  })

  // 添加视口
  function saveViewpoint() {
    // 获取当前视口
    emits("getLookat");
    formRef.value.validate(async (valid: boolean) => {
      if (valid) {
        viewpointForm.value.panoramaId = panorama.value.id;
        if(!viewpointForm.value.id) {
          viewpointForm.value.img = await saveViewpointImage();
          viewpointForm.value.viewpoint = JSON.stringify(props.panoViewpoint);
        }
        const api = await proxy.$api();
        const res = await api.api.panoramaRest.saveViewpoint.request(viewpointForm.value);
        if(res && res.success) {
          // 更新标签列表
          ElMessage.success(res.message);
          close();
          emits('getViewpointList', panorama.value.id);
        } else {
          ElMessage.error(res.message);
        }
      }
    })
    
  }
  
  // 保存视口图片
  async function saveViewpointImage() {
    const api = await proxy.$api();
    // 获取当前图片
    emits('getPanoImage');
    const formData = new FormData();
    formData.append('attach', dataURLtoBlob(props.imgUrl));
    formData.append('projectId', String(app.projectId))
    const res = await api.api.docRest.uploadImg.request(formData);
    if(res && res.success) {
      return res.result;
    } else {
      ElMessage.error(res.message);
    }
  }
  
  // 关闭面板
  function close() {
    emits('close');
  }
</script>
<style lang="scss" scoped>
// @use '@/styles/variables.module.scss' as *;
.container {
  padding: 20px;
  .title {
    font-size: 16px;
    font-family: var(--el-font-family-bold);
    color: var(--el-text-color-primary);
    letter-spacing: 0.8px;
  }
  .img {
    margin-top: 20px;

    .label {
      font-size: 14px;
      font-weight: 400;
      color: var(--el-text-color-secondary);
    }
    .imgDiv {
      width: 280px;
      height: 125px;
      background: var(--el-bg-color-hover);
      border-radius: 5px;
      padding: 0 36px 0 34px;
      margin-top: 14px;

      img {
        width: 210px;
        height: 125px;
      }
    }
  }
  .btnList {
    text-align: right;
    margin-top: 20.38px;

    .el-button {
      margin-left: 10px;

      &:nth-child(2) {
        box-shadow: 0px 3px 6px 0px var(--box-shadow-button);
      }
    }
  }
  .el-form-item {
    margin-top: 20px;
  }
}
</style>