<template>
  <el-dialog v-model="dialogVisible" title="复制预案" :before-close="handleClose" :append-to-body="false" class="copy-event-plan">
    <el-form ref="eventPlanFormRef" :model="eventPlanForm" :rules="rules" label-width="120px">
      <el-form-item label="策略分类" prop="id">
        <el-tree-select v-model="eventPlanForm.id" lazy :load="loadNode" placeholder="请选择事件" :props="{isLeaf: 'leaf'}" style="width: 300px !important;" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="submit">确定</el-button>
        <el-button @click="dialogVisible = false">取消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, getCurrentInstance, inject } from 'vue';
import type { FormRules } from 'element-plus'
import useStore from "@/store";
import { ElMessage } from 'element-plus'
import { useRoute } from 'vue-router';

const emits = defineEmits(['updateTableData'])

const getCurrType = inject('getCurrType') as any

let isLoading = false
const route = useRoute()
const { app } = useStore();
const { proxy }:any = getCurrentInstance();
const dialogVisible = ref<boolean>(false)
const eventPlanFormRef = ref<any>(null)
const eventPlanForm = ref<any>({
  id: ''
})
const rules = reactive<FormRules<any>>({
  id: [ { required: true, message: '请选择事件', trigger: 'blur' } ]
})
const targetEventCategoryId = ref<number>(0)

const open = (id: number) => {
  eventPlanForm.value.id = ''
  targetEventCategoryId.value = id
  dialogVisible.value = true
}

const loadNode = async (node, resolve) => {
  resolve(await getRootTreeData(node?.data?.id || app.rootSysCategoryMap.get('event_category')?.id, 'sys_category'))
}

const getRootTreeData = async (id: number, type: string) => {
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.treeData.request({type, id});
  if (res && res.success) {
    return res.result.map(item => ({ ...item, label: item.name, value: item.id }))
  }
}

const handleClose = (done: () => void) => {
  done()
}

const submit = () => {
  if (isLoading) {
    return
  }
  isLoading = true
  eventPlanFormRef.value.validate(async valid => {
    if (valid) {
      // if (eventPlanForm.value.id === targetEventCategoryId.value) {
      //   ElMessage.error('')
      //   isLoading = false
      //   return
      // }
      const api = await proxy.$api();
      const res = await api.api.opTemplateStrategyRest.copy.request({
        opTemplateId: Number(route.query.id) || undefined,
        targetEventCategoryId: targetEventCategoryId.value,
        sourceEventCategoryId: eventPlanForm.value.id
      })
      if (res && res.success) {
        emits('updateTableData')
        ElMessage.success(res.message)
        dialogVisible.value = false
      } else {
        res && ElMessage.error(res.message)
      }
    } else {
      isLoading = false
    }
  })
}

defineExpose({
  open
})
</script>

<style lang="scss">
.copy-event-plan {
  width: 500px;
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
    padding: 0 !important;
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
  .el-form-item {
    margin-top: 0 !important;
    padding-top: 15px !important;
    padding-bottom: 15px !important;
  }
  .el-form-item__label {
    text-align-last: initial !important;
    text-align: right;
  }
}
</style>
<style scoped lang="scss">

</style>
