<template>
  <div>
    <el-dialog
      :title="formDialogTitle"
      v-model="formDialogVisible"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="() => handleClose(formRef)"
      destroy-on-close
      draggable
      overflow
      class="form-dialog"
    >
      <el-form :model="formData" :rules="formRules" :disabled="formDisabled" ref="formRef" label-width="auto">
        <el-row>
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
              <el-select v-model="formData.diseaseLevel" placeholder="请选择紧急程度">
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
                :disabled="!formData.componentCategories"
                placeholder="请选择构件小类"
                filterable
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
              <el-button type="primary" @click="handleOpenSpaceLocation">选择</el-button>

              <div class="tags-content" v-if="spaceLocationTagsItemsList.length > 0">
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
              <el-input v-model="formData.name" placeholder="请输入病害单名称" />
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="缺损范围" prop="defectRange">
              <el-row>
                <el-col :span="14">
                  <el-input-number v-model="formData.defectRange" :controls="false" placeholder="请输入数字">
                  </el-input-number>
                </el-col>
                <el-col :span="10">
                  <el-select v-model="formData.defectRangeUnit" placeholder="请选择单位">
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
              <el-select v-model="formData.opWorkingTeamId" placeholder="请选择实施班组" filterable>
                <el-option v-for="item in teamOptions" :key="item.id" :label="item.name" :value="item.id"></el-option>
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
              <el-row>
                <el-col :span="12">
                  <el-select
                    v-model="formData.sourceType"
                    placeholder="请选择类型"
                    filterable
                    clearable
                    :disabled="disabledSourceIpt"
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
                    :disabled="!formData.sourceType || disabledSourceIpt"
                    placeholder="请选择单号"
                    filterable
                    clearable
                    :loading="orderNumLoading"
                  >
                    <template #loading>
                      <div
                        style="width: 100%; height: 100px"
                        v-loading="orderNumLoading"
                        element-loading-text="加载中"
                      ></div>
                    </template>
                    <el-option v-for="item in orderNumOptions" :key="item.code" :label="item.label" :value="item.code">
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
                <el-option v-for="item in gradeEvaluationOptions" :key="item.id" :label="item.name" :value="item.id" />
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
              </template>
              <el-text v-else type="info">暂未选择</el-text>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="病害照片/短视频">
              <el-upload
                v-model:file-list="fileList"
                ref="fileRef"
                :auto-upload="false"
                action="#"
                :accept="getAcceptString"
                list-type="picture-card"
                :limit="6"
                :before-upload="handleBeforeUpload"
                :on-exceed="handleExceed"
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
                    v-if="isUploadVideo(file.name)"
                  ></video>
                  <img :src="file.url" height="95" width="100%" v-else />

                  <span class="el-upload-list__item-actions">
                    <span class="el-upload-list__item-preview" @click="handlePreview(index, isUploadVideo(file.name))">
                      <el-icon><zoom-in /></el-icon>
                    </span>
                    <span class="el-upload-list__item-delete" @click="handleRemove(file, index)">
                      <el-icon><Delete /></el-icon>
                    </span>
                  </span>
                </template>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer v-if="!formDisabled">
        <span class="dialog-footer">
          <el-button @click="handleClose(formRef)">取 消</el-button>
          <el-button type="primary" :loading="formDialogLoading" @click="handleSubmit(formRef)">提 交</el-button>
        </span>
      </template>
    </el-dialog>
    <!-- 空间位置 -->
    <SpaceLocationComp ref="spaceLocationRef" @handleUploadTabs="handleUploadTabs" />
  </div>
</template>

<script lang="ts" setup>
import { ElMessage, FormInstance, FormRules } from 'element-plus';
import { ref, reactive } from 'vue';
import moment from 'moment';
import useStore from '@/store';
import SpaceLocationComp from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/spaceLocationTable.vue';
// import SpaceLocationComp from './spaceLocationForm.vue';
import { deepCloneArray } from '@/utils';
import { useFileUpload } from '@/utils/fileUpload';

const emits = defineEmits(['handleRefresh','closeDialog']);

const { app } = useStore();
const { proxy }: any = getCurrentInstance();
let apiRequest: any;

const props = defineProps({
  info: {
    type: Object,
    default: () => {}
  }
});

watch(props.info?.id,()=>{
  if(props.info.sourceType === "op_alert") {
    handleEditAlertDialog({alertId:props.info.id,content:''},{title: props.info.dialogTitle, assetTypeId: props.info.assetTypeId, emergencyOrderClass: props.info.emergencyOrderClass})
  } else {
    handleEditDialog({eventId:props.info.id,content:''},{title: props.info.dialogTitle, assetTypeId: props.info.assetTypeId, emergencyOrderClass: props.info.emergencyOrderClass})
  }
})
onMounted(() => {
  if(props.info.sourceType === "op_alert") {
    handleEditAlertDialog({alertId:props.info.id,content:''},{title: props.info.dialogTitle, assetTypeId: props.info.assetTypeId, emergencyOrderClass: props.info.emergencyOrderClass})
  } else {
    handleEditDialog({eventId:props.info.id,content:''},{title: props.info.dialogTitle, assetTypeId: props.info.assetTypeId, emergencyOrderClass: props.info.emergencyOrderClass})
  }
});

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
// 根据设施病害和设备故障切换 设施病害-1002 设备故障-1003
let assetTypeId = undefined;

const formDialogVisible = ref(true);
const formDialogLoading = ref(false);
const formDialogTitle = ref('');

// -------------------------下拉数据-------------------------

// 资产分类节点数据
const originalAssetClassificationList = ref<any>([]);
// 病害类型节点数据
const originalDiseaseTypeList = ref<any>([]);

// 路段名称
const roadNameOptions = ref<any>([]);
// 紧急程度
const emergencyOptions = ref<any>(app.dictMap['disease_level']);
// 构件大类
const componentCategoriesOptions = computed<any>(() => {
  return originalAssetClassificationList.value.filter((v: any) =>
    assetTypeId ? v.parentId === assetTypeId : v.parentId === 1002 || v.parentId === 1003
  );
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
const orderNumLoading = ref(false);
// 等级评价
const gradeEvaluationOptions = ref<any>([]);

// 编辑类型 新增-undefined 事件处置-dispose 事件派发-dispatch
const editType = ref<undefined | 'dispose' | 'dispatch'>();

// 两种情况都禁用来源组合选择器，将sourceType设置为op_emergency，并禁用来源组合选择器
const disabledSourceIpt = computed(() => {
  return editType.value === 'dispose' || editType.value === 'dispatch';
});

// 使用文件上传组合式函数
const {
  fileList,
  fileRef,
  delFileIds,
  isUploadVideo,
  handleBeforeUpload,
  handleExceed,
  handleRemove,
  handlePreview,
  handleBatchUploadFiles,
  handleBatchDeleteFiles,
  resetUpload,
  getAcceptString
} = useFileUpload({
  apiInstance: proxy.$api()
});

/**
 * 编辑来源于报警的对话框
 */
const handleEditAlertDialog = async (operationItem: { id?: number; alertId: number; content: string }, extraParams: any) => {
  const { api }: any = await proxy.$api();
  apiRequest = api;

  let result: any = {};
  if(props.info && props.info.id) {
    result = props.info
  } else {
    const { res } = await apiRequest.opAlertRest.getAlertInfo.request({ id: operationItem.alertId });
    result = res
  }

  // 固定回显事件相关数据
  orderNumOptions.value = [
    {
      label: result.name? result.name + '-': '' + result.id,
      code: result.id,
      value: result.id
    }
  ];
  formData.sourceType = 'op_alert';
  formData.sourceStructureId = props.info.sourceStructureId;
  handleSourceTypeChange(props.info.sourceType);
  formData.sourceNum = result.id;

  // 如果存在经纬度，则设置位置
  // if (result.mapPosition) {
  //   hasPosition.value = true;
  //   formData.mapLocation = {
  //     longitude: result.mapPosition.split(',')[0],
  //     latitude: result.mapPosition.split(',')[1],
  //     address: result.mapPositionInfo
  //   };
  // }

  // 打开对话框
  await handleOpenDialog(
    {
      opStrategyBodyId: operationItem.id,
      structureId: result.roadId,
      roadName: result.roadName,
      diseaseLevel: 'non_urgent_disease',
      mapPosition: result.mapPosition,
      mapPositionInfo: result.mapPositionInfo,
      description: operationItem.content,
      positionName:
        (result.roadName || '') +
        (result.roadDirection || '') +
        (result.structureName || '') +
        (result.laneName || '') +
        `(${result.mileage || ''} - ${result.endMileageName || ''})`
    },
    {
      title: extraParams.title,
      assetTypeId: extraParams.assetTypeId || undefined,
      sourceEditType: extraParams.sourceEditType
    }
  );
};

/**
 * 编辑对话框
 * @param operationItem 操作项
 */
const handleEditDialog = async (operationItem: { id?: number; eventId: number; content: string }, extraParams: any) => {
  const { api }: any = await proxy.$api();
  apiRequest = api;

  let result: any = {};
  if(props.info && props.info.id) {
    result = props.info
  } else {
    const { res } = await apiRequest.opEmergencyRest.getInfo.request({ id: operationItem.eventId });
    result = res
  }

  // 固定回显事件相关数据
  orderNumOptions.value = [
    {
      label: result.eventCategoryName + '-' + result.code,
      code: result.code,
      value: result.id
    }
  ];
  formData.sourceType = 'op_emergency';
  formData.sourceId = result.id;
  formData.sourceNum = result.code;

  // 如果存在经纬度，则设置位置
  if (result.mapPosition) {
    hasPosition.value = true;
    formData.mapLocation = {
      longitude: result.mapPosition.split(',')[0],
      latitude: result.mapPosition.split(',')[1],
      address: result.mapPositionInfo
    };
  }

  // 打开对话框
  await handleOpenDialog(
    {
      opStrategyBodyId: operationItem.id,
      structureId: result.roadId,
      roadName: result.roadName,
      diseaseLevel: 'non_urgent_disease',
      mapPosition: result.mapPosition,
      mapPositionInfo: result.mapPositionInfo,
      description: operationItem.content,
      positionName:
        (result.roadName || '') +
        (result.roadDirection || '') +
        (result.structureName || '') +
        (result.laneName || '') +
        `(${result.mileage || ''} - ${result.endMileageName || ''})`
    },
    {
      title: extraParams.title,
      assetTypeId: extraParams.assetTypeId || undefined,
      sourceEditType: extraParams.sourceEditType
    }
  );
};

/**
 * 打开对话框
 * @param row 基表单数据
 * @param extraParams 额外参数
 */
const handleOpenDialog = async (row: any, extraParams: any) => {
  const { api }: any = await proxy.$api();
  apiRequest = api;

  formDialogVisible.value = true;
  formDialogLoading.value = true;
  formDialogTitle.value = extraParams.title;
  formDisabled.value = extraParams.disabled || false;
  assetTypeId = extraParams.assetTypeId;
  editType.value = extraParams.sourceEditType || undefined;

  // 获取路段信息
  await getRoadList();
  // 获取构件信息
  getAssetsList();
  // 获取病害缺陷信息
  getDiseaseList();
  // 获取班组信息
  getTeamList();

  nextTick(() => {
    // 数据回显
    Object.assign(formData, row);

    formDialogLoading.value = false;
  });
};

/**
 * 关闭对话框
 * @param formEl 表单实例
 */
const handleClose = (formEl: any,isRefresh?) => {
  formDialogVisible.value = false;
  formEl.resetFields();
  resetUpload();
  spaceLocationTagsItemsList.value = [];

  Object.keys(formData).forEach(key => {
    delete formData[key];
  });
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
        dataSource.diseaseLevelId = emergencyOptions.value.find((v: any) => v.code === formData.diseaseLevel)?.id;
        dataSource.level = gradeEvaluationOptions.value.find((v: any) => v.code === formData.id)?.name;
        dataSource.sourceId = orderNumOptions.value.find((v: any) => v.code === formData.sourceNum)?.value;
        dataSource.deviceIds = spaceLocationTagsItemsList.value.map((v: any) => v.id);

        // 批量上传文件
        dataSource.diseaseDocInfoId = await handleBatchUploadFiles(fileList.value, dataSource.diseaseDocInfoId);

        // 批量删除文件
        if (delFileIds.length > 0) {
          await handleBatchDeleteFiles(delFileIds);
        }

        let res: any;
        if (editType.value === 'dispose') {
          res = await apiRequest.opStrategyOrderRest.saveDiseaseOrder.request({ ...dataSource, id: null });
        } else {
          res = await apiRequest.opDiseaseOrderRelateRest.save.request(dataSource);
        }

        if (res && res.success) {
          ElMessage.success(res.message);

          emits('handleRefresh');
          proxy.$Bus.emit('CHANGECONTACTFORM', res.result.type);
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
  if (!formData.componentCategories) return ElMessage.warning('请先选择构件大类');
  if (!formData.sysCategoryId) return ElMessage.warning('请先选择构件小类');
  spaceLocationRef.value.openDialog(spaceLocationTagsItemsList.value, formData);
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
  formData.mapLocation = { longitude, latitude, address };
  // 经纬度
  formData.mapPosition = longitude + ',' + latitude;
  formData.mapPositionInfo = address;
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
  const findRoad = roadNameOptions.value.find((item: any) => item.id === formData.structureId);
  formData.roadName = findRoad?.name;

  const find = componentSubclassOptions.value.find((item: any) => item.id === val);
  formData.subComponentName = find?.name;
  formData.sysCategoryCode = find?.code;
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

  orderNumLoading.value = true;
  const sourceNumTypeMap = {
    // 应急巡视工单
    em_inspection: {
      apiFunc: () => {
        return apiRequest.opEmergencyOrderRest.list.request({
          currPage: 1,
          pageSize: 99999,
          params: {
            emergencyOrderClass: 'em_inspection'
          }
        });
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
        return apiRequest.opAlertRest.alertLargeScreenList.request({
          structureIds: [formData.sourceStructureId],
          deal_status: 'unprocessed'
        });
      },
      props: {
        label: 'alertTypeOrLevel',
        code: 'alertTypeOrLevel'
      }
    }
  };
  if (sourceNumTypeMap[val]) {
    const res = await sourceNumTypeMap[val].apiFunc();

    let list = [];
    if (val === 'op_alert') {
      list = res.result;
    } else {
      list = res.result.list;
    }

    orderNumLoading.value = !res.success;

    orderNumOptions.value = list.map((v: any) => {
      const item = sourceNumTypeMap[val].props;
      let label = '';

      if (val === 'op_alert') {
        label = `${v.id}-${v[item.label]}-${moment(v.startDate).format('YYYY-MM-DD HH:mm:ss')}`;
      } else {
        label = `${v[item.label]}-${v[item.code]}`;
      }

      return {
        label: label,
        code: val === 'op_alert'?v.id: `${v[item.code]}`,
        value: v.id
      };
    });
  }

  orderNumLoading.value = false;
};

// --------------------------获取选择器数据--------------------------

/**
 * 获取路段信息
 */
const getRoadList = async () => {
  const { result } = await apiRequest.structureRest.treeData.request({
    type: 'structure',
    id: 1
  });

  roadNameOptions.value = result;
};

/**
 * 获取构件信息
 */
const getAssetsList = async () => {
  const { result } = await apiRequest.sysCategoryRest.list.request({
    pageSize: 99999,
    currPage: 1
  });

  originalAssetClassificationList.value = result.list;
};

/**
 * 获取病害缺陷信息
 */
const getDiseaseList = async () => {
  const { result } = await apiRequest.opDiseaseTypeRest.list.request({
    pageSize: 99999,
    currPage: 1
  });

  originalDiseaseTypeList.value = result.list;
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

defineExpose({
  openDialog: handleOpenDialog,
  editDialog: handleEditDialog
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
      .el-input-number--default,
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
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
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

:deep(.tag-dialog) {
  width: 700px;
  .el-dialog__footer {
    display: flex;
    justify-content: center;
  }
}
</style>
