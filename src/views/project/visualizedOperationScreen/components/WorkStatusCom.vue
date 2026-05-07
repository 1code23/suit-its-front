<template>
  <!--运营人员，摄像头，机电设备， 工作状态 -->
  <div class="work-status-com">
    <div
      v-for="item in workData"
      :key="item.title"
      class="work-status-com-item"
      :style="getBackgroundStyle(item.title)"
    >
      <div class="work-status-com-item-content">
        <div
          class="work-status-com-item-value"
          :class="getStatusClass(item.title)"
        >
          {{ item.value }}
        </div>
        <div class="work-status-com-item-title">
          {{ item.title }}
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import workSpare from '@/assets/images/project/visualizedOperationScreen/work-spare.png';
import workImg from '@/assets/images/project/visualizedOperationScreen/work-ing.png';
import workOffline from '@/assets/images/project/visualizedOperationScreen/work-offline.png';

// 统一管理状态相关的常量
const STATUS = {
  SPARE: '空闲',
  WORKING: '工作中',
  NORMAL: '在线',
  FAULT: '故障',
  OFFLINE: '离线',
  NORMALZ:'正常'
} as const;

// 统一管理图片资源
const STATUS_IMAGES = {
  [STATUS.SPARE]: workSpare,
  [STATUS.WORKING]: workImg,
  [STATUS.NORMAL]: workSpare,
  [STATUS.FAULT]: workImg,
  [STATUS.OFFLINE]: workOffline,
  [STATUS.NORMALZ]:workSpare,
} as const;

type workDataItem = {
  title: string;
  value: number;
};
// 工作状态 数据
const props = defineProps<{
  workData: workDataItem[];
}>();

// 获取背景图片样式
const getBackgroundStyle = (title: string) => {
  return { backgroundImage: `url(${STATUS_IMAGES[title]})` }
}

// 获取状态类名
const getStatusClass = (title: string) => {
  const classMap = {
    '空闲': 'spare',
    '工作中': 'ing',
    '离线': 'offline'
  }
  return classMap[title]
}
</script>
<style scoped lang="scss">
.work-status-com {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-around;
  .work-status-com-item-content {
    text-align: center;
  }
  .work-status-com-item {
    width: 102px;
    height: 110px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-position: center;
    .work-status-com-item-value {
      font-size: 20px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      font-weight: 700;
      line-height: 20px;
      &.spare {
        color: #15AF15;
      }
      &.ing {
        color: #FF0000;
      }
      &.offline {
        color: #858585;
      }
    }
    .work-status-com-item-title {
      font-size: 14px;
      color: #262626;
    }
  }
}
</style>

