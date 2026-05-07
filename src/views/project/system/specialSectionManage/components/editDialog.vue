<template>
  <el-dialog :modelValue="isVisible" :title="id?'编辑特殊路段':'新增特殊路段'" @close="closeDialog">
    <el-form
      :model="form"
      ref="formRef"
      label-width="auto"
      :label-position="right"
    >
      <el-form-item
        label="特殊路段名称"
        prop="name"
        :rules="[
          { required: true, message: '特殊路段名称不能为空', trigger: 'blur' }
        ]"
      >
        <el-input
          v-model="form.name"
          placeholder="请输入特殊路段名称"
        ></el-input>
      </el-form-item>

      <el-form-item
        label="路段特征"
        prop="code"
        :rules="[{ required: true, message: '路段特征必选', trigger: '' }]"
      >
        <div>
          <button
            v-for="option in characteristicsOptions"
            :key="option.value"
            :class="{ 'is-active': form.code.includes(option.value) }"
            @click="toggleCharacteristic(option.value)"
            class="characteristic-button"
          >
            {{ option.label }}
          </button>
        </div>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="closeDialog" type="default">取消</el-button>
      <el-button type="primary" @click="submitForm">确认</el-button>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive, getCurrentInstance, ref, onMounted } from 'vue';
import { ElForm, ElMessage, ElMessageBox } from 'element-plus';
import useStore from '@/store';
import { api } from '@/api/api';
import { async } from 'fast-glob';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const emit = defineEmits<{
  (e: 'submit'): void; // 声明 submit 事件
}>();
const form = ref({
  name: '',
  code: [],
  features: []
});
let id = ref(null);
const characteristicsOptions = ref(
  // app.dictMap['space_type'].map(item => ({
  app.dictMap['special_road_type'].map(item => ({
    value: item.id,
    code: item.code,
    label: item.name
  }))
);

// 控制弹框可见性
const isVisible = ref(false);
const formRef = ref<InstanceType<typeof ElForm>>();

// 打开弹框的方法
const openDialog = row => {
  form.value = {
    name: row.name,
    code: row.code.length>0?row.code.split('_').map(Number):[],
    features: [],
  };
  id.value = row.id;
  isVisible.value = true;
  formRef.value?.resetFields(); // 清除表单的错误提示
};

// 关闭弹框的方法
const closeDialog = () => {
  isVisible.value = false;
  // 可以重置表单
  form.value = {
    name: '',
    code: [],
    features: []
  };
};

const toggleCharacteristic = value => {
  const index = form.value.code.indexOf(value);
  if (index === -1) {
    form.value.code.push(value);
  } else {
    form.value.code.splice(index, 1);
  }
};

const submitForm = async () => {
  await formRef.value?.validate(valid => {
    if (valid) {
      submitData();
    }
  });
};
async function submitData() {
  form.value.code.forEach(codeId => {
    const matchedOption = characteristicsOptions.value.find(option => option.value === codeId);
    if (matchedOption) {
      form.value.features.push(matchedOption.code);
    }
  });
  let featuresArr = form.value.features.join(',');
  let idArr=form.value.code.join('_');
  const api = await proxy.$api();
  const res = await api.api.trafficSegmentRest.save.request({
    id:id.value,
    features:featuresArr,
    code:idArr,
    name:form.value.name
  });
  if (res && res.success) {
    emit('submit');
    closeDialog();
  } else {
    ElMessage.error(res.message);
  }
}
defineExpose({
  openDialog // 让父组件可以调用此方法
});
</script>

<style scoped>
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  margin: 20px 0;
}

/* 路段特征按钮样式 */
.characteristic-button {
  margin-right: 10px;
  padding: 5px 10px;
  border: 1px solid #dcdfe6; /* 边框颜色 */
  color: #606266; /* 文本颜色 */
  background-color: white; /* 背景颜色 */
  cursor: pointer;
  border-radius: 4px; /* 圆角 */
  transition: background-color 0.3s, color 0.3s; /* 动画效果 */
}

/* 按钮选中状态 */
.is-active {
  background-color: #409eff; /* 按钮选中时的背景色 */
  color: white; /* 按钮选中时的文本颜色 */
  border: 1px solid #409eff; /* 选中状态的边框颜色 */
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2); /* 选中状态的阴影效果 */
}
</style>
