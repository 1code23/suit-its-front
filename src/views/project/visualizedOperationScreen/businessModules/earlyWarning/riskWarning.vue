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
      <div class="congestion-title">风险预警路段</div>
      <div class="congestion-head">
        <div>路段名称</div>
        <div>风险指数</div>
        <div style="width: 80px; text-align: center">预警等级</div>
      </div>
      <div v-infinite-scroll="load" class="congestion-list">
        <div class="congestion-item" v-for="item in congestionData" :key="item.id" @click="handleClickCongestion(item)">
          <div>{{ item.sectionName }}</div>
          <div :style="getColorByWarningLevel(item.warningLevel)">{{ item.congestionIndex }}</div>
          <el-tag :type="getTagType(item.warningLevel)">{{ item.warningLevel }}</el-tag>
        </div>
      </div>
    </div>
  </template>
  <script lang="ts">
  export default {
    name: 'congestionWarning'
  };
  </script>
  <script setup lang="ts">
  import { ref } from 'vue';
  
  // 定义计算属性，根据状态返回对应的类名
  const getColorByWarningLevel = (level) => {
    switch (level) {
      case '高风险':
        return { color: 'red' };
      case '中风险':
        return { color: 'orange'};
      case '低风险':
        return { color: 'green' };
    }
  };
  // 定义函数，根据warningLevel返回对应的el-tag类型
  const getTagType = (level) => {
    switch (level) {
      case '高风险':
        return 'danger';
      case '中风险':
        return 'warning';
      case '低风险':
        return 'success';
      default:
        return 'info';
    }
  };
  //选中的预警级别
  const checkedWarningLevel = ref(['']);
  //预警级别数据
  const warningLevelOptions = [
    {
      name: '高风险',
      accidentQuantity: '4',
      distance: '10',
      styleColor: '#48d469'
    },
    {
      name: '中风险',
      accidentQuantity: '4',
      distance: '10',
      styleColor: '#e58032'
    },
    {
      name: '低风险',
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
      warningLevel: '高风险'
    },
    {
      id: 2,
      sectionName: '路段01',
      congestionIndex: '98',
      warningLevel: '中风险'
    },
    {
      id: 3,
      sectionName: '路段01',
      congestionIndex: '98',
      warningLevel: '低风险'
    }
  ];
  //点击拥堵列表
  const handleClickCongestion=(item)=>{
  
  }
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
      .congestion-item{
          @extend .congestion-head;
          align-items: center
      }
    }
  }
  </style>