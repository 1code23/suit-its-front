<template>
  <div class="videoMonitoring">
    <el-dialog v-model="dialogVisible" width="500" title="视频监控" :show-close="false" :close-on-click-modal="false" draggable @close="handleClose">
      <template #header>
        <div class="my-header">
          <span>视频监控</span>
          <el-icon @click="handleClose" color="#fff" style="cursor: pointer"><CloseBold /></el-icon>
        </div>
      </template>
      <div class="body-con">
          <!-- <VideoSwitch
            :videoLists="[videoList1, videoList2]"
            :direction="layoutDirection"
            width="100%"
            height="200px"
        /> -->
        <SceneVideo :deviceIdList="deviceIdList"></SceneVideo>
      </div>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import useStore from '@/store';
import SceneVideo from "@/components/MediaComponent/SceneVideo.vue";
import VideoSwitch from "@/components/MediaComponent/VideoSwitch.vue";
import {CloseBold} from "@element-plus/icons-vue";
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const props = defineProps({
  info: {
    type: Object,
    default: () => {}
  }
})
const emits = defineEmits(['closeDialog'])
const layoutDirection = ref('vertical'); //vertical //horizontal

const dialogVisible = ref(true)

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
const deviceIdList = ref([])
const handleClose = ()=>{
  emits('closeDialog')
}
const deviseList = async()=>{
  const params:any = {
    currPage:1,
    pageSize:400,
    params:{
      coverageDistance: 150,
      projectId:app.projectId,
      deviceTypecodes:["E_SP_GQS",'E_SP_YSXJ','E_SP_QJ_GDQ','E_SP_QJ_DJQ','E_SP_QJ_CPS','E_SP_QJ_ZPS','E_SP_QJ_YJS','E_SP_BQS','E_SP_QJS'],
      structureIds:[]
    }
  }

  if(props.info?.direction_id){
    params.params.structureIds = [props.info.direction_id]
  }else if(props.info.startStructureId){
    params.params.structureIds = [props.info.startStructureId]
  }else if (props.info.structureId){
    params.params.structureIds = [props.info.structureId]
  }
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.nearDeviceList.request(params);
  if(res && res.success){
    deviceIdList.value = res.result.list.map((item:any)=>{
      return item.id
    })
  }
}
onMounted(()=>{
  deviseList()
})
</script>

<style lang="scss" scoped>
.videoMonitoring{
  display:inline-block;
  background: #fff;
  border:1px solid #ccc;
  position: absolute;
  z-index: 999;
  left:500px;
  top:0;
  border-radius: 4px;

  :deep .el-dialog{
    overflow-x: auto;
    pointer-events: auto;
    position: absolute;
    right:450px;
    bottom:0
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
  .body-con{
    padding: 20px;
  }
}
</style>
