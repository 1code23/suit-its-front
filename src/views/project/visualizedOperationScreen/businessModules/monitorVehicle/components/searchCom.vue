<template>
  <!-- 搜索框 + 显示时间 -->
  <div class="search-com">
    <div class="timeDate" v-if="showTimeDate"> 
      驶出时间:
      <!-- <el-date-picker
    v-model="modelValue.selectedDate"
    type="datetime"
    placeholder="选择日期时间"
    :picker-options="pickerOptions"
    :default-value="today"
  >
  </el-date-picker> -->
    <el-date-picker
      v-model="dateRange"  
      type="datetimerange" 
      start-placeholder="开始时间"
      end-placeholder="结束时间"
      format="YYYY-MM-DD HH:mm:ss" 
      :disabled-date="disabledDate"  
      @change="handleDateTimeChange"
      style="width:330px"
    />
    </div>
    <!-- 路段 -->
    <div class="search-input-wrapper">
      <el-select
        v-model="modelValue.roadSection"
        placeholder="请选择路段"
        style="width: 146px"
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
          filterable
          clearable
          style="width: 115px"
        >
          <el-option
            v-for="item in mileageList"
            :key="item.id"
            :label="item.mileage"
            :value="item.id"
          /> </el-select
        >至
        <el-select
          v-model="modelValue.endMileageId"
          placeholder="结束里程号"
          filterable
          clearable
          style="width: 115px"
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
   <!-- 事件类型 -->
    <div class="search-input-wrapper">
      <el-select
        v-model="modelValue.alertTypes"
        placeholder="请选择事件类型"
        style="width: 196px"
        clearable
         multiple
          collapse-tags
          collapse-tags-tooltip
      >
        <el-option
          v-for="item in equipmentList"
          :key="item.code"
          :label="item.name"
          :value="item.code"
        />
      </el-select>
       <el-select
        v-model="modelValue.vehLabels"
        placeholder="请选择车辆标签"
        style="width: 196px"
        clearable
         multiple
          collapse-tags
               collapse-tags-tooltip
      >
        <el-option
          v-for="item in vehicleLabelList"
          :key="item.code"
          :label="item.name"
          :value="item.code"
        />
      </el-select>
    </div>
    <!-- 车牌号码 -->
     <div class="search-input-wrapper">
        <el-input
          v-model="modelValue.plateNo"
          clearable
          placeholder="请输入车牌号码"
          class="input-with-select"
          @change="handleSearch"
        >
        <template #append>
            <el-button
              :icon="Search"
              class="search-button"
              @click="handleSearch"
            />
          </template>
        </el-input>
      <el-button
        class="search-button other-button"
        :icon="RefreshRight"
        @click="handleRefresh"
      ></el-button>
    </div>
    <!-- 横线 -->
    <!-- <div class="horizontal-line"></div> -->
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
  import moment from 'moment';
  import { ElMessage } from 'element-plus';
import { Search } from '@element-plus/icons-vue';
import { RefreshRight} from '@element-plus/icons-vue';
import desc from '@/assets/images/project/visualizedOperationScreen/sort.png';
import asc from '@/assets/images/project/visualizedOperationScreen/tab-report-event-active.png';
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({
      selectedDate: new Date(),
      roadSection: '',
      startTime:moment(new Date()).valueOf() || '',
      endTime:moment(new Date()).valueOf() || '',
      startMileageId: '',
      endMileageId: '',
      alertTypes: [],
      vehLabels: [],
      plateNo: ''
    })
  },
  isTimeRefresh: {
    type: Boolean,
    default: false
  },
  showTimeDate: {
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
const modelValue = ref(props.modelValue);
const emit = defineEmits([
  'update:modelValue',
  'refresh',
  'timeRefresh',
  'sort'
]);
// const equipmentList = ref([
//   { value: 1, label: '正常' },
//   { value: 2, label: '故障' }
// ]);
const equipmentList = ref<Array<any>>(app.dictMap['vehicle_alert_type']);
const vehicleLabelList = ref<Array<any>>(app.dictMap['traffic_car_tag']);
const isRotating = ref(false);
// 搜索
const handleSearch = () => {
  emit('update:modelValue', modelValue.value);
};
// 时间范围选择器绑定值：[开始时间, 结束时间]，初始为空
// const dateRange = ref<[number | null, number | null]>([null, null]);
const dateRange = ref([new Date().setHours(0, 0, 0, 0),new Date()]);
// const dateRange = ref<[number | null, number | null]>(() => {
//   const end = new Date().getTime(); // 结束时间：当前时间
//   const start = moment().subtract(1, 'hour').toDate().getTime(); // 开始时间：1小时前
//   return [start, end];
// });
// 禁用未来时间（开始和结束时间都不能晚于当前时间）
const disabledDate = (time: Date) => {
  return time.getTime() > Date.now();
};
// 时间范围变化时处理（转换为时间戳并同步到搜索参数）
const handleDateTimeChange = () => {
  if (dateRange.value) {
    modelValue.value.startTime = moment(dateRange.value[0]).valueOf() || '';
    modelValue.value.endTime = moment(dateRange.value[1]).valueOf() || '';
  } else {
    // 清空选择时重置参数
    modelValue.value.startTime = '';
    modelValue.value.endTime = '';
  }
  // 触发搜索逻辑
  handleSearch();
};
// 刷新
const handleRefresh = () => {
  modelValue.value.vehLabels = []
  modelValue.value.alertTypes = []
  modelValue.value.plateNo = ''
  modelValue.value.roadSection = ''
  modelValue.value.startMileageId = ''
  modelValue.value.endMileageId = ''
  modelValue.value.selectedDate = new Date()
  modelValue.value.startTime = new Date().setHours(0, 0, 0, 0);
  modelValue.value.endTime = new Date().getTime();
  dateRange.value = [new Date().setHours(0, 0, 0, 0), new Date()];
  // modelValue.value.startTime = moment(dateRange.value[0]).valueOf() || '';
  // modelValue.value.endTime = moment(dateRange.value[1]).valueOf() || '';
  emit('refresh',modelValue.value);
};
onMounted(() => {
  // 获取路段信息
  getRoadList();
});
const mileageList=ref<any>([])
// 获取里程号数据
const getMileageList = async (structureId:number) => {
   mileageList.value = [];
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.findTrafficMileage.request({
    structureId: structureId,
    projectId: app.projectId
  });
  if (res && res.success) {
    mileageList.value = res.result||[];
  } else {
    ElMessage.error(res.message);
  }
}
const handleRoadChange = (val:any) => {
    mileageList.value = [];
    modelValue.value.startMileageId = '';
    modelValue.value.endMileageId = '';
    if (val) {
    getMileageList(val);
  }
}
  // 路段名称
//  const roadNameOptions = computed<any>(() => {
//     return originalProjectList.value.filter((v: any) => v.treeLevel === 2);
//   });
const originalProjectList=ref<any>([])
  /**
   * 获取路段信息
   */
   const getRoadList = async () => {
  const api = await proxy.$api();
  const res = await api.api.structureRest.listAll.request({
    // currPage: 1,
    // pageSize: 9999,
    projectId: app.projectId,
    structureType: 'section',
  });
  if (res && res.success) {
    originalProjectList.value = res.result||[];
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
// 日期时间选择器相关
const today = ref(new Date());
// const selectedDate = ref(new Date());
const pickerOptions = {
  disabledDate(time) {
    return time.getTime() > Date.now();
  },
};
const value1 = ref('')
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
    margin-top: 18px;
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
  