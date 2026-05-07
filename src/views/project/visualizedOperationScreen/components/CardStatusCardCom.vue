<template>
  <!-- 运营车辆，运营人员，摄像头 卡片状态 -->
  <div class="card-status-card" @click="handleClick">
     <div class="card-status-card-left">
      <img :src="STATUS_IMAGES[cardType]" alt="" class="card-status-card-left-img">
      <div class="status" :style="{ background: statusColor[status] }">{{ status }}</div>
     </div>
     <div class="card-status-card-right">
      <div class="card-status-card-right-title">{{ title }}</div>
      <div class="card-status-card-right-content">
        <!-- 首先判断是对象 还是字符串 -->
        <template v-if="typeof content === 'object'">
          <span v-for="item in content" :key="item.label">{{ item.label }} <span class="value-color">{{ item.value }}</span></span>
        </template>
        <span v-else>{{ content }}</span>
      </div>
     </div>
     <!-- 调用中 -->
     <div class="tag-call" v-if="currentSituation"> {{ currentSituation }}</div>
  </div>
</template>
<script setup lang="ts">
import operationCar from '@/assets/images/project/visualizedOperationScreen/operation-car.png';
import operationPerson from '@/assets/images/project/visualizedOperationScreen/operation-person.png';
import camera from '@/assets/images/project/visualizedOperationScreen/camera.png';
import useStore from '@/store';
const { app } = useStore();
const props = defineProps<{
  cardType: string;
  title: string;
  content: string | {label: string, value: string}[];
  status: string;
  currentSituation?: string;
  itemInfoData?: any;
}>();
// 统一管理状态相关的常量
const STATUS = {
  OPERATION_CAR: '运营车辆',
  OPERATION_PERSON: '运营人员',
  CAMERA: '摄像头'
} as const;

const statusColor = {
  '空闲': '#15af15',
  '在线': '#15af15',
  '正常': '#15af15',
  '工作中': '#E95454',
  '故障': '#E95454',//FFAF46
  '离线': '#B9B9B9',
} as const;

// 统一管理图片资源
const STATUS_IMAGES = {
  [STATUS.OPERATION_CAR]: props.itemInfoData.fileName ? app.fileUrl + 'img/' + props.itemInfoData.fileName : operationCar,
  [STATUS.OPERATION_PERSON]: props.itemInfoData.photoFileName ? app.fileUrl + 'img/' + props.itemInfoData.photoFileName : operationPerson,
  // [STATUS.OPERATION_CAR]: app.fileUrl + 'img/' + props.itemInfoData.fileName,
  // [STATUS.OPERATION_PERSON]: app.fileUrl + 'img/' + props.itemInfoData.photoFileName,
  [STATUS.CAMERA]: camera,
} as const;
const emit = defineEmits(['itemClick'])
const handleClick = () => {
  emit('itemClick', props.itemInfoData)
}
</script>
<style lang="scss" scoped>
.card-status-card{
  position: relative;
  display: flex;
  align-items: center;
  padding: 14px;
  overflow: hidden;
  margin-bottom: 8px;
  background: linear-gradient(114deg,#f2f7ff 8%, #e0ecfc 91%);
  border-radius: 6px;
  box-shadow: 3px 3px 6px 0px rgba(0,0,0,0.07);
  cursor: pointer;
  .card-status-card-left{
    text-align: center;
    margin-right: 12px;
    .card-status-card-left-img{
      max-width: 25px;
      height: 26px;
      // border-radius: 50%;
    }
  }
  .status{
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-size: 12px;
    height: 20px;
    padding: 0 5px;
    text-align: center;
    line-height: 19px;
    border-radius: 5px;
    color: #fff;
    margin-top: 2px;
    min-width: 34px;
  }
  .card-status-card-right-content{
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-size: 12px;
    color: #262626;
  }
  .value-color{
    color: #4F7AFF;
  }
  .tag-call{
    position: absolute;
    top: 5px;
    right: -15px;
    font-size: 10px;
    opacity: 0.79;
    color: #fff;
    width: 61px;
    height: 20px;
    line-height: 21px;
    text-align: center;
    transform: rotate(45deg);
    background: linear-gradient(90deg, #7a9aff 15%, #073ff1 88%);
    box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
  }
}
</style>
