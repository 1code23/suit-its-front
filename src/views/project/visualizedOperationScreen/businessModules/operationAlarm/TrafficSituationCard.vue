<template>
  <div>
    <div
      v-for="item in listData"
      :key="item.id"
      class="list-item"
      @click="handleDetail(item)"
    >
      <div v-if="item.alertLevel" class="list-item-left">
        <img
          :src="iconEnum[item.alertLevel]"
          alt=""
        />
        <div v-if="item.alertLevel" class="list-item-title-text" :class="classNameEnum[item.alertLevel]">{{ item.alertLevel }}</div>
      </div>
      <div class="list-item-right">
        <div v-if="item.title" class="list-item-content">
         <span class="list-item-content-item-title">{{ item.title }}</span>
         <span v-if="item.subTitle" class="list-item-content-item-subTitle">{{ item.subTitle }}</span>
         </div>
        <div class="list-item-content">
          <span class="list-item-content-item-text" style="width: 90px;">所在位置:</span>
          <span class="list-item-content-item-value">
            <!-- {{ item?.structureName }} > ({{ item?.structureStartMileage }}{{item.structureEndMileage}}) 里程 -->
              {{item?.structureName.split('_').splice(0,Math.min(item?.structureName.split('_').length, 3)).join('>')}}({{ item?.startMileage||'--' }}~{{item?.endMileage||'--'}})
            </span
          >
      </div>
      <div class="list-item-content" style="display: block;">
        <div class="list-item-content-item-text">报警开始时间：<span style="color:#262626;">{{ item.startDate }}</span></div>
        <div class="list-item-content-item-value" style="color: #4F7AFF;"
          >{{ item.gapTime }}
        </div>
      </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { PropType } from 'vue';
import severeCongestion from '@/assets/images/project/visualizedOperationScreen/severe-congestion.png';
import moderateCongestion from '@/assets/images/project/visualizedOperationScreen/moderate-congestion.png';
import mildCongestion from '@/assets/images/project/visualizedOperationScreen/mild-Congestion.png';
// 定义接口类型
interface ListData {
  id: number;
  status: string;
  time: string;
  location: string;
  title: string;
  subTitle: string;
  startMileage: string;
  endMileage: string;
  gapTime: string;
  startDate: string;
  alertLevel: string;
  structureName: string;
  structureStartMileage: string;
}
const props = defineProps({
  listData: {
    type: Array as PropType<ListData[]>,
    default: () => [],
    required: true
  }
});
const classNameEnum={
 严重拥堵:'severeCongestion',
 严重报警:'severeCongestion',
 离线报警:'severeCongestion',
 一级报警:'moderateCongestion',
 中度拥堵:'moderateCongestion',
 故障报警:'moderateCongestion',
 二级报警:'moderateCongestion',
 三级报警:'mildCongestion',
 轻度拥堵:'mildCongestion',
}
const iconEnum={
 严重拥堵:severeCongestion,
 严重报警:severeCongestion,
 离线报警:severeCongestion,
 一级报警:moderateCongestion,
 中度拥堵:moderateCongestion,
 故障报警:moderateCongestion,
 二级报警:moderateCongestion,
 三级报警:mildCongestion,
 轻度拥堵:mildCongestion,
}

const emit = defineEmits(['itemClick']);
const handleDetail = (item: any) => {
  emit('itemClick', item);
};
</script>
<style lang="scss" scoped>
.list-item {
  display: flex;
  width: 100%;
  padding: 10px;
  background: linear-gradient(114deg, #f2f7ff 8%, #e0ecfc 91%);
  border-radius: 6px;
  box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
  margin-top: 12px;
  margin-bottom: 8px;
  cursor: pointer;

  .list-item-left {
    text-align: center;
    margin-right: 15px;
    .list-item-title-text {
      font-size: 11px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      width: 64px;
      height: 18px;
      text-align: center;
      margin-top: -5px;
      border-radius: 5px;
      &.severeCongestion {
        background: #ffdddd;
        border: 1px solid #ff4a4a;
        color: #ff4a4a;
      }
      &.moderateCongestion{
        background: #ffe5cb;
        border: 1px solid #ffa54a;
        border-radius: 5px;
        color: #ffa54a;
      }
      &.mildCongestion{
        background: rgba(202,255,148,0.26);
        border: 1px solid #51d25e;
        border-radius: 5px;
        color: #51d25e;
      }
    }

    .list-item-time {
      font-size: 12px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: left;
      color: #979797;
    }
  }
  .list-item-right{
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
  }
  .list-item-content {
    display: flex;
    align-items: center;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    margin-bottom: 3px;
    .list-item-content-item-title{
      font-size: 12px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      font-weight: 700;
      text-align: left;
      color: #262626;
    }
    .list-item-content-item-subTitle{
      font-size: 12px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: left;
      color: #4f7aff;
      margin-left: 5px;
    }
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
