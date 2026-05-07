<template>
  <div class="lookImgBox">
    <!-- 图像视频弹窗 -->
    <el-dialog v-model="dialogVisible" title="现场监控" width="80%" :show-close="false" :close-on-click-modal="false" draggable @close="closeDialog" :style="{ marginLeft: marginLeft, top: top }">
      <template #header>
        <div class="my-header">
          <span>现场监控</span>
          <el-icon @click="handleClose" color="#fff" style="cursor: pointer"><CloseBold /></el-icon>
        </div>
      </template>
      <el-tabs v-model="activeTab">
        <el-tab-pane v-if="isShowImage" label="现场图片" name="images">
          <CarouselComponent :carousels="carouselData" />
        </el-tab-pane>
        <el-tab-pane v-if="isShowPictureRecording" label="录像回放" name="videos">
          <CarouselComponent :carousels="pictureRecording" />
        </el-tab-pane>
        <el-tab-pane v-if="isShowVideo" label="现场视频" name="live">
          <VideoSwitch
            :videoLists="[videoList1, videoList2]"
            :direction="layoutDirection"
            :width="blockWidth"
            :height="blockHeight"
          />
        </el-tab-pane>
      </el-tabs>
    </el-dialog>
  </div>
</template>
<script setup lang="ts">
import VideoSwitch from "@/components/MediaComponent/VideoSwitch.vue";
import CarouselComponent from "@/components/MediaComponent/CarouselComponent.vue";
import {watch} from "vue";
import {CloseBold} from "@element-plus/icons-vue";
import useStore from "@/store";
const { app } = useStore();
const emits = defineEmits([ 'closeDialog']);
const props = defineProps({
  marginLeft: {
    type: String,
    default: '900px' // 默认值
  },
  top: {
    type: String,
    default: '-27px' // 默认值
  },
  info:{
    type: Object,
    required: false,
    default: () => ({})
  },
  // 是否显示视频
  isShowVideo: {
    type: Boolean,
    required: false,
    default: true
  },
  // 是否显示图片
  isShowImage: {
    type: Boolean,
    required: false,
    default: true
  },
  // 是否显示录像回放
  isShowPictureRecording: {
    type: Boolean,
    required: false,
    default: true
  },
   // 默认显示类型
  defaultTyle: {
    type: String,
    required: false,
    default: 'images'
  },
  blockWidth:{
    type: String,
    required: false,
    default: '260px'
  },
  blockHeight:{
    type: String,
    required: false,
    default: '140px'
  }
});
const dialogVisible = ref<boolean>(true);

const handleClose = () => {
  dialogVisible.value = false;
  emits('closeDialog')
};

const activeTab = ref(props.defaultTyle);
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
const layoutDirection = ref('vertical'); //vertical //horizontal
// 视频块的宽度和高度
const blockWidth = ref(props.blockWidth);
const blockHeight = ref(props.blockHeight);
// 图片和录像数据
const carouselData = [
  {
    items: [
      {
        type: 'image',
        src: app.fileUrl + 'img/fb354f9a-0860-48a5-9030-f2332c6ce4d3.png'
      },
      { type: 'video', src: app.fileUrl + 'img/fb354f9a-0860-48a5-9030-f2332c6ce4d3.png' }
    ]
  }
];
const pictureRecording = [
  {
    items: [
      { type: 'video', src: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4' },
      { type: 'video', src: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4' }
    ]
  }
];

</script>
<style scoped lang="scss">
.lookImgBox{
  :deep .el-dialog{
    width: 320px !important;
    overflow-x: auto;
    pointer-events: auto;
  }
  .my-header{
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    color: #fff !important;
    width: 100%;
    background: #4f7aff;
  }
  :deep .el-dialog__header{
    background: #4f7aff;
    padding: 10px !important;
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    color: #fff !important;
  }
  :deep .el-dialog .el-dialog__header .my-header i{
    color: #fff !important;
  }
  :deep .el-overlay {
    pointer-events: none; /* 使蒙版不影响鼠标事件 */
    background-color: transparent;
  }
}
</style>
