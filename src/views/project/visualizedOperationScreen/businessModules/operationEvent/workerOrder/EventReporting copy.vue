<template>
  <!-- 事件上报在使用的页面 -->
  <div class="detail-dialog-wrapper">
    <el-dialog v-model="dialogVisible" :title="props.info.dialogTitle" :before-close="() => handleClose(formRef)">
      <div class="dialog-content">
        <el-form ref="formRef" :model="formData" :rules="formRules" label-width="auto" class="demo-ruleForm"
                 label-position="top" status-iconx>
          <div class="form-content">
            <el-row :gutter="50" style="width: 100%">
              <el-col :span="12">
                <el-form-item label="发生时间" prop="occurTime">
                  <div v-if="isView">{{ parseTime(formData.occurTime) || '--' }}</div>
                  <el-date-picker v-else value-format="YYYY-MM-DD HH:mm:ss" type="datetime" placeholder="请选择发生时间"
                                  v-model="formData.occurTime">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="是否有边坡">
                  <div v-if="isView">{{ formData.useSide === true ? '是' : formData.useSide === false ? '否' : '--' }}
                  </div>
                  <el-radio-group v-else v-model="formData.useSide">
                    <el-radio :label="true">是</el-radio>
                    <el-radio :label="false">否</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="事件位置" prop="roadId">
                  <el-row :gutter="50" style="width: 100%">
                    <el-col :span="12" style="padding-left: 0px">
                      <div v-if="isView">{{ formData.roadName || '--' }}</div>
                      <el-select v-else v-model="formData.roadId" filterable placeholder="请选择路段"
                                 style="width: 100% !important" @change="getDirection">
                        <el-option v-for="item in roadSectionOptions" :key="item.id" :label="item.name"
                                   :value="item.id">
                        </el-option>
                      </el-select>
                    </el-col>
                    <el-col :span="12" style="padding-right: 0px">
                      <el-row style="width: 100%">
                        <el-col :span="11">
                          <div v-if="isView">{{ formData.roadDirection || '--' }}</div>
                          <el-select v-else v-model="formData.roadDirectionId" :disabled="!formData.roadId" filterable
                                     placeholder="请选择方向" style="width: 100% !important" @change="getRoadSectionLane">
                            <el-option v-for="item in directionOptions" :key="item.id" :label="item.name"
                                       :value="item.id">
                            </el-option>
                          </el-select>
                        </el-col>
                        <el-col :span="2" style="text-align: center">--</el-col>
                        <el-col :span="11">
                          <div v-if="isView">{{ formData.structureName || '--' }}</div>
                          <el-select v-else v-model="formData.structureId" :disabled="!formData.roadDirectionId"
                                     filterable placeholder="请选择方向路段" style="width: 100% !important"
                                     @change="handleStructureChange">
                            <el-option v-for="item in roadSectionLaneOptions" :key="item.id" :label="item.name"
                                       :value="item.id">
                            </el-option>
                          </el-select>
                        </el-col>
                      </el-row>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item label="所在车道" prop="laneStructureIds">
                  <div v-if="isView">{{ formData.laneName || '--' }}</div>
                  <el-select v-else v-model="formData.laneStructureIds" :disabled="!formData.structureId" multiple
                             collapse-tags collapse-tags-tooltip filterable placeholder="请选择所在车道">
                    <el-option v-for="item in lineOptions" :key="item.id" :label="item.name" :value="item.id">
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item label="里程号" prop="mileageId">
                  <div class="flex">
                    <el-row>
                      <el-col :span="11">
                        <div v-if="isView">{{ formData.mileage || '--' }}</div>
                        <el-select-v2 v-else v-model="formData.mileageId" :disabled="!formData.structureId"
                                      :options="mileageOptions" filterable :props="{
                            label: 'mileage',
                            value: 'id'
                          }" placeholder="请选择起始里程号" style="width: 100% !important;min-width:172px!important">
                        </el-select-v2>
                      </el-col>

                      <el-col :span="2" style="text-align: center">--</el-col>

                      <el-col :span="11">
                        <div v-if="isView">{{ formData.endMileageName || '--' }}</div>
                        <el-select-v2 v-else v-model="formData.endMileageId" :disabled="!formData.structureId"
                                      :options="mileageOptions" filterable :props="{
                            label: 'mileage',
                            value: 'id'
                          }" placeholder="请选择结束里程号" style="width: 100% !important;min-width:172px!important">
                        </el-select-v2>
                      </el-col>
                    </el-row>
                  </div>
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item label="发现设备" prop="deviceId">
                  <div v-if="isView">{{ formData.deviceId ? formData.device.name : '--' }}</div>
                  <el-select v-else :disabled="!formData.roadDirectionId" v-model="formData.deviceId"
                             placeholder="请选择发现设备" filterable style="width: 100% !important">
                    <el-option v-for="item in deviceOptions" :key="item.id" :label="item.name"
                               :value="item.id"></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="地图定位" prop="parseMapForm">
                  <div v-if="isView">{{ formData.mapPositionInfo || '--' }}</div>
                  <PositionSelect v-else title="选择位置" :location="formData.parseMapForm" :isChoose="hasPosition"
                                  @getLocation="handleGetPosition" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="事件类型" prop="eventCategoryId" class="el-form-item-cascader-custom">
                  <div v-if="isView">{{ formData.eventCategoryName || '--' }}</div>
                  <el-cascader v-else ref="eventCategoryRef" v-model="formData.eventCategoryId"
                               :options="eventTypeOptions" :props="eventCategoryProps" placeholder="请选择事件类型" filterable
                               class="el-cascader-custom">
                  </el-cascader>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="附加因素" prop="attachedFactor">
                  <div v-if="isView">{{ additiveFactorNames }}</div>
                  <el-checkbox-group v-else v-model="additiveFactorList">
                    <el-checkbox
                      :value="item.code"
                      v-for="(item, index) in additiveFactorOptions"
                      :key="index"
                    >{{ item.name }}</el-checkbox>
                  </el-checkbox-group>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="现场情况" prop="sceneSituation">
                  <div v-if="isView">{{ formData.sceneSituation || '--' }}</div>
                  <el-input v-else v-model="formData.sceneSituation" placeholder="请输入现场情况"
                            style="width: 100% !important"></el-input>
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item label="死亡人数" prop="deathToll">
                  <div v-if="isView">{{ formData.deathToll ? formData.deathToll + '人' : '--' }}</div>
                  <el-input-number v-else v-model="formData.deathToll" :min="0" :max="1000" :precision="0"
                                   :controls="false" placeholder="请输入死亡人数" style="width: 100% !important">
                    <template #suffix>
                      <span>人</span>
                    </template>
                  </el-input-number>
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item label="受伤人数" prop="injuriesToll">
                  <div v-if="isView">{{ formData.injuriesToll ? formData.injuriesToll + '人' : '--' }}</div>
                  <el-input-number v-else v-model="formData.injuriesToll" :min="0" :max="1000" :precision="0"
                                   :controls="false" placeholder="请输入受伤人数" style="width: 100% !important">
                    <template #suffix>
                      <span>人</span>
                    </template>
                  </el-input-number>
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item label="事故车数" prop="accidentVehicle">
                  <div v-if="isView">{{ formData.accidentVehicle ? formData.accidentVehicle + '辆' : '--' }}</div>
                  <el-input-number v-else v-model="formData.accidentVehicle" :min="0" :max="1000" :precision="0"
                                   :controls="false" placeholder="请输入事故车数" style="width: 100% !important">
                    <template #suffix>
                      <span>辆</span>
                    </template>
                  </el-input-number>
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item label="涉事车牌" prop="licensePlateInvolved">
                  <div v-if="isView">{{ formData.licensePlateInvolved || '--' }}</div>
                  <el-input v-else v-model="formData.licensePlateInvolved" placeholder="请输入车牌号,多个请用;隔开"
                            style="width: 100% !important" />
                </el-form-item>
              </el-col>

              <el-col :span="12" v-if="!formData.comeinType || formData.comeinType != 'realTimeAlarmDetails'">
                <el-form-item label="来源" prop="sourceType">
                  <el-row :gutter="10" style="width: 100%">
                    <el-col :span="12">
                      <div v-if="isView">{{ getNameByCode(formData.sourceType, 'order_source_type') }}</div>
                      <el-select v-else v-model="formData.sourceType" placeholder="请选择类型" filterable clearable
                                 style="width: 100% !important;min-width:178px!important" @change="handleSourceTypeChange">
                        <el-option v-for="item in sourceOptions" :key="item.code" :label="item.name"
                                   :value="item.code"></el-option>
                      </el-select>
                    </el-col>

                    <el-col :span="12">
                      <div v-if="isView">{{ getSourceNum(orderNumOptions, formData.sourceNum) || '--' }}</div>
                      <el-select v-else v-model="formData.sourceNum" :disabled="!formData.sourceType"
                                 placeholder="请选择单号" filterable clearable
                                 style="width: 100% !important;min-width:178px!important">
                        <el-option v-for="item in orderNumOptions" :key="item.code" :label="item.label"
                                   :value="item.code">
                        </el-option>
                      </el-select>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-form-item label="造成拥堵" prop="causeBlocking">
                  <div v-if="isView">{{ formData.causeBlocking ? formData.causeBlocking + ' km' : '--' }}</div>
                  <el-input-number v-else v-model="formData.causeBlocking" :min="0" :max="1000" :precision="3"
                                   :controls="false" placeholder="请输入造成拥堵" style="width: 100% !important">
                    <template #suffix>
                      <span>km</span>
                    </template>
                  </el-input-number>
                </el-form-item>
              </el-col>

              <!-- <el-col :span="12">
                <el-form-item label="事件等级" prop="levelCode">
                  <el-select
                    v-model="formData.levelCode"
                    placeholder="请选择事件等级"
                  >
                    <el-option
                      v-for="item in levelOptions"
                      :key="item.code"
                      :label="item.name"
                      :value="item.code"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col> -->

              <el-col :span="12">
                <el-form-item label="是否影响对向车道">
                  <div v-if="isView">{{ formData.effectOppositeLane === true ? '是' : formData.effectOppositeLane ===
                  false ? '否' : ''
                    }}</div>
                  <el-radio-group v-else v-model="formData.effectOppositeLane">
                    <el-radio :label="true">是</el-radio>
                    <el-radio :label="false">否</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>

              <el-col :span="12">
                <el-row>
                  <el-col :span="18">
                    <el-form-item label="关联摄像头" prop="cameraIds">
                      <div v-if="isView">{{ cameraNames }}</div>
                      <el-select v-else v-model="formData.cameraIds" multiple collapse-tags collapse-tags-tooltip
                                 filterable placeholder="请选择关联摄像头" style="width: 100% !important"
                                 @blur="handleViewCamera(false)">
                        <el-option v-for="item in cameraDeviceOptions" :key="item.id" :label="item.name"
                                   :value="item.id">
                        </el-option>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6" style="
                      display: flex;
                      justify-content: flex-end;
                      align-items: end;
                    ">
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
                  <div v-if="isView && picFileList.length">
                    <el-image v-for="(file, index) in picFileList" :key="index" style="width: auto; height: 100px;"
                              :src="file.url" fit="cover" :preview-src-list="file.url ? [file.url] : []" />
                  </div>
                  <el-upload v-if="!isView" v-model:file-list="picFileList" ref="picFileRef" :auto-upload="false"
                             action="#" accept="image/jpg,image/jpeg,image/png" list-type="picture-card" :limit="3"
                             :before-upload="handlePicBeforeUpload" :on-remove="handleRemovePic" :on-preview="handlePreviewPic"
                             :on-exceed="handleExceedPic">
                    <el-icon>
                      <Plus />
                    </el-icon>
                  </el-upload>
                </el-form-item>
              </el-col>

              <el-col :span="24">
                <el-form-item label="录像回放">
                  <div v-if="isView && videoFileList.length">
                    <video v-for="(file, index) in videoFileList" :key="index" :src="file.url" height="95" width="100%"
                           disablePictureInPicture controlslist="nodownload noplaybackrate" :id="'video-' + index"
                           @click="handlePreviewVideo(index)"></video>
                  </div>
                  <el-upload v-if="!isView" v-model:file-list="videoFileList" ref="videoFileRef" :auto-upload="false"
                             action="#" accept="video/mp4,video/avi,video/mov,video/flv" list-type="picture-card" :limit="3"
                             :before-upload="handleVideoBeforeUpload" :on-exceed="handleExceedVideo">
                    <el-icon>
                      <Plus />
                    </el-icon>

                    <template #file="{ file, index }">
                      <video :src="file.url" height="95" width="100%" disablePictureInPicture="true"
                             controlslist="nodownload noplaybackrate" :id="'video-' + index"></video>

                      <span class="el-upload-list__item-actions">
                        <span class="el-upload-list__item-preview" @click="handlePreviewVideo(index)">
                          <el-icon><zoom-in /></el-icon>
                        </span>
                        <span class="el-upload-list__item-delete" @click="handleRemoveVideo(file, index)">
                          <el-icon>
                            <Delete />
                          </el-icon>
                        </span>
                      </span>
                    </template>
                  </el-upload>
                </el-form-item>
              </el-col>
            </el-row>
          </div>
          <el-form-item>
            <div style="text-align: right; width: 100%" class="dialog-footer">
              <el-button @click="handleClose(formRef)">取 消</el-button>
              <el-button v-if="!isView" type="primary" @click="handleSubmitForm(formRef)">
                提交
              </el-button>
            </div>
          </el-form-item>
        </el-form>
      </div>
    </el-dialog>
    <!-- 查看摄像头 -->
    <EventVideoCameraComp ref="eventVideoCameraCompRef" />
  </div>
</template>
<script lang="ts" setup>
import {
  ref,
  getCurrentInstance,
  reactive,
  nextTick,
  defineEmits,
  defineProps,
  computed
} from 'vue';
import {
  CascaderProps,
  ElMessage,
  FormInstance,
  FormRules,
  UploadFile,
  UploadInstance,
  UploadProps,
  UploadUserFile
} from 'element-plus';
import useStore from '@/store';
import PositionSelect from '@/components/positionSelect/index.vue';
import EventVideoCameraComp from './eventVideoCamera_Comp.vue';
import { deepCloneArray, getNameByCode, parseTime } from '@/utils';
const props = defineProps({
  info: {
    type: Object,
    default: () => { }
  },
  isView: {
    type: Boolean,
    default: false
  }
});
console.log('props000000', props.info)
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
let apiRequest: any;

const emits = defineEmits(['handleRefresh', 'closeDialog']);
const dialogVisible = ref<boolean>(true);
// 弹出框配置
const formDialogTitle = ref<string>('新增');
const formDialogIcon = ref<string>('icon-tianjia1');
const formDialogVisible = ref<boolean>(false);
const formDialogLoading = ref<boolean>(false);

const additiveFactorList = ref<any>([]);
const additiveFactorOptions = ref<any>(app.dictMap['attached_factor']);

// 表单配置
const formRef = ref<FormInstance>();
const formData = reactive<any>({
  occurTime: '',
  useSide: 0,
  effectOppositeLane: 0
});
const formRules = reactive<FormRules<any>>({
  occurTime: [{ required: true, message: '请选择发生时间', trigger: 'change' }],
  roadId: [
    { required: true, message: '请选择事件位置', trigger: 'change' },
    {
      validator: (rule: any, value: any, callback: any) => {
        if (
          formData.roadId &&
          formData.roadDirectionId &&
          formData.structureId
        ) {
          callback();
        } else {
          callback(new Error('请选择事件位置'));
        }
      }
    }
  ],
  mileageId: [
    { required: true, message: '请选择里程号', trigger: 'change' },
    {
      validator: (rule: any, value: any, callback: any) => {
        if (formData.mileageId && formData.endMileageId) {
          callback();
        } else {
          callback(new Error('请选择里程号'));
        }
      },
      trigger: 'change'
    }
  ],
  laneStructureIds: [
    { required: true, message: '请选择所在车道', trigger: 'change' }
  ],
  deviceId: [{ required: true, message: '请选择发现设备', trigger: 'change' }],
  parseMapForm: [
    { required: true, message: '请选择地图定位', trigger: 'change' }
  ],
  eventCategoryId: [
    { required: true, message: '请选择事件类型', trigger: 'change' }
  ],
  sceneSituation: [
    { required: true, message: '请输入现场情况', trigger: 'blur' }
  ]
});

// -------------------------下拉数据-------------------------
// 项目空间分解列表数据
const originalProjectList = ref<any>([]);
const roadSectionOptions = ref<any>([]);
const directionOptions = ref<any>([]);
const roadSectionLaneOptions = ref<any>([]);
const lineOptions = ref<any>([]);
// const roadSectionOptions = computed<any>(() => {
//   return originalProjectList.value.filter((v: any) => v.treeLevel === 2);
// });
// const directionOptions = computed<any>(() => {
//   return originalProjectList.value.filter(
//     (v: any) => v.parentId === formData.roadId
//   );
// });
// const roadSectionLaneOptions = computed<any>(() => {
//   return originalProjectList.value.filter(
//     (v: any) => v.parentId === formData.roadDirectionId
//   );
// });
// const lineOptions = computed<any>(() => {
//   return originalProjectList.value.filter(
//     (v: any) => v.parentId === formData.structureId
//   );
// });
let originalMileageList: any[] = [];
const mileageOptions = ref<any>([]);
const deviceOptions = ref<any>([]);
const eventTypeOptions = ref<any>([]);
const sourceOptions = ref<any>(app.dictMap['order_source_type']);
const orderNumOptions = ref<any>([]);
const levelOptions = ref<any>(app.dictMap['emergency_level']);
const cameraDeviceOptions = ref<any>([]);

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
  if (formRef.value) {
    formRef.value.clearValidate('parseMapForm');
  }
};

/**
 * 打开表单弹窗
 */
const handleOpenForm = async (row: any, edit: boolean) => {
  console.log('row回显数据0000', row);
  const { api }: any = await proxy.$api();
  apiRequest = api;

  formDialogVisible.value = true;
  formDialogLoading.value = true;

  // 回显附件
  if (row.docInfoId) {
    const { result: fileResult } = await apiRequest.docRest.attachList.request({
      docId: row.docInfoId
    });
    console.log('fileResult', fileResult)
    if (fileResult.length) {
      const imagesResult = fileResult.filter((v: any) =>
        v.contentType.includes('image')
      );
      const videosResult = fileResult.filter((v: any) =>
        v.contentType.includes('video')
      );

      if (imagesResult.length) {
        picFileList.value = imagesResult.map((v: any) => {
          return {
            uid: v.id,
            name: v.originalFileName,
            url: `${app.fileUrl}img/${v.fileName}`,
            status: 'success'
          };
        });
      }

      if (videosResult.length) {
        videoFileList.value = videosResult.map((v: any) => {
          return {
            uid: v.id,
            name: v.originalFileName,
            url: `${app.fileUrl}img/${v.fileName}`,
            status: 'success'
          };
        });
      }
    }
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
    handleSourceTypeChange(row.sourceType, true);
  }

  await getRoadList(row);
  await getMileageList(row.structureId);
  getEventTypeList();

  await getCameraDeviceList();

  await nextTick(() => {
    // 数据回显
    handleStructureChange(row.structureId);
    Object.assign(formData, row);

    // 回显附加因素（将字符串转换为数组）
    if (row.attachedFactor) {
      additiveFactorList.value = row.attachedFactor.split(',').filter(Boolean);
    }

    if (formData.roadDirectionId) {
      getDeviceList();//设备列表
    }
    // formData.endMileageId = mileageOptions.value.find(
    //   (v: any) => v.mileage === row.endMileageName
    // )?.id;
    formDialogTitle.value = edit ? '编辑事件' : '事件上报';
    formDialogIcon.value = edit ? 'icon-wenbenshuru' : 'icon-xinzeng-tianjia';
    formDialogLoading.value = false;
  });
};
handleOpenForm(props.info, props.info.editFlag);
/**
 * 关闭弹窗
 */
const handleClose = (formEl: any) => {
  formDialogVisible.value = false;
  formEl.resetFields();
  picFileList.value = [];
  additiveFactorList.value = [];
  picFileRef.value && picFileRef.value!.clearFiles();
  videoFileList.value = [];
  videoFileRef.value && videoFileRef.value!.clearFiles();
  Object.keys(formData).forEach(key => {
    delete formData[key];
  });
  dialogVisible.value = false;
  emits('closeDialog', false);
};

/**
 * 提交弹窗
 */
const handleSubmitForm = async (formEl: any) => {
  console.log('formEl', formEl);
  // 判断实例是否为空
  if (!formEl) return;
  await formEl.validate(async (valid: boolean) => {
    console.log('valid', valid);
    if (valid) {
      formDialogLoading.value = true;

      try {
        const dataSource = { ...formData, projectId: app.projectId };

        const { eventCategoryId, roadId, mileageId, endMileageId } = dataSource;
        dataSource.eventCategoryId = eventCategoryId.at(-1);
        if (eventCategoryId.length > 1) {
          dataSource.eventCategoryName = eventCategoryRef.value.presentText
            .split('/')
            .at(-1)
            .trim();
        } else {
          dataSource.eventCategoryName = eventCategoryRef.value.presentText;
        }
        dataSource.roadName = roadSectionOptions.value.find(
          (v: any) => v.id == roadId
        )?.name;
        dataSource.mileage = mileageOptions.value.find(
          (v: any) => v.id == mileageId
        )?.mileage;
        dataSource.endMileageName = mileageOptions.value.find(
          (v: any) => v.id == endMileageId
        )?.mileage;
        if (!formData.comeinType || formData.comeinType != 'realTimeAlarmDetails') { // 是否是从实时报警详情页面点击上报事件进入
          dataSource.sourceId = orderNumOptions.value.find(
            (v: any) => v.code === formData.sourceNum
          )?.value;
        }
        dataSource.attachedFactor = additiveFactorList.value.map((v: any) => v).join(',');
        // 上传图片
        Object.assign(
          dataSource,
          await uploadAttachment(
            picFileList.value,
            dataSource.docInfoId,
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
            dataSource.docInfoId,
            '视频'
          )
        );
        // 删除视频
        await deleteAttachments(delVideoFileIds, '视频');
        delete dataSource?.marker
        const res = await apiRequest.opEmergencyRest.save.request(dataSource);
        if (res && res.success) {
          ElMessage.success(res.message);

          handleClose(formEl);
          emits('handleRefresh');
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
    const deviceData = cameraDeviceOptions.value.filter((item: any) =>
      formData.cameraIds.includes(item.id)
    );
    console.log('deviceData', deviceData)
    eventVideoCameraCompRef.value.openDrawer(deepCloneArray(deviceData));
  } else if (showMsg) {
    ElMessage.warning('未选择相关摄像头');
  }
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
      return { docInfoId: uploadId };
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

// --------------------------选择器选择回调--------------------------

/**
 * 方向路段选择
 * @param val structureId
 */
const handleStructureChange = async (val: number) => {
  formData.laneStructureIds = undefined;
  formData.mileageId = undefined;
  formData.endMileageId = undefined;
  mileageOptions.value = [];
  getStructure(val, 'roadLane')
  if (!val) return;
  await getMileageList(val);
  // const find = originalProjectList.value.find((v: any) => v.id === val);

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
const getStructure = async (val?: number, type?: string) => {
  // formData.roadDirectionId = undefined;
  // formData.structureId = undefined;
  // formData.laneStructureIds = undefined;
  // formData.mileageId = undefined;
  // formData.endMileageId = undefined;
  const api = await proxy.$api();
  const res = await api.api.structureRest.treeData.request({
    id: val,
    type: 'route',
    projectId: app.projectId
  });
  if (res.success) {
    if (!type) {
      roadSectionOptions.value = res.result || []
    }
    if (type == 'direction') {
      directionOptions.value = res.result || []
    }
    if (type == 'roadSectionLane') {
      roadSectionLaneOptions.value = res.result || []
    }
    if (type == 'roadLane') {
      lineOptions.value = res.result || []
    }
  }
}
const getDirection = async (val: number) => {//方向选择
  formData.roadDirectionId = undefined;
  formData.structureId = undefined;
  formData.laneStructureIds = undefined;
  formData.mileageId = undefined;
  formData.endMileageId = undefined;
  getStructure(val, 'direction')
}
// 方向选择
const getRoadSectionLane = async (val: number) => {//空间选择
  formData.structureId = undefined;
  formData.laneStructureIds = undefined;
  formData.mileageId = undefined;
  formData.endMileageId = undefined;
  formData.deviceId && (formData.deviceId = null)//清空设备
  getStructure(val, 'roadSectionLane')
  getDeviceList()//设备列表
}

/**
 * 来源类型选择回调
 * @param val 选择项
 */
const handleSourceTypeChange = async (val: string, isEdit: boolean) => {
  formData.sourceNum = undefined;
  formData.sourceId = undefined;
  orderNumOptions.value = [];

  if (!val) return;

  const sourceNumTypeMap = {
    // 应急巡视工单
    em_inspection: {
      apiFunc: () => {
        return apiRequest.opEmergencyOrderRest.list.request(
          {
            currPage: 1,
            pageSize: 99999,
            params: {
              emergencyOrderClass: 'em_inspection'
            }
          },
          {}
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
    console.log(
      'sourceNumTypeMap[val].apiFunc()',
      val,
      await sourceNumTypeMap[val].apiFunc()
    );
    const { result } = await sourceNumTypeMap[val].apiFunc();

    orderNumOptions.value = result.list.map((v: any) => {
      return {
        label: `${v[sourceNumTypeMap[val].props.label]} - ${v[sourceNumTypeMap[val].props.code]
        }`,
        code: `${v[sourceNumTypeMap[val].props.code]}`,
        value: v.id
      };
    });
    if (isEdit) {
      formData.sourceNum = orderNumOptions.value.find(ite => ite.value == formData.sourceId)?.value || formData.sourceId;
    }
  }
};

// --------------------------获取选择器数据--------------------------

/**
 * 获取路段信息
 */
const getRoadList = async (row) => {
  // const { result } = await apiRequest.structureRest.listAll.request({
  //   projectId: app.projectId
  // });

  // originalProjectList.value = result;
  getStructure(1)
  getStructure(row.roadId, 'direction')
  getStructure(row.roadDirectionId, 'roadSectionLane')
  getStructure(row.structureId, 'roadLane')
  getMileageList(row.structureId)
};

/**
 * 获取桩号信息
 */
const getMileageList = async (structureId) => {
  if (!structureId) return
  const { result } = await apiRequest.trafficStructureRest.findTrafficMileage.request({
    currPage: 1,
    pageSize: 999999,
    structureId: structureId || formData.structureId,
    projectId: app.projectId
  });
  // originalMileageList = result||[];
  mileageOptions.value = result || [];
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
 * 获取设备列表
 */
const getDeviceList = async () => {

  // const { result } = await apiRequest.deviceRest.list.request({
  const { result } = await apiRequest.trafficDeviceRest.list.request({
    currPage: 1,
    pageSize: 10000,
    params: {
      projectId: app.projectId,
      structureId: formData.roadDirectionId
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
    tunnelStructureIds: [],
    projectId: app.projectId
  });

  cameraDeviceOptions.value = result;
};
const getSourceNum = (list: any[], code: any) => {
  const find: any = list?.find(v => v.code === code)
  return find?.label || ''
}
const cameraNames = computed(() => {
  const list: any = formData?.cameraList?.length ? formData.cameraList.map(v => v.name).join('/') : '--'
  return list
})

// 附加因素显示名称
const additiveFactorNames = computed(() => {
  if (!formData.attachedFactor) return '--';
  const codes = formData.attachedFactor.split(',').filter(Boolean);
  const names = codes.map((code: string) => {
    const factor = additiveFactorOptions.value.find((item: any) => item.code === code);
    return factor ? factor.name : code;
  });
  return names.join('、') || '--';
})
defineExpose({
  openDialog: handleOpenForm
});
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
      padding: 23px 30px 13px 30px !important;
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
      width: 4px !important;
      /* 滚动条宽度 */
    }

    &::-webkit-scrollbar-track {
      background: #f1f1f1;
      /* 滚动条轨道背景颜色 */
    }

    &::-webkit-scrollbar-thumb {
      background: #c7c9cc !important;
      /* 滚动条滑块的颜色 */
      border-radius: 4px;
      /* 滑块圆角 */
    }

    &::-webkit-scrollbar-thumb:hover {
      background: #c7c9cc !important;
      /* 滑块悬停时的颜色 */
    }

    /* Firefox */
    scrollbar-width: thin;
    /* 滚动条宽度 */
    scrollbar-color: #c7c9cc #f1f1f1 !important;
    /* 滑块颜色 轨道颜色 */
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

  .el-form-item-cascader-custom {
    :deep(.el-form-item__content) {
      width: 100% !important;

      .el-cascader-custom {
        width: 100% !important;

        .el-input {
          width: 100% !important;
        }
      }
    }
  }
}
</style>
