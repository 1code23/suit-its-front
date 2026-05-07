<template>
  <div>
  <div
    v-for="item in listData"
    :key="item.id"
    class="list-item"
    @click="handleDetail(item)"
  >
    <div class="list-item-title">
      <img
        src="@/assets/images/project/visualizedOperationScreen/two-cars-collide.png"
        alt=""
      />
      <span class="list-item-title-text">{{ getNameByCode(item.alertType,'video_alarm_type') }}</span>
    </div>
    <div class="list-item-content">
      <span class="list-item-content-item-text" style="width: 90px;">所在位置：</span>
      <span class="list-item-content-item-value">
        {{item?.structureName.split('_').splice(0,Math.min(item?.structureName.split('_').length, 3)).join('>')}}({{ item?.startMileage||'--' }}~{{item?.endMileage||'--'}})
        </span>
    </div>
    <div class="list-item-content">
      <span class="list-item-content-item-text">报警开始时间：</span>
      <span class="list-item-content-item-value">{{ item.startDate }}
        <span style="color: #4F7AFF;">{{ item.gapTime }}</span>
      </span>
    </div>
  </div>
</div>
</template>
<script setup lang="ts">
import {getNameByCode} from '@/utils';
import { PropType } from 'vue';
// 定义接口类型
interface AlarmItem {
  id: number;
  title: string;
  time: string;
  content: string;
  location: string;
  lng: number;
  lat: number;
  iconSrc: string;
  color: string;
  startDate: string;
  startMileage: string;
  endMileage: string;
  gapTime: string;
  structureName: string;
  structureStartMileage: string;
}
const props = defineProps({
  listData: {
    type: Array as PropType<AlarmItem[]>,
    default: () => [],
    required: true
  }
});
watch(props.listData, (newVal) => {
  console.log('newVal', newVal);
}, { deep: true, immediate: true });
const emit = defineEmits(['itemClick']);
const handleDetail = (item: any) => {
  emit('itemClick', item);
};
</script>
<style lang="scss" scoped>
.list-item {
      width: 100%;
      padding: 10px;
      background: linear-gradient(114deg, #f2f7ff 8%, #e0ecfc 91%);
      border-radius: 6px;
      box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
      margin-top: 12px;
      margin-bottom: 8px;
      cursor: pointer;

      .list-item-title {
        display: flex;
        align-items: center;
        margin-bottom: 6px;

        .list-item-title-text {
          font-size: 14px;
          font-family: Microsoft YaHei, Microsoft YaHei-Bold;
          font-weight: 700;
          text-align: left;
          color: #262626;
          margin: 0 10px;
        }

        .list-item-time {
          font-size: 12px;
          font-family: Microsoft YaHei, Microsoft YaHei-Regular;
          font-weight: 400;
          text-align: left;
          color: #979797;
        }
      }

      .list-item-content {
        display: flex;
        align-items: center;
        font-size: 12px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        font-weight: 400;
        text-align: left;
        margin-bottom: 3px;

        .list-item-content-item-text {
          color: #979797;
        }

        .list-item-content-item-value {
          color: #262626;
        }

        &:last-child {
          margin-bottom: 0;
        }
      }
    }
</style>
