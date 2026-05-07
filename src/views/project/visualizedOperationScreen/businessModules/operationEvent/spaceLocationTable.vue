<template>
  <el-dialog
    class="tag-dialog"
    title="空间位置"
    v-model="tagDialogVisible"
    :close-on-click-modal="false"
    destroy-on-close
    draggable
    @close="handleClose"
  >
    <div v-if="firstDataEmpty" class="empty-box" v-loading="loading">
      <el-empty description="未查询到相关数据，无需构建" />
    </div>

    <template v-else>
      <el-space>
        <div>
          线路方向：
          <el-select
            style="width: 220px"
            v-model="queryParams.roadDirection"
            placeholder="请选择线路方向"
            @change="handleRoadDirectionChange"
          >
            <el-option v-for="(item, index) in roadDirectionOptions" :key="index" :label="item.name" :value="item.id" />
          </el-select>
        </div>

        <div>
          起止里程号：
          <el-select
            style="width: 220px"
            v-model="queryParams.componentMileage"
            placeholder="请选择起止里程号"
            value-key="value"
          >
            <el-option
              v-for="(item, index) in groupNumberOption"
              :key="index"
              :label="item.mileage"
              :value="item.mileage"
            >
            </el-option>
          </el-select>
        </div>

        <el-button @click="handleReset">重置</el-button>
        <el-button type="primary" @click="getList">查询</el-button>
      </el-space>

      <el-table
        ref="multipleTableRef"
        :data="dataSource"
        row-key="id"
        style="width: 100%"
        height="475px"
        show-summary
        :summary-method="getSummaries"
        v-loading="loading"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column type="index" width="50" />
        <el-table-column label="资产名称" prop="name" />
        <el-table-column label="空间单元" prop="structureName" width="120" />
        <el-table-column label="起止里程号" prop="startAndEndMileage" width="180" />
      </el-table>
    </template>

    <template #footer v-if="!firstDataEmpty">
      <el-button @click="handleClearSelection">取消选中</el-button>
      <el-button @click="handleClose">关闭</el-button>
      <el-button type="primary" @click="handleSubmit">构建</el-button>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { deepCloneArray } from '@/utils';
import { ElTooltip, type TableInstance, type TableColumnCtx } from 'element-plus';
import { reactive, ref, getCurrentInstance } from 'vue';

const { proxy }: any = getCurrentInstance();

interface SummaryMethodProps<T = any> {
  columns: TableColumnCtx<T>[];
  data: T[];
}

const tagDialogVisible = ref(false);
const multipleTableRef = ref<TableInstance>();

const queryParams = reactive({
  structureId: undefined,
  roadDirection: undefined,
  componentMileage: '',
  sysCategoryCode: ''
});

const dataSource = ref(<any>[]);
const loading = ref(true);

const roadDirectionOptions = ref(<any>[]);
const groupNumberOption = ref(<any>[]);

const deviceList = ref(<any>[]);
const currSelectDeviceList = ref(<any>[]);

const firstDataEmpty = computed(() => dataSource.value.length === 0 && deviceList.value.length === 0);

const openDialog = async (deviceItems: any[], { structureId, sysCategoryCode }) => {
  deviceList.value = deepCloneArray(deviceItems);

  roadDirectionOptions.value = await handleRoadListApi(structureId);
  await getPositionList(structureId);

  queryParams.sysCategoryCode = sysCategoryCode;
  queryParams.structureId = structureId;

  tagDialogVisible.value = true;

  await getList();
};

/**
 * 获取项目空间分解列表数据
 * @param id 路段id
 */
const handleRoadListApi = async (id: number) => {
  const api = await proxy.$api();
  const { result } = await api.api.structureRest.treeData.request({
    type: 'structure',
    id
  });
  return result;
};

// 线路方向选择
const handleRoadDirectionChange = async (val: number) => {
  queryParams.componentMileage = '';
  groupNumberOption.value = [];

  if (!val) return;
  getPositionList(val);
};

// 获取构件里程数据
const getPositionList = async (val: number) => {
  const api = await proxy.$api();
  const { result } = await api.api.trafficDeviceRest.list.request({
    currPage: 1,
    pageSize: 999999,
    params: {
      projectId: 1,
      structureId: val,
      findDeviceCategoryCode: queryParams.sysCategoryCode
    }
  });
  const originalMileageMap = result.list.reduce((acc, item) => {
    const key = (item.startMileage || '') + '-' + (item.endMileage || '');
    acc[key] = acc[key] || [];
    acc[key].push(item);
    return acc;
  }, {});

  groupNumberOption.value = Object.entries(originalMileageMap).map(([mileage, items]: any) => {
    return {
      id: items[0].id,
      name: items[0].name,
      mileage
    };
  });
};

const handleReset = () => {
  queryParams.structureId = undefined;
  queryParams.roadDirection = undefined;
  queryParams.componentMileage = '';
  queryParams.sysCategoryCode = '';
  groupNumberOption.value = [];

  getList();
};

const getList = async () => {
  loading.value = true;

  const mileage = queryParams.componentMileage?.split('-');
  const startMileage = mileage?.[0] || undefined;
  const endMileage = mileage?.[1] || undefined;

  const api = await proxy.$api();
  const res = await api.api.trafficDeviceRest.list.request({
    currPage: 1,
    pageSize: 10000,
    params: {
      findDeviceCategoryCode: queryParams.sysCategoryCode,
      structureId: queryParams.roadDirection ?? queryParams.structureId,
      startMileage,
      endMileage
    }
  });

  if (res.success) {
    dataSource.value = res.result.list.map(item => {
      return {
        ...item,
        startAndEndMileage: (item.startMileage || '') + '-' + (item.endMileage || '')
      };
    });
  }

  await handleUpdateSelection();

  loading.value = false;
};

const handleUpdateSelection = async () => {
  await nextTick(() => {
    deviceList.value.forEach(item => {
      multipleTableRef.value!.toggleRowSelection(item);
    });
  });
};

const getSummaries = (param: SummaryMethodProps) => {
  const { columns, data } = param;
  const sums: (string | VNode)[] = [];

  columns.forEach((column, index) => {
    if (index === 2) {
      const tooltipContent = currSelectDeviceList.value.map(device =>
        h('p', { style: { margin: '4px 0' } }, device.name)
      );

      const tooltip = h(
        ElTooltip,
        {
          placement: 'top',
          effect: 'dark',
          'show-after': 300,
          popperClass: 'summary-tooltip'
        },
        {
          default: () => h('span', {}, `已选择${currSelectDeviceList.value.length}项`),
          content: () => tooltipContent
        }
      );

      sums[index] = tooltip;
      return;
    }

    if (index === 4) {
      sums[index] = h('div', {}, [`合计${data.length}项`]);
      return;
    }
  });

  return sums;
};

const handleSelectionChange = (val: any) => {
  currSelectDeviceList.value = val;
};

const handleClearSelection = () => {
  multipleTableRef.value!.clearSelection();
};

// 关闭弹窗
const handleClose = () => {
  queryParams.structureId = undefined;
  queryParams.roadDirection = undefined;
  queryParams.componentMileage = '';
  queryParams.sysCategoryCode = '';
  groupNumberOption.value = [];

  tagDialogVisible.value = false;
};

const emits = defineEmits(['handleUploadTabs']);

// 提交弹窗
const handleSubmit = () => {
  const list = multipleTableRef.value!.getSelectionRows();

  emits('handleUploadTabs', deepCloneArray(list));

  handleClose();
};

defineExpose({
  openDialog
});
</script>

<style lang="scss" scoped>
:deep(.el-dialog) {
  width: 900px !important;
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

.empty-box {
  min-height: 490px;
  display: flex;
  align-items: center;
  justify-content: center;
  :deep(.el-empty__description) {
    p {
      font-size: 18px;
      color: #aaa;
    }
  }
}
</style>

<style lang="scss">
.tag-dialog {
  width: 900px !important;
}
</style>
