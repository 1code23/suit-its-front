<template>
  <!-- 应急救援工单 -->
  <div class="detail-dialog-wrapper">
    <el-dialog
      v-model="dialogVisible"
      :title="title"
      :before-close="handleClose"
    >
      <div class="dialog-content">
        <el-form
          ref="ruleFormRef"
          :model="ruleForm"
          :rules="rules"
          label-width="auto"
          class="demo-ruleForm"
          label-position="top"
          status-iconx
        >
          <el-row :gutter="50">
            <el-col :span="12">
              <el-form-item label="维修状态" prop="region">
                <el-select
                  v-model="ruleForm.region"
                  placeholder="请选择"
                >
                  <el-option :label="item.name" :value="item.code" v-for="item in statusArray" :key="item.code" />
                </el-select>
              </el-form-item>
              <el-form-item label="维修结束时间">
                <el-date-picker
                v-model="ruleForm.endTime"
                type="datetime"
                placeholder="请选择"
                format="YYYY/MM/DD hh:mm:ss"
                value-format="x"
              />
              </el-form-item>
              <el-form-item label="备注说明" prop="desc">
                <el-input v-model="ruleForm.desc" type="textarea" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
             <el-form-item label="维修开始时间">
              <el-date-picker
                v-model="ruleForm.statrTime"
                type="datetime"
                placeholder="请选择"
                format="YYYY/MM/DD hh:mm:ss"
                value-format="x"
              />
              </el-form-item>
              <el-form-item label="维修单位">
                <el-input v-model="ruleForm.name" />
              </el-form-item>
              <el-form-item label="维修方式">
                <el-input v-model="ruleForm.type" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item>
            <div style="text-align: right;width: 100%;">
              <el-button @click="handleClose">取消</el-button>
              <el-button type="primary"  @click="submitForm(ruleFormRef)">提交</el-button>
            </div>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import type { ComponentSize, FormInstance, FormRules } from 'element-plus';
import { el } from 'element-plus/es/locale';
import { ElMessage } from 'element-plus';
import moment from 'moment';

const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  title: {
    type: String,
    required: true,
    default: ''
  }
});
const emit = defineEmits(['update:dialogVisible','repairReportingSubmit']);
const dialogVisible = computed({
  get: () => props.dialogVisible,
  set: value => emit('update:dialogVisible', value)
});

interface RuleForm {
  name: string;
  region: string;
  count: string;
  statrTime: string;
  endTime: string;
  delivery: boolean;
  location: string;
  type: string;
  resource: string;
  desc: string;
}

const formSize = ref<ComponentSize>('default');
const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive<RuleForm>({
  name: '',
  region: '',
  count: '',
  statrTime: '',
  endTime: '',
  delivery: false,
  location: '',
  type: '',
  resource: '',
  desc: ''
});


const rules = reactive<FormRules<RuleForm>>({
  name: [
    { required: true, message: '请输入维修单位', trigger: 'blur' },
  ],
  region: [
    {
      required: true,
      message: '请选择维修状态',
      trigger: 'change'
    }
  ],
  statrTime: [
    {
      type: 'date',
      required: true,
      message: '请选择维修开始时间',
      trigger: 'change'
    }
  ],
  endTime: [
    {
      type: 'date',
      required: true,
      message: '请选择维修结束时间',
      trigger: 'change'
    }
  ],
  type: [
    {
      type: 'string',
      required: true,
      message: '请输入维修方式',
      trigger: 'change'
    }
  ],
  desc: [
    { required: true, message: '请输入备注说明', trigger: 'blur' }
  ]
});

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      console.log('submit!');
      if(ruleForm.statrTime && ruleForm.endTime&&ruleForm.statrTime>ruleForm.endTime){
        ElMessage.error('维修结束时间不能早于维修开始时间');
        return
      }else{
       let startDate = moment(ruleForm.statrTime).format('YYYY-MM-DD HH:mm:ss');
       let endDate = moment(ruleForm.endTime).format('YYYY-MM-DD HH:mm:ss');
        emit('repairReportingSubmit', {...ruleForm,startDate,endDate});
      }
    } else {
      console.log('数据填写不合法', fields);
    }
  });
};

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
};

const options = Array.from({ length: 10000 }).map((_, idx) => ({
  value: `${idx + 1}`,
  label: `${idx + 1}`
}));
// 维修状态
const statusArray = [
  {
    code: '1',
    name: '待维修'
  },
  {
    code: '2',
    name: '维修中'
  },
  {
    code: '3',
    name: '维修完成'
  },
  {
    code: '4',
    name: '维修失败'
  }
];
const handleClose = () => {
  dialogVisible.value = false;
  emit('update:dialogVisible', false);
};
</script>
<style lang="scss" scoped>
.detail-dialog-wrapper {
  :deep(.el-dialog) {
    width: 920px !important;
  // max-height: calc(max-content - 100px) !important;
    max-height: 800px;
    // top: 44px;
    background: #fff !important;
    .el-dialog__header {
      padding: 13px 30px 13px 30px !important;
      background: #fafafa;
      .el-dialog__headerbtn {
        top: 16px;
      }
    }
    .el-dialog__body {
      // padding: 0 30px 30px 30px !important;
      padding: 0 30px 20px 30px !important;
      height: max-content;
    }
    .el-dialog__footer {
      padding: 10px 30px !important;
    }
  }
  .dialog-content {
    width: 100%;
    height: 100%;
  }
  .demo-ruleForm {
    :deep(.el-form-item) {
      margin-top: 20px !important;
      .el-form-item__label{
        font-weight: 400;
      }
    }
  }
}
</style>
