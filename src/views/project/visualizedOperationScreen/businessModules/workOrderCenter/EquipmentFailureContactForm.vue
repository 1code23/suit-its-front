<template>
  <!-- 设备故障联系单 -->
  <div class="detail-dialog-wrapper">
    <el-dialog
      v-model="dialogVisible"
      title="设备故障联系单"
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
              <el-form-item label="构建类型" prop="mileageStart">
                <div class="mileage-box" style="justify-content: space-between">
                  <el-form-item prop="mileageStart">
                    <el-select-v2
                      clearable
                      v-model="ruleForm.mileageStart"
                      placeholder="请选择构建大类"
                      :options="largeCategoryOptions"
                    />
                  </el-form-item>
                  <el-form-item prop="mileageEnd">
                    <el-select-v2
                      clearable
                      v-model="ruleForm.mileageEnd"
                      placeholder="请选择构建小类"
                      :options="roadUnitOptions"
                    />
                  </el-form-item>
                </div>
              </el-form-item>
              <el-form-item label="病害类型" prop="assignmentType">
                <el-select-v2
                  clearable
                  v-model="ruleForm.assignmentType"
                  placeholder="请选择病害类型"
                  :options="workTypeOptions"
                />
              </el-form-item>
              <el-form-item label="病害单名称" prop="assignmentName">
                <el-input
                  v-model="ruleForm.assignmentName"
                  placeholder="请输入病害单名称"
                >
                  <template #append>
                    <el-button :icon="Search" style="width: 30px; padding: 0" />
                  </template>
                </el-input>
              </el-form-item>
              <!-- <el-form-item label="作业位置" prop="homeworkLocation">
                <el-input v-model="ruleForm.homeworkLocation" />
              </el-form-item> -->
              <el-form-item label="病害描述" prop="remark">
                <el-input v-model="ruleForm.remark" type="textarea" />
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
               <el-form-item label="病害照片/短视频" prop="">
                <el-upload
                  action="#"
                  ref="uploadRef"
                  :auto-upload="false"
                  :http-request="upload"
                  :limit="3"
                  :on-preview="handlePictureCardPreview"
                  :on-remove="handleRemove"
                  multiple
                  :on-change="handleChangePic"
                  :file-list="imgList"
                  list-type="picture-card"
                >
                  <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
                </el-upload>

              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="紧急程度" prop="lineDirection">
                <el-input
                  v-model="ruleForm.lineDirection"
                  placeholder="请输入紧急程度"
                >
                  <template #append>
                    <el-button :icon="Search" style="width: 30px; padding: 0" />
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item label="病害构建" prop="diseaseConstruction">
                 <el-button type="primary" @click="constructionCheck">选择</el-button>
              </el-form-item>
              <el-form-item label="病害范围">
                <div class="mileage-box" style="justify-content: space-between">
                  <el-form-item prop="roadUnit">
                    <el-input
                  v-model="ruleForm.roadUnit"
                  type="number"
                  placeholder="请输入数字"
                >
                </el-input>
                  </el-form-item>
                  <el-form-item prop="lane">
                    <el-select-v2
                      clearable
                      v-model="ruleForm.lane"
                      placeholder="请选择单位"
                      :options="laneOptions"
                    />
                  </el-form-item>
                </div>
              </el-form-item>
               <el-form-item label="位置描述" prop="describe">
                <el-input placeholder="请输入位置描述" v-model="ruleForm.describe" type="textarea" />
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
               <el-form-item label="等级评价" prop="grade">
                <el-select-v2
                  clearable
                  v-model="ruleForm.grade"
                  placeholder="请选择"
                  :options="gradeTypeOptions"
                />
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
            </el-col>
          </el-row>
        </div>
          <el-form-item>
            <div style="text-align: right; width: 100%">
              <el-button @click="resetForm(ruleFormRef)">保存</el-button>
              <el-button type="primary" @click="submitForm(ruleFormRef)">
                提交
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
  grade: string;
  assignmentName: string;
  lineDirection: string;
  diseaseConstruction: string;
  homeworkLocation: string;
  remark: string;
  describe: string;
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
  grade: '',
  assignmentName: '',
  lineDirection: '',
  diseaseConstruction: '',
  homeworkLocation: '',
  remark: '',
  describe: '',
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
  mileageStart: [{ required: true, message: '请选择构建大类', trigger: 'blur' }],
  mileageEnd: [{ required: true, message: '请选择构建小类', trigger: 'blur' }],
  teamName: [{ required: true, message: '请输入实施班组', trigger: 'blur' }],
  assignmentType: [{ required: true, message: '请选择病害类型', trigger: 'blur' }],
  assignmentName: [{ required: true, message: '请输入病害单名称', trigger: 'blur' }],
  lineDirection: [{ required: true, message: '请输入紧急程度', trigger: 'blur' }],
  // homeworkLocation: [{ required: false, message: '请输入作业位置', trigger: 'blur' }],
  remark: [{ required: true, message: '请输入病害描述', trigger: 'blur' }],
  // roadUnit: [{ required: false, message: '请选择路段单元', trigger: 'blur' }],
  // lane: [{ required: false, message: '请选择车道', trigger: 'blur' }],
  // endTimeDay: [{ required: true, message: '请选择结束时间', trigger: 'blur' }],
  // endTimeHour: [{ required: true, message: '请选择结束时间', trigger: 'blur' }],
  // source: [{ required: false, message: '请选择来源', trigger: 'blur' }],
  // sourceOddOrder: [{ required: false, message: '请选择单号', trigger: 'blur' }],
  // location: [{ required: true, message: '请输入地图位置', trigger: 'blur' }],
});

const workTypeOptions = Array.from({ length: 5 }).map((_, idx) => ({
  value: `病害类型${idx + 1}`,
  label: `病害类型${idx + 1}`
}));
const gradeTypeOptions = Array.from({ length: 5 }).map((_, idx) => ({
  value: `等级评价${idx + 1}`,
  label: `等级评价${idx + 1}`
}));
const sourceOptions = Array.from({ length: 5 }).map((_, idx) => ({
  value: `报警/抛洒物${idx + 1}`,
  label: `报警/抛洒物${idx + 1}`
}));
const sourceOddOrderOptions = Array.from({ length: 5 }).map((_, idx) => ({
  value: `单号SJ111${idx + 1}`,
  label: `单号SJ111${idx + 1}`
}));
const largeCategoryOptions = Array.from({ length: 10000 }).map((_, idx) => ({
  value: `构建大类${idx + 1}`,
  label: `构建大类${idx + 1}`
}));
const roadUnitOptions = Array.from({ length: 10000 }).map((_, idx) => ({
  value: `构建小类${idx + 1}`,
  label: `构建小类${idx + 1}`
}));
const laneOptions = Array.from({ length: 10000 }).map((_, idx) => ({
  value: `单位${idx + 1}`,
  label: `单位${idx + 1}`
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
const constructionCheck = () => {
  console.log('constructionCheck');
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
// 上传图片start
const imgList = ref<any[]>([]);
const upload = (file: any) => {
  imgList.value.push(file);
};
const handlePictureCardPreview = (file: any) => {
  console.log(file);
};
const handleRemove = (file: any, fileList: any) => {
  console.log(file, fileList);
  fileList.splice(fileList.indexOf(file), 1);
};
const handleChangePic = (file: any, fileList: any) => {
  console.log(file, fileList);
};
// 上传图片end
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
