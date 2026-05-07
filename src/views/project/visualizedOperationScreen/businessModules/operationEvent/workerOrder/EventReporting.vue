<template>
  <div>
    <el-dialog
      class="form-dialog"
      v-model="formDialogVisible"
      :close-on-click-modal="false"
      :before-close="() => handleClose(formRef)"
      destroy-on-close
      draggable
      style="width: 850px !important"
    >
      <template #header v-if="formDialogIcon">
        <div class="my-header">
          <i class="icon iconfont" :class="formDialogIcon"></i>
          <h4>{{ formDialogTitle }}</h4>
        </div>
      </template>

      <el-form
        class="form-content"
        :model="formData"
        :rules="formRules"
        ref="formRef"
        :label-width="100"
        label-position="right"
        requireAsteriskPosition="right"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="发生时间" prop="occurTime">
              <el-date-picker
                value-format="YYYY-MM-DD HH:mm:ss"
                type="datetime"
                placeholder="请选择发生时间"
                v-model="formData.occurTime"
              >
              </el-date-picker>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="是否有边坡">
              <el-radio-group v-model="formData.useSide">
                <el-radio :label="true">是</el-radio>
                <el-radio :label="false">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="事件位置" prop="roadId" class="double-height">
              <el-row>
                <el-col :span="14">
                  <el-select v-model="formData.roadId" filterable placeholder="请选择路段" @change="handleRoadChange">
                    <el-option v-for="item in roadSectionOptions" :key="item.id" :label="item.name" :value="item.id">
                    </el-option>
                  </el-select>
                </el-col>

                <el-col :span="10">
                  <el-tooltip
                    class="item"
                    effect="dark"
                    :content="!formData.roadId || directionOptions.length === 0 ? '无需填写' : ''"
                    :disabled="formData.roadId && directionOptions.length !== 0"
                    placement="top"
                  >
                    <el-select
                      v-model="formData.roadDirectionId"
                      :disabled="!formData.roadId || directionOptions.length === 0"
                      filterable
                      placeholder="请选择方向"
                      @change="handleDirectionChange"
                    >
                      <el-option v-for="item in directionOptions" :key="item.id" :label="item.name" :value="item.id">
                      </el-option>
                    </el-select>
                  </el-tooltip>
                </el-col>

                <el-col :span="24">
                  <el-tooltip
                    class="item"
                    effect="dark"
                    :content="!formData.roadDirectionId || roadSectionLaneOptions.length === 0 ? '无需填写' : ''"
                    :disabled="formData.roadDirectionId && roadSectionLaneOptions.length !== 0"
                    placement="top"
                  >
                    <el-select
                      v-model="formData.structureId"
                      :disabled="!formData.roadDirectionId || roadSectionLaneOptions.length === 0"
                      filterable
                      placeholder="请选择方向路段"
                      @change="handleStructureChange"
                    >
                      <el-option
                        v-for="item in roadSectionLaneOptions"
                        :key="item.id"
                        :label="item.name + ' (' + item?.entity?.startMileage + '~' + item?.entity?.endMileage + ')'"
                        :value="item.id"
                      >
                      </el-option>
                    </el-select>
                  </el-tooltip>
                </el-col>
              </el-row>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="所在车道" prop="laneStructureIds" :required="lineRequired">
              <el-tooltip
                class="item"
                effect="dark"
                :content="!formData.structureId ? '无需填写' : ''"
                :disabled="formData.structureId"
                placement="top"
              >
                <el-select
                  v-model="formData.laneStructureIds"
                  :disabled="!formData.structureId"
                  multiple
                  collapse-tags
                  collapse-tags-tooltip
                  filterable
                  placeholder="请选择所在车道"
                >
                  <el-option v-for="item in lineOptions" :key="item.id" :label="item.name" :value="item.id">
                  </el-option>
                </el-select>
              </el-tooltip>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="里程号" prop="mileageId" :required="lineRequired">
              <div class="flex">
                <el-tooltip
                  class="item"
                  effect="dark"
                  :content="!formData.roadId || mileageOptions.length === 0 ? '无需填写' : ''"
                  :disabled="formData.roadId && mileageOptions.length !== 0"
                  placement="top"
                >
                  <el-select-v2
                    v-model="formData.mileageId"
                    :disabled="!formData.roadId || mileageOptions.length === 0"
                    :options="mileageOptions"
                    filterable
                    :props="{
                      label: 'mileage',
                      value: 'id'
                    }"
                    placeholder="请选择起始里程号"
                    clearable
                    @change="handleMileageChange"
                  >
                  </el-select-v2>
                </el-tooltip>
                <el-tooltip
                  class="item"
                  effect="dark"
                  :content="!formData.roadId || mileageOptions.length === 0 ? '无需填写' : ''"
                  :disabled="formData.roadId && mileageOptions.length !== 0"
                  placement="top"
                >
                  <el-select-v2
                    v-model="formData.endMileageId"
                    :disabled="!formData.roadId || mileageOptions.length === 0"
                    :options="mileageOptions"
                    filterable
                    :props="{
                      label: 'mileage',
                      value: 'id'
                    }"
                    placeholder="请选择结束里程号"
                    clearable
                  >
                  </el-select-v2>
                </el-tooltip>
              </div>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="发现设备" prop="deviceId" :required="lineRequired && deviceOptions.length > 0">
              <el-tooltip
                class="item"
                effect="dark"
                :content="!formData.roadDirectionId || deviceOptions.length === 0 ? '无需填写' : ''"
                :disabled="formData.roadDirectionId && deviceOptions.length !== 0"
                placement="top"
              >
                <el-select
                  v-model="formData.deviceId"
                  placeholder="请选择发现设备"
                  filterable
                  :disabled="!formData.roadDirectionId || deviceOptions.length === 0"
                  @change="handleDiscoveryDeviceChange"
                >
                  <el-option
                    v-for="item in deviceOptions"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  ></el-option>
                </el-select>
              </el-tooltip>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="事件类型" prop="eventCategoryId">
              <el-cascader
                ref="eventCategoryRef"
                v-model="formData.eventCategoryId"
                :options="eventTypeOptions"
                :props="eventCategoryProps"
                placeholder="请选择事件类型"
                filterable
              >
              </el-cascader>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="地图定位" prop="parseMapForm">
              <PositionSelect
                title="选择位置"
                :location="formData.parseMapForm"
                :isChoose="hasPosition"
                @getLocation="handleGetPosition"
              />
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="附加因素" prop="attachedFactor">
              <el-checkbox-group v-model="additiveFactorList">
                <el-checkbox
                  :label="item.name"
                  :value="item.code"
                  v-for="(item, index) in additiveFactorOptions"
                  :key="index"
                />
              </el-checkbox-group>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="现场情况" prop="sceneSituation">
              <el-input v-model="formData.sceneSituation" type="textarea" placeholder="请输入现场情况"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="死亡人数" prop="deathToll">
              <el-input-number
                v-model="formData.deathToll"
                :min="0"
                :max="1000"
                :precision="0"
                :controls="false"
                placeholder="请输入死亡人数"
              >
                <template #suffix>
                  <span>人</span>
                </template>
              </el-input-number>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="受伤人数" prop="injuriesToll">
              <el-input-number
                v-model="formData.injuriesToll"
                :min="0"
                :max="1000"
                :precision="0"
                :controls="false"
                placeholder="请输入受伤人数"
              >
                <template #suffix>
                  <span>人</span>
                </template>
              </el-input-number>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="事故车数" prop="accidentVehicle">
              <el-input-number
                v-model="formData.accidentVehicle"
                :min="0"
                :max="1000"
                :precision="0"
                :controls="false"
                placeholder="请输入事故车数"
              >
                <template #suffix>
                  <span>辆</span>
                </template>
              </el-input-number>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="涉事车牌" prop="licensePlateInvolved">
              <el-input v-model="formData.licensePlateInvolved" placeholder="请输入车牌号,多个请用;隔开" />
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
                    @change="handleSourceTypeChange"
                  >
                    <el-option
                      v-for="item in sourceOptions"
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
                    :loading="orderNumLoading"
                  >
                    <template #loading>
                      <div
                        style="width: 100%; height: 100px"
                        v-loading="orderNumLoading"
                        element-loading-text="加载中"
                      ></div>
                    </template>
                    <el-option v-for="item in orderNumOptions" :key="item.code" :label="item.label" :value="item.value">
                    </el-option>
                  </el-select>
                </el-col>
              </el-row>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="造成拥堵" prop="causeBlocking">
              <el-input-number
                v-model="formData.causeBlocking"
                :min="0"
                :max="1000"
                :precision="3"
                :controls="false"
                placeholder="请输入造成拥堵"
              >
                <template #suffix>
                  <span>km</span>
                </template>
              </el-input-number>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="事件等级" prop="levelCode">
              <el-select v-model="formData.levelCode" placeholder="请选择事件等级">
                <el-option v-for="item in levelOptions" :key="item.code" :label="item.name" :value="item.code">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="是否影响对向车道">
              <el-radio-group v-model="formData.effectOppositeLane">
                <el-radio :label="true">是</el-radio>
                <el-radio :label="false">否</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-row>
              <el-col :span="21">
                <el-form-item label="关联摄像头" prop="cameraIds">
                  <el-select
                    v-model="formData.cameraIds"
                    multiple
                    collapse-tags
                    collapse-tags-tooltip
                    filterable
                    placeholder="请选择关联摄像头"
                    @blur="handleViewCamera(false)"
                  >
                    <el-option v-for="item in cameraDeviceOptions" :key="item.id" :label="item.name" :value="item.id">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="3">
                <el-tooltip placement="top" content="查看关联摄像头">
                  <el-button type="primary" icon="VideoCamera" @click="handleViewCamera(true)"></el-button>
                </el-tooltip>
              </el-col>
            </el-row>
          </el-col>

          <el-col :span="24">
            <el-form-item label="事故原因" prop="accidentReason">
              <el-input v-model="formData.accidentReason" type="textarea" placeholder="请输入事故原因"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="24">
            <el-form-item label="现场照片">
              <el-upload
                v-model:file-list="sitePhotosUpload.fileList.value"
                ref="sitePhotosUpload.fileRef"
                :auto-upload="false"
                action="#"
                :accept="sitePhotosUpload.getAcceptString.value"
                list-type="picture-card"
                :limit="3"
                :before-upload="sitePhotosUpload.handleBeforeUpload"
                :on-remove="(uploadFile, uploadFiles) => sitePhotosUpload.handleRemove(uploadFile, uploadFiles.length)"
                :on-preview="
                  file => sitePhotosUpload.handlePreview(sitePhotosUpload.fileList.value.indexOf(file), false)
                "
                :on-exceed="sitePhotosUpload.handleExceed"
              >
                <el-icon><Plus /></el-icon>
              </el-upload>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>

      <template #footer>
        <span class="justify-center">
          <el-button @click="handleClose(formRef)">取 消</el-button>
          <el-button type="primary" :loading="formDialogLoading" @click="handleSubmitForm(formRef)">确 定</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 查看摄像头 -->
    <EventVideoCameraComp ref="eventVideoCameraCompRef" />
  </div>
</template>

<script lang="ts" setup>
import { ref, getCurrentInstance, reactive, nextTick, watch, onMounted } from 'vue';
import { CascaderProps, ElMessage, FormInstance, FormRules, dayjs } from 'element-plus';
import moment from 'moment';
import useStore from '@/store';
import PositionSelect from '@/components/positionSelect/index.vue';
import EventVideoCameraComp from './eventVideoCamera_Comp.vue';
import { deepCloneArray } from '@/utils';
import { useFileUpload } from '@/utils/fileUpload';

const { app } = useStore();
const { proxy }: any = getCurrentInstance();
let apiRequest: any;

const props = defineProps({
  info: {
    type: Object,
    default: () => {}
  }
});
watch(props.info?.id, () => {
  if (props.info.eventFlag === 'add' || props.info.eventFlag === 'op_alert') {
    handleOpenForm(
      {...props.info,
        occurTime: dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss'),
        useSide: false,
        effectOppositeLane: false
      },
      false
    );
  } else {
    handleOpenForm(
      props.info,
      true
    );
  }
});
onMounted(() => {
  if (props.info.eventFlag === 'add' || props.info.eventFlag === 'op_alert') {
    handleOpenForm(
      {...props.info,
        occurTime: dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss'),
        useSide: false,
        effectOppositeLane: false
      },
      false
    );
  } else {
    handleOpenForm(
      props.info,
      true
    );
  }
});

const emits = defineEmits(['handleRefresh','closeDialog']);

// 弹出框配置
const formDialogTitle = ref<string>('新增');
const formDialogIcon = ref<string>('icon-tianjia1');
const formDialogVisible = ref<boolean>(true);
const formDialogLoading = ref<boolean>(false);

const validateRoadPosition = (callback: any) => {
  const directionLength = directionOptions.value?.length || 0;
  const sectionLength = roadSectionLaneOptions.value?.length || 0;
  // 存在线路方向 空间单元 -- 正常情况
  if (directionLength > 0 && sectionLength > 0) {
    if (formData.roadId && formData.roadDirectionId && formData.structureId) {
      callback();
    } else {
      callback(new Error('请选择事件位置'));
    }
  }
  // 存在线路方向 不存在空间单元
  else if (directionLength > 0 && sectionLength === 0) {
    if ((formData.roadId && formData.roadDirectionId) || !formData.structureId) {
      callback();
    } else {
      callback(new Error('请选择事件位置'));
    }
  }
  // 不存在线路方向 不存在空间单元
  else if (directionLength === 0 && sectionLength === 0) {
    if (formData.roadId || !formData.structureId) {
      callback();
    } else {
      callback(new Error('请选择事件位置'));
    }
  } else {
    callback();
  }
};

// 表单配置
const formRef = ref<FormInstance>();
const formData = reactive<any>({
  occurTime: '',
  useSide: 0,
  effectOppositeLane: 0,
  cameraIds: [],
  roadId: undefined
});
const formRules = reactive<FormRules<any>>({
  occurTime: [{ required: true, message: '请选择发生时间', trigger: 'change' }],
  roadId: [
    {
      validator: (rule: any, value: any, callback: any) => {
        validateRoadPosition(callback);
      },
      trigger: 'change'
    }
  ],
  mileageId: [
    {
      validator: (rule: any, value: any, callback: any) => {
        if (directionOptions.value.length === 0 || mileageOptions.value.length === 0) {
          callback();
        }

        if (formData.mileageId && formData.endMileageId) {
          callback();
        } else {
          callback(new Error('请选择里程号'));
        }
      },
      trigger: 'change'
    }
  ],
  laneStructureIds: [{ required: true, message: '请选择所在车道', trigger: 'change' }],
  deviceId: [{ required: true, message: '请选择发现设备', trigger: 'change' }],
  parseMapForm: [{ required: true, message: '请选择地图定位', trigger: 'change' }],
  eventCategoryId: [{ required: true, message: '请选择事件类型', trigger: 'change' }],
  sceneSituation: [{ required: true, message: '请输入现场情况', trigger: 'blur' }]
});

const lineRequired = computed(() => {
  return lineOptions.value.length > 0 && roadSectionLaneOptions.value.length > 0 && mileageOptions.value.length > 0;
});

// -------------------------上传资源-------------------------
// 图片上传
const sitePhotosUpload = useFileUpload({
  apiInstance: proxy.$api(),
  maxFiles: 3,
  maxSize: 10,
  acceptTypes: ['jpg', 'jpeg', 'png']
});

// -------------------------下拉数据-------------------------

const roadSectionOptions = ref<any>([]);
const directionOptions = ref<any>([]);
const roadSectionLaneOptions = ref<any>([]);
const lineOptions = ref<any>([]);

const mileageOptions = ref<any>([]);

const deviceOptions = ref<any>([]);
const eventTypeOptions = ref<any>([]);
const sourceOptions = ref<any>([
  {
    name: '应急巡视工单',
    code: 'em_inspection'
  },
  {
    name: '报警',
    code: 'op_alert'
  }
]);
const orderNumOptions = ref<any>([]);
const orderNumLoading = ref(false);
const levelOptions = ref<any>(app.dictMap['emergency_level']);
const cameraDeviceOptions = ref<any>([]);
const additiveFactorList = ref<any>([]);
const additiveFactorOptions = ref<any>([]);
const eventCategoryRef = ref();
const eventCategoryProps: CascaderProps = {
  label: 'name',
  value: 'id',
  lazy: true,
  async lazyLoad(node, resolve) {
    const { value } = node;
    if (!value) return resolve([]);
    const { result } = await apiRequest.sysCategoryRest.treeData.request({
      id: value,
      type: 'sys_category'
    });

    resolve(result);
  }
};

// 地图选点
const hasPosition = ref(false);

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
 * 选择点位
 */
const handleGetPosition = ({ longitude, latitude, address }: any) => {
  // 经纬度
  formData.parseMapForm = {
    longitude,
    latitude,
    address
  };
  formData.mapPosition = `${longitude},${latitude}`;
  formData.mapPositionInfo = address;
};

/**
 * 获取路段信息
 */
const getRoadList = async () => {
  const { result } = await handleRoadListApi(1);
  roadSectionOptions.value = result;
};

/**
 * 获取线路方向信息
 */
const getRoadDirectionList = async () => {
  const { result } = await handleRoadListApi(formData.roadId);
  directionOptions.value = result;
};

/**
 * 获取路段单元信息
 */
const getRoadSegmentUnitList = async () => {
  const { result } = await handleRoadListApi(formData.roadDirectionId);
  roadSectionLaneOptions.value = result;
};

/**
 * 获取所在车道信息
 */
const getLineList = async () => {
  const { result } = await handleRoadListApi(formData.structureId);
  lineOptions.value = result;
};

/**
 * 打开表单弹窗
 */
const handleOpenForm = async (row: any, edit: boolean) => {
  const { api }: any = await proxy.$api();
  apiRequest = api;
  additiveFactorOptions.value = app.dictMap['attached_factor'];
  formDialogVisible.value = true;
  formDialogLoading.value = true;
  additiveFactorList.value = [];

  if(row.sourceType === 'op_alert') {
    const {result} = await apiRequest.opAlertRest.get.request({ id: row.sourceId, withAncestorStructure:true });

    if(result.deviceId) row['deviceId'] = result.deviceId;
    if(result.startLongitude && result.startLatitude) row['mapPosition'] = result.startLongitude + ',' + result.startLatitude;
    // 处理result中的空间数据,按照空间类型依次划分到不同字段中，ancestorStructureList是包含当前空间及所有祖先空间的数据
    if(result.ancestorStructureList && result.ancestorStructureList.length > 0) {
      const sectionArr = ['section', 'substation', 'weather_station','service_area','toll_station','emergency_parking_lane','ramp','pump_house','reservoir','manage_room','cross_passage','sidewalk','slope']
      result.ancestorStructureList.forEach(structureItem => {
        if(sectionArr.includes(structureItem.structureType)) {
          row['roadId'] = structureItem.id
        } else if(structureItem.structureType === 'direction'){
          row['roadDirectionId'] = structureItem.id
        } else if(structureItem.structureType === 'directional_section') {
          row['structureId'] = structureItem.id
        } else if(structureItem.structureType === 'line') {
          row['laneStructureIds'] = [structureItem.id]
        }
      })
    }
  }

  // 回显附件
  if (row.docInfoId) {
    sitePhotosUpload.getFileList(row.docInfoId, 'image');
  }

  // 回显事件类型
  if (row.categoryIds && row.categoryIds.length) {
    row.eventCategoryId = row.categoryIds;
  }

  // 回显定位
  if (row.mapPosition) {
    hasPosition.value = true;
    row.parseMapForm = {
      longitude: row.mapPosition.split(',')[0],
      latitude: row.mapPosition.split(',')[1],
      address: row.mapPositionInfo
    };
  }

  // 回显来源单号
  if (row.sourceType) {
    formData.sourceStructureId = row.sourceStructureId;
    handleSourceTypeChange(row.sourceType);
    formData.sourceNum = row.sourceId;
  }

  getRoadList();
  getEventTypeList();
  await getCameraDeviceList();

  await nextTick(() => {
    if (row.structureSpecialId && row.structureSpecialId === row.structureId) {
      row.structureId = undefined;
    }
    // 数据回显
    if (row.roadDirectionId) handleDirectionChange(row.roadDirectionId);
    if (row.structureId) handleStructureChange(row.structureId);
    Object.assign(formData, row);

    if (row.attachedFactor) additiveFactorList.value = row.attachedFactor ? row.attachedFactor.split(',') : [];

    if (row.roadDirectionId) {
      getRoadDirectionList();
      getRoadSegmentUnitList();
      getLineList();
    }

    formDialogTitle.value = edit ? '编辑事件' : '事件上报';
    formDialogIcon.value = edit ? 'icon-wenbenshuru' : 'icon-xinzeng-tianjia';
    formDialogLoading.value = false;
    formData.deviceId = row.deviceId;
  });
};

/**
 * 关闭弹窗
 */
const handleClose = (formEl: any, isRefresh?) => {
  formDialogVisible.value = false;
  formEl.resetFields();
  sitePhotosUpload.resetUpload();
  additiveFactorList.value = [];

  Object.keys(formData).forEach(key => {
    delete formData[key];
  });

  formData.roadId = undefined;
  console.log('formData', formData);
  emits('closeDialog', {isRefresh:!!isRefresh});
};

/**
 * 提交弹窗
 */
const handleSubmitForm = async (formEl: any) => {
  // 判断实例是否为空
  if (!formEl) return;
  await formEl.validate(async (valid: boolean) => {
    if (valid) {
      formDialogLoading.value = true;

      try {
        const dataSource = { ...formData };

        const { eventCategoryId, roadId, mileageId, endMileageId } = dataSource;

        dataSource.eventCategoryId = eventCategoryId.at(-1);
        if (eventCategoryId.length > 1) {
          dataSource.eventCategoryName = eventCategoryRef.value.presentText.split('/').at(-1).trim();
        } else {
          dataSource.eventCategoryName = eventCategoryRef.value.presentText;
        }
        dataSource.roadName = roadSectionOptions.value.find((v: any) => v.id == roadId)?.name;
        dataSource.mileage = mileageOptions.value.find((v: any) => v.id == mileageId)?.mileage;
        dataSource.endMileageName = mileageOptions.value.find((v: any) => v.id == endMileageId)?.mileage;
        dataSource.sourceId = dataSource.sourceId ?? orderNumOptions.value.find((v: any) => v.code === formData.sourceNum)?.value;
        dataSource.attachedFactor = additiveFactorList.value.map((v: any) => v).join(',');

        // 存在线路方向 空间单元 车道 -- 正常情况
        if (lineRequired.value && directionOptions.value.length > 0) {
          dataSource.structureSpecialId = undefined;
          dataSource.structureId = formData.structureId;
        }
        // 存在线路方向 不存在空间单元 不存在车道 -- 选择了上下行以外的情况（变电所、水泵房等）
        else if (!lineRequired.value && directionOptions.value.length > 0) {
          dataSource.structureSpecialId = formData.roadDirectionId;
          dataSource.structureId = formData.roadDirectionId;

          if (roadSectionLaneOptions.value.length === 0) {
            dataSource.structureId = formData.roadDirectionId;
          } else {
            dataSource.structureId = formData.structureId;
          }
        }
        // 不存在线路方向 不存在空间单元 不存在车道 -- 选择了房间类型（收费站、广场等）
        else if (!lineRequired.value && directionOptions.value.length === 0) {
          dataSource.structureSpecialId = formData.roadId;
          dataSource.structureId = formData.roadId;
        }

        // 上传图片
        dataSource.docInfoId = await sitePhotosUpload.handleBatchUploadFiles(
          sitePhotosUpload.fileList.value,
          dataSource.docInfoId
        );
        // 删除图片
        await sitePhotosUpload.handleBatchDeleteFiles(sitePhotosUpload.delFileIds);
        const res = await apiRequest.opEmergencyRest.save.request(dataSource);

        if (res && res.success) {
          ElMessage.success(res.message);
          // proxy.$Bus.emit('eventBtnDone');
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

const eventVideoCameraCompRef = ref();

/**
 * 查看摄像头
 */
const handleViewCamera = (showMsg: boolean) => {
  if (Array.isArray(formData.cameraIds) && formData.cameraIds.length) {
    const deviceData = cameraDeviceOptions.value.filter((item: any) => formData.cameraIds.includes(item.id));
    eventVideoCameraCompRef.value.openDrawer(deepCloneArray(deviceData));
  } else if (showMsg) {
    ElMessage.warning('未选择相关摄像头');
  }
};

// --------------------------选择器选择回调--------------------------
const roadName = ref<string>('');

/**
 * 路段选择
 * @param val 路段id
 */
const handleRoadChange = (val: any) => {
  formData.roadDirectionId = undefined;
  formData.structureId = undefined;
  formData.laneStructureIds = undefined;
  formData.mileageId = undefined;
  formData.endMileageId = undefined;
  formData.deviceId = undefined;
  roadName.value = roadSectionOptions.value.find((v: any) => v.id === val)?.name;
  directionOptions.value = [];
  roadSectionLaneOptions.value = [];
  lineOptions.value = [];
  mileageOptions.value = [];
  getRoadDirectionList();
  getMileageList(val, 'roadId');

  formRef.value!.validateField('roadId');
};

/**
 * 线路方向选择
 * @param val 线路方向id
 */
const handleDirectionChange = (val: any) => {
  formData.structureId = undefined;
  formData.laneStructureIds = undefined;
  formData.mileageId = undefined;
  formData.endMileageId = undefined;
  formData.deviceId = undefined;
  roadSectionLaneOptions.value = [];
  lineOptions.value = [];
  mileageOptions.value = [];

  formRef.value!.validateField('roadId');

  if (!val) return;
  getMileageList(val, 'roadDirectionId');
  getRoadSegmentUnitList();
  getDeviceList(val);
};

/**
 * 方向路段选择
 * @param val structureId
 */
const handleStructureChange = (val: number) => {
  formData.laneStructureIds = undefined;
  formData.mileageId = undefined;
  formData.endMileageId = undefined;
  lineOptions.value = [];
  mileageOptions.value = [];

  formRef.value!.validateField('roadId');

  if (!val) return;
  getMileageList(val, 'structureId');
  getLineList();
};

/**
 * 桩号选择
 * @param val 桩号id
 */
const handleMileageChange = (val: any) => {
  const find = mileageOptions.value.find((v: any) => v.id === val);
  formData.parseMapForm = { longitude: find?.longitude, latitude: find?.latitude };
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
        code: `${v[item.code]}`,
        value: v.id
      };
    });
  }
  orderNumLoading.value = false;
};

let previousSelectedDeviceId: number | undefined = undefined;

/**
 * 发现设备选择变更处理
 * @param selectedDeviceId 当前选择的设备ID
 */
const handleDiscoveryDeviceChange = (selectedDeviceId: number) => {
  // 如果存在上一次选择的摄像机设备,需要将其从关联摄像头列表中移除
  if (previousSelectedDeviceId) {
    formData.cameraIds = formData.cameraIds.filter((id: number) => id !== previousSelectedDeviceId);
  }

  // 如果新选择的是摄像机设备,则添加到关联摄像头列表
  const selectedDevice = deviceOptions.value.find((device: any) => device.id === selectedDeviceId);
  if (selectedDevice?.deviceType?.includes('摄像机')) {
    formData.cameraIds.push(selectedDeviceId);
  }

  // 更新上一次选择的设备ID
  previousSelectedDeviceId = selectedDeviceId;
};

// --------------------------获取选择器数据--------------------------

/**
 * 获取路段信息
 */
const getMileageList = async (structureId: number, field: string) => {
  const res = await apiRequest.trafficStructureRest.findTrafficMileage.request({
    structureId
  });
  if (res && res.success) {
    const list = res.result;

    // 递归使用父级的桩号信息
    if (field === 'roadDirectionId' && list.length === 0) {
      return getMileageList(formData.roadId, 'roadId');
    }
    if (field === 'structureId' && list.length === 0) {
      return getMileageList(formData.roadDirectionId, 'roadDirectionId');
    }
    mileageOptions.value = list;
  }
};

/**
 * 获取设备列表
 */
const getDeviceList = async (structureId: number) => {
  const { result } = await apiRequest.trafficDeviceRest.list.request({
    currPage: 1,
    pageSize: 999999,
    params: {
      structureId
    }
  });

  deviceOptions.value = result.list;
};

/**
 * 获取事件类型
 */
const getEventTypeList = async () => {
  const { result } = await apiRequest.sysCategoryRest.treeData.request({
    id: 271,
    type: 'sys_category'
  });

  eventTypeOptions.value = result;
};

/**
 * 获取摄像头来源
 */
const getCameraDeviceList = async () => {
  const { result } = await apiRequest.opEmergencyRest.getCameraList.request({
    tunnelStructureIds: app.tunnelStructureIds,
    projectId: app.projectId
  });

  cameraDeviceOptions.value = result;
};

defineExpose({
  openDialog: handleOpenForm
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

  video {
    cursor: pointer;
  }

  .el-form-item {
    margin: 0;
    margin-bottom: 14px;

    &.double-height {
      :deep(.el-form-item__label) {
        line-height: 66.4px !important;
      }
    }

    :deep(.el-form-item__label) {
      text-align: right;
      text-align-last: end;
      font-weight: 700;
      line-height: 22px !important;
    }
    :deep(.el-form-item__content) {
      > div,
      .el-cascader .el-input--default,
      .el-select {
        width: 100% !important;
      }
      .el-checkbox:not(.is-checked) {
        .el-checkbox__label {
          //color: #fff;
        }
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
  .el-input.el-input--default {
    width: 100% !important;
  }
  .el-col-2 {
    text-align: center;
  }
}

.el-button {
  width: 100%;
  height: 34px;
  // border-top-left-radius: 0;
  // border-bottom-left-radius: 0;
}
</style>
