<template>
  <!-- 搜索框 + 显示时间 -->
  <div class="search-com">
    <!-- 搜索input -->
    <div style="display: flex">
    <div style="font-size: 14px; width: 90px;vertical-align: center;line-height: 32px">设备类型：</div>
    <el-tree-select
        :data="deviceTypeList"
        :node-key="label"
        placeholder="请选择设备类型"
        v-model="modelValue.deviceTypeCodes"
        width="150px"
        multiple
        filterable
        clearable
        show-checkbox
    />
    </div>
    <div class="search-input-wrapper">
      <el-select
        v-model="modelValue.structureIds"
        placeholder="请选择路段"
        style="width: 140px"
        clearable
        @change="handleRoadChange"
      >
        <el-option
          v-for="item in originalProjectList"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        />
      </el-select>
      <div style="display: flex; gap: 3px">
        <el-select
          v-model="modelValue.startMileageId"
          placeholder="开始里程号"
          clearable
          style="width: 120px"
        >
          <el-option
            v-for="item in mileageList"
            :key="item.id"
            :label="item.mileage"
            :value="item.id"
          />
        </el-select>
        至
        <el-select
          v-model="modelValue.endMileageId"
          placeholder="结束里程号"
          clearable
          style="width: 120px"
        >
          <el-option
            v-for="item in mileageList"
            :key="item.id"
            :label="item.mileage"
            :value="item.id"
          />
        </el-select>
      </div>

    </div>
    <div class="search-input-wrapper">

<!--      <el-select-->
<!--        v-model="modelValue.alertType"-->
<!--        placeholder="设备状态"-->
<!--        style="width: 150px"-->
<!--        clearable-->
<!--      >-->
<!--        <el-option-->
<!--          v-for="item in equipmentList"-->
<!--          :key="item.value"-->
<!--          :label="item.label"-->
<!--          :value="item.value"-->
<!--        />-->
<!--      </el-select>-->
      <el-input
        v-model="modelValue.deviceName"
        clearable
        placeholder="请输入设备名称/编码"
        class="input-with-select"
      ></el-input>
      <el-button
        class="search-button other-button"
        icon="Search"
        size="small"
        @click="handleSearch"
      ></el-button>
      <el-button
        size="small"
        class="search-button other-button"
        icon="RefreshRight"
        @click="handleReset"
      ></el-button>
    </div>
    <!-- 横线 -->
    <div class="horizontal-line"></div>
    <!-- 显示时间 -->
    <div class="time-wrapper" v-if="isTimeRefresh">
      <div style="display: flex; align-items: center">
        <div class="time-title">更新时间：</div>
        <div class="time-value">{{ time }}</div>
        <el-icon
          color="#4f7aff"
          size="16"
          class="time-refresh"
          :class="{ rotating: isRotating }"
          @click="handleTimeRefresh"
        >
          <Refresh />
        </el-icon>
        <img :src="desc" alt="" v-show="isSort && isDesc" @click="handleSort" />
        <img :src="asc" alt="" v-show="isSort && !isDesc" @click="handleSort" />
      </div>
      <div class="total-count">
        共 <span class="total-count-value">{{ totalCount }}</span> 台
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ElMessage } from 'element-plus';
import desc from '@/assets/images/project/visualizedOperationScreen/sort.png';
import asc from '@/assets/images/project/visualizedOperationScreen/tab-report-event-active.png';
import useStore from '@/store';
import { transformTozTreeFormat } from '@/utils';
import moment from 'moment/moment';

const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({})
  },
  isTimeRefresh: {
    type: Boolean,
    default: false
  },
  time: {
    type: String,
    default: '2024-04-04 05:00:00'
  },
  isSort: {
    type: Boolean,
    default: false
  },
  totalCount: {
    type: Number,
    default: 0
  },
  defaultSortOrder: {
    type: String,
    default: 'desc', // 默认排序顺序，可以是 'asc' 或 'desc'
    validator: (value: string) => ['asc', 'desc'].includes(value)
  }
});
const deviceTypeList = ref<any[]>([]);
const modelValue = ref(props.modelValue);
const emit = defineEmits([
  'update:modelValue',
  'reset',
  'timeRefresh',
  'sort'
]);
const equipmentList = ref([
  { value: 1, label: '正常' },
  { value: 2, label: '故障' },
  { value: 0, label: '离线' }
]);
const isRotating = ref(false);
// 搜索
const handleSearch = () => {
  emit('update:modelValue', modelValue.value);
};
// 刷新
const handleReset = () => {
  modelValue.value = {};
  emit('update:modelValue', modelValue.value);
};
onMounted(() => {
  // 获取路段信息
  getRoadList();
  getDeviceTypeList();
});
const mileageList = ref<any>([]);
// 获取里程号数据
const getMileageList = async (structureId: number) => {
  mileageList.value = [];
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.findTrafficMileage.request({
    structureId: structureId,
    projectId: app.projectId
  });
  if (res && res.success) {
    mileageList.value = res.result || [];
  } else {
    ElMessage.error(res.message);
  }
};
const handleRoadChange = (val: number) => {
  // if(val){
  mileageList.value = [];
  modelValue.value.startMileageId = '';
  modelValue.value.endMileageId = '';
  // return
  // }
  if (val == undefined) {
    return;
  }
  getMileageList(val);
};
// 路段名称
//  const roadNameOptions = computed<any>(() => {
//     return originalProjectList.value.filter((v: any) => v.treeLevel === 2);
//   });
const originalProjectList = ref<any>([]);

/**
 * 获取设备类型数据
 */
const getDeviceTypeList = async () => {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({ "currPage":1,"pageSize":1000,"params":{"name":"","code":""} });
  if (res && res.success) {
    res.result.list.forEach((item: any) => {item.pid = item.parentId;item.value = item.code;item.label = item.name})
    deviceTypeList.value = transformTozTreeFormat(res.result.list);
  } else {
    ElMessage.error(res.message);
  }
};

/**
 * 获取路段信息
 */
const getRoadList = async () => {
  const api = await proxy.$api();
  const res = await api.api.structureRest.listAll.request({
    // currPage: 1,
    // pageSize: 9999,
    projectId: app.projectId,
    structureType: 'section'
  });
  if (res && res.success) {
    originalProjectList.value = res.result || [];
  } else {
    ElMessage.error(res.message);
  }
};
// 时间刷新
const handleTimeRefresh = () => {
  if (isRotating.value) return; // 如果正在旋转，则不触发新的旋转

  isRotating.value = true;
  emit('timeRefresh');

  // 动画结束后重置状态
  setTimeout(() => {
    isRotating.value = false;
  }, 1000); // 2秒后结束（1秒/圈 × 2圈）
};
// 排序
const isDesc = ref(props.defaultSortOrder === 'desc'); // 根据 defaultSortOrder 初始化 isDesc
const handleSort = () => {
  isDesc.value = !isDesc.value;
  emit('sort', { sortRule: isDesc.value ? 'desc' : 'asc' });
};
</script>
<style lang="scss" scoped>
.search-com {
  width: 100%;
  height: 100%;

  .search-input-wrapper {
    margin-top: 16px;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }

  .search-button {
    background: #4f7aff;
    color: #fff;
    width: 48px;
    padding: 0;
    border-top-left-radius: 0px;
    border-bottom-left-radius: 0px;

    :deep(.el-icon) {
      font-size: 20px;
    }
  }

  .other-button {
    background: #4f7aff;
    color: #fff;
    width: 48px;
    height: 32px;
    border-radius: 4px;
    margin-left: 8px;
    outline: none;
    border: none;
  }

  .horizontal-line {
    height: 1px;
    background: #bfbfbf;
    margin-top: 16px;
    margin-bottom: 14px;
  }

  .time-wrapper {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    color: #262626;

    .time-refresh {
      margin: 0 10px;
      cursor: pointer;

      &.rotating {
        animation: rotate-animation 1s linear 2; // 旋转2次，每次1秒
      }
    }

    .total-count {
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-size: 12px;
      color: #262626;
      margin-right: 10px;
    }

    .total-count-value {
      color: #4f7aff;
    }
  }

  @keyframes rotate-animation {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }
}
</style>
