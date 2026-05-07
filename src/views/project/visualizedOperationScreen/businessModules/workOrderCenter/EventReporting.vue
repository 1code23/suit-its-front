<template>
  <!-- 事件上报 -->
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
        <div class="form-content">
          <el-row :gutter="50">
            <el-col :span="12">
              <el-form-item label="发生时间" required>
                <el-col :span="13" style="padding: 0">
                  <el-form-item
                    prop="endTimeDay"
                    style="margin-top: 0 !important"
                  >
                    <el-date-picker
                      v-model="ruleForm.endTimeDay"
                      type="datetime"
                      aria-label="请选择日期"
                      placeholder="请选择日期"
                      style="width: 100%"
                    />
                  </el-form-item>
                </el-col>
              </el-form-item>
              <el-form-item label="事件位置" prop="teamName">
                <el-select-v2
                  clearable
                  v-model="ruleForm.teamName"
                  placeholder="请选择事件位置"
                  :options="workTypeOptions"
                />
              </el-form-item>
              <el-form-item label="所在车道" prop="lane">
                <el-select-v2
                  clearable
                  v-model="ruleForm.lane"
                  placeholder="请选择所在车道"
                  :options="laneOptions"
                />
              </el-form-item>
              <el-form-item label="事件类型" prop="lineDirection">
                <el-select-v2
                  clearable
                  v-model="ruleForm.lineDirection"
                  placeholder="请选择事件类型"
                  :options="eventOptions"
                />
              </el-form-item>
              <el-form-item label="死亡人数" prop="roadUnit">
                <el-input
                  v-model="ruleForm.roadUnit"
                  type="number"
                  placeholder="请输入数字"
                >
                  <template #append>人</template>
                </el-input>
              </el-form-item>
              <el-form-item label="事故车数" prop="homeworkLocation">
                <el-input
                  v-model="ruleForm.homeworkLocation"
                  type="number"
                  placeholder="请输入数字"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="事件来源" prop="source">
                <el-select-v2
                  clearable
                  v-model="ruleForm.source"
                  placeholder="请选择事件来源"
                  :options="sourceOddOrderOptions"
                />
              </el-form-item>
              <el-form-item label="关联摄像头" prop="assignmentType">
                <el-select-v2
                  clearable
                  multiple
                  v-model="ruleForm.assignmentType"
                  placeholder="请选择关联摄像头"
                  :options="largeCategoryOptions"
                />
              </el-form-item>
              <el-form-item label="现场照片" prop="imgList">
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
              <el-form-item label="录像回放" prop="videoList">
                <div style="display: flex; justify-items: left;align-items: start">
                  <video width="97px" height="97px" style="margin: 8px"
                    :src="app.fileUrl + 'img/' + '423d28ee-aa4c-465d-a189-ad02f742c592.mp4'"
                  ></video>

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
                  :file-list="videoList"
                  list-type="picture-card"
                >
                  <el-icon class="avatar-uploader-icon"><Plus /></el-icon>
                </el-upload>
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="里程" prop="mileageStart">
                <div class="mileage-box" style="justify-content: space-between">
                  <el-form-item prop="mileageStart">
                    <el-select-v2
                      clearable
                      v-model="ruleForm.mileageStart"
                      placeholder="请选择起始里程号"
                      :options="roadUnitOptions"
                    />
                  </el-form-item>
                  <el-form-item prop="mileageEnd">
                    <el-select-v2
                      clearable
                      v-model="ruleForm.mileageEnd"
                      placeholder="请选择结束里程号"
                      :options="laneOptions"
                    />
                  </el-form-item>
                </div>
              </el-form-item>
              <el-form-item label="是否有边坡" prop="isSlope">
                <el-radio-group v-model="ruleForm.isSlope">
                  <el-radio value="1">是</el-radio>
                  <el-radio value="2">否</el-radio>
                </el-radio-group>
              </el-form-item>
              <el-form-item label="地图位置" prop="location">
                <PositionSelect
                  title="选择地图位置"
                  :location="checkData.location"
                  :isChoose="isChoose"
                  @getLocation="getLocation"
                  v-if="checkLocalVisible"
                />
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
              <el-form-item label="现场情况" prop="situation">
                <el-input
                  placeholder="请输入现场情况"
                  v-model="ruleForm.situation"
                  type="textarea"
                />
              </el-form-item>
              <el-form-item label="受伤人数" prop="peopleNum">
                <el-input
                  v-model="ruleForm.peopleNum"
                  type="number"
                  placeholder="请输入数字"
                  ><template #append>人</template>
                </el-input>
              </el-form-item>
              <el-form-item label="涉事车牌" prop="licensePlate">
                <el-input
                  placeholder="请输入车牌"
                  v-model="ruleForm.licensePlate"
                />
              </el-form-item>
              <el-form-item label="造成拥堵（m）" prop="trafficJam">
                <el-input v-model="ruleForm.trafficJam" placeholder="请输入">
                </el-input>
              </el-form-item>
              <el-form-item label="是否有影响对向车道" prop="effect">
                <el-radio-group v-model="ruleForm.effect">
                  <el-radio value="1">是</el-radio>
                  <el-radio value="2">否</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
          </el-row>
        </div>
          <el-form-item>
            <div style="text-align: right; width: 100%" class="dialog-footer">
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
import type {FormInstance, FormRules, UploadUserFile} from 'element-plus';
import {  onMounted,watch } from 'vue';
import useStore from "@/store";
const { app } = useStore();
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  info:{
    type: Object,
    required: false,
    default: () => ({})
  },
  title:{
    type: String,
    required: false,
    default: '事件上报'
  },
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
  assignmentType: Array<string>;
  grade: string;
  assignmentName: string;
  lineDirection: string;
  diseaseConstruction: string;
  homeworkLocation: string;
  remark: string;
  licensePlate: string;
  situation: string;
  roadUnit: string;
  effect: string;
  trafficJam: string;
  peopleNum: string;
  lane: string;
  endTimeDay: string;
  endTimeHour: string;
  source: string;
  sourceOddOrder: string;
  location: string;
  isSlope: string;
}
const ruleFormRef = ref<FormInstance>();
const ruleForm = reactive<RuleForm>({
  roadName: '',
  mileageStart: 'K4+101',
  mileageEnd: 'k4+700',
  teamName: '飞安隧道_上行_空间001',
  assignmentType: ['枪型摄像头K4+100'],
  grade: '',
  assignmentName: '',
  lineDirection: '两车相撞',
  diseaseConstruction: '',
  homeworkLocation: '2',
  remark: '',
  licensePlate: '粤AH123，粤AH222',
  situation: '',
  roadUnit: '',
  effect: '2',
  trafficJam: '',
  peopleNum: '',
  lane: '1，2车道，应急车道',
  endTimeDay: '20250301 10:00:00',
  endTimeHour: '',
  source: '视频报警',
  sourceOddOrder: '',
  location: '',
  isSlope:'2'
});
const rules = reactive<FormRules<RuleForm>>({
  roadName: [{ required: true, message: '请输入路段名称', trigger: 'blur' }],
  mileageStart: [
    { required: true, message: '请选择起始里程', trigger: 'blur' }
  ],
  mileageEnd: [{ required: true, message: '请选择结束里程', trigger: 'blur' }],
  teamName: [{ required: true, message: '请选择事件位置', trigger: 'blur' }],
  // assignmentType: [
  //   { required: true, message: '请选择关联摄像头', trigger: 'blur' }
  // ],
  assignmentName: [
    { required: true, message: '请输入病害单名称', trigger: 'blur' }
  ],
  lineDirection: [
    { required: true, message: '请选择事件类型', trigger: 'blur' }
  ],
  // homeworkLocation: [{ required: false, message: '请输入作业位置', trigger: 'blur' }],
  remark: [{ required: true, message: '请输入病害描述', trigger: 'blur' }],
  // roadUnit: [{ required: false, message: '请选择路段单元', trigger: 'blur' }],
  lane: [{ required: true, message: '请选择车道', trigger: 'blur' }],
  endTimeDay: [{ required: true, message: '请选择发生日期', trigger: 'blur' }],
  endTimeHour: [{ required: true, message: '请选择发生时间', trigger: 'blur' }],
  // source: [{ required: false, message: '请选择来源', trigger: 'blur' }],
  // sourceOddOrder: [{ required: false, message: '请选择单号', trigger: 'blur' }],
  location: [{ required: true, message: '请选择地图位置', trigger: 'blur' }],
});

const workTypeOptions = [
  {value: `k4+700`, label: `k4+700`}
]

const laneOptions = Array.from({ length: 5 }).map((_, idx) => ({
  value: `车道${idx + 1}`,
  label: `车道${idx + 1}`
}));
const eventOptions = Array.from({ length: 5 }).map((_, idx) => ({
  value: `交通事故${idx + 1}`,
  label: `交通违规${idx + 1}`
}));
const sourceOddOrderOptions = Array.from({ length: 5 }).map((_, idx) => ({
  value: `抛洒物SJ111${idx + 1}`,
  label: `抛洒物SJ111${idx + 1}`
}));
const largeCategoryOptions = [
  { value: '枪型摄像头1', label: '枪型摄像头NK12+2001' },
  { value: '枪型摄像头2', label: '枪型摄像头NK13+2002' },
  { value: '枪型摄像头3', label: '枪型摄像头NK14+2003' },
]
const roadUnitOptions = [
  { value: 'k4+101', label: 'k4+101' }
]
const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      console.log('submit!');
      handleClose();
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
  location: '',
  streetId: '',
  longitude: '',
  latitude: '',
  cityId: '',
  countyId: '',
  provinceId: '',
  detailAddress: '',
  address: ''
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
const imgList = ref<UploadUserFile[]>([]);

const videoList = ref<UploadUserFile[]>([]);

imgList.value = [
  {
    name: 'tupian.png',
    url: app.fileUrl + 'img/' + 'fb354f9a-0860-48a5-9030-f2332c6ce4d3.png',
  },
]

videoList.value = [
  // {
  //   name: 'shipin.mp4',
  //   url: app.fileUrl + 'img/' + '423d28ee-aa4c-465d-a189-ad02f742c592.mp4',
  // },
]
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
watch(
  () => props.info,
  (newValue) => {
    ruleForm.roadUnit = props.info.roadUnit;
    ruleForm.homeworkLocation = props.info.homeworkLocation;
    ruleForm.situation = props.info.situation;
    // imgList.value = ['https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg'];
  },
  { deep: true } // 深度监听对象变化
);
</script>
<style lang="scss" scoped>
.detail-dialog-wrapper {
  width: 100% !important;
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
      padding: 0 30px 20px 30px !important;
      max-height: max-content;
      // overflow-y: auto;
      width: 100%;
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
