<template>
    <!-- 搜索框 + 显示时间 -->
    <div class="search-com">
      <!-- 搜索input -->
      <div class="search-input-wrapper">
        <el-input
          v-model="modelValue.name"
          clearable
          placeholder="请输入边坡名称"
          class="input-with-select"
        >
          <template #append>
            <el-button
              :icon="Search"
              class="search-button"
              @click="handleSearch"
            />
          </template>
        </el-input>
      </div>
      <div class="search-input-wrapper">
        <el-select
          v-model="modelValue.type"
          placeholder="边坡类型"
          style="width: 150px"
          clearable
          @change="handleSearch"
        >
          <el-option
            v-for="item in slopeTypeOptions"
            :key="item.code"
            :label="item.name"
            :value="item.code"
          />
        </el-select>
        <el-select
          v-model="modelValue.ex1"
          placeholder="边坡坡度"
          style="width: 150px"
          clearable
          @change="handleSearch"
        >
          <el-option
            v-for="item in slopeStructureOptions"
            :key="item.code"
            :label="item.name"
            :value="item.code"
          />
        </el-select>
       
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
  import { Search } from '@element-plus/icons-vue';
  import desc from '@/assets/images/project/visualizedOperationScreen/sort.png';
  import asc from '@/assets/images/project/visualizedOperationScreen/tab-report-event-active.png';
  import useStore from '@/store';
  const { app } = useStore();
  const props = defineProps({
    modelValue: {
      type: Object,
      default: ''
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
  //边坡类型
const slopeTypeOptions= app.dictMap['slope_type']
//边坡结构
const slopeStructureOptions=app.dictMap['slope_grade_type']
  const modelValue = ref(props.modelValue);
  const emit = defineEmits([
    'update:modelValue',
    'refresh',
    'timeRefresh',
    'sort'
  ]);

  const isRotating = ref(false);
  // 搜索
  const handleSearch = () => {
    emit('update:modelValue', modelValue.value);
  };
  // 刷新
  const handleRefresh = () => {
    emit('refresh');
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
      justify-content: flex-start;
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
        transmodelValue: rotate(0deg);
      }
      to {
        transmodelValue: rotate(360deg);
      }
    }
  }
  </style>
    