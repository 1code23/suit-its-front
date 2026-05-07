<template>
  <el-dialog
    class="tag-dialog"
    title="空间位置"
    v-model="tagDialogVisible"
    :close-on-click-modal="false"
    destroy-on-close
    draggable
  >
    <el-form ref="formRef" :rules="formRules" :model="formData" label-width="100px">
      <el-row>
        <el-col :span="12">
          <el-form-item label="线路方向" prop="roadDirection">
            <el-select
              v-model="formData.roadDirection"
              placeholder="请选择线路方向"
              @change="handleRoadDirectionChange"
            >
              <el-option
                v-for="(item, index) in roadDirectionOptions"
                :key="index"
                :label="item.name"
                :value="item.id"
              />
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="所在车道" prop="line">
            <el-row>
              <el-col :span="14">
                <el-select
                  v-model="formData.roadSegmentUnit"
                  :disabled="!formData.roadDirection"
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
                  v-model="formData.line"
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

        <el-col :span="12">
          <el-form-item label="构件里程号" prop="componentMileage">
            <el-select
              v-model="formData.componentMileage"
              placeholder="请选择开始结束位置"
              value-key="value"
              :disabled="!formData.line"
              @change="handlePositionsChange"
            >
              <el-option v-for="(item, index) in groupNumberOption" :key="index" :value="item.id">
                {{ item.startMileage }}-{{ item.endMileage }}
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="流水号" prop="runningWaterId">
            <el-select
              v-model="formData.runningWaterId"
              placeholder="请选择流水号"
              :disabled="!formData.componentMileage"
            >
              <el-option v-for="(item, index) in waterCodeOption" :key="index" :label="item.name" :value="item.id" />
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="24">
          <div class="button-group">
            <el-button @click="handleResetTags">重置</el-button>
            <el-button type="primary" @click="handleBuildTags">构建</el-button>
          </div>
        </el-col>
      </el-row>
    </el-form>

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

    <template #footer>
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="handleSubmit">保存</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { deepCloneArray } from '@/utils';
import { ElMessage } from 'element-plus';
import { reactive, ref, getCurrentInstance } from 'vue';

const { proxy }: any = getCurrentInstance();

const tagDialogVisible = ref(false);

const formRef = ref(<any>null);
const formData = reactive(<any>{
  spaceTypeId: '',
  roadDirection: '',
  componentMileage: '',
  runningWaterId: ''
});
const formRules = ref({
  roadDirection: [{ required: true, message: '请选择线路方向', trigger: 'change' }],
  line: [{ required: true, message: '请选择所在车道', trigger: 'change' }],
  componentMileage: [{ required: true, message: '请选择构件里程号', trigger: 'change' }],
  laneNumber: [{ required: true, message: '请选择车道号', trigger: 'change' }],
  runningWaterId: [{ required: true, message: '请选择流水号', trigger: 'change' }]
});

const originalProjectList = ref(<any>[]);
const roadDirectionOptions = ref(<any>[]);
const roadSegmentUnitOptions = computed<any>(() => {
  return originalProjectList.value.filter((v: any) => v.parentId === formData.roadDirection);
});
const lineOptions = computed<any>(() => {
  return originalProjectList.value.filter((v: any) => v.parentId === formData.roadSegmentUnit);
});
const groupNumberOption = ref(<any>[]);
const waterCodeOption = ref(<any>[]);

// 已组装的空间位置编码对应的items
const spaceLocationTagsItemsList = ref(<any>[]);

const openDialog = async (deviceItems: any[], roadDirectionList: any[], roadNameList: any[], roadName: string) => {
  spaceLocationTagsItemsList.value = deepCloneArray(deviceItems);
  roadDirectionOptions.value = deepCloneArray(roadDirectionList);
  originalProjectList.value = deepCloneArray(roadNameList);
  formData.roadName = roadName;

  tagDialogVisible.value = true;
};

// 线路方向选择
const handleRoadDirectionChange = async (val: string) => {
  formData.roadDirectionName = roadDirectionOptions.value.find((v: any) => v.id === val)?.name;
  formData.roadSegmentUnit = '';
  formData.line = '';
  formData.componentMileage = '';
  formData.runningWaterId = '';
};

// 路段单元
const handleRoadSegmentUnitChange = async (val: number) => {
  formData.roadSegmentUnitName = roadSegmentUnitOptions.value.find((v: any) => v.id === val)?.name;
  formData.line = '';
  formData.componentMileage = '';
  formData.runningWaterId = '';
};

// 车道
const handleLineChange = async (val: number) => {
  formData.lineName = roadSegmentUnitOptions.value.find((item: any) => item.id === val)?.name;
  formData.componentMileage = '';
  formData.runningWaterId = '';

  if (!val) return;

  const api = await proxy.$api();
  const { result } = await api.api.deviceRest.list.request({
    currPage: 1,
    pageSize: 999999,
    params: {
      projectId: 1,
      name: '',
      structureId: val
    }
  });
  groupNumberOption.value = result.list;
};

// 构件里程号
const handlePositionsChange = async (val: number) => {
  const result = groupNumberOption.value.find((item: any) => item.id === val);
  formData.componentMileage = `${result.startMileage || ''} - ${result.endMileage || ''}`;
  formData.runningWaterId = '';
  formData.deviceId = result.id;
  formData.deviceName = result.name;

  const regex = /-([^-]+)$/;
  const match = result?.code?.match(regex);

  if (match) {
    waterCodeOption.value = [
      {
        id: match[1],
        name: match[1]
      }
    ];
    formData.runningWaterId = match[1];
  }
};

// 重置表单
const handleResetTags = () => {
  formRef.value.resetFields();
};

// 构件tags
const handleBuildTags = () => {
  formRef.value.validate((valid: boolean) => {
    if (valid) {
      if (spaceLocationTagsItemsList.value.find((v: any) => v.id === formData.id) !== undefined) {
        ElMessage.warning('已存在该空间编码');
      } else {
        spaceLocationTagsItemsList.value.push({ id: formData.deviceId, name: formData.deviceName });
      }
    }
  });
};

/**
 * 移除tag
 */
const handleCloseTag = (index: number) => {
  spaceLocationTagsItemsList.value.splice(index, 1);
};

// 关闭弹窗
const handleClose = () => {
  spaceLocationTagsItemsList.value = [];
  formRef.value.resetFields();
  tagDialogVisible.value = false;

  Object.keys(formData).forEach(key => {
    delete formData[key];
  });
};

const emits = defineEmits(['handleUploadTabs']);

// 提交弹窗
const handleSubmit = () => {
  emits('handleUploadTabs', spaceLocationTagsItemsList.value);

  handleClose();
};

defineExpose({
  openDialog
});
</script>

<style lang="scss" scoped>
.el-form-item {
  margin: 0;
  margin-bottom: 24px;

  :deep(.el-form-item__label) {
    text-align: right;
    text-align-last: end;
  }
  .el-form-item__content {
    > div,
    .el-select--default {
      width: 100% !important;
    }
  }
}

.el-col:last-child {
  .el-form-item {
    margin-bottom: 0;
  }
}

.tags-content {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.button-group {
  display: flex;
  justify-content: center;
}
</style>
