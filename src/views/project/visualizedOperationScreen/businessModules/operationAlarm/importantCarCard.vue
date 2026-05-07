<template>
  <div>
    <div
      v-for="item in listData"
      :key="item.id"
      class="list-item"
      @click="handleDetail(item)"
    >
      <div class="list-item-left">
        <!-- <div v-for="childStatus in item.status" :key="childStatus" class="list-item-title-text" >{{ childStatus }}</div> -->
        <div v-if='item.alertType' class="list-item-title-text" >{{ dictTypeChange(app.dictMap['vehicle_alert_type'],item.alertType) }}</div>
        <div v-if='item.staus' class="list-item-title-text" >{{ childStatus }}</div>
      </div>
      <div class="list-item-right">
        <div class="list-item-content"> 
         <span class="list-item-content-item-title">{{ item.vehiclePlate }}</span>
         <!-- <span v-for="subTital in item.subTitals" :key="subTital" class="list-item-content-item-subTitle">{{ subTital }}</span> -->
         <span v-for="subTital in item.vehicleLabel?item.vehicleLabel.split(',') : []" :key="subTital" class="list-item-content-item-subTitle">{{ dictTypeChange(vehicleLabelList,subTital) }}</span>
         </div>
        <div class="list-item-content">
          <span class="list-item-content-item-text" style="width: 90px;">所在位置：</span>
          <span class="list-item-content-item-value"> 
            <!-- xxxx路段xxxxx方向xxxxx里程 -->
             <!-- {{ item?.structureName }} >  ({{ item?.startMileage||'--' }}~{{item?.endMileage||'--'}}) -->
             {{item?.structureName.split('_').splice(0,Math.min(item?.structureName.split('_').length, 3)).join('>')}}({{ item?.startMileage||'--' }}~{{item?.endMileage||'--'}})
            </span>
      </div>
      <div class="list-item-content" style="display: block;">
        <div class="list-item-content-item-text">报警开始时间：<span style="color:#262626;">{{ item.startDate }}</span></div>
        <div class="list-item-content-item-value" style="color: #4f7aff"
          >
          {{ item.gapTime }}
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
import { dictTypeChange } from '@/utils/filter.ts';
import useStore from '@/store';
const { app } = useStore();
// 定义接口类型
interface AlarmItem {
  id: number;
  status: string;
  time: string;
  location: string;
  title: string;
  gapTime: string;
  startDate: string;
  vehiclePlate: string;
  structureName: string;
  structureStartMileage: string;
  subTitals: string[];
}

// 定义拥堵等级枚举
enum CongestionStatus {
  SEVERE = '严重拥堵',
  MODERATE = '中度拥堵',
  MILD = '轻度拥堵'
}

// 定义报警等级枚举
enum AlarmLevel {
  LEVEL_1 = '一级报警',
  LEVEL_2 = '二级报警',
  LEVEL_3 = '三级报警'
}
// 车辆标签
const vehicleLabelList = ref<Array<any>>(app.dictMap['traffic_car_tag']);
const vehicleAlertType = ref<Array<any>>(app.dictMap['vehicle_alert_type']);
// 定义拥堵等级配置
const CONGESTION_CONFIG = {
  [CongestionStatus.SEVERE]: {
    icon: severeCongestion,
    className: 'severeCongestion',
    color: '#ff4a4a'
  },
  [CongestionStatus.MODERATE]: {
    icon: moderateCongestion,
    className: 'moderateCongestion',
    color: '#ffa54a'
  },
  [CongestionStatus.MILD]: {
    icon: mildCongestion,
    className: 'mildCongestion',
    color: '#51d25e'
  }
} as const;

// 报警等级映射到拥堵等级
const ALARM_TO_CONGESTION = {
  [AlarmLevel.LEVEL_1]: CongestionStatus.SEVERE,
  [AlarmLevel.LEVEL_2]: CongestionStatus.MODERATE,
  [AlarmLevel.LEVEL_3]: CongestionStatus.MILD
} as const;

// 获取配置的工具函数
const getCongestionConfig = (status: string) => {
  const congestionStatus = Object.values(AlarmLevel).includes(status as AlarmLevel)
    ? ALARM_TO_CONGESTION[status as keyof typeof ALARM_TO_CONGESTION]
    : status;
    
  return CONGESTION_CONFIG[congestionStatus as keyof typeof CONGESTION_CONFIG];
};

const props = defineProps({
  listData: {
    type: Array as PropType<AlarmItem[]>,
    default: () => [],
    required: true
  }
});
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
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-right: 15px;
    text-align: center;
    .list-item-title-text {
      width: 64px;
      height: 18px;
      background: #ffdddd;
      border: 1px solid #ff4a4a;
      border-radius: 5px;
      color: #ff4a4a;
      font-size: 11px;
      &:first-child{ 
        margin-bottom: 5px;
      }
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
      font-size: 11px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: left;
      color: #fff;
      background: #e3882d;
      border-radius: 5px;
      padding: 1px 4px;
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
