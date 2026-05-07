<template>
  <!-- 气象环境详情 -->
  <div class="dialog-info-box">
    <p class="dialog-info" style="font-weight: bold">基础信息</p>
    <div class="dialog-info-grid">
      <div class="dialog-info-title">报警类型：</div>
      <div class="dialog-info">
        {{ dialogInfo.alertType ? vehicleNmae : '---' }}
      </div>
      <div class="dialog-info-title">车牌号码：</div>
      <div class="dialog-info">
        {{ dialogInfo.vehiclePlate ? dialogInfo.vehiclePlate : '---' }}
      </div>
      <div class="dialog-info-title">车辆类型：</div>
      <div class="dialog-info">{{ dialogInfo.vehicleType
        ? dictTypeChange(app.dictMap['traffic_vehicles_type'], dialogInfo.vehicleType) : '小客车' }}</div>
      <div class="dialog-info-title">报警设备：</div>
      <div class="dialog-info">{{ dialogInfo.deviceName || '---' }}</div>
      <div class="dialog-info-title">所在位置：</div>
      <div class="dialog-info">
        {{ dialogInfo?.structureName?.split('_').splice(0, Math.min(dialogInfo?.structureName?.split('_').length,
          3)).join('>') }}({{ dialogInfo?.startMileage || '--' }}~{{ dialogInfo?.endMileage || '--' }})
      </div>
      <div class="dialog-info-title">所在车道：</div>
      <div class="dialog-info">
        {{ dialogInfo.structureName.split('_').splice(0, Math.min(dialogInfo?.structureName.split('_').length))[3] ||
          '--' }}
      </div>
      <div class="dialog-info-title">报警开始时间：</div>
      <div class="dialog-info">{{ dialogInfo.startDate ? moment(dialogInfo.startDate).format('YYYY年MM月DD日 HH:mm:ss') :
        '---' }}</div>
      <div class="dialog-info-title">报警结束时间：</div>
      <div class="dialog-info">{{ dialogInfo.endDate ? moment(dialogInfo.endDate).format('YYYY年MM月DD日 HH:mm:ss') : '---'
      }}</div>
      <div class="dialog-info-title" style="padding-bottom: 10px;">报警持续时长：</div>
      <div class="dialog-info" style="padding-bottom: 10px;">{{
        getFormatSeconds(dialogInfo.startDate, dialogInfo.endDate) || '---' }}</div>
      <div class="dialog-info-title">现场图片：</div>
      <div class="dialog-info">
        <el-image v-if="props.dialogInfo.imageUrl" style="width: 100px; height: 100px"
          :src="app.fileUrl + 'img/' + props.dialogInfo.imageUrl" :zoom-rate="1.2" :max-scale="7" :min-scale="0.2"
          :preview-src-list="[app.fileUrl + 'img/' + props.dialogInfo.imageUrl]" :initial-index="4" fit="cover" />
        <span v-else>---</span>
      </div>
      <div class="dialog-info-title">现场视频：</div>
      <div class="dialog-info">
        <MediaComponent :mediaItems="videoList"></MediaComponent>
      </div>
    </div>
    <p class="dialog-info" style="font-weight: bold">监测数据</p>
    <!-- 折线图 -->
    <EchartsLine :info="dialogInfo" />
  </div>
</template>
<script setup lang="ts">
import EchartsLine from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/ImportantCarCardDetailDialog/echartsLine.vue'
import VideoSwitch from "@/components/MediaComponent/VideoSwitch.vue";
import TabsEcharts from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/TabsEcharts.vue';
import useStore from '@/store';
import moment from 'moment';
import MediaComponent from '@/components/MediaComponent/index.vue';
import { dictTypeChange } from '@/utils/filter.ts';
import { getFormatSeconds } from '@/utils';
const { app } = useStore();
const props = defineProps({
  dialogInfo: {
    type: Object,
    default: () => { }
  },
  bgColor: {
    type: String,
    default: '#f5f8ff'
  }
})
const videoList = ref<any[]>([]);//现场照片/视频列表
watch(props.dialogInfo, (newVal) => {
  if (newVal?.videoUrl) {
    videoList.value = [app.fileUrl + 'img/' + newVal.videoUrl]
  }
}, { deep: true, immediate: true });

const vehicleNmae = computed(() => {
  const name =
    app.dictMap['vehicle_alert_type'].find(item => item.code == props.dialogInfo.alertType)?.name
  return name;
});
function msToTime(milliseconds) {
  var hours = Math.floor(milliseconds / 3600000);
  var minutes = Math.floor((milliseconds % 3600000) / 60000);
  var seconds = Math.floor(((milliseconds % 3600000) % 60000) / 1000);
  return (
    hours +
    '小时' +
    (minutes < 10 ? '0' + minutes : minutes) +
    '分钟' +
    (seconds < 10 ? '0' + seconds : seconds) +
    '秒'
  );
}
</script>
<style lang="scss" scoped>
.dialog-info-box {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 26px;
  padding-top: 6px;
  color: #262626;

  .dialog-info {
    padding-top: 10px;
    font-size: 12px;
  }

  .dialog-info {
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    color: #262626;
    font-size: 12px;
    padding-left: 5px;
    padding-top: 10px;
    font-size: 12px;
  }

  .dialog-info-title {
    @extend .dialog-info;
    display: flex;
    justify-content: flex-end;
    border-right: 5px solid white;

  }

  .dialog-info-grid {
    display: grid;
    grid-template-columns: 22% 78%;
    // background-color: #f5f8ff;
    background-color: v-bind(bgColor);
    gap: 1px;
    padding-bottom: 0px;
    margin: 10px 20px 0 0;
  }
}
</style>
