<template>
  <div class="dialog-info-box">
    <p class="dialog-info" style="font-weight: bold">基础信息</p>
    <!-- <el-row>
      <el-col :span="8">
        <p class="dialog-info">报警类型：{{ props.dialogInfo.alertType ? vehicleNmae : '---' }}</p>
      </el-col>
      <el-col :span="10">
        <p class="dialog-info">车牌号码：{{ props.dialogInfo.vehicleList ? props.dialogInfo.vehicleList.map(item => item.plateNo).join(',') : '---' }}</p>
      </el-col>
      <el-col :span="6">
        <p class="dialog-info">车辆类型：{{ props.dialogInfo.vehicleType ? props.dialogInfo.vehicleType : '小客车'}}</p>
      </el-col>
    </el-row>
    <p class="dialog-info">
      报警设备：{{ props.dialogInfo.deviceName ? props.dialogInfo.deviceName : '---' }}
    </p>
    <p class="dialog-info">所在位置：{{ props.dialogInfo.deviceName ? props.dialogInfo.deviceName.split('-')[0] + '(' + props.dialogInfo.startMileage + props.dialogInfo.endMileage +')': '---' }}</p>
    <p class="dialog-info">所在车道：{{ props.dialogInfo.deviceName ? props.dialogInfo.deviceName.split('-')[0].split('_')[props.dialogInfo.deviceName.split('-')[0].split('_').length - 1] : '---' }}</p>
    <p class="dialog-info">报警开始时间： {{
                      props.dialogInfo.startDate
                        ? moment(props.dialogInfo.startDate).format(
                            'YYYY年MM月DD日 HH:mm:ss'
                          )
                        : '---'
                    }}</p>
    <p class="dialog-info">报警结束时间：{{
                    props.dialogInfo.endDate
                      ? moment(props.dialogInfo.endDate).format(
                          'YYYY年MM月DD日 HH:mm:ss'
                        )
                      : '---'
                  }}</p>
    <p class="dialog-info">报警持续时长：{{
                  props.dialogInfo.endDate
                    ? msToTime(
                        new Date(props.dialogInfo.endDate).getTime() -
                          new Date(props.dialogInfo.startDate).getTime()
                      )
                    : '---'
                }}</p>
    <div class="dialog-info" style="display: flex">
      <div class="img-title">现场图片：</div>
      <div class="img-box">
        <el-image
        v-if="props.dialogInfo.imageUrl"
          style="width: 100px; height: 100px"
          :src="app.fileUrl + 'img/' +props.dialogInfo.imageUrl"
          :zoom-rate="1.2"
          :max-scale="7"
          :min-scale="0.2"
          :preview-src-list="[app.fileUrl + 'img/' +props.dialogInfo.imageUrl]"
          :initial-index="4"
          fit="cover"
        />
        <span v-else>---</span>
      </div>
    </div>
    <div class="dialog-info" style="display: flex">
      <div class="img-title">现场视频：</div>
      <div class="img-box">
        <VideoSwitch
            :videoLists="[videoList1, videoList2]"
            :direction="layoutDirection"
            :width="blockWidth"
            :height="blockHeight"
          />
      </div>
    </div> -->
    <div class="dialog-info-grid">
      <div class="dialog-info-title">报警类型：</div>
      <div class="dialog-info">
        {{ dialogInfo.alertType ? vehicleNmae : '---' }}
      </div>
      <div class="dialog-info-title">车牌号码：</div>
      <div class="dialog-info">
        {{dialogInfo.vehicleList && dialogInfo.vehicleList.length > 0 ? dialogInfo.vehicleList.map(item =>
          item.plateNo).join(',') : '---'}}
      </div>
      <div class="dialog-info-title">车辆类型：</div>
      <div class="dialog-info">{{ dialogInfo.vehicleType
        ? dictTypeChange(app.dictMap['traffic_vehicles_type'], dialogInfo.vehicleType) : '小客车' }}</div>
      <div class="dialog-info-title">报警设备：</div>
      <div class="dialog-info">{{ dialogInfo.deviceName || '---' }}</div>
      <div class="dialog-info-title">所在位置：</div>
      <div class="dialog-info">
        {{ dialogInfo?.structureName ? dialogInfo?.structureName.split('_').splice(0,
          Math.min(dialogInfo?.structureName.split('_').length,
            3)).join('>') : '' }}({{ dialogInfo?.startMileage || '--' }}~{{ dialogInfo?.endMileage || '--' }})</div>
      <div class="dialog-info-title">所在车道：</div>
      <div class="dialog-info">{{ dialogInfo?.structureName && dialogInfo?.structureName.includes('车道') ?
        dialogInfo?.structureName.split('_')[dialogInfo?.structureName.split('_').length - 1] : '---' }}</div>
      <div class="dialog-info-title">报警开始时间：</div>
      <div class="dialog-info">{{ dialogInfo.startDate ? moment(dialogInfo.startDate).format('YYYY年MM月DD日 HH:mm:ss') :
        '---' }}</div>
      <div class="dialog-info-title">报警结束时间：</div>
      <div class="dialog-info">{{ dialogInfo.endDate ? moment(dialogInfo.endDate).format('YYYY年MM月DD日 HH:mm:ss') : '---'
      }}</div>
      <div class="dialog-info-title" style="padding-bottom: 10px;">报警持续时长：</div>
      <div class="dialog-info" style="padding-bottom: 10px;">{{ getFormatSeconds(dialogInfo.startDate,
        dialogInfo.endDate) || '---' }}</div>
      <div class="dialog-info-title">现场图片：</div>
      <div class="dialog-info">
        <!-- <el-image v-if="props.dialogInfo.imageUrl" style="width: 100px; height: 100px"
          :src="app.fileUrl + 'img/' + props.dialogInfo.imageUrl" :zoom-rate="1.2" :max-scale="7" :min-scale="0.2"
          :preview-src-list="[app.fileUrl + 'img/' + props.dialogInfo.imageUrl]" :initial-index="4" fit="cover" /> -->
          <!-- <el-image
          v-if="props.dialogInfo.imageUrl"
          style="width: 100px; height: 100px"
          :src="getMainImage()"
          :zoom-rate="1.2"
          :max-scale="7"
          :min-scale="0.2"
          :preview-src-list="getImagePreviewList()"
          show-progress
          :initial-index="4"
          fit="cover"
        /> -->
          <el-image
          v-if="props.dialogInfo.imageUrl"
          style="width: 100px; height: 100px"
          :src="app.fileUrl + 'img/' + getMainImage()"
          :zoom-rate="1.2"
          :max-scale="7"
          :min-scale="0.2"
          :preview-src-list="getImagePreviewList().map(url => app.fileUrl + 'img/' + url)"
          show-progress
          :initial-index="4"
          fit="cover"
        />
        <span v-else>---</span>
      </div>
      <div class="dialog-info-title">现场视频：</div>
      <div class="dialog-info">
        <!-- <VideoSwitch
            :videoLists="[videoList1, videoList2]"
            :direction="layoutDirection"
            :width="blockWidth"
            :height="blockHeight"
        /> -->
        <!-- <video controls>
          <source src="https://tech.suitbim.com/stec-platform-doc/doc/423d28ee-aa4c-465d-a189-ad02f742c592.mp4" type="application/x-mpegURL">
        </video> -->
        <!-- <video width="150px" height="100px" src="https://tech.suitbim.com/stec-platform-doc/doc/423d28ee-aa4c-465d-a189-ad02f742c592.mp4" style="border:1px solid red"></video> -->
        <!-- <MediaComponent :mediaItems="videoList"></MediaComponent> -->
        <!-- <MediaComponent :mediaItems="processedVideoList" v-if="processedVideoList.length > 0"></MediaComponent> -->
        <MediaComponent :mediaItems="processedVideoList.map(url => app.fileUrl + 'img/' + url)" v-if="processedVideoList.length > 0"></MediaComponent>
        <div style="height: 100px;width: 100px;" v-else></div>
        <!-- <MediaComponent :mediaItems="[app.fileUrl + 'img/' + props.dialogInfo.videoUrl]"></MediaComponent> -->
      </div>
    </div>
    <!-- <p class="dialog-info" style="font-weight: bold">报警处理</p> -->
  </div>
</template>
<script setup lang="ts">
import { defineModel } from 'vue'
import useStore from '@/store';
import moment from 'moment';
import VideoSwitch from "@/components/MediaComponent/VideoSwitch.vue";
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
  console.log('dialogInfo---视频报警弹窗', newVal)
  if (newVal?.videoUrl) {
    videoList.value = [app.fileUrl + 'img/' + newVal.videoUrl]
  }
}, { deep: true, immediate: true });
const vehicleNmae = computed(() => {
  const name =
    app.dictMap['video_alarm_type'].find(item => item.code == props.dialogInfo.alertType)?.name||''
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
const layoutDirection = ref('horizontal'); //vertical //horizontal
// 视频块的宽度和高度
const blockWidth = ref('150px');
const blockHeight = ref('100px');
// 示例视频列表
const videoList1 = ref([
  {
    thumbnail: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4',
    title: '视频1标题',
    name: '视频1',
    src: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4'
  },
  {
    thumbnail: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4',
    title: '视频2标题',
    name: '视频2',
    src: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4'
  }
]);
const videoList2 = ref([
  {
    thumbnail: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4',
    title: '视频3标题',
    name: '视频3',
    src: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4'
  },
  {
    thumbnail: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4',
    title: '视频4标题',
    name: '视频4',
    src: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4'
  }
]);
const getValidImageList = () => {
  if (!props.dialogInfo.imageUrl) return [];
  // 2. 分割字符串：按逗号分割（兼容可能的空格，如"url1.jpg, url2.jpg"）
  const rawList = props.dialogInfo.imageUrl.split(',').map(url => url.trim());
  // 3. 过滤无效值：去除空字符串、纯空格、undefined等，同时去重（避免重复预览）
  return [...new Set(rawList.filter(url => url && url.length > 0))];
};
/**
 * 获取主图URL（取第一个有效图片）
 * @returns {string} 主图URL（无图时返回空字符串）
 */
const getMainImage = () => {
  const validList = getValidImageList();
  return validList.length > 0 ? validList[0] : '';
};
/**
 * 获取预览图片列表（所有有效图片）
 * @returns {Array} 预览列表（无图时返回空数组）
 */
const getImagePreviewList = () => {
  return getValidImageList();
};
// 处理视频URL字符串为数组
const processedVideoList = computed(() => {
  // 1. 空值判断：如果videoUrl不存在或为空字符串，直接返回空数组
  if (!props.dialogInfo.videoUrl || typeof props.dialogInfo.videoUrl !== 'string') {
    return [];
  }
  // 2. 按逗号分割并去除前后空格
  const rawList = props.dialogInfo.videoUrl.split(',').map(url => url.trim());
  // 3. 过滤空字符串和重复项
  return [...new Set(rawList.filter(url => url.length > 0))];
});
</script>
<style lang="scss" scoped>
.dialog-info-box {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 26px;
  padding-top: 6px;
  color: #262626;
  position: relative;

  .dialog-info {
    padding-top: 10px;
    font-size: 12px;
  }

  .img-box {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    justify-content: center;

    img {
      height: 80px;
    }
  }

  .dialog-info {
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    color: #262626;
    font-size: 12px;
    padding-left: 5px;
  }

  .dialog-info-title {
    @extend .dialog-info;
    display: flex;
    justify-content: flex-end;
    border-right: 5px solid white;

  }

  .dialog-info-grid {
    display: grid;
    grid-template-columns: 21% 78%;
    background-color: v-bind(bgColor);
    gap: 1px;
    padding-bottom: 0px;
    margin: 10px 20px 0 0;
  }
}
</style>
