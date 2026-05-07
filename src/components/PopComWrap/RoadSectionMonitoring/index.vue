<!-- 路段监控 -->
<template>
   <el-dialog
      v-model="videoVisible"
      :title="title"
      width="500"
      align-center
      :before-close="videoLookClose"
    >
    <div class='road-section-monitoring'>
      <!-- <el-select v-model='deviceActive' @change='handleChange' style="margin-bottom:10px">
        <el-option
          v-for="item in deviceList"
          :key="item.id"
          :label="item.name"
          :value="item.id"
        ></el-option>
      </el-select> -->
      <SceneVideo :deviceIdList="deviceIdList"></SceneVideo>
    </div>
  </el-dialog>
</template>

<script lang="ts" setup>
import useStore from '@/store';
import SceneVideo from "@/components/MediaComponent/SceneVideo.vue";
import { array } from 'fast-glob/out/utils';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const emits = defineEmits(['closeDialog'])
const props = defineProps({
  info:{
    type: Object,
    default: () => {}
  },
  title:{
    type: String,
    default: '路段监控'
  }
})
console.log(props.info, "test...");
const videoVisible = ref(true)
const deviceList = ref([])//设备列表
const deviceActive = ref(null)//选中的设备
const deviceIdList = ref<any>([])
// 关闭
const videoLookClose = ()=> {
  emits('closeDialog', false);
}
const getDeviceList = async()=>{
  if(props.info?.deviceId){
    deviceIdList.value = Array.isArray(props.info.deviceId) ? props.info.deviceId : [props.info.deviceId]
  }else{
    deviceIdList.value = []
  }
  // const params:any = {
  //   currPage:1,
  //   pageSize:10,
  //   params:{
  //     coverageDistance: 3000,
  //     projectId:app.projectId,
  //     deviceTypecodes:['E_SP_SXJ'],
  //     structureIds:[]
  //   }
  // }
  // if(props.info?.direction_id){
  //   params.params.structureIds = [props.info.direction_id]
  // }else if(props.info.startStructureId){
  //   params.params.structureIds = [props.info.startStructureId]
  // }else if(props.info.startMileageId){
  //   params.params.startMileageId = [props.info.startMileageId]
  // }
  // const api = await proxy.$api();
  // const res = await api.api.trafficStructureRest.nearDeviceList.request(params);
  // if(res && res.success){
  //   deviceList.value = res.result.list
  //   if(props.info?.deviceId){
  //     deviceActive.value = props.info?.deviceId
  //     deviceIdList.value = props.info?.deviceId?[props.info.deviceId]:[]
  //   }else{
  //     deviceActive.value = res.result.list[0].id
  //     deviceIdList.value = deviceActive.value?[deviceActive.value]:[]
  //   }

  // }
}
const handleChange = ()=>{
  deviceIdList.value = deviceActive.value?[deviceActive.value]:[]
}
onMounted(()=>{
  getDeviceList()
})
</script>

<style lang="scss" scoped>
.road-section-monitoring{}
</style>
