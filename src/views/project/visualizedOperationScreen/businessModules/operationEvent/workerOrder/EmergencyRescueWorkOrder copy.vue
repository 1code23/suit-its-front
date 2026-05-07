<template>
  <!-- 应急救援工单在使用的页面 -->
  <div class="detail-dialog-wrapper">
    <el-dialog
      v-model="dialogVisible"
      :title="formDialogTitle"
      :before-close="() => handleClose(formRef)"
    >
      <div class="dialog-content">
        <el-form
          ref="formRef"
          :model="formData"
          :rules="formRules"
          label-width="auto"
          class="demo-ruleForm"
          label-position="top"
          status-iconx
        >
          <div class="form-content">
            <el-row :gutter="50">
              <el-col :span="12">
                <el-form-item label="路段名称" prop="roadId">
                  <el-select
                    v-model="formData.roadId"
                    placeholder="请选择路段名称"
                    filterable
                    @change="handleRoadChange"
                  >
                    <el-option
                      v-for="item in roadNameOptions"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="所在车道" prop="structureId">
                  <el-row :gutter="10">
                    <el-col :span="14">
                      <el-select
                        v-model="formData.roadSegmentUnit"
                        :disabled="!formData.roadDirectionId"
                        placeholder="请选择路段单元"
                        filterable
                        style="width: 100% !important;min-width:209px!important"
                        @change="handleRoadSegmentUnitChange"
                      >
                        <el-option
                          v-for="item in roadSegmentUnitOptions"
                          :key="item.id"
                          :label="item.name"
                          :value="item.id"
                        ></el-option>
                      </el-select>
                    </el-col>

                    <el-col :span="10">
                      <el-select
                        v-model="formData.structureId"
                        :disabled="!formData.roadSegmentUnit"
                        placeholder="请选择车道"
                        filterable
                        style="width: 100% !important;min-width:147px!important;"
                        @change="handleLineChange"
                      >
                        <el-option
                          v-for="item in lineOptions"
                          :key="item.id"
                          :label="item.name"
                          :value="item.id"
                        >
                        </el-option>
                      </el-select>
                    </el-col>
                  </el-row>
                </el-form-item>
                <el-form-item label="实施班组" prop="opWorkingTeamId">
                  <el-select
                    v-model="formData.opWorkingTeamId"
                    placeholder="请选择实施班组"
                    filterable
                  >
                    <el-option
                      v-for="item in teamOptions"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="作业类型" prop="opEmergencyType">
                  <el-select
                    v-model="formData.opEmergencyType"
                    placeholder="请选择作业类型"
                    filterable
                    clearable
                    @change="handleWorkTypeChange"
                  >
                    <el-option
                      v-for="item in workTypeOptions"
                      :key="item.code"
                      :label="item.name"
                      :value="item.code"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="作业名称" prop="name">
                  <el-input
                    v-model="formData.name"
                    placeholder="请输入作业名称"
                  >
                  </el-input>
                </el-form-item>

                <el-form-item label="备注说明" prop="remark">
                  <el-input
                    v-model="formData.remark"
                    placeholder="请输入备注说明"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="线路方向"
                  prop="roadDirectionId"
                  label-width="130"
                >
                  <el-select
                    v-model="formData.roadDirectionId"
                    :disabled="!formData.roadId"
                    placeholder="请选择线路方向"
                    filterable
                    @change="handleRoadDirectionChange"
                  >
                    <el-option
                      v-for="item in roadDirectionOptions"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="里程号" prop="startMileageId">
                  <div class="flex">
                    <el-row>
                      <el-col :span="11">
                        <el-select-v2
                          v-model="formData.startMileageId"
                          :disabled="!formData.structureId"
                          :options="mileageOptions"
                          filterable
                          :props="{
                            label: 'mileage',
                            value: 'id'
                          }"
                          placeholder="请选择起始里程号"
                          style="width: 100% !important;min-width:172px!important"
                          @change="handleStartMileageChange"
                        >
                        </el-select-v2>
                      </el-col>

                      <el-col :span="2" style="text-align: center;">--</el-col>

                      <el-col :span="11">
                        <el-select-v2
                          v-model="formData.endMileageId"
                          :disabled="!formData.structureId"
                          :options="mileageOptions"
                          filterable
                          :props="{
                            label: 'mileage',
                            value: 'id'
                          }"
                          placeholder="请选择结束里程号"
                          @change="handleEndMileageChange"
                          style="width: 100% !important;min-width:172px!important"
                        >
                        </el-select-v2>
                      </el-col>
                    </el-row>
                  </div>
                </el-form-item>
                <el-form-item
                  label="要求结束时间"
                  prop="planEndTime"
                  label-width="130"
                >
                  <el-date-picker
                    format="YYYY-MM-DD HH:mm:ss"
                    value-format="x"
                    type="datetime"
                    placeholder="请选择要求结束时间"
                    v-model="formData.planEndTime"
                  >
                  </el-date-picker>
                </el-form-item>
                <el-form-item label="来源" prop="sourceId" label-width="130">
                  <el-row :gutter="10">
                    <el-col :span="12">
                      <el-select
                        v-model="formData.sourceType"
                        :disabled="true"
                        placeholder="请选择类型"
                        filterable
                        clearable
                        @change="handleSourceTypeChange"
                        style="width: 100% !important;min-width:178px!important"
                      >
                        <el-option
                          v-for="item in typeOptions"
                          :key="item.code"
                          :label="item.name"
                          :value="item.code"
                        ></el-option>
                      </el-select>
                    </el-col>

                    <el-col :span="12">
                      <el-select
                        v-model="formData.sourceNum"
                        :disabled="true"
                        placeholder="请选择单号"
                        filterable
                        clearable
                        style="width: 100% !important;min-width:178px!important"
                      >
                        <el-option
                          v-for="item in orderNumOptions"
                          :key="item.code"
                          :label="item.label"
                          :value="item.code"
                        >
                        </el-option>
                      </el-select>
                    </el-col>
                  </el-row>
                </el-form-item>
                <el-form-item label="作业位置" prop="opEmergencyPosition">
                  <el-input
                    v-model="formData.opEmergencyPosition"
                    placeholder="请输入作业位置"
                  ></el-input>
                </el-form-item>
                <el-form-item label="地图定位" prop="mapPosition">
                  <PositionSelect
                    title="选择位置"
                    :location="formData.mapLocation"
                    :isChoose="hasPosition"
                    style="align-items: center"
                    @getLocation="handleGetPosition"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="现场照片">
                  <el-upload
                    v-model:file-list="picFileList"
                    ref="picFileRef"
                    :auto-upload="false"
                    action="#"
                    accept="image/jpg,image/jpeg,image/png"
                    list-type="picture-card"
                    :limit="3"
                    :before-upload="handlePicBeforeUpload"
                    :on-remove="handleRemovePic"
                    :on-preview="handlePreviewPic"
                    :on-exceed="handleExceedPic"
                  >
                    <el-icon><Plus /></el-icon>
                  </el-upload>
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item label="现场视频">
                  <el-upload
                    v-model:file-list="videoFileList"
                    ref="videoFileRef"
                    :auto-upload="false"
                    action="#"
                    accept="video/mp4,video/avi,video/mov,video/flv"
                    list-type="picture-card"
                    :limit="3"
                    :before-upload="handleVideoBeforeUpload"
                    :on-exceed="handleExceedVideo"
                  >
                    <el-icon><Plus /></el-icon>

                    <template #file="{ file, index }">
                      <video
                        :src="file.url"
                        height="95"
                        width="100%"
                        disablePictureInPicture="true"
                        controlslist="nodownload noplaybackrate"
                        :id="'video-' + index"
                      ></video>

                      <span class="el-upload-list__item-actions">
                        <span
                          class="el-upload-list__item-preview"
                          @click="handlePreviewVideo(index)"
                        >
                          <el-icon><zoom-in /></el-icon>
                        </span>
                        <span
                          class="el-upload-list__item-delete"
                          @click="handleRemoveVideo(file, index)"
                        >
                          <el-icon><Delete /></el-icon>
                        </span>
                      </span>
                    </template>
                  </el-upload>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
          <el-form-item>
            <div style="text-align: right; width: 100%">
              <el-button @click="handleClose(formRef)">取消</el-button>
              <el-button type="primary" @click="handleSubmit(formRef)">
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
import {
  ElMessage,
  FormInstance,
  UploadFile,
  UploadInstance,
  UploadProps,
  UploadUserFile
} from 'element-plus';
import { ref, reactive, defineProps, defineEmits } from 'vue';
import useStore from '@/store';
const dialogVisible = ref<boolean>(true);
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const props = defineProps({
  info: {
    type: Object,
    default: () => {}
  }
});
watch(props.info,()=>{
  handleOpenDialog();
})
let apiRequest: any;
// 表单配置
const formRef = ref<FormInstance>();
const formRules = reactive<any>({
  mapPosition: [{ required: true, message: '请选择地图定位', trigger: 'blur' }],
  roadId: [{ required: true, message: '请选择路段名称', trigger: 'change' }],
  roadDirectionId: [
    { required: true, message: '请选择线路方向', trigger: 'change' }
  ],
  structureId: [
    { required: true, message: '请选择所在车道', trigger: 'change' }
  ],
  opWorkingTeamId: [
    { required: true, message: '请选择实施班组', trigger: 'change' }
  ],
  planEndTime: [{ required: true, message: '要求结束时间', trigger: 'change' }],
  name: [{ required: true, message: '请输入作业名称', trigger: 'change' }],
  opEmergencyPosition: [
    { required: true, message: '请输入作业位置', trigger: 'change' }
  ]
});
const formData = reactive(<any>{});
const formDialogVisible = ref(false);
const formDialogLoading = ref(false);
const formDialogTitle = ref('');
let extraFormData: null;
const sourceOptions = ref<any>([]);
const sourceOddOrderOptions = ref<any>([]);

// -------------------------下拉数据-------------------------
// 路段名称
const roadNameOptions = ref<any>([]);
// const roadNameOptions = computed<any>(() => {
//   return originalProjectList.value.filter((v: any) => v.treeLevel === 2);
// });
// 线路方向
const roadDirectionOptions = ref<any>([]);
// const roadDirectionOptions = computed<any>(() => {
//   return originalProjectList.value.filter(
//     (v: any) => v.parentId === formData.roadId
//   );
// });
// 路段单元
const roadSegmentUnitOptions = ref<any>([]);
// const roadSegmentUnitOptions = computed<any>(() => {
//   return originalProjectList.value.filter(
//     (v: any) => v.parentId === formData.roadDirectionId
//   );
// });
// 所在车道
const lineOptions = ref<any>([]);
// const lineOptions = computed<any>(() => {
//   return originalProjectList.value.filter(
//     (v: any) => v.parentId === formData.roadSegmentUnit
//   );
// });
// 桩号
let originalMileageList: any[] = [];
const mileageOptions = ref<any>([]);
// 实施班组
const teamOptions = ref<any>([]);
// 作业类型
const workTypeOptions = ref<any>([]);
// 来源类型
const typeOptions = ref<any>(app.dictMap['order_source_type']);
// 来源单号
const orderNumOptions = ref<any>([]);

// 项目空间分解列表数据
const originalProjectList = ref<any>([]);

// 作业名称=路段名称+作业类型
let roadNameText = '';
let workTypeText = '';
watch(
  () => [formData.roadId, formData.opEmergencyType],
  () => {
    formData.name = `${roadNameText || ''}${workTypeText || ''}`;
  }
);

// 作业位置=路段名称+线路方向+所在车道+里程号
let roadDirectionText = '';
let lineText = '';
let segmentUnitText = '';
let startMileageText = '';
let endMileageText = '';
watch(
  () => [
    formData.roadId,
    formData.roadDirectionId,
    formData.structureId,
    formData.startMileageId,
    formData.endMileageId
  ],
  () => {
    formData.opEmergencyPosition = `${roadNameText || ''}${roadDirectionText ? '/' + roadDirectionText : ''}${
      segmentUnitText ? '/' + segmentUnitText : ''
    }${
      lineText ? '/' + lineText : ''
    }${startMileageText ? '/' + startMileageText : ''}${endMileageText ? '-' + endMileageText : ''}`;
  }
);

// 地图选点
const hasPosition = ref(false);

/**
 * 选择点位
 */
const handleGetPosition = ({ longitude, latitude, address }: any) => {
  formData.mapLocation = { longitude, latitude, address };
  // 经纬度
  formData.mapPosition = longitude + ',' + latitude;
  formData.mapPositionInfo = address;
  if (formRef.value) {
    formRef.value.clearValidate('mapPosition');
  }
};

const emits = defineEmits(['handleRefresh','closeDialog']);

// 定义 row 的类型
interface RowType {
  planEndTime?: number;
  emergencyOrderClass?: string;
}

/**
 * 打开弹窗
 * @param row 初始表单数据
 * @param extraParams 额外信息
 */
const handleOpenDialog = async () => {
  console.log('props.info', props.info,props.info.dialogTitle);
  const { api }: any = await proxy.$api();
  apiRequest = api;
  formDialogVisible.value = true;
  formDialogLoading.value = true;
  formData.id = props.info.id;
  // formData.sourceType = 'op_emergency';
  formData.sourceType =  (props.info.comeinType&&props.info.comeinType=='alertDetails')?'op_alert':'op_emergency';
  formData.sourceNum = props.info.code;
  formData.sourceId = props.info.id;
  // formData.sourceType = props.info.sourceType;
  // formData.sourceNum = props.info.sourceNum;
  formDialogTitle.value = props.info.dialogTitle;
  workTypeOptions.value = app.dictMap[props.info.emergencyOrderClass + '_type'];
  // 获取路段信息
  await getRoadList();
  // 获取桩号信息
  // await getMileageList(props.info.structureId);
  // 获取班组信息
  getTeamList();
  // 数据回显
  Object.assign(formData, {planEndTime:props.info.planEndTime,emergencyOrderClass:props.info.emergencyOrderClass});
};
handleOpenDialog();

/**
 * 关闭弹窗
 * @param formEl 表单实例
 */
const handleClose = (formEl: any,isRefresh = false) => {
  formEl.resetFields();
  picFileList.value = [];
  picFileRef?.value?.clearFiles();
  videoFileList.value = [];
  videoFileRef?.value?.clearFiles();
  Object.keys(formData).forEach(key => {
    delete formData[key];
  });
  dialogVisible.value = false;
  emits('closeDialog', {isRefresh:isRefresh?true:false});
};

/**
 * 提交表单
 * @param formEl 表单实例
 */
const handleSubmit = async (formEl: any) => {
  // 判断实例是否为空
  if (!formEl) return;
  await formEl.validate(async (valid: boolean) => {
    if (valid) {
      formDialogLoading.value = true;

      try {
        const dataSource = { ...formData };
        dataSource.projectId= app.projectId
        dataSource.structureName = roadNameText;
        // dataSource.sourceId = orderNumOptions.value.find(
        //   (v: any) => v.code === formData.sourceNum
        // )?.value;
        dataSource.startMileageName = mileageOptions.value.find(
          (v: any) => v.id == formData.startMileageId
        )?.mileage;
        dataSource.endMileageName = mileageOptions.value.find(
          (v: any) => v.id == formData.endMileageId
        )?.mileage;

        // 上传图片
        Object.assign(
          dataSource,
          await uploadAttachment(
            picFileList.value,
            dataSource.opEmergencyDocId,
            '图片'
          )
        );
        // 删除图片
        await deleteAttachments(delPicFileIds, '图片');
        // 上传视频
        Object.assign(
          dataSource,
          await uploadAttachment(
            videoFileList.value,
            dataSource.opEmergencyDocId,
            '视频'
          )
        );
        // 删除视频
        await deleteAttachments(delVideoFileIds, '视频');
        dataSource.id=''
        const res = await apiRequest.opEmergencyOrderRest.save.request(
          {...dataSource},
          dataSource
        );

        if (res && res.success) {
          ElMessage.success(res.message);

          emits('handleRefresh', extraFormData);
          handleClose(formEl,true);
        } else {
          ElMessage.error(res.message);
        }
      } catch (error) {
        console.log('🚀 ~ eventForm_Comp.vue ~ error:', error);
      }

      formDialogLoading.value = false;
    }
  });
};

/**
 * 批量上传文件
 * @param fileList 需要上传的文件列表
 * @param existingId 已存在的附件id
 * @param type 文件类型
 */
const uploadAttachment = async (
  fileList: UploadUserFile[],
  existingId: number,
  type: string
) => {
  if (
    Array.isArray(fileList) &&
    fileList.length > 0 &&
    fileList[0].status === 'ready' &&
    fileList[0].raw
  ) {
    let uploadId = existingId;
    try {
      uploadId = await handleUpload(fileList[0].raw, uploadId);
      return { opEmergencyDocId: uploadId };
    } catch (error) {
      console.error(`上传${type}失败:`, error);
      ElMessage.error(`上传${type}失败`);
      throw error;
    }
  }
  return {};
};

/**
 * 批量删除文件
 * @param ids 需要删除的文件ids
 * @param type 被删除的文件类型
 */
const deleteAttachments = async (ids: number[], type: string) => {
  if (ids.length > 0) {
    try {
      await Promise.all(
        ids.map(id => apiRequest.docRest.deleteAttach.request({ id }))
      );
    } catch (error) {
      console.error(`删除${type}失败:`, error);
      ElMessage.error(`删除${type}失败`);
      throw error;
    }
  }
};

/**
 * 批量处理文件上传
 * @param file 当前上传的文件
 * @param uploadId 上传附件的id
 */
const handleUpload = async (file: any, uploadId: any) => {
  const formdataFile = new FormData();
  formdataFile.append('attach', file);

  // 如果 uploadId 存在，则将其作为参数传入
  if (uploadId) {
    formdataFile.append('docId', uploadId);
  }

  const { result } = await apiRequest.docRest.uploadDoc.request(
    {},
    { data: formdataFile }
  );
  return result.id; // 返回上传后的 docId
};

// 上传附件配置--图片
const picFileList = ref<UploadUserFile[]>([]);
const picFileRef = ref<UploadInstance>();
const dialogImageUrl = ref('');
const dialogImageVisible = ref(false);

/**
 * 限制上传类型--图片
 */
const handlePicBeforeUpload: UploadProps['beforeUpload'] = file => {
  const ext = file.name.substring(file.name.lastIndexOf('.') + 1);
  const extension = ext === 'jpg' || ext === 'jpeg' || ext === 'png';
  if (!extension) {
    ElMessage.error('只能上传jpg/png类型图片');
    return false;
  }
};

/**
 * 处理删除--图片
 */
let delPicFileIds: number[] = [];
const handleRemovePic: UploadProps['onRemove'] = (uploadFile, uploadFiles) => {
  picFileList.value = uploadFiles;
  if (uploadFile.status === 'success') {
    delPicFileIds.push(uploadFile.uid);
  }
};

/**
 * 预览附件--图片
 */
const handlePreviewPic: UploadProps['onPreview'] = uploadFile => {
  dialogImageUrl.value = uploadFile.url!;
  dialogImageVisible.value = true;
};

/**
 * 上传超出--图片
 */
const handleExceedPic: UploadProps['onExceed'] = () => {
  ElMessage.warning('图片最多上传3张');
};

// 上传附件配置--视频
const videoFileList = ref<UploadUserFile[]>([]);
const videoFileRef = ref<UploadInstance>();

/**
 * 限制上传类型--视频
 */
const handleVideoBeforeUpload: UploadProps['beforeUpload'] = file => {
  const ext = file.name.substring(file.name.lastIndexOf('.') + 1);
  const extension =
    ext === 'mp4' || ext === 'avi' || ext === 'mov' || ext === 'flv';
  if (!extension) {
    ElMessage.error('只能上传mp4/avi/mov/flv类型视频');
    return false;
  }
};

/**
 * 处理删除--视频
 */
let delVideoFileIds: number[] = [];
const handleRemoveVideo = (uploadFile: UploadFile, index: number) => {
  if (uploadFile.status === 'success') {
    delVideoFileIds.push(uploadFile.uid);
  }
  videoFileList.value.splice(index, 1);
};

/**
 * 预览附件--视频
 */
const handlePreviewVideo = (index: number) => {
  let video: any = document.getElementById('video-' + index);

  if (video.requestFullscreen) {
    // 非ios
    video.requestFullscreen();
  } else if (video.webkitEnterFullScreen) {
    // ios
    video.webkitEnterFullScreen();
  }
  video.play();
};

/**
 * 上传超出--视频
 */
const handleExceedVideo: UploadProps['onExceed'] = () => {
  ElMessage.warning('视频最多上传3份');
};

// --------------------------获取选择器数据--------------------------

/**
 * 获取路段信息
 */
const getRoadList = async () => {
  // const { result } = await apiRequest.structureRest.listAll.request({
  //   projectId: app.projectId
  // });
  // console.log('获取路段信息', result);
  // originalProjectList.value = result;
  getStructure(1)
};

/**
 * 获取桩号信息
 */
const getMileageList = async (structureId) => {
  const { result } = await apiRequest.trafficStructureRest.findTrafficMileage.request({
    currPage: 1,
    pageSize: 999999,
    structureId: structureId||formData.structureId,
    projectId: app.projectId
  });
  // originalMileageList = result||[];
  mileageOptions.value = result||[];
  // const { result } = await apiRequest.trafficMileageRest.list.request({
  //   currPage: 1,
  //   pageSize: 999999,
  //   params: {
  //     structureId: 1
  //   }
  // });

  // originalMileageList = result.list;
};

/**
 * 获取班组信息
 */
const getTeamList = async () => {
  const { result } = await apiRequest.opWorkingTeamRest.list.request({
    currPage: 1,
    pageSize: 99999,
    params: {}
  });

  teamOptions.value = result.list;
};

// --------------------------选择器选择回调--------------------------

/**
 * 路段选择回调
 * @param val 选择项
 */
const handleRoadChange = (val: number) => {
  formData.roadDirectionId = undefined;
  formData.roadSegmentUnit = undefined;
  formData.structureId = undefined;
  formData.structureId = undefined;
  formData.startMileageId = undefined;
  startMileageText = '';
  formData.endMileageId = undefined;
  endMileageText = '';
  mileageOptions.value = [];
  roadDirectionText = '';
  lineText = '';
  segmentUnitText = '';
  const find = roadNameOptions.value.find((v: any) => v.id === val);
  roadNameText = find?.name;
  getStructure(val,'direction')
};
const getStructure = async (val?: number,type?:string) => {
  const api = await proxy.$api();
  const res = await api.api.structureRest.treeData.request({
    id: val,
    type: 'route',
    projectId: app.projectId
  });
  if(res.success){
    if(!type){
      roadNameOptions.value=res.result||[]
    }
    if(type=='direction'){
      roadDirectionOptions.value=res.result||[]
    }
    if(type=='roadSectionLane'){
      roadSegmentUnitOptions.value=res.result||[]
    }
    if(type=='roadLane'){
      lineOptions.value=res.result||[]
    }
  }
}
/**
 * 线路方向选择回调
 * @param val 选择项
 */
const handleRoadDirectionChange = (val: number) => {
  formData.roadSegmentUnit = undefined;
  formData.structureId = undefined;
  formData.structureId = undefined;
  formData.startMileageId = undefined;
  startMileageText = '';
  formData.endMileageId = undefined;
  endMileageText = '';
  mileageOptions.value = [];
  roadDirectionText = '';
  lineText = '';
  segmentUnitText = '';
  const find = roadDirectionOptions.value.find((v: any) => v.id === val);
  roadDirectionText = find?.name;
  getStructure(val,'roadSectionLane')
};

/**
 * 所在车道选择回调
 * @param val 选择项
 */
const handleRoadSegmentUnitChange = async (val: number) => {
  formData.structureId = undefined;
  formData.startMileageId = undefined;
  startMileageText = '';
  formData.endMileageId = undefined;
  endMileageText = '';
  mileageOptions.value = [];
  lineText = '';
  segmentUnitText = '';
  if (!val) return;
  getStructure(val,'roadLane')
  await getMileageList(val);
  // const find = originalProjectList.value.find((v: any) => v.id === val);
  const find = roadSegmentUnitOptions.value.find((v: any) => v.id === val);
  segmentUnitText = find?.name;
  // const startIndex = originalMileageList.findIndex((v: any) =>
  //   v.mileage.includes(find?.startMileage)
  // );
  // const endIndex = originalMileageList.findIndex((v: any) =>
  //   v.mileage.includes(find?.endMileage)
  // );
  // mileageOptions.value = originalMileageList.slice(
  //   startIndex === -1 ? 0 : startIndex,
  //   endIndex + 1
  // );
};

/**
 * 车道选择回调
 * @param val 选择项
 */
const handleLineChange = (val: number) => {
  const find = lineOptions.value.find((v: any) => v.id === val);

  // 赋值里程桩号
  if (find) {
    formData.startMileage = find.startMileage;
    formData.endMileage = find.endMileage;
    lineText = find?.name;
  }
};

/**
 * 起始桩号选择回调
 * @param val 选择项
 */
const handleStartMileageChange = (val: number) => {
  startMileageText = mileageOptions.value.find(
    (v: any) => v.id === val
  )?.mileage;
};

/**
 * 结束桩号选择回调
 * @param val 选择项
 */
const handleEndMileageChange = (val: number) => {
  endMileageText = mileageOptions.value.find((v: any) => v.id === val)?.mileage;
};

/**
 * 作业类型选择回调
 * @param val 选择项
 */
const handleWorkTypeChange = (val: string) => {
  workTypeText = workTypeOptions.value.find((v: any) => v.code === val)?.name;
};

/**
 * 来源类型选择回调
 * @param val 选择项
 */
const handleSourceTypeChange = async (val: string) => {
  formData.sourceNum = undefined;
  formData.sourceId = undefined;
  orderNumOptions.value = [];

  if (!val) return;

  const sourceNumTypeMap = {
    // 应急巡视工单
    em_inspection: {
      apiFunc: () => {
        return apiRequest.opEmergencyOrderRest.list.request(
          {},
          {
            currPage: 1,
            pageSize: 99999,
            params: {
              emergencyOrderClass: 'em_inspection'
            }
          }
        );
      },
      props: {
        label: 'name',
        code: 'code'
      }
    },
    // 事件管理
    op_emergency: {
      apiFunc: () => {
        return apiRequest.opEmergencyRest.pageList.request({
          currPage: 1,
          pageSize: 99999,
          params: {
            projectId: app.projectId
          }
        });
      },
      props: {
        label: 'eventCategoryName',
        code: 'code'
      }
    },
    // 报警管理
    op_alert: {
      apiFunc: () => {
        return apiRequest.opAlertRest.countLargeScreenList.request({
          currPage: 1,
          pageSize: 99999,
          params: {
            projectId: app.projectId
          }
        });
      },
      props: {
        label: 'sourceTypeName',
        code: 'alertTypeOrLevel'
      }
    }
  };

  if (sourceNumTypeMap[val]) {
    const { result } = await sourceNumTypeMap[val].apiFunc();

    orderNumOptions.value = result.list.map((v: any) => {
      return {
        label: `${v[sourceNumTypeMap[val].props.label]} - ${
          v[sourceNumTypeMap[val].props.code]
        }`,
        code: `${v[sourceNumTypeMap[val].props.code]}`,
        value: v.id
      };
    });
  }
};
const handleLocation = () => {
  console.log('handleLocation');
};
</script>
<style lang="scss" scoped>
.detail-dialog-wrapper {
  :deep(.el-dialog) {
    width: 920px !important;
    // max-height: max-content;
    max-height: 730px;
    // top: 16px;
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
  .form-content {
    width: 100%;
    height: 520px !important;
    overflow-y: auto;
    :deep .el-row {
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
