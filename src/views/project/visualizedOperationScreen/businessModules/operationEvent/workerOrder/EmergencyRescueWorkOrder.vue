<template>
  <div>
    <el-dialog
      :title="formDialogTitle"
      v-model="formDialogVisible"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="() => handleClose(formRef)"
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
              <el-tooltip
                class="item"
                effect="dark"
                :content="!formData.roadId || roadDirectionOptions.length === 0 ? '无需填写' : ''"
                :disabled="formData.roadId && roadDirectionOptions.length !== 0"
                placement="top"
              >
                <el-select
                  v-model="formData.roadDirectionId"
                  :disabled="!formData.roadId || roadDirectionOptions.length === 0"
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
              </el-tooltip>
            </el-form-item>
          </el-col>

          <el-col :span="18">
            <el-form-item label="所在车道" prop="roadSegmentUnit">
              <el-row>
                <el-col :span="14">
                  <el-tooltip
                    class="item"
                    effect="dark"
                    :content="!formData.roadDirectionId || roadSegmentUnitOptions.length === 0 ? '无需填写' : ''"
                    :disabled="formData.roadDirectionId && roadSegmentUnitOptions.length !== 0"
                    placement="top"
                  >
                    <el-select
                      v-model="formData.roadSegmentUnit"
                      :disabled="!formData.roadDirectionId || roadSegmentUnitOptions.length === 0"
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
                  </el-tooltip>
                </el-col>

                <el-col :span="10">
                  <el-tooltip
                    class="item"
                    effect="dark"
                    :content="!formData.roadSegmentUnit || lineOptions.length === 0 ? '无需填写' : ''"
                    :disabled="formData.roadSegmentUnit && lineOptions.length !== 0"
                    placement="top"
                  >
                    <el-select
                      v-model="formData.structureId"
                      :disabled="!formData.roadSegmentUnit || lineOptions.length === 0"
                      placeholder="请选择车道"
                      filterable
                      @change="handleLineChange"
                    >
                      <el-option v-for="item in lineOptions" :key="item.id" :label="item.name" :value="item.id">
                      </el-option>
                    </el-select>
                  </el-tooltip>
                </el-col>
              </el-row>
            </el-form-item>
          </el-col>

          <el-col :span="18">
            <el-form-item label="里程号" prop="startMileageId">
              <div class="flex">
                <el-row>
                  <el-col :span="11">
                    <el-tooltip
                      class="item"
                      effect="dark"
                      :content="!formData.roadDirectionId || mileageOptions.length === 0 ? '无需填写' : ''"
                      :disabled="formData.roadDirectionId && mileageOptions.length !== 0"
                      placement="top"
                    >
                      <el-select-v2
                        v-model="formData.startMileageId"
                        :disabled="!formData.roadDirectionId || mileageOptions.length === 0"
                        :options="mileageOptions"
                        filterable
                        :props="selectV2Props"
                        placeholder="请选择起始里程号"
                        @change="handleStartMileageChange"
                      >
                      </el-select-v2>
                    </el-tooltip>
                  </el-col>

                  <el-col :span="2">-</el-col>

                  <el-col :span="11">
                    <el-tooltip
                      class="item"
                      effect="dark"
                      :content="!formData.roadDirectionId || mileageOptions.length === 0 ? '无需填写' : ''"
                      :disabled="formData.roadDirectionId && mileageOptions.length !== 0"
                      placement="top"
                    >
                      <el-select-v2
                        v-model="formData.endMileageId"
                        :disabled="!formData.roadDirectionId || mileageOptions.length === 0"
                        :options="mileageOptions"
                        filterable
                        :props="selectV2Props"
                        placeholder="请选择结束里程号"
                        @change="handleEndMileageChange"
                      >
                      </el-select-v2>
                    </el-tooltip>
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
            <el-form-item label="现场照片/视频">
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

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="handleClose(formRef)">取 消</el-button>
          <el-button type="primary" :loading="formDialogLoading" @click="handleSubmit(formRef)">确定下发</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { ElMessage, FormInstance, FormRules, dayjs } from 'element-plus';
import {ref, reactive, computed, watch, nextTick, onMounted, defineEmits} from 'vue';
import moment from 'moment';
import useStore from '@/store';
import { useFileUpload } from '@/utils/fileUpload';
import a from '@/api/mods/operationHandler/getHealth';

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
    getAlertInfoDetail({alertId:props.info.id,content:''},{title: props.info.dialogTitle, emergencyOrderClass: props.info.emergencyOrderClass})
  } else {
    getEventInfoDetail({eventId:props.info.id,content:''},{title: props.info.dialogTitle, emergencyOrderClass: props.info.emergencyOrderClass})
  }
})
onMounted(() => {
  if(props.info.sourceType === "op_alert") {
    getAlertInfoDetail({alertId:props.info.id,content:''},{title: props.info.dialogTitle, emergencyOrderClass: props.info.emergencyOrderClass})
  } else {
    getEventInfoDetail({eventId:props.info.id,content:''},{title: props.info.dialogTitle, emergencyOrderClass: props.info.emergencyOrderClass})
  }
});

// 表单配置
const formRef = ref<FormInstance>();
const formRules = reactive<FormRules<any>>({
  roadId: [{ required: true, message: '请选择路段名称', trigger: 'change' }],
  // roadDirectionId: [{ required: true, message: '请选择线路方向', trigger: 'change' }],
  // roadSegmentUnit: [{ required: true, message: '请选择路段单元', trigger: 'change' }],
  // structureId: [{ required: true, message: '请选择所在车道', trigger: 'change' }],
  opWorkingTeamId: [{ required: true, message: '请选择实施班组', trigger: 'change' }],
  planEndTime: [{ required: true, message: '要求结束时间', trigger: 'change' }],
  name: [{ required: true, message: '请输入作业名称', trigger: 'change' }],
  opEmergencyPosition: [{ required: true, message: '请输入作业位置', trigger: 'change' }],
  // roadDirectionId: [
  //   {
  //     validator: (rule: any, value: any, callback: any) => {
  //       validateRoadPosition(callback);
  //     },
  //     trigger: 'change'
  //   }
  // ]
});
const formData = reactive(<any>{});

const formDialogVisible = ref(true);
const formDialogLoading = ref(true);
const formDialogTitle = ref('');
let extraFormData: null;

const validateRoadPosition = (callback: any) => {
  const roadDirectionLength = roadDirectionOptions.value?.length || 0;
  const roadSegmentUnitLength = roadSegmentUnitOptions.value?.length || 0;
  console.log(roadDirectionLength, roadSegmentUnitLength);
  // 存在线路方向 空间单元 -- 正常情况
  if (roadDirectionLength > 0 && roadSegmentUnitLength > 0) {
    if (formData.roadId && formData.roadDirectionId && formData.structureId) {
      callback();
    } else {
      callback(new Error('请选择线路方向1'));
    }
  }
  // 存在线路方向 不存在空间单元
  else if (roadDirectionLength > 0 && roadSegmentUnitLength === 0) {
    if ((formData.roadId && formData.roadDirectionId) || !formData.structureId) {
      callback();
    } else {
      callback(new Error('请选择线路方向2'));
    }
  }
  // 不存在线路方向 不存在空间单元
  else if (roadDirectionLength === 0 && roadSegmentUnitLength === 0) {
    if (formData.roadId || !formData.structureId) {
      callback();
    } else {
      callback(new Error('请选择线路方向3'));
    }
  } else {
    callback();
  }
};

const lineRequired = computed(() => {
  return lineOptions.value.length > 0 && roadSegmentUnitOptions.value.length > 0;
});

// -------------------------下拉数据-------------------------
// 路段名称
const roadNameOptions = ref<any>([]);
// 线路方向
const roadDirectionOptions = ref<any>([]);
// 路段单元
const roadSegmentUnitOptions = ref<any>([]);
// 所在车道
const lineOptions = ref<any>([]);
// 桩号
const mileageOptions = ref<any>([]);
// 实施班组
const teamOptions = ref<any>([]);
// 作业类型
const workTypeOptions = ref<any>([]);
// 来源类型
const typeOptions = ref<any>([
  {
    name: '事件管理',
    code: 'op_emergency'
  },
  {
    name: '报警',
    code: 'op_alert'
  }
]);
// 来源单号
const orderNumOptions = ref<any>([]);
const orderNumLoading = ref(false);

const selectV2Props = {
  label: 'mileage',
  value: 'id'
};

// 编辑类型 新增-undefined 事件处置-dispose 事件派发-dispatch
const editType = ref<undefined | 'dispose' | 'dispatch'>();

// 两种情况都禁用来源组合选择器，将sourceType设置为op_emergency，并禁用来源组合选择器
const disabledSourceIpt = computed(() => {
  return editType.value === 'dispose' || editType.value === 'dispatch';
});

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

const emits = defineEmits(['handleRefresh','closeDialog']);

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

const getAlertInfoDetail = async (operationItem: {
    id?: number;
    alertId: number;
    content: string;
  },
  extraParams: any
) => {
  formDialogLoading.value = true;
  formDialogLoading.value = true;
  const { api }: any = await proxy.$api();
  apiRequest = api;
  const {result} = await apiRequest.opAlertRest.get.request({ id: operationItem.alertId, withAncestorStructure:true });

  // 处理result中的空间数据,按照空间类型依次划分到不同字段中，ancestorStructureList是包含当前空间及所有祖先空间的数据
  if(result.ancestorStructureList && result.ancestorStructureList.length > 0) {
    const sectionArr = ['section', 'substation', 'weather_station','service_area','toll_station','emergency_parking_lane','ramp','pump_house','reservoir','manage_room','cross_passage','sidewalk','slope']
    result.ancestorStructureList.forEach(structureItem => {
      if(sectionArr.includes(structureItem.structureType)) {
        result['roadId'] = structureItem.id
      } else if(structureItem.structureType === 'direction'){
        result['roadDirectionId'] = structureItem.id
      } else if(structureItem.structureType === 'directional_section') {
        result['structureId'] = structureItem.id
      } else if(structureItem.structureType === 'line') {
        result['laneStructureIds'] = [structureItem.id]
      }
    })
  }

  // // 来源单号，可自定义显示内容TODO
  // orderNumOptions.value = [
  //   {
  //     label: result.name? result.name + '-': '' + result.id,
  //     code: result.id,
  //     value: result.id
  //   }
  // ];
  formData.sourceType = 'op_alert';

  // 将病害信息同步给联系处置单
  if (result.structureId) {
    handleRoadSegmentUnitChange(result.structureId);
  } else {
    handleRoadChange(result.roadId);
  }

  if (result.startLatitude && result.startLongitude) {
    hasPosition.value = true;
    formData.mapLocation = {
      longitude: result.startLongitude,
      latitude: result.startLatitude,
      address: result.mapPositionInfo
    };
  }

  // 来源类型选择回调
  formData.sourceStructureId = props.info.sourceStructureId;
  handleSourceTypeChange(props.info.sourceType);
  formData.sourceNum = result.id;

  const currentDate = new Date();

  handleOpenDialog(
    {
      opStrategyBodyId: operationItem.id,
      roadId: result.roadId,
      roadDirectionId: result.roadDirectionId,
      roadSegmentUnit: result.structureId,
      structureId:
        Array.isArray(result.laneStructureIds) && result.laneStructureIds.length && result.laneStructureIds[0]
          ? result.laneStructureIds[0]
          : undefined,
      startMileageId: result.mileageId,
      endMileageId: result.endMileageId,
      planEndTime: currentDate.setHours(currentDate.getHours() + 5),
      mapPosition: result.mapPosition,
      mileage: result.mileage,
      endMileageName: result.endMileageName,
      remark: operationItem.content,
      emergencyOrderClass: extraParams.emergencyOrderClass || undefined
    },
    { title: extraParams.title, sourceEditType: extraParams.sourceEditType }
  );
  // 获取路段信息
  await getRoadList();
  await getRoadDirectionList(result.roadId);
  await getRoadSegmentUnitList(result.roadDirectionId);
  // await getRoadSegmentUnitList(result.structureId);
  // 对路段名称和线路名称进行保存，便于作业位置的回显
  if(!roadNameText){
    const roadFind = roadNameOptions.value.find((v: any) => v.id === result.roadId);
    roadNameText = roadFind?.name;
  }
  if(!roadDirectionText){
    const roadDirectionFind = roadDirectionOptions.value.find((v: any) => v.id === result.roadDirectionId);
    roadDirectionText = roadDirectionFind?.name;
  }
};

/**
 * 获取事件详情
 * @param operationItem 操作项
 */
const getEventInfoDetail = async (
  operationItem: {
    id?: number;
    eventId: number;
    content: string;
  },
  extraParams: any
) => {
  formDialogLoading.value = true;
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
  formData.sourceNum = result.code;

  // 将病害信息同步给联系处置单
  if (result.structureId) {
    handleRoadSegmentUnitChange(result.structureId);
  } else {
    handleRoadChange(result.roadId);
  }
  roadNameText = result.roadName;
  roadDirectionText = result.roadDirection;
  lineText = result.laneName;
  startMileageText = result.mileage;
  endMileageText = result.endMileageName;

  if (result.mapPosition) {
    hasPosition.value = true;
    formData.mapLocation = {
      longitude: result.mapPosition.split(',')[0],
      latitude: result.mapPosition.split(',')[1],
      address: result.mapPositionInfo
    };
  }

  const currentDate = new Date();

  handleOpenDialog(
    {
      opStrategyBodyId: operationItem.id,
      roadId: result.roadId,
      roadDirectionId: result.roadDirectionId,
      roadSegmentUnit: result.structureId,
      structureId:
        Array.isArray(result.laneStructureIds) && result.laneStructureIds.length && result.laneStructureIds[0]
          ? result.laneStructureIds[0]
          : undefined,
      startMileageId: result.mileageId,
      endMileageId: result.endMileageId,
      planEndTime: currentDate.setHours(currentDate.getHours() + 5),
      mapPosition: result.mapPosition,
      mileage: result.mileage,
      endMileageName: result.endMileageName,
      remark: operationItem.content,
      emergencyOrderClass: extraParams.emergencyOrderClass || undefined
    },
    { title: extraParams.title, sourceEditType: extraParams.sourceEditType }
  );
  getRoadList();
  getRoadDirectionList(result.roadId);
  getRoadSegmentUnitList(result.roadDirectionId);
};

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
  if (row.emergencyOrderClass) {
    workTypeOptions.value = app.dictMap[row.emergencyOrderClass + '_type'];
  } else {
    workTypeOptions.value = app.dictMap['em_rescue_type']
      .concat(app.dictMap['em_inspection_type'])
      .concat(app.dictMap['em_maintain_type'])
      .concat(app.dictMap['em_external_type']);
  }
  editType.value = extraParams.sourceEditType || undefined;

  // 获取班组信息
  getTeamList();

  await nextTick(() => {
    // 数据回显
    Object.assign(formData, row);
    formDialogLoading.value = false;
  });
};

/**
 * 关闭弹窗
 * @param formEl 表单实例
 */
const handleClose = (formEl: any, isRefresh?) => {
  formDialogVisible.value = false;
  formEl.resetFields();
  resetUpload();

  Object.keys(formData).forEach(key => {
    delete formData[key];
  });
  emits('closeDialog', {isRefresh:!!isRefresh});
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

        dataSource.structureName = roadNameText;
        dataSource.sourceId = orderNumOptions.value.find((v: any) => v.code === formData.sourceNum)?.value;
        dataSource.startMileageName = mileageOptions.value.find((v: any) => v.id == formData.startMileageId)?.mileage;
        dataSource.endMileageName = mileageOptions.value.find((v: any) => v.id == formData.endMileageId)?.mileage;
        dataSource.structureId = lineRequired.value ? formData.structureId : formData.roadDirectionId;

        // 批量上传文件
        dataSource.opEmergencyDocId = await handleBatchUploadFiles(fileList.value, dataSource.opEmergencyDocId);

        // 批量删除文件
        if (delFileIds.length > 0) {
          await handleBatchDeleteFiles(delFileIds);
        }
        let res: any;
        if (editType.value === 'dispose') {
          res = await apiRequest.opStrategyOrderRest.saveEmergencyOrder.request({ ...dataSource, id: null });
        } else {
          res = await apiRequest.opEmergencyOrderRest.save.request(dataSource);
        }

        if (res && res.success) {
          ElMessage.success(res.message);

          emits('handleRefresh', extraFormData);
          proxy.$Bus.emit('CHANGECONTACTFORM', dataSource.emergencyOrderClass);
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

// --------------------------获取选择器数据--------------------------

/**
 * 获取项目空间分解列表数据
 * @param id 路段id
 */
const handleRoadListApi = (id: number) => {
  if (!id) return { result: [] };
  return apiRequest.structureRest.treeData.request({
    type: 'structure',
    id
  });
};

/**
 * 获取路段信息
 */
const getRoadList = async () => {
  const { result } = await handleRoadListApi(1);

  roadNameOptions.value = result;
};

/**
 * 获取线路方向信息
 */
const getRoadDirectionList = async (id: number) => {
  const { result } = await handleRoadListApi(id);

  roadDirectionOptions.value = result;
};

/**
 * 获取路段单元信息
 */
const getRoadSegmentUnitList = async (id: number) => {
  const { result } = await handleRoadListApi(id);

  roadSegmentUnitOptions.value = result;
};

/**
 * 获取所在车道信息
 */
const getLineList = async (id: number) => {
  const { result } = await handleRoadListApi(id);

  lineOptions.value = result;
};

/**
 * 获取桩号信息
 */
const getMileageList = async (structureId: number, field: string) => {
  const { result, success } = await apiRequest.trafficStructureRest.findTrafficMileage.request({
    structureId
  });

  if (success) {
    const list = result;

    // 递归使用父级的桩号信息
    if (field === 'roadDirectionId' && list.length === 0) {
      return getMileageList(formData.roadId, 'roadId');
    }
    if (field === 'roadSegmentUnit' && list.length === 0) {
      return getMileageList(formData.roadDirectionId, 'roadDirectionId');
    }

    mileageOptions.value = list;
  }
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
  getRoadDirectionList(val);
  getMileageList(val, 'roadId');
};

/**
 * 线路方向选择回调
 * @param val 选择项
 */
const handleRoadDirectionChange = (val: number) => {
  formData.roadSegmentUnit = undefined;
  formData.structureId = undefined;

  if(props.info.sourceType && props.info.sourceType === 'op_alert'){
    const findRoad = roadNameOptions.value.find((v: any) => v.id === formData.roadId);
    roadNameText = findRoad?.name;
  }
  const find = roadDirectionOptions.value.find((v: any) => v.id === val);
  roadDirectionText = find?.name;
  getRoadSegmentUnitList(val);
  // 获取桩号信息
  getMileageList(val, 'roadDirectionId');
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
  lineText = '';

  if (!val) return;
  // 获取桩号信息
  await getMileageList(val, 'roadSegmentUnit');
  getLineList(val);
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
  }
};

/**
 * 起始桩号选择回调
 * @param val 选择项
 */
const handleStartMileageChange = (val: number) => {
  const find = mileageOptions.value.find((v: any) => v.id === val);
  startMileageText = find?.mileage;
  formData.mapLocation = { longitude: find?.longitude, latitude: find?.latitude };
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

  orderNumLoading.value = true;
  const sourceNumTypeMap = {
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
        code: val === 'op_alert'?v.id:`${v[item.code]}`,
        value: v.id
      };
    });
  }

  orderNumLoading.value = false;
};

defineExpose({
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
</style>
