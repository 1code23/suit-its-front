<template>
  <div class="container">
    <div class="title">
      标签
    </div>
    <el-form :model="tagForm" :rules="rules" ref="formRef">
      <el-form-item label="名称:" prop="name">
        <el-input 
          v-model="tagForm.name" 
          placeholder="请输入名称" 
          clearable 
          maxlength="30"/>
      </el-form-item>
      <el-form-item label="备注:" prop="description">
        <el-input
          v-model="tagForm.description"
          type="textarea"
          placeholder="请输入备注"
          maxlength="255"
        />
      </el-form-item>
    </el-form>
    <div class="btnList">
      <el-button color="#EEF2F7" @click="cancel()">取消</el-button>
      <el-button type="primary" @click="saveTag()">保存</el-button>
      <el-button color="#FF5858" @click="deleteTag()" v-if="tagForm.id">删除</el-button>
    </div>  
  </div>
</template>
<script lang="ts">
export default {
  name: 'panoTagForm'
}
</script>
<script setup lang="ts">
import { computed, getCurrentInstance, onMounted, PropType, ref } from 'vue';
import { ElForm, ElMessage, ElMessageBox } from 'element-plus';
import { PanoramaTag, TagPosition } from '@/types';
import { sessionStorage } from '@/utils/storage';
const {proxy}: any = getCurrentInstance();

const props = defineProps({
  tagForm: {
    type: Object as PropType<PanoramaTag>,
    default: () => {}
  },
  position: {
    type: Object as PropType<TagPosition>,
    default: () => {}
  },
  tagObject: {
    type: Object as PropType<any>,
    default: () => {}
  }
})

const emits = defineEmits(['close', 'removeTag', 'add_hotspot_text', 'update_hotspot_name', 'update_hotspot_text', 'create_hotspot_data', 'update_hotspot_pos']);

  let tagForm = computed(() => {
    return props.tagForm
  })
  const formRef =  ref(ElForm);
  const rules = {
    name: [{ required: true, message: '请输入名称', trigger: 'change' }]
  }
  let panorama = ref<any>({});
  onMounted(() => {
    panorama.value = sessionStorage.get('panoramaImgMsg');
  })

  // 保存标签
  function saveTag() {
    formRef.value.validate(async(valid: boolean) => {
      if(valid) {
        // 坐标
        tagForm.value.panoramaId = panorama.value.id;
        tagForm.value.coordinate = JSON.stringify(props.position);
        const api = await proxy.$api();
        const res = await api.api.panoramaRest.saveTag.request(tagForm.value);
        if(res && res.success) {
          // 更新标签列表
          ElMessage.success(res.message);
          deleteHandle(props.tagObject.id);
          emits('create_hotspot_data', res.result);
        }
      }
    })
    
  }

  // 删除标签
  function deleteTag() {
    ElMessageBox.confirm('确认删除已选中的数据项?', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async() => {
        if(tagForm.value.id) {
          const api = await proxy.$api();
          const res = await api.api.panoramaRest.deleteTag.request({id: tagForm.value.id});
          if(res && res.success) {
            ElMessage.success(res.message);
            deleteHandle(tagForm.value.id);
          } 
        } else {
          deleteHandle(props.tagObject.id);
        }
      })
  }

  function deleteHandle(id: number) {
    emits('removeTag', 'hs' + id);
    emits('removeTag', 'hsz' + id);
    close(id);
  }

  // 取消
  function cancel() {
    if(!tagForm.value.id) {
      deleteHandle(props.tagObject.id);
    } else {
      // 恢复原来的位置
      if(tagForm.value.coordinate) {
        const { ath, atv } = JSON.parse(tagForm.value.coordinate);
        emits('update_hotspot_pos', 'hs' + tagForm.value.id, ath, atv);
        emits('update_hotspot_pos', 'hsz' + tagForm.value.id, ath, atv - 2.0);
      }
    }
    close(tagForm.value.id ? tagForm.value.id : '');
  }

  // 关闭面板
  function close(id?: number | string) {
    emits('close', id);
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
  .btnList {
    text-align: right;
    margin-top: 20.38px;

    .el-button {
      margin-left: 10px;

      &:nth-child(2) {
        box-shadow: 0px 3px 6px 0px var(--box-shadow-button);
      }
      &:nth-child(3) {
        box-shadow: 0px 3px 6px 0px var(--el-color-danger-light-7); 
        color: var(--el-text-color-base);
      }
    }
  }
  .el-form-item {
    margin-top: 20px;
  }
}
</style>