<template>
  <!-- 应急养护工单 -->
  <div class="detail-dialog-wrapper">
    <el-dialog
      v-model="dialogVisible"
      title="应急养护工单"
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
        <div class="form-content">
          <el-row :gutter="50">
            <el-col :span="12">
              <el-form-item label="路段名称" prop="roadName">
                <el-input
                  v-model="ruleForm.roadName"
                  placeholder="请输入路段名称"
                >
                  <template #append>
                    <el-button :icon="Search" style="width: 30px; padding: 0" />
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="里程号">
                <div class="mileage-box">
                  <el-form-item prop="mileageStart">
                    <el-input
                      v-model="ruleForm.mileageStart"
                      placeholder="请输入里程号"
                      class="input-with-select"
                    >
                      <template #append>
                        <el-button
                          :icon="Search"
                          style="width: 30px; padding: 0"
                        />
                      </template>
                    </el-input>
                  </el-form-item>
                  &nbsp;至&nbsp;
                  <el-form-item prop="mileageEnd">
                    <el-input
                      v-model="ruleForm.mileageEnd"
                      placeholder="请输入里程号"
                      class="input-with-select"
                    >
                      <template #append>
                        <el-button
                          :icon="Search"
                          style="width: 30px; padding: 0"
                        />
                      </template>
                    </el-input>
                  </el-form-item>
                </div>
              </el-form-item>
              <el-form-item label="实施班组" prop="teamName">
                <el-input
                  v-model="ruleForm.teamName"
                  placeholder="请输入实施班组"
                >
                  <template #append>
                    <el-button :icon="Search" style="width: 30px; padding: 0" />
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="作业类型" prop="assignmentType">
                <el-select-v2
                  clearable
                  v-model="ruleForm.assignmentType"
                  placeholder="请选择作业类型"
                  :options="workTypeOptions"
                />
              </el-form-item>
              <el-form-item label="作业名称" prop="assignmentName">
                <el-input
                  v-model="ruleForm.assignmentName"
                  placeholder="请输入作业名称"
                >
                  <template #append>
                    <el-button :icon="Search" style="width: 30px; padding: 0" />
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="作业位置" prop="homeworkLocation">
                <el-input v-model="ruleForm.homeworkLocation" />
              </el-form-item>
              <el-form-item label="备注说明" prop="remark">
                <el-input v-model="ruleForm.remark" type="textarea" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="线路方向" prop="lineDirection">
                <el-input
                  v-model="ruleForm.lineDirection"
                  placeholder="请输入线路方向"
                >
                  <template #append>
                    <el-button :icon="Search" style="width: 30px; padding: 0" />
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="所在车道">
                <div class="mileage-box" style="justify-content: space-between">
                  <el-form-item prop="roadUnit">
                    <el-select-v2
                      clearable
                      v-model="ruleForm.roadUnit"
                      placeholder="请选择路段单元"
                      :options="roadUnitOptions"
                    />
                  </el-form-item>
                  <el-form-item prop="lane">
                    <el-select-v2
                      clearable
                      v-model="ruleForm.lane"
                      placeholder="请选择车道"
                      :options="laneOptions"
                    />
                  </el-form-item>
                </div>
              </el-form-item>
              <el-form-item label="要求结束时间" required>
                <el-col :span="11" style="padding: 0">
                  <el-form-item prop="endTimeDay" style="margin-top: 0!important">
                    <el-date-picker
                      v-model="ruleForm.endTimeDay"
                      type="date"
                      aria-label="请选择日期"
                      placeholder="请选择日期"
                      style="width: 100%"
                    />
                  </el-form-item>
                </el-col>
                <el-col class="text-center" :span="2" style="padding: 0">
                  <span class="text-gray-500">-</span>
                </el-col>
                <el-col :span="11" style="padding: 0">
                  <el-form-item prop="endTimeHour" style="margin-top: 0!important">
                    <el-time-picker
                      v-model="ruleForm.endTimeHour"
                      aria-label="请选择时间"
                      placeholder="请选择时间"
                      style="width: 100%"
                    />
                  </el-form-item>
                </el-col>
              </el-form-item>
              <el-form-item label="来源">
                <div class="mileage-box" style="justify-content: space-between">
                  <el-form-item prop="source">
                    <el-select-v2
                      clearable
                      v-model="ruleForm.source"
                      placeholder="请选择来源"
                      :options="sourceOptions"
                    />
                  </el-form-item>
                  <el-form-item prop="sourceOddOrder">
                    <el-select-v2
                      clearable
                      v-model="ruleForm.sourceOddOrder"
                      placeholder="请选择单号"
                      :options="sourceOddOrderOptions"
                    />
                  </el-form-item>
                </div>
              </el-form-item>
              <el-form-item label="地图位置" prop="location">
                <PositionSelect title="选择地图位置" :location="checkData.location" :isChoose="isChoose" @getLocation="getLocation" v-if="checkLocalVisible"/>
                <!-- <el-input
                  v-model="ruleForm.location"
                  placeholder="请输入地图位置"
                  style="width: 405px !important"
                  disabled
                >
                  <template #append>
                    <el-button
                      style="padding: 0; width: auto;background: #4f7aff;color: #fff;border-top-left-radius: 0;border-bottom-left-radius: 0;"
                      @click="handleLocation"
                    >
                      标识地图位置
                    </el-button>
                  </template>
                </el-input> -->
              </el-form-item>
              <el-form-item label="现场照片/视频" prop="">
            <MediaComponent :mediaItems="['https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg','https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg','https://media.w3.org/2010/05/sintel/trailer.mp4']"></MediaComponent>
              </el-form-item>
            </el-col>
          </el-row>
        </div>
          <el-form-item>
            <div style="text-align: right; width: 100%">
              <el-button @click="resetForm(ruleFormRef)">取消</el-button>
              <el-button type="primary" @click="submitForm(ruleFormRef)">
                确定下发
              </el-button>
            </div>
          </el-form-item>
        </el-form>
      </div>
      <!-- <template #footer>
        <div class="dialog-footer">
          <el-button @click="handleClose">取消</el-button>
          <el-button type="primary" @click="handleClose"> 提交 </el-button>
        </div>
      </template> -->
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { Search } from '@element-plus/icons-vue';
import MediaComponent from '@/components/MediaComponent/index.vue';
import type {FormInstance, FormRules } from 'element-plus';
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  }
});
const emit = defineEmits(['update:dialogVisible']);
const dialogVisible = computed({
  get: () => props.dialogVisible,
  set: value => emit('update:dialogVisible', value)
});

interface RuleForm {
  roadName: string;
  mileageStart: string;
  mileageEnd: string;
  teamName: string;
  assignmentType: string;
  assignmentName: string;
  lineDirection: string;
  homeworkLocation: string;
  remark: string;
  roadUnit: string;
  lane: string;
  endTimeDay: string;
  endTimeHour: string;
  source: string;
  sourceOddOrder: string;
  location: string;
}
const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive<RuleForm>({
  roadName: '',
  mileageStart: '',
  mileageEnd: '',
  teamName: '',
  assignmentType: '',
  assignmentName: '',
  lineDirection: '',
  homeworkLocation: '',
  remark: '',
  roadUnit: '',
  lane: '',
  endTimeDay: '',
  endTimeHour: '',
  source: '',
  sourceOddOrder: '',
  location: ''
});
const rules = reactive<FormRules<RuleForm>>({
  roadName: [{ required: true, message: '请输入路段名称', trigger: 'blur' }],
  mileageStart: [{ required: false, message: '请输入里程号', trigger: 'blur' }],
  mileageEnd: [{ required: false, message: '请输入里程号', trigger: 'blur' }],
  teamName: [{ required: true, message: '请输入实施班组', trigger: 'blur' }],
  assignmentType: [{ required: false, message: '请选择作业类型', trigger: 'blur' }],
  assignmentName: [{ required: true, message: '请输入作业名称', trigger: 'blur' }],
  lineDirection: [{ required: true, message: '请输入线路方向', trigger: 'blur' }],
  homeworkLocation: [{ required: false, message: '请输入作业位置', trigger: 'blur' }],
  remark: [{ required: false, message: '请输入备注说明', trigger: 'blur' }],
  roadUnit: [{ required: false, message: '请选择路段单元', trigger: 'blur' }],
  lane: [{ required: false, message: '请选择车道', trigger: 'blur' }],
  endTimeDay: [{ required: true, message: '请选择结束时间', trigger: 'blur' }],
  endTimeHour: [{ required: true, message: '请选择结束时间', trigger: 'blur' }],
  source: [{ required: false, message: '请选择来源', trigger: 'blur' }],
  sourceOddOrder: [{ required: false, message: '请选择单号', trigger: 'blur' }],
  location: [{ required: true, message: '请输入地图位置', trigger: 'blur' }],
});

const workTypeOptions = Array.from({ length: 5 }).map((_, idx) => ({
  value: `应急拖车${idx + 1}`,
  label: `应急拖车${idx + 1}`
}));
const sourceOptions = Array.from({ length: 5 }).map((_, idx) => ({
  value: `报警/抛洒物${idx + 1}`,
  label: `报警/抛洒物${idx + 1}`
}));
const sourceOddOrderOptions = Array.from({ length: 5 }).map((_, idx) => ({
  value: `抛洒物SJ111${idx + 1}`,
  label: `抛洒物SJ111${idx + 1}`
}));
const roadUnitOptions = Array.from({ length: 10000 }).map((_, idx) => ({
  value: `路段单元${idx + 1}`,
  label: `路段单元${idx + 1}`
}));
const laneOptions = Array.from({ length: 10000 }).map((_, idx) => ({
  value: `车道${idx + 1}`,
  label: `车道${idx + 1}`
}));

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      console.log('submit!');
    } else {
      console.log('error submit!', fields);
    }
  });
};

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  formEl.resetFields();
  handleClose();
};

const handleClose = () => {
  emit('update:dialogVisible', false);
};
const handleLocation = () => {
  console.log('handleLocation');
};
// 选取地图位置start
const checkData = ref({
  location :'',
  streetId:'',
  longitude:'',
  latitude:'',
  cityId:'',
  countyId:'',
  provinceId:'',
  detailAddress:'',
  address:'',
});
const checkLocalVisible = ref(true);
const isChoose = ref(false);
function getLocation(val: any) {
  ruleForm.location = val.address;
  checkData.value.location = val;
  checkData.value.streetId = val.streetId;
  checkData.value.longitude = val.longitude;
  checkData.value.latitude = val.latitude;
  checkData.value.cityId = val.cityId;
  checkData.value.countyId = val.countyId;
  checkData.value.provinceId = val.provinceId;
  checkData.value.detailAddress = val.detailAddress;
  checkData.value.address = val.address;
}
// 选取位置end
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
      max-height: max-content;
      overflow-y: auto;
    }
    .el-dialog__footer {
      padding: 10px 30px !important;
    }
  }
  .dialog-content {
    width: 100%;
    height: 100%;
  }
  .form-content{
    width: 100%;
    height: 600px !important;
    overflow-y: auto;
    :deep .el-row{
      margin-left: 0 !important;
      margin-right: 0 !important;
    }
     /* Webkit browsers (Chrome, Safari) */
    &::-webkit-scrollbar {
      width: 4px !important; /* 滚动条宽度 */
    }

    &::-webkit-scrollbar-track {
      background: #f1f1f1; /* 滚动条轨道背景颜色 */
    }

    &::-webkit-scrollbar-thumb {
      background: #c7c9cc !important; /* 滚动条滑块的颜色 */
      border-radius: 4px; /* 滑块圆角 */
    }

    &::-webkit-scrollbar-thumb:hover {
      background: #c7c9cc !important; /* 滑块悬停时的颜色 */
    }
    /* Firefox */
    scrollbar-width: thin; /* 滚动条宽度 */
    scrollbar-color: #c7c9cc #f1f1f1 !important; /* 滑块颜色 轨道颜色 */
  }
  .demo-ruleForm {
    :deep(.el-form-item) {
      margin-top: 20px !important;
      .el-form-item__label {
        font-weight: 400;
      }
    }
  }
  .mileage-box {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    .el-input {
      width: auto !important;
    }
    .el-select {
      width: 192px !important;
    }
    .el-form-item {
      margin-top: 0 !important;
    }
  }
}
</style>
