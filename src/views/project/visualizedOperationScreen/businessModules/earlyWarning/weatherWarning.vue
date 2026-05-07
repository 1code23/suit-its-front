<template>
   <div class="weather-warning-content">
             <el-checkbox-group
      v-model="checkedWarningLevel"
      class="el-checkbox-group-custom"
      @change="handleWarningLevelChange"
    >
      <div class="checkbox-box">
        <el-checkbox
          v-for="item in warningLevelOptions"
          :key="item.name"
          :label="item.name"
          :value="item.name"
        >
          <a :style="{ color: item.styleColor }">{{ item.name }}</a
          ><span :style="{ color: item.styleColor }"
            >{{ item.accidentQuantity }}处</span
          >
        </el-checkbox>
      </div>
    </el-checkbox-group>
    <el-divider />
    <!-- <el-checkbox
        v-model="workOrderTypeCheckAll"
        :indeterminate="warningLevelIndeterminate"
        @change="warningLevelCheckAllChange"
      >
        预警类型
      </el-checkbox> -->
    <!-- 选项组 -->
    <div class="operating-vehicles-content" style="margin-top: 0px;">
      <CheckboxGroupTwoCom v-model="selectedQuestionTypes" :options="options" check-all-text="车辆类型" @change="handleCheckedChange" />
    </div>
    <el-divider />
    <div class="time-wrapper">
      <div style="display: flex; align-items: center">
        <div class="time-title">更新时间：</div>
        <div class="time-value">2024-04-04 05:00:00</div>
        <el-icon
          color="#4f7aff"
          size="16"
          class="time-refresh"
          :class="{ rotating: isRotating }"
          @click="handleTimeRefresh"
        >
          <Refresh />
        </el-icon>
      </div>
    </div>
    <div v-infinite-scroll="load" class="congestion-list">
      <div
        class="congestion-item"
        v-for="item in congestionData"
        :key="item.id"
      >
        <div>{{ item.sectionName }}</div>
        <el-tag :type="getTagType(item.warningLevel)">
          {{ item.accidentType }}
        </el-tag>
        <el-tag :type="getTagType(item.warningLevel)">{{
          item.warningLevel
        }}</el-tag>
      </div>
    </div>
          </div>
</template>
<script lang="ts">
export default {
  name: 'weatherWarning'
};
</script>
<script setup lang="ts">
import CheckboxGroupTwoCom from '@/views/project/visualizedOperationScreen/components/useCheckboxGroup/CheckboxGroupTwoCom.vue';
// 定义函数，根据warningLevel返回对应的el-tag类型
const getTagType = level => {
  switch (level) {
    case '红色':
      return 'danger';
    case '橙色':
      return 'warning';
    case '蓝色':
      return 'success';
    default:
      return 'info';
  }
};
//选中的预警级别
const checkedWarningLevel = ref(['']);
//选中预警级别回调
const handleWarningLevelChange = (value: string[]) => {};
//加载更多
const load = () => {};
// 选中的预警值
const selectedQuestionTypes = ref<any>([]);
//预警级别数据
const handleCheckedChange = (values: (string | number)[]) => {
};
const isRotating = ref(false);
//刷新时间
const handleTimeRefresh = () => {
  if (isRotating.value) return;
  isRotating.value = true;
  // 动画结束后重置状态
  setTimeout(() => {
    isRotating.value = false;
  }, 1000); // 2秒后结束（1秒/圈 × 2圈）
};
const warningLevelOptions = [
  {
    name: '蓝色预警',
    accidentQuantity: '4',
    styleColor: '#48d469'
  },
  {
    name: '黄色预警',
    accidentQuantity: '4',
    styleColor: '#e58032'
  },
  {
    name: '橙色预警',
    accidentType: '',
    styleColor: '#bf2e2e'
  },
  {
    name: '红色预警',
    accidentQuantity: '4',
    styleColor: '#bf2e2e'
  }
];
const options=[{label:'大风',value:1},{label:'大雾',value:2},{label:'暴雪',value:4},{label:'大雨',value:5},{label:'低温',value:6},{label:'台风',value:7},{label:'沙尘暴',value:8},{label:'霜冻',value:9}]
//预警详细数据
const congestionData = [
  {
    id: '01',
    sectionName: '路段-01',
    accidentType: '暴雨',
    warningLevel: '红色'
  },
  {
    id: '02',
    sectionName: '路段-01',
    accidentType: '暴雨',
    warningLevel: '橙色'
  },
]
</script>
<style lang="scss" scoped>
.weather-warning-content{
  width: 100%;
  height: 100%;

  .el-checkbox-group-custom {
    :deep(.el-checkbox) {
      margin-right: 7px;
    }
    .checkbox-box {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      width: 100%;
      span {
        margin-left: 10px;
      }
    }
  }
}
.congestion-head {
    display: flex;
    justify-content: space-between;
    background: #f2f7ff;
    margin-top: 5px;
    padding: 5px 10px;
    font-size: 12px;
  }
.congestion-list {
    height: calc(100vh - 400px);
    overflow: auto;
    // 自定义滚动条样式
    &::-webkit-scrollbar {
      width: 6px;
      background-color: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #c7c9cc;
      border-radius: 3px;
    }

    &::-webkit-scrollbar-track {
      background-color: transparent;
      border-radius: 3px;
    }
    .congestion-item {
      @extend .congestion-head;
      align-items: center;
    }
  }
</style>
