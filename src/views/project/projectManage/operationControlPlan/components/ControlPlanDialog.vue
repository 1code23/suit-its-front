<template>
  <el-dialog class="_control-plan-dialog" v-model="dialogVisible" title="管控预案" :before-close="handleClose" :append-to-body="false">
    <el-form ref="controlPlanFormRef" :model="controlPlanForm" :rules="rules" class="search-form">
      <el-form-item label-position="top" label="预案名称" prop="name">
        <el-input v-model="controlPlanForm.name" placeholder="请输入预案名称" :disabled="operateCode === 'view'"></el-input>
      </el-form-item>
      <el-form-item label-position="top" label="版本号" prop="version">
        <el-input v-model="controlPlanForm.version" placeholder="请输入版本号" :disabled="operateCode === 'view'"></el-input>
      </el-form-item>
      <el-form-item label-position="top" label="预案描述">
        <el-input v-model="controlPlanForm.description" placeholder="请输入预案描述" type="textarea" :disabled="operateCode === 'view'"></el-input>
      </el-form-item>
    </el-form>
    <template  #footer>
      <div class="dialog-footer">
        <el-button v-if="operateCode !== 'view'" type="primary" @click="submit">提交</el-button>
        <el-button @click="dialogVisible = false">取消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, getCurrentInstance } from 'vue';
import type { FormRules } from 'element-plus'
import {ElMessage} from "element-plus";

const emits = defineEmits(['updateTableList'])

const { proxy }:any = getCurrentInstance();
const controlPlanFormRef = ref<any>(null)
const dialogVisible = ref<boolean>(false)
const controlPlanForm = ref<any>({
  name: '',
  version: '',
  description: '',
  type: ''
})
const rules = reactive<FormRules<any>>({
  name: [ { required: true, message: '请输入预案名称', trigger: 'blur' } ],
  version: [ { required: true, message: '请输入版本号', trigger: 'blur' } ]
})
const operateCode = ref<string>('')
const isLoading = ref<boolean>(false)

const handleClose = (done: () => void) => {
  done()
}

const open = (type: string, code: string, data?: any) => {
  operateCode.value = code
  if (data) {
    controlPlanForm.value = { type, ...data }
    if (code === 'copy') {
      controlPlanForm.value.id = undefined
      controlPlanForm.value.sourceId = data.id
    }
  } else {
    controlPlanForm.value = { name: '', version: '', description: '', type }
  }
  dialogVisible.value = true
}

const submit = () => {
  if (isLoading.value) {
    return
  }
  isLoading.value = true
  controlPlanFormRef.value.validate!(async (valid: any) => {
    if (valid) {
      const { name, version, description, type, id } = controlPlanForm.value
      const api = await proxy.$api()
      let res
      if (operateCode.value === 'copy') {
        res = await api.api.opTemplateRest.copy.request(controlPlanForm.value)
      } else {
        res = await api.api.opTemplateRest.save.request({ projectId: 1, name, version, description, type, id })
      }
      if(res && res.success) {
        ElMessage.success(res.message);
        dialogVisible.value = false
        emits("updateTableList")
      } else {
        if(res) ElMessage.error(res.message);
      }
    }
    isLoading.value = false
  })
}

defineExpose({
  open
})

</script>

<style lang="scss">
._control-plan-dialog {
  .el-dialog__header {
    height: 50px;
    line-height: 50px;
    background-color: #fafafa;
    padding: 0 16px 0 19px !important;
    display: flex;
    align-items: center;
    justify-content: space-between;
    > button {
      position: static;
    }
  }
  .el-dialog__body {
    background: #fff;
  }
  .el-dialog__footer {
    border-top: 1px solid #d9d9d9;
  }
  .el-dialog__footer .dialog-footer .el-button--primary {
    background-color: var(--el-button-bg-color) !important;
    &:hover {
      background-color: var(--el-button-hover-bg-color) !important;
    }
  }
  .search-form {
    padding-bottom: 20px;
  }
}
</style>
