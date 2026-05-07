<template>
  <div v-loading.fullscreen.lock="formDialogLoading">
    <el-dialog
      :title="formDialogTitle"
      v-model="formDialogVisible"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      destroy-on-close
      class="form-dialog"
    >
      <el-form :model="formData" :rules="formRules" ref="formRef" label-width="auto">
        <el-row>
          <el-col :span="12">
            <el-form-item label="路段名称" prop="roadId">
              <el-select v-model="formData.roadId" placeholder="请选择路段名称" filterable @change="handleRoadChange">
                <el-option
                  v-for="item in roadNameOptions"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="线路方向" prop="roadDirectionId" label-width="130">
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
          </el-col>

          <el-col :span="18">
            <el-form-item label="所在车道" prop="structureId">
              <el-row>
                <el-col :span="14">
                  <el-select
                    v-model="formData.roadSegmentUnit"
                    :disabled="!formData.roadDirectionId"
                    placeholder="请选择路段单元"
                    filterable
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
                    @change="handleLineChange"
                  >
                    <el-option v-for="item in lineOptions" :key="item.id" :label="item.name" :value="item.id">
                    </el-option>
                  </el-select>
                </el-col>
              </el-row>
            </el-form-item>
          </el-col>

          <el-col :span="18">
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
                      @change="handleStartMileageChange"
                    >
                    </el-select-v2>
                  </el-col>

                  <el-col :span="2">-</el-col>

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
                    >
                    </el-select-v2>
                  </el-col>
                </el-row>
              </div>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="实施班组" prop="opWorkingTeamId">
              <el-select v-model="formData.opWorkingTeamId" placeholder="请选择实施班组" filterable>
                <el-option v-for="item in teamOptions" :key="item.id" :label="item.name" :value="item.id"></el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="要求结束时间" prop="planEndTime" label-width="130">
              <el-date-picker
                format="YYYY-MM-DD HH:mm:ss"
                value-format="x"
                type="datetime"
                placeholder="请选择要求结束时间"
                v-model="formData.planEndTime"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="12">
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
          </el-col>

          <el-col :span="12">
            <el-form-item label="来源" prop="sourceId" label-width="130">
              <el-row>
                <el-col :span="12">
                  <el-select
                    v-model="formData.sourceType"
                    placeholder="请选择类型"
                    filterable
                    clearable
                    @change="handleSourceTypeChange"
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
                    :disabled="!formData.sourceType"
                    placeholder="请选择单号"
                    filterable
                    clearable
                  >
                    <el-option v-for="item in orderNumOptions" :key="item.code" :label="item.label" :value="item.code">
                    </el-option>
                  </el-select>
                </el-col>
              </el-row>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="作业名称" prop="name">
              <el-input v-model="formData.name" placeholder="请输入作业名称"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="作业位置" prop="opEmergencyPosition">
              <el-input v-model="formData.opEmergencyPosition" placeholder="请输入作业位置"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="备注说明" prop="remark">
              <el-input v-model="formData.remark" placeholder="请输入备注说明"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="地图定位" prop="mapPosition">
              <PositionSelect
                title="选择位置"
                :location="formData.mapLocation"
                :isChoose="hasPosition"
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
                    <span class="el-upload-list__item-preview" @click="handlePreviewVideo(index)">
                      <el-icon><zoom-in /></el-icon>
                    </span>
                    <span class="el-upload-list__item-delete" @click="handleRemoveVideo(file, index)">
                      <el-icon><Delete /></el-icon>
                    </span>
                  </span>
                </template>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="handleClose(formRef)">取 消</el-button>
          <el-button type="primary" @click="handleSubmit(formRef)">确定下发</el-button>
        </span>
      </template>
    </el-dialog>

    <ShowImg :imgUrl="dialogImageUrl" @close="dialogImageVisible = false" v-show="dialogImageVisible" />
  </div>
</template>

<script lang="ts" setup>
import {
  ElMessage,
  FormInstance,
  FormRules,
  UploadFile,
  UploadInstance,
  UploadProps,
  UploadUserFile
} from 'element-plus';
import { ref, reactive } from 'vue';
import useStore from '@/store';

const { app } = useStore();
const { proxy }: any = getCurrentInstance();
let apiRequest: any;

// 表单配置
const formRef = ref<FormInstance>();
const formRules = reactive<FormRules<any>>({
  roadId: [{ required: true, message: '请选择路段名称', trigger: 'change' }],
  roadDirectionId: [{ required: true, message: '请选择线路方向', trigger: 'change' }],
  structureId: [{ required: true, message: '请选择所在车道', trigger: 'change' }],
  opWorkingTeamId: [{ required: true, message: '请选择实施班组', trigger: 'change' }],
  planEndTime: [{ required: true, message: '要求结束时间', trigger: 'change' }],
  name: [{ required: true, message: '请输入作业名称', trigger: 'change' }],
  opEmergencyPosition: [{ required: true, message: '请输入作业位置', trigger: 'change' }]
});
const formData = reactive(<any>{});

const formDialogVisible = ref(false);
const formDialogLoading = ref(false);
const formDialogTitle = ref('');
let extraFormData: null;

// -------------------------下拉数据-------------------------
// 路段名称
const roadNameOptions = computed<any>(() => {
  return originalProjectList.value.filter((v: any) => v.treeLevel === 2);
});
// 线路方向
const roadDirectionOptions = computed<any>(() => {
  return originalProjectList.value.filter((v: any) => v.parentId === formData.roadId);
});
// 路段单元
const roadSegmentUnitOptions = computed<any>(() => {
  return originalProjectList.value.filter((v: any) => v.parentId === formData.roadDirectionId);
});
// 所在车道
const lineOptions = computed<any>(() => {
  return originalProjectList.value.filter((v: any) => v.parentId === formData.roadSegmentUnit);
});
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
};

const emits = defineEmits(['handleRefresh','orderSubmit']);

/**
 * 打开弹窗
 * @param row 初始表单数据
 * @param extraParams 额外信息
 */
const handleOpenDialog = async (row: any, extraParams: any) => {
  const { api }: any = await proxy.$api();
  apiRequest = api;
  extraFormData = extraParams;

  formDialogVisible.value = true;
  formDialogLoading.value = true;
  formDialogTitle.value = extraParams.title;
  workTypeOptions.value = app.dictMap[row.emergencyOrderClass + '_type'];

  // 获取路段信息
  getRoadList();
  // 获取桩号信息
  await getMileageList();
  // 获取班组信息
  getTeamList();

  await nextTick(() => {
    if (extraParams.title === '事件派单') {
      handleRoadSegmentUnitChange(row.roadSegmentUnit);
      startMileageText = row.mileage;
      endMileageText = row.endMileageName;
      formData.mapLocation = {
        longitude: row.mapPosition.split(',')[0],
        latitude: row.mapPosition.split(',')[1],
        address: row.mapPositionInfo
      };
      hasPosition.value = true;
    }

    // 数据回显
    Object.assign(formData, row);

    formDialogLoading.value = false;
  });
};

/**
 * 关闭弹窗
 * @param formEl 表单实例
 */
const handleClose = (formEl: any) => {
  formDialogVisible.value = false;
  formEl.resetFields();
  picFileList.value = [];
  picFileRef.value!.clearFiles();
  videoFileList.value = [];
  videoFileRef.value!.clearFiles();

  Object.keys(formData).forEach(key => {
    delete formData[key];
  });
};
const closeDialog=()=>{
  handleClose(formRef.value);
}
/**
 * 获取事件详情
 * @param id 事件id
 * @param item 处置详情
 */
const getEventInfoDetail = async (id: number, item: any) => {
  const { api }: any = await proxy.$api();
  apiRequest = api;

  const { result } = await apiRequest.opEmergencyRest.getInfo.request({ id });
  // 将病害信息同步给联系处置单
  result.roadSegmentUnit = result.structureId;
  result.structureId = undefined;
  if (result.laneStructureIds.length === 1) {
    result.structureId = result.laneStructureIds[0];
  }
  result.startMileageId = result.mileageId;
  result.endMileageId = result.endMileageId;
  roadNameText = result.roadName;
  roadDirectionText = result.roadDirection;
  lineText = result.laneName;
  startMileageText = result.mileage;
  endMileageText = result.endMileageName;
  result.emergencyOrderClass = item.emergencyOrderClass;
  result.name = item.name;

  handleOpenDialog(result, { ...item, title: '事件派单' });
};

/**
 * 提交表单
 * @param formEl 表单实例
 */
const handleSubmit = async (formEl: any) => {
  emits('orderSubmit', 1);
  // // 判断实例是否为空
  // if (!formEl) return;
  // await formEl.validate(async (valid: boolean) => {
  //   if (valid) {
  //     formDialogLoading.value = true;

  //     try {
  //       const dataSource = { ...formData };

  //       dataSource.structureName = roadNameText;
  //       dataSource.sourceId = orderNumOptions.value.find((v: any) => v.code === formData.sourceNum)?.value;
  //       dataSource.startMileageName = mileageOptions.value.find((v: any) => v.id == formData.startMileageId)?.mileage;
  //       dataSource.endMileageName = mileageOptions.value.find((v: any) => v.id == formData.endMileageId)?.mileage;

  //       // 上传图片
  //       Object.assign(dataSource, await uploadAttachment(picFileList.value, dataSource.opEmergencyDocId, '图片'));
  //       // 删除图片
  //       await deleteAttachments(delPicFileIds, '图片');
  //       // 上传视频
  //       Object.assign(dataSource, await uploadAttachment(videoFileList.value, dataSource.opEmergencyDocId, '视频'));
  //       // 删除视频
  //       await deleteAttachments(delVideoFileIds, '视频');
  //       emits('orderSubmit', dataSource);
  //       // const res = await apiRequest.opEmergencyOrderRest.save.request({}, dataSource);

  //       // if (res && res.success) {
  //       //   ElMessage.success(res.message);

  //       //   emits('handleRefresh', extraFormData);
  //       //   handleClose(formEl);
  //       // } else {
  //       //   ElMessage.error(res.message);
  //       // }
  //     } catch (error) {
  //       console.log('🚀 ~ eventForm_Comp.vue ~ error:', error);
  //     }

  //     formDialogLoading.value = false;
  //   }
  // });
};

/**
 * 批量上传文件
 * @param fileList 需要上传的文件列表
 * @param existingId 已存在的附件id
 * @param type 文件类型
 */
const uploadAttachment = async (fileList: UploadUserFile[], existingId: number, type: string) => {
  if (Array.isArray(fileList) && fileList.length > 0 && fileList[0].status === 'ready' && fileList[0].raw) {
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
      await Promise.all(ids.map(id => apiRequest.docRest.deleteAttach.request({ id })));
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

  const { result } = await apiRequest.docRest.uploadDoc.request({}, { data: formdataFile });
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
  const extension = ext === 'mp4' || ext === 'avi' || ext === 'mov' || ext === 'flv';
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
  const { result } = await apiRequest.structureRest.listAll.request({
    projectId: app.projectId
  });

  originalProjectList.value = result;
};

/**
 * 获取桩号信息
 */
const getMileageList = async () => {
  const { result } = await apiRequest.trafficMileageRest.list.request({
    currPage: 1,
    pageSize: 999999,
    params: {
      structureId: 1
    }
  });

  originalMileageList = result.list;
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

  const find = roadNameOptions.value.find((v: any) => v.id === val);
  roadNameText = find?.name;
  findTrafficMileageApi(val)
};
const findTrafficMileageApi = async(id)=>{
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.findTrafficMileage.request({
    currPage: 1,
    pageSize: 999999,
    // structureId: props.info.structureId,
    structureId: id,
    projectId: app.projectId
  });
  if(res.success){
    mileageOptions.value = res.result
  }else{
    mileageOptions.value = []
  }
  // 清空开始结束里程号
  formData.startMileageId = null//开始里程
  formData.endMileageId = null//结束里程
}
/**
 * 线路方向选择回调
 * @param val 选择项
 */
const handleRoadDirectionChange = (val: number) => {
  formData.roadSegmentUnit = undefined;
  formData.structureId = undefined;

  const find = roadDirectionOptions.value.find((v: any) => v.id === val);
  roadDirectionText = find?.name;
};

/**
 * 所在车道选择回调
 * @param val 选择项
 */
const handleRoadSegmentUnitChange = (val: number) => {
  formData.structureId = undefined;
  formData.startMileageId = undefined;
  startMileageText = '';
  formData.endMileageId = undefined;
  endMileageText = '';
  // mileageOptions.value = [];
  lineText = '';

  if (!val) return;

  const find = originalProjectList.value.find((v: any) => v.id === val);
  lineText = find?.name;

  // const startIndex = originalMileageList.findIndex((v: any) => v.mileage.includes(find?.startMileage));
  // const endIndex = originalMileageList.findIndex((v: any) => v.mileage.includes(find?.endMileage));
  // mileageOptions.value = originalMileageList.slice(startIndex === -1 ? 0 : startIndex, endIndex + 1);
};

/**
 * 车道选择回调
 * @param val 选择项
 */
const handleLineChange = (val: number) => {
  // const find = lineOptions.value.find((v: any) => v.id === val);

  // // 赋值里程桩号
  // if (find) {
  //   formData.startMileage = find.startMileage;
  //   formData.endMileage = find.endMileage;
  // }
};

/**
 * 起始桩号选择回调
 * @param val 选择项
 */
const handleStartMileageChange = (val: number) => {
  startMileageText = mileageOptions.value.find((v: any) => v.id === val)?.mileage;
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
        label: `${v[sourceNumTypeMap[val].props.label]} - ${v[sourceNumTypeMap[val].props.code]}`,
        code: `${v[sourceNumTypeMap[val].props.code]}`,
        value: v.id
      };
    });
  }
};

defineExpose({
  handleClose: closeDialog,
  openDialog: handleOpenDialog,
  editDialog: getEventInfoDetail
});
</script>

<style lang="scss" scoped>
.el-form {
  .el-form-item--default .el-form-item__content .el-cascader .el-input.el-input--default {
    width: auto !important;
  }

  :deep(.el-upload) {
    height: auto;
    background: none;
    border: none;
  }

  .el-form-item {
    margin: 0;
    margin-bottom: 24px;

    :deep(.el-form-item__label) {
      text-align: right;
      text-align-last: end;
    }
    :deep(.el-form-item__content) {
      > div,
      .el-cascader .el-input--default,
      .el-select {
        width: 100% !important;
      }
    }
    :deep(.el-textarea__inner) {
      min-height: 33px !important;
    }
  }

  .el-col:last-child {
    .el-form-item {
      margin-bottom: 0;
    }
  }
}

.flex {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  > .el-row {
    width: 100%;
  }
  .el-col-2 {
    text-align: center;
  }
}

.el-dialog .el-dialog__footer .el-button.el-button--default {
  width: auto !important;
}
.el-dialog .el-dialog__footer .el-button:last-child {
  letter-spacing: 0 !important;
}
:deep .el-dialog{
  width: 792px !important;
}
</style>
