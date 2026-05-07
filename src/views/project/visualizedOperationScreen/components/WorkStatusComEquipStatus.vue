<template>
  <!--运营人员，摄像头，机电设备， 工作状态 -->
  <div class="work-status-com">
    <div
      v-for="item in workData"
      :key="item.title"
      class="work-status-com-item"
      :style="getBackgroundStyle(item.title)"
      @click="handleClick(item)"
    >
      <div class="work-status-com-item-content" :class="{ 'normal': item.title === STATUS.NORMALZ && statusSelected === item.code, 'fault': item.title === STATUS.FAULT && statusSelected === item.code, 'offline': item.title === STATUS.OFFLINE && statusSelected === item.code}">
        <div
          class="work-status-com-item-value"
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

const emit = defineEmits([
  'updateStatus'
]);

const statusSelected = ref('');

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
  code: string;
};
// 工作状态 数据
const props = defineProps<{
  workData: workDataItem[];
}>();

// 获取背景图片样式
const getBackgroundStyle = (title: string) => {
  return { backgroundImage: `url(${STATUS_IMAGES[title]})` }
}

const handleClick = (item: workDataItem) => {
  if(statusSelected.value === item.code) {
    statusSelected.value = ''
  } else {
    statusSelected.value = item.code
  }
  emit('updateStatus', statusSelected.value)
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
    width: 45%;
  }
  .work-status-com-item {
    cursor: pointer;
    width: 102px;
    height: 110px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-position: center;
    .fault {
      border-bottom-color:#FF0000;
      border-bottom-style: solid;
      border-bottom-width: medium;
    }
    .normal {
      border-bottom-color:#15AF15;
      border-bottom-style: solid;
      border-bottom-width: medium;
    }
    .offline {
      border-bottom-color:#858585;
      border-bottom-style: solid;
      border-bottom-width: medium;
    }
    .work-status-com-item-value {
      font-size: 20px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      font-weight: 700;
      line-height: 20px;

    }
    .work-status-com-item-title {
      font-size: 14px;
      color: #262626;
    }
  }
}
</style>

