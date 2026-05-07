<template>
  <div class="congestion-warning-content">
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
          ><span :style="{ color: item.styleColor }"
            >{{ item.distance }}km</span
          >
        </el-checkbox>
      </div>
    </el-checkbox-group>
    <div class="congestion-title">拥堵预警路段</div>
    <div class="congestion-head">
      <div>路段名称</div>
      <div>拥堵等级</div>
      <div style="width: 80px; text-align: center">预警等级</div>
    </div>
    <div v-infinite-scroll="load" class="congestion-list">
      <div
        class="congestion-item"
        v-for="item in congestionData"
        :key="item.id"
        @click="handleClickCongestion(item)"
      >
        <div>{{ item.sectionName }}</div>
        <div :style="getColorByWarningLevel(item.warningLevel)">
          {{ item.congestionIndex }}
        </div>
        <el-tag :type="getTagType(item.warningLevel)">{{
          item.warningLevel
        }}</el-tag>
      </div>
    </div>
  </div>
  <el-dialog v-model="visible" :show-close="false" width="500">
    <template #header="{ close }">
      <div class="my-header">
        <div class="my-header-content">
          <el-icon style="padding-top: 3px;"><Tickets /></el-icon>
          <span class="dialog-title">交通态势报警</span>
          <el-tag
            class="my-header-content-title"
            :type="getTagType(clickItem.warningLevel)"
            >{{ clickItem.warningLevel }}</el-tag
          >
        </div>

        <el-icon @click="close" class="el-icon--left"
          ><CircleCloseFilled
        /></el-icon>
      </div>
    </template>
    <p class="dialog-info" style="font-weight: bold;">基础信息</p>
    <p class="dialog-info">拥堵路段:大旺东隧道1#</p>
    <p class="dialog-info">预警等级：{{clickItem.warningLevel}}</p>
    <p class="dialog-info">预警开始时间:2024-12-14</p>
    <p class="dialog-info">预警结束时间:2024-14-14</p>
    <div style="width: 100%">
      <Echarts
        style="width: 450px"
        v-if="visible"
        :full-options="echartsOptions"
        :loading="loadingEcharts"
      >
      </Echarts>
    </div>
    <div>
      <div class="emergency-option">
        <span class="">预警处置</span>
        <div class="emergency-order">派发巡视工单</div>
        <a style="text-decoration: underline; color: #4f7aff">应急巡视工单</a>
        <div class="emergency-order">信息发布</div>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="visible = false">误报关闭</el-button>
        <el-button type="primary" @click="visible = false">
          无需处理
        </el-button>
        <el-button @click="visible = false"> 取消 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script lang="ts">
export default {
  name: 'congestionWarning'
};
</script>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { chartOption } from './components/echartsoptions';
import Echarts from './components/echarts.vue';

// 根据状态返回对应颜色
const getColorByWarningLevel = level => {
  switch (level) {
    case '严重拥堵':
      return { color: 'red' };
    case '中度拥堵':
      return { color: 'orange' };
    case '轻度拥堵':
      return { color: 'green' };
  }
};
// 定义函数，根据warningLevel返回对应的el-tag类型
const getTagType = level => {
  switch (level) {
    case '严重拥堵':
      return 'danger';
    case '中度拥堵':
      return 'warning';
    case '轻度拥堵':
      return 'success';
    default:
      return 'info';
  }
};
//选中的预警级别
const checkedWarningLevel = ref(['']);
const visible = ref(false);
//预警级别数据
const warningLevelOptions = [
  {
    name: '轻度拥堵',
    accidentQuantity: '4',
    distance: '10',
    styleColor: '#48d469'
  },
  {
    name: '二级预警',
    accidentQuantity: '4',
    distance: '10',
    styleColor: '#e58032'
  },
  {
    name: '一级预警',
    accidentQuantity: '4',
    distance: '10',
    styleColor: '#bf2e2e'
  }
];
//预警详细数据
const congestionData = [
  {
    id: 1,
    sectionName: '路段01',
    congestionIndex: '98',
    warningLevel: '严重拥堵'
  },
  {
    id: 2,
    sectionName: '路段01',
    congestionIndex: '98',
    warningLevel: '严重拥堵'
  },
  {
    id: 3,
    sectionName: '路段01',
    congestionIndex: '98',
    warningLevel: '严重拥堵'
  },
  {
    id: 4,
    sectionName: '路段01',
    congestionIndex: '98',
    warningLevel: '严重拥堵'
  },
  {
    id: 5,
    sectionName: '路段01',
    congestionIndex: '98',
    warningLevel: '严重拥堵'
  },
  {
    id: 6,
    sectionName: '路段01',
    congestionIndex: '40',
    warningLevel: '轻度拥堵'
  },
  {
    id: 7,
    sectionName: '路段01',
    congestionIndex: '40',
    warningLevel: '轻度拥堵'
  },
  {
    id: 8,
    sectionName: '路段01',
    congestionIndex: '60',
    warningLevel: '中度拥堵'
  }
];
const clickItem = ref({ warningLevel: null });
let loadingEcharts = ref(true);
//图表
const echartsOptions = reactive({
  options: {},
  init: false
});
//echarts数据，后面从接口获取
let echartsData = reactive({
  xAxisData: [
    '一月',
    '二月',
    '三月',
    '四月',
    '五月',
    '六月',
    '七月',
    '八月',
    '九月',
    '十月',
    '十一月',
    '十二月'
  ],
  yAxisData: [5, 20, 36, 10, 10, 20, 5, 20, 36, 10, 10, 20]
});
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyVisualizedScreen:any = inject('notifyVisualizedScreen');
//点击拥堵列表
const handleClickCongestion = item => {
  // visible.value = true;
  // clickItem.value = item;
  // //初始化图表
  // echartsOptions.options = chartOption.congestionWarningOption(
  //   echartsData.xAxisData,
  //   echartsData.yAxisData
  // );
  // loadingEcharts.value = false;
  notifyVisualizedScreen('dialogBDmap',item)
};
//加载更多
const load = () => {};
const handleWarningLevelChange = (value: string[]) => {};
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
</script>
<style scoped lang="scss">
.congestion-warning-content {
  width: 100%;
  height: 100%;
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
  }
  @keyframes rotate-animation {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .el-checkbox-group-custom {
    // width: 50%;
    :deep(.el-checkbox) {
      margin-right: 7px;
    }
    .checkbox-box {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      width: 100%;
      span {
        margin-left: 20px;
      }
    }
  }
  .congestion-title {
    margin: auto;
    text-align: center;
    background: #f2f7ff;
    padding: 5px 0px;
  }
  .congestion-head {
    display: flex;
    justify-content: space-between;
    background: #f2f7ff;
    margin-top: 5px;
    padding: 5px 10px;
    font-size: 12px;
    align-items: center;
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
}
::v-deep .el-dialog .el-dialog__header{
    padding: 30px 36px 0px 36px;
  }

.my-header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  .dialog-title{
    font-size: 16px;
  }
  
  // gap: 16px;
  .my-header-content {
    width: 400px;
    display: flex;
    height: 40px;
    display: flex;
   align-content: center;
  }
  .my-header-content-title {
    margin-left: 10px;
  }
}
.dialog-info {
  margin-top: 10px;
  font-size:12px
}
.emergency-option {
  display: flex;
  justify-content: space-between;
  margin: 10px 10px;
  .emergency-order {
    padding: 3px 10px;
    background: #4f7aff;
    color: #ffffff;
    // width: 100px;
  }
}

// .dialog-footer{
// align-content: center;
// }
</style>