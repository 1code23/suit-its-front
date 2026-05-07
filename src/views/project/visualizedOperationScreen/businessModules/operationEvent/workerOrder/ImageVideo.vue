<template>
  <div class="lookImgBox">
    <!-- 图像视频弹窗 -->
    <el-dialog v-model="dialogVisible" :title="dialogName" width="80%" :show-close="false" :close-on-click-modal="false" draggable @close="closeDialog" :style="{ marginLeft: marginLeft, height:'450px'}">
      <template #header>
        <div class="my-header">
          <span>{{headerName}}</span>
          <el-icon @click="handleClose" color="#fff" style="cursor: pointer"><CloseBold /></el-icon>
        </div>
      </template>
      <el-tabs v-model="activeTab">
        <el-tab-pane v-if="isShowImage" :label="imagesName" name="images">
          <CarouselComponent v-if='imgList[0].items.length' :carousels="imgList" />
          <LineNoData v-else :text='imagesName' />
        </el-tab-pane>
        <el-tab-pane v-if="isShowPictureRecording" :label="videosName" name="videos">
          <CarouselComponent v-if="pictureRecording[0].items.length" :carousels="pictureRecording" />
          <LineNoData v-else :text='videosName' />
        </el-tab-pane>
        <el-tab-pane v-if="isShowVideo" :label="monitorName" name="monitor">
          <!-- <VideoSwitch
            :videoLists="[videoList1, videoList2]"
            :direction="layoutDirection"
            :width="blockWidth"
            :height="blockHeight"
          /> -->
          <SceneVideo :deviceIdList='deviceIdList' height='300px'></SceneVideo>
        </el-tab-pane>
      </el-tabs>
    </el-dialog>
  </div>
</template>
<script setup lang="ts">
import SceneVideo from "@/components/MediaComponent/SceneVideo.vue";
import VideoSwitch from "@/components/MediaComponent/VideoSwitch.vue";
import CarouselComponent from "@/components/MediaComponent/CarouselComponent.vue";
import LineNoData from '@/components/LineNoData/index.vue'
import { api } from '@/api/api';
import {CloseBold} from "@element-plus/icons-vue";
import {  ElMessage } from 'element-plus';
import useStore from "@/store";
const { proxy }:any = getCurrentInstance();
const { app } = useStore();
const emits = defineEmits([ 'closeDialog']);
const props = defineProps({
  marginLeft: {
    type: String,
    default: '900px' // 默认值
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
  //当前激活的tab
  activeTabName:{
    type: String,
    required: false,
    default: 'images'
  },
  monitorName:{
    type: String,
    required: false,
    default: '现场视频'
  },
  videosName:{
    type: String,
    required: false,
    default: '录像回放'
  },
  imagesName:{
    type: String,
    required: false,
    default: '现场图片'
  },
  dialogName:{
    type: String,
    required: false,
    default: '现场监控'
  },
  headerName:{
    type: String,
    required: false,
    default: '现场监控'
  }
});
const dialogVisible = ref<boolean>(true);
const deviceIdList = ref<any>([]);//设备ids
const handleClose = () => {
  dialogVisible.value = false;
  emits('closeDialog')
};

const activeTab = ref('images');
// 现场图片
const imgList:any = ref([
  {
    items: []
  }
])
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
const layoutDirection = ref('horizontal'); //vertical //horizontal
// 视频块的宽度和高度
const blockWidth = ref('260px');
const blockHeight = ref('248px');

const pictureRecording = ref([
  // {
  //   items: [
  //     { type: 'video', src: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4' },
  //     { type: 'video', src: app.fileUrl + 'img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4' }
  //   ]
  // }
]);

  // 获取图片列表
  // async function getImgList() {
  //   imgList.value = [{items: []}]
  //   if(!props.info.docInfoId) return;
  //   const api = await proxy.$api();
  //   const res = await api.api.docRest.attachList.request({ docId: props.info.docInfoId });// docInfoId  videoDocInfoId
  //   console.log(res,'res')
  //   if(res.success){
  //     for (let i = 0; i < res.result.length; i++) {
  //       imgList.value[0].items.push({
  //         type: 'image',
  //         src:  app.fileUrl + 'img/' + res.result[i].fileName,
  //       })
  //     }
  //   }else{
  //     ElMessage.error(res.message);
  //   }
  // }
  async function getImgList() {
  imgList.value = [{ items: [] }];
  pictureRecording.value = [{ items: [] }];
  if (!props.info.docInfoId) return;
  try {
    const api = await proxy.$api();
    const res = await api.api.docRest.attachList.request({
      docId: props.info.docInfoId
    });

    if (res.success && Array.isArray(res.result)) {
      res.result.forEach(item => {
        const contentType = item.contentType || '';
        const fileUrl = app.fileUrl + 'img/' + item.fileName;
        if (contentType.startsWith('image/')) {
          // 处理图片：添加到 imgList
          imgList.value[0].items.push({
            type: 'image',
            src: fileUrl
          });
        } else if (contentType.startsWith('video/')) {
          // 处理视频：添加到 pictureRecording
          pictureRecording.value[0].items.push({
            type: 'video',
            src: fileUrl
          });
        }
      });
    }
  } catch (error) {
    ElMessage.error('获取媒体文件失败');
  }
}
// 获取摄像头设备
const getNearDeviceList = async()=>{
  const params = {
    currPage:1,
    pageSize:400,
    params:{
      projectId:app.projectId,
      coverageDistance:150,
      chkDevStatus:0,
      deviceTypeCodes:["E_SP_GQS",'E_SP_YSXJ','E_SP_QJ_GDQ','E_SP_QJ_DJQ','E_SP_QJ_CPS','E_SP_QJ_ZPS','E_SP_QJ_YJS','E_SP_BQS','E_SP_QJS'],
      startMileageId:props.info.mileageId
      // structureId:props.dialogInfo.direction_id,
    }

  }
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.nearDeviceList.request(params);
  if(res && res.success){
    deviceIdList.value = res.result.list.map((item:any)=>item.id)
  }
}
onMounted(()=>{
  getNearDeviceList()
  activeTab.value=props.activeTabName
  getImgList()
})

</script>
<style scoped lang="scss">
.lookImgBox{
  :deep .el-dialog{
    width: 600px !important;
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
