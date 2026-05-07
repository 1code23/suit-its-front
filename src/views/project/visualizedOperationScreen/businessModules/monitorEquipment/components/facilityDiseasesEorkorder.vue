<template>
    <!-- 设施病害联系单 -->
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
                  <el-form-item label="路段名称" prop="structureId">
                    <el-select
                      v-model="formData.structureId"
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
                </el-col>
  
                <el-col :span="12">
                  <el-form-item label="紧急程度" prop="diseaseLevel">
                    <el-select
                      v-model="formData.diseaseLevel"
                      placeholder="请选择紧急程度"
                    >
                      <el-option
                        v-for="(item, index) in emergencyOptions"
                        :key="index"
                        :label="item.name"
                        :value="item.code"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
  
                <el-col :span="12">
                  <el-form-item label="构件大类" prop="componentCategories">
                    <el-select
                      v-model="formData.componentCategories"
                      placeholder="请选择构件大类"
                      filterable
                      disabled
                      @change="
                        () => {
                          formData.sysCategoryId = undefined;
                          formData.componentName = undefined;
                          formData.opDiseaseTypeId = undefined;
                          formData.opDiseaseTypeLevelId = undefined;
                        }
                      "
                    >
                      <el-option
                        v-for="(item, index) in componentCategoriesOptions"
                        :key="index"
                        :label="item.name"
                        :value="item.id"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
  
                <el-col :span="12">
                  <el-form-item label="构件小类" prop="sysCategoryId">
                    <el-select
                      v-model="formData.sysCategoryId"
                      placeholder="请选择构件小类"
                      filterable
                      disabled
                      @change="handleSubComponentChange"
                    >
                      <el-option
                        v-for="(item, index) in componentSubclassOptions"
                        :key="index"
                        :label="item.name"
                        :value="item.id"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
  
                <el-col :span="24">
                  <el-form-item label="病害构件" prop="spatialLocation">
                    <el-button type="primary" @click="handleOpenSpaceLocation"
                      >选择</el-button
                    >
  
                    <div
                      class="tags-content"
                      v-if="spaceLocationTagsItemsList.length > 0"
                    >
                      <el-tag
                        v-for="(item, index) in spaceLocationTagsItemsList"
                        :key="item"
                        type="primary"
                        closable
                        @close="handleCloseTag(index)"
                      >
                        {{ item.name }}
                      </el-tag>
                    </div>
                  </el-form-item>
                </el-col>
  
                <el-col :span="12">
                  <el-form-item label="病害类型" prop="opDiseaseTypeId">
                    <el-select
                      v-model="formData.opDiseaseTypeId"
                      :disabled="!formData.sysCategoryId"
                      placeholder="请选择病害类型"
                      @change="handleDiseaseTypeChange"
                    >
                      <el-option
                        v-for="(item, index) in diseaseTypeOptions"
                        :key="index"
                        :label="item.name"
                        :value="item.id"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
  
                <el-col :span="12">
                  <el-form-item label="病害单名称" prop="name">
                    <el-input
                      v-model="formData.name"
                      placeholder="请输入病害单名称"
                    />
                  </el-form-item>
                </el-col>
  
                <el-col :span="12">
                  <el-form-item label="缺损范围" prop="defectRange">
                    <el-row :gutter="10" style="width: 100%;">
                      <el-col :span="14">
                        <el-input-number
                          v-model="formData.defectRange"
                          :controls="false"
                          placeholder="请输入数字"
                          style="width: 100%!important"
                        >
                        </el-input-number>
                      </el-col>
                      <el-col :span="10">
                        <el-select
                          v-model="formData.defectRangeUnit"
                          placeholder="请选择单位"
                          style="width: 100%!important"
                        >
                          <el-option
                            v-for="(item, index) in unitOptions"
                            :key="index"
                            :label="item.name"
                            :value="item.code"
                          />
                        </el-select>
                      </el-col>
                    </el-row>
                  </el-form-item>
                </el-col>
  
                <el-col :span="12">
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
                </el-col>
  
                <el-col :span="12">
                  <el-form-item label="病害描述" prop="description">
                    <el-input
                      v-model="formData.description"
                      style="width: 100%"
                      :autosize="{ minRows: 2, maxRows: 4 }"
                      type="textarea"
                      placeholder="请输入病害描述"
                    />
                  </el-form-item>
                </el-col>
  
                <el-col :span="12">
                  <el-form-item label="位置描述" prop="positionName">
                    <el-input
                      v-model="formData.positionName"
                      style="width: 100%"
                      :autosize="{ minRows: 2, maxRows: 4 }"
                      type="textarea"
                      placeholder="请输入位置描述"
                    />
                  </el-form-item>
                </el-col>
  
                <el-col :span="12">
                  <el-form-item label="来源" prop="sourceType">
                    <el-row :gutter="10" style="width: 100%;">
                      <el-col :span="12">
                        <el-select
                          v-model="formData.sourceType"
                          placeholder="请选择类型"
                          filterable
                          clearable
                           style="width: 100%!important"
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
                           style="width: 100%!important"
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
                </el-col>
  
                <el-col :span="12">
                  <el-form-item label="等级评价" prop="opDiseaseTypeLevelId">
                    <el-select
                      v-model="formData.opDiseaseTypeLevelId"
                      :disabled="!formData.opDiseaseTypeId"
                      filterable
                      placeholder="请选择等级评价"
                    >
                      <el-option
                        v-for="item in gradeEvaluationOptions"
                        :key="item.id"
                        :label="item.name"
                        :value="item.id"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
  
                <el-col :span="24">
                  <el-form-item label="地图定位" prop="mapPosition">
                    <template v-if="!formDisabled">
                      <PositionSelect
                        title="选择位置"
                        :location="formData.mapPosition"
                        :isChoose="hasPosition"
                        @getLocation="handleGetPosition"
                      />
                      {{ selectAddress }}
                    </template>
                    <el-text v-else type="info">暂未选择</el-text>
                  </el-form-item>
                </el-col>
  
                <el-col :span="24">
                  <el-form-item label="病害照片">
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
                  <el-form-item label="病害视频">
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
       <!-- 空间位置 -->
       <SpaceLocationComp ref="spaceLocationRef" @handleUploadTabs="handleUploadTabs" />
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
  import { ref, reactive,defineEmits,defineProps } from 'vue';
  import useStore from '@/store';

  import { deepCloneArray } from '@/utils';
  import SpaceLocationComp from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/spaceLocationForm.vue';
  const emits = defineEmits(['handleRefresh','closeDialog']);
  const props = defineProps({
    info: {
      type: Object,
      default: () => {}
    }
  });
  const { app } = useStore();
  const { proxy }: any = getCurrentInstance();
  let apiRequest: any;
  
  // 表单配置
  const formRef = ref<FormInstance>();
  const formRules = reactive<FormRules<any>>({
    structureId: [{ required: true, message: '请选择路段名称', trigger: 'change' }],
    diseaseLevel: [{ required: true, message: '请选择紧急程度', trigger: 'change' }],
    componentCategories: [{ required: true, message: '请选择是构件大类', trigger: 'change' }],
    sysCategoryId: [{ required: true, message: '请选择构件小类', trigger: 'change' }],
    opDiseaseTypeId: [{ required: true, message: '请选择病害类型', trigger: 'change' }],
    name: [{ required: true, message: '请输入病害单名称', trigger: 'change' }],
    description: [{ required: true, message: '请输入病害描述', trigger: 'blur' }],
    opWorkingTeamId: [{ required: true, message: '请选择实施班组', trigger: 'change' }]
  });
  const formData = reactive(<any>{});
  const formDisabled = ref(false);
  
  const formDialogVisible = ref(false);
  const formDialogLoading = ref(false);
  const formDialogTitle = ref('');
  const dialogVisible = ref<boolean>(true);
  // -------------------------下拉数据-------------------------
  
  // 项目空间分解列表数据
  const originalProjectList = ref<any>([]);
  // 资产分类节点数据
  const originalAssetClassificationList = ref<any>([]);
  // 病害类型节点数据
  const originalDiseaseTypeList = ref<any>([]);
  
  // 路段名称
  const roadNameOptions = computed<any>(() => {
    return originalProjectList.value.filter((v: any) => v.treeLevel === 2);
  });
  // 紧急程度
  const emergencyOptions = ref<any>(app.dictMap['disease_level']);
  // 构件大类
  const componentCategoriesOptions = computed<any>(() => {
    return originalAssetClassificationList.value.filter((v: any) => v.id === filterResult.value.parentId)
    // ;
  });
  // 构件小类
  const componentSubclassOptions = computed<any>(() => {
    return originalAssetClassificationList.value.filter((v: any) => v.parentId === formData.componentCategories);
  });
  // 病害类型
  const diseaseTypeOptions = computed<any>(() => {
    return originalDiseaseTypeList.value.filter((v: any) => v.deviceCategoryId === formData.sysCategoryId);
  });
  // 缺损范围单位
  const unitOptions = ref<any>(app.dictMap['disease_defect_range_unit']);
  // 实施班组
  const teamOptions = ref<any>([]);
  // 来源类型
  const typeOptions = ref<any>(app.dictMap['order_source_type']);
  // 来源单号
  const orderNumOptions = ref<any>([]);
  // 等级评价
  const gradeEvaluationOptions = ref<any>([]);
  
  /**
   * 打开对话框
   * @param row 基表单数据
   * @param extraParams 额外参数
   */
  const handleOpenDialog = async () => {
    const { api }: any = await proxy.$api();
    apiRequest = api;
  
    formDialogVisible.value = true;
    formDialogLoading.value = true;
    formDialogTitle.value = props.info.dialogTitle;
    console.log(props.info,'props.info')
    formData.value=props.info
    // formDisabled.value = extraParams.disabled || false;
  
    // 获取路段信息
    getRoadList();
    // 获取构件信息
    getAssetsList();
    // 获取病害缺陷信息
    getDiseaseList();
    // 获取班组信息
    getTeamList();
    //获取路段信息（回显路段用）
    getStructureId()
    getLocation({lat:props.info.latitude,lng:props.info.longitude})
    nextTick(() => {
      // 数据回显
      Object.assign(formData, {type:props.info.type,sourceType:props.info.sourceType,deviceId:props.info.id});
      formDialogLoading.value = false;
    });
  };
  handleOpenDialog();
  /**
   * 关闭对话框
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
    dialogVisible.value = false;
    emits('closeDialog', false);
  };
  const selectAddress=ref('')
  // 通过经纬度获取具体地址
  function getLocation(loc:any){
    formData.mapPosition = loc.lng + ',' + loc.lat;
    hasPosition.value=true
    const BMap = (window as any).BMap;
    const geoc = new BMap.Geocoder();
    const point = new BMap.Point(loc.lng,loc.lat);
    geoc.getLocation(point, (rs:any) => {
      selectAddress.value=`${rs.addressComponents['city']}${rs.addressComponents['district']}${rs.addressComponents['street']}${rs.addressComponents['town']}`
    });
  }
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
          dataSource.projectId=app.projectId
          // const dataSource = { ...formData.value };
          dataSource.diseaseLevelId = emergencyOptions.value.find((v: any) => v.code === formData.diseaseLevel)?.id;
          dataSource.level = gradeEvaluationOptions.value.find((v: any) => v.code === formData.id)?.name;
          dataSource.sourceId = orderNumOptions.value.find((v: any) => v.code === formData.sourceNum)?.value;
          dataSource.deviceIds = [formData.deviceId];
  
          // 上传图片
          Object.assign(dataSource, await uploadAttachment(picFileList.value, dataSource.diseaseDocInfoId, '图片'));
          // 删除图片
          await deleteAttachments(delPicFileIds, '图片');
          // 上传视频
          Object.assign(dataSource, await uploadAttachment(videoFileList.value, dataSource.diseaseDocInfoId, '视频'));
          // 删除视频
          await deleteAttachments(delVideoFileIds, '视频');
  
          // 根据所引用父级动态使用保存接口
          const res = await apiRequest.opDiseaseOrderRelateRest.save.request(dataSource);
  
          if (res && res.success) {
            ElMessage.success(res.message);
  
            emits('handleRefresh');
            handleClose(formEl);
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
  
  // 设施名称-构件小类-病害类型
  watch(
    () => [formData.roadName, formData.subComponentName, formData.diseaseTypeName],
    () => {
      formData.name = `${formData.roadName || ''}-${formData.subComponentName || ''}-${formData.diseaseTypeName || ''}`;
    }
  );
  
  // 空间位置组件实例
  const spaceLocationRef = ref(<any>null);
  // 已组装的空间位置编码对应的items
  const spaceLocationTagsItemsList = ref(<any>[]);
  
  /**
   * 打开空间编码组件
   */
  const handleOpenSpaceLocation = () => {
    if (!formData.structureId) return ElMessage.warning('请先选择路段名称');
    spaceLocationRef.value.openDialog(
      spaceLocationTagsItemsList.value,
      originalProjectList.value.filter((v: any) => v.parentId === formData.structureId),
      originalProjectList.value,
      formData.roadName
    );
  };
  
  /**
   * 同步子组件tag
   */
  const handleUploadTabs = (deviceItems: any[]) => {
    spaceLocationTagsItemsList.value = deepCloneArray(deviceItems);
  };
  
  /**
   * 移除tag
   */
  const handleCloseTag = (index: number) => {
    spaceLocationTagsItemsList.value.splice(index, 1);
  };
  
  // 地图选点
  const hasPosition = ref(false);
  
  /**
   * 选择点位
   */
  const handleGetPosition = ({ longitude, latitude, address }: any) => {
    selectAddress.value=''
    console.log(longitude,latitude,'fffffffffffff')
    formData.mapLocation = { longitude, latitude, address };
    
    // 经纬度
    formData.mapPosition = longitude + ',' + latitude;
    formData.mapPositionInfo = address;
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
        return { diseaseDocInfoId: uploadId };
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
    const fileUrl = uploadFile.url!;
    window.open(fileUrl);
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
  
  // --------------------------选择器选择回调--------------------------
  
  /**
   * 路段选择回调
   * @param val 选择项
   */
  const handleRoadChange = (val: number) => {
    const find = roadNameOptions.value.find((item: any) => item.id === val);
    formData.roadName = find?.name;
  };
  
  /**
   * 构件小类选择回调
   * @param val 选择项
   */
  const handleSubComponentChange = (val: number) => {
    formData.opDiseaseTypeId = undefined;
    formData.opDiseaseTypeLevelId = undefined;
  
    const find = componentSubclassOptions.value.find((item: any) => item.id === val);
    formData.subComponentName = find?.name;
  };
  
  /**
   * 病害类型选择回调
   * @param val 选择项
   */
  const handleDiseaseTypeChange = (val: number) => {
    formData.opDiseaseTypeLevelId = undefined;
  
    const find = diseaseTypeOptions.value.find((item: any) => item.id === val);
    formData.diseaseTypeName = find?.name;
  
    getGradeEvaluation();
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
  const filterResult=ref()
  /**
   * 获取构件信息
   */
  const getAssetsList = async () => {
    const { result } = await apiRequest.sysCategoryRest.list.request({
      pageSize: 99999,
      currPage: 1
    });
  // filterResult.value=result.list?.filter((va: any) => va.code === "E")[0].id
  filterResult.value=result.list?.filter((va: any) => va.id ===  props.info.deviceCategoryId)[0]
  formData.componentCategories=filterResult.value.parentId
  formData.sysCategoryId=filterResult.value.id
  spaceLocationTagsItemsList.value.push(props.info)
  console.log("构建小类",filterResult.value)
  originalAssetClassificationList.value = result.list
 
  // ?.filter((v: any) =>{
  //   result.list?.filter((va: any) => va.code === "E")[0].id==v.parentId
  //   });
  // console.log(filterResult,'originalAssetClassificationList.value')
  
  };
  //查路段名（进入对话框回显路段）
  const getStructureId = async () => {
    const { result } = await apiRequest.structureRest.findIdsByAncestorType.request({
      projectId:app.projectId,
      structureIds:[props.info.structureId],
      structureType:'section'
    });
    formData.structureId=result[0]
  console.log("structureId",result)
};
  /**
   * 获取病害缺陷信息
   */
  const getDiseaseList = async () => {
    const { result } = await apiRequest.opDiseaseTypeRest.list.request({
      pageSize: 99999,
      currPage: 1
    });
    originalDiseaseTypeList.value = result.list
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
  
  /**
   * 获取等级评价
   */
  const getGradeEvaluation = async () => {
    const { result } = await apiRequest.opDiseaseTypeLevelRest.list.request({
      currPage: 1,
      pageSize: 99999,
      params: {
        opDiseaseTypeId: formData.opDiseaseTypeId
      }
    });
  
    gradeEvaluationOptions.value = result.list;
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
      height: 600px !important;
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
  