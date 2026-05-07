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
        <!-- <el-form-item class="input-style" label="事件名称" prop="version">
          <el-input
            v-model="publishForm.version"
            placeholder="请输入事件名称"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item> -->
        <el-form-item label="推送平台" prop="sendPlatform" class="input-style">
          <el-input
            v-model="publishForm.sendPlatform"
            placeholder="请输入推送平台"
            :disabled="operateCode === 'view'"
          ></el-input>
        </el-form-item>
        <el-form-item label="" prop="" style="width: 100%;padding: 0px 20px;">
          <el-button v-if="operateCode !== 'view'" type="primary" @click="changeEvent" round>选择事件</el-button>
        </el-form-item>
        <!-- <el-form-item label="" prop="" class="input-style"> </el-form-item> -->
        <el-form-item label="" prop="" style="width: 100%;padding: 0px 20px;margin-top: 0px;">
          <el-table :data="tableData" style="width: 100%" height="230">
            <el-table-column label="序号"> <template #default="scope">{{ scope.$index + 1 }}</template></el-table-column>
            <el-table-column prop="eventType" label="事件分类" />
            <el-table-column prop="loacion" label="事件位置" />
            <el-table-column prop="startlat" label="起始坐标" />
            <el-table-column prop="endlat" label="终止坐标" />
            <el-table-column prop="beginTime" label="开始时间" />
            <el-table-column prop="endTime" label="结束时间" />
            <el-table-column prop="" label="操作"><template #default="scope"><span class="DeleteBtn" @click="DeleteBtn(scope.$index)">删除</span></template></el-table-column>
          </el-table>
        </el-form-item>
        <!-- <el-form-item label="事件分类" prop="eventClassification" class="input-style">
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
        </el-form-item> -->
        <el-form-item label="发布描述" style="width: 100%;padding: 0px 20px;">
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
    <el-dialog
    class="change-event-dialog"
  v-model="eventDialogVisible"
  title="选择事件"
  :width="800"
  :append-to-body="false"
>
  <!-- 事件列表表格 -->
  <el-table 
    :data="eventList" 
    style="width: 100%" 
    @row-click="handleEventSelect"
    row-key="id"
    highlight-current-row
  >
    <el-table-column label="序号" type="index" width="70"></el-table-column>
    <el-table-column prop="eventType" label="事件分类"></el-table-column>
    <el-table-column prop="loacion" label="事件位置"></el-table-column>
    <el-table-column prop="beginTime" label="开始时间"></el-table-column>
    <el-table-column prop="endTime" label="结束时间"></el-table-column>
  </el-table>
  
  <!-- 弹框底部按钮 -->
  <template #footer>
    <el-button @click="eventDialogVisible = false">取消</el-button>
    <el-button type="primary" @click="confirmEventSelect">确认选择</el-button>
  </template>
</el-dialog>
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
// const changeEvent = () => {
//   ElMessage.error('请选择事件');
// };
const DeleteBtn = (index: any) => {
  tableData.value.splice(index, 1);
}
const tableData = ref<Array<any>>([
  //  {
  //   eventType: '单车事故',
  //   loacion: 'K102+238',
  //   startlat: '111.234,22.345',
  //   endlat: '111.987,876',
  //   beginTime: '2025-01-03 19:19:19',
  //   endTime: '2025-01-03 09:00:19',
  // },
  // {
  //   eventType: '多车事故',
  //   loacion: 'K3+2',
  //   startlat: '111.234,22.345',
  //   endlat: '111.987,876',
  //   beginTime: '2025-01-03 19:19:19',
  //   endTime: '2025-01-03 09:00:19',
  // },
  // {
  //   eventType: '单车事故',
  //   loacion: 'k1+8',
  //   startlat: '111.234,22.345',
  //   endlat: '111.987,876',
  //   beginTime: '2025-01-03 19:19:19',
  //   endTime: '2025-01-03 09:00:19',
  // }
]);
const eventDialogVisible = ref(false); // 事件选择弹框显示状态
const eventList = ref([
  // 示例事件数据，实际可通过接口获取
  {
    id: 1,
    eventType: '单车事故',
    loacion: 'K102+238',
    startlat: '111.234,22.345',
    endlat: '111.987,876',
    beginTime: '2025-01-03 19:19:19',
    endTime: '2025-01-03 09:00:19',
  },
  {
    id: 2,
    eventType: '多车事故',
    loacion: 'K3+2',
    startlat: '111.234,22.345',
    endlat: '111.987,876',
    beginTime: '2025-01-04 10:10:10',
    endTime: '2025-01-04 11:10:10',
  }
]);
const selectedEvents = ref([]); // 暂存选中的事件

// 修改原changeEvent方法，打开事件选择弹框
const changeEvent = () => {
  // 清空之前的选择状态
  selectedEvents.value = [];
  eventDialogVisible.value = true;
};

// 处理表格行点击（单选）
const handleEventSelect = (row) => {
  // 切换选中状态
  const index = selectedEvents.value.findIndex(item => item.id === row.id);
  if (index > -1) {
    selectedEvents.value.splice(index, 1);
  } else {
    selectedEvents.value = [row]; // 单选模式，如需多选可改为push
  }
};

// 确认选择事件
const confirmEventSelect = () => {
  if (selectedEvents.value.length === 0) {
    ElMessage.warning('请选择事件');
    return;
  }
  
  // 将选中的事件添加到主表格
  selectedEvents.value.forEach(event => {
    tableData.value.push({
      eventType: event.eventType,
      loacion: event.loacion,
      startlat: event.startlat,
      endlat: event.endlat,
      beginTime: event.beginTime,
      endTime: event.endTime
    });
  });
  
  eventDialogVisible.value = false;
  ElMessage.success(`已选择 ${selectedEvents.value.length} 个事件`);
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

.DeleteBtn{
  color: #1e98d7;
  cursor: pointer;
}
</style>
<style lang="scss">
.el-dialog .el-dialog__body{
  height: 696px !important;
}
</style>
  