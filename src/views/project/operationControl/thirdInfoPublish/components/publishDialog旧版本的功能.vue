<template>
  <el-dialog
    class="_control-plan-dialog"
    style="width: 800px"
    v-model="dialogVisible"
    title="信息推送"
    :before-close="handleClose"
    :append-to-body="false"
  >
    <el-form
      ref="publishFormRef"
      :model="publishForm"
      :rules="rules"
      class="search-form"
    >
      <div
        style="display: flex; justify-content: space-between; flex-wrap: wrap"
      >
        <el-form-item class="input-style" label="推送名称" prop="sendName">
          <el-input
            v-model="publishForm.sendName"
            placeholder="请输入推送名称"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
        <el-form-item class="input-style" label="事件名称" prop="version">
          <el-input
            v-model="publishForm.version"
            placeholder="请输入事件名称"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
        <el-form-item label="推送平台" prop="sendPlatform" class="input-style">
          <el-input
            v-model="publishForm.sendPlatform"
            placeholder="请输入推送平台"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
        <el-form-item label="事件分类" prop="eventClassification" class="input-style">
          <el-input
            v-model="publishForm.eventClassification"
            placeholder="请输入事件分类"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
        <el-form-item label="事件类型" prop="eventType" class="input-style">
          <el-input
            v-model="publishForm.eventType"
            placeholder="请输入事件类型"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
        <el-form-item label="区域码" prop="areaCode" class="input-style">
          <el-input
            v-model="publishForm.areaCode"
            placeholder="请输入区域码"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
        <el-form-item label="事件位置" prop="loacion" class="input-style">
          <el-input
            v-model="publishForm.loacion"
            placeholder="请输入事件位置"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
        <el-form-item label="起始坐标" prop="startlat" class="input-style">
          <el-input
            v-model="publishForm.startlat"
            placeholder="请输入起始坐标"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
        <el-form-item label="终止坐标" prop="endlat" class="input-style">
          <el-input
            v-model="publishForm.endlat"
            placeholder="请输入终止坐标"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
        <el-form-item label="开始时间" prop="beginTime" class="input-style">
          <el-date-picker
            v-model="publishForm.beginTime"
            type="datetime"
            aria-label="请选择开始时间"
            placeholder="请选择开始时间"
            style="width: 100%"
            :disabled="operateCode === 'view'"
          />
        </el-form-item>
        <el-form-item label="结束时间" prop="endTime" class="input-style">
          <el-date-picker
            v-model="publishForm.endTime"
            type="datetime"
            aria-label="请选择日期"
            placeholder="请选择日期"
            style="width: 100%"
            :disabled="operateCode === 'view'"
          />
        </el-form-item>
        <el-form-item label="发布描述" style="width: 100%">
          <el-input
            v-model="publishForm.description"
            placeholder="请输入发布描述"
            type="textarea"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
      </div>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button v-if="operateCode !== 'view'" type="primary" @click="submit"
          >提交</el-button
        >
        <el-button @click="dialogVisible = false">关闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>
  
  <script setup lang="ts">
import { ref, reactive, getCurrentInstance } from 'vue';
import type { FormRules } from 'element-plus';
import { ElMessage } from 'element-plus';

const emits = defineEmits(['updateTableList']);

const { proxy }: any = getCurrentInstance();
const publishFormRef = ref<any>(null);
const dialogVisible = ref<boolean>(false);
const publishForm = ref<any>({
  sendName: '',
  version: '',
  description: '',
  type: ''
});
const rules = reactive<FormRules<any>>({
  sendName: [{ required: true, message: '请输入名称', trigger: 'blur' }]
});
const operateCode = ref<string>('');
const isLoading = ref<boolean>(false);

const handleClose = (done: () => void) => {
  done();
};

const open = (type: string, code: string, data?: any) => {
  operateCode.value = code;
  if (data) {
    publishForm.value = { type, ...data };
    if (code === 'copy') {
      publishForm.value.id = undefined;
      publishForm.value.sourceId = data.id;
    }
  } else {
    publishForm.value = { name: '', version: '', description: '', type };
  }
  dialogVisible.value = true;
};

const submit = () => {
  if (isLoading.value) {
    return;
  }
  isLoading.value = true;
  publishFormRef.value.validate!(async (valid: any) => {
    if (valid) {
    }
    isLoading.value = false;
  });
};

defineExpose({
  open
});
</script>
  
  <style lang="scss" scoped>
.input-style {
  width: 50% !important;
  padding: 0px 20px;
  // margin: 0px;
}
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
  // .search-form {
  //   padding-bottom: 20px;
  // }
}
</style>
  