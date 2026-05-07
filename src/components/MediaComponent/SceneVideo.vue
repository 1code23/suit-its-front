<template>
  <div class='scene-video'>
    <div class="video-com">
      <!-- :style="`height:${height};`" -->

      <span class="no-data" v-if="noDataText&&!dataList.length">{{noDataText}}</span>
      <LineNoData v-else-if='!dataList.length' text='暂无视频'></LineNoData>
      <template v-for="(item,index) in dataList" :key="index">
        <div class="carVideo-playVideo" :style="`${videoList.length>1?'width:48%':'width:80%'}`">
          <div class="header-title">
            <img src="@/assets/img/police/camer.png" alt="Thumbnail" class="video-thumbnail"/>
            <span class="name" :title="item?.outerConfig.name">
              {{item?.outerConfig.name}}
            </span>
          </div>
          <flvVideo  :idKey="item.uuid" :playURL="item.cameraUrl" style="height: 160px"></flvVideo>
        </div>
      </template>
    </div>
    <div class="bottom-btn" v-if='dataList.length&&videoList.length>1'>
      <div class="select-btn-item" @click="handlePrev">
        <img src="@/assets/img/police/leftChange.png" alt="前一路">
        <span>前一路</span>
      </div>
      <div class="select-btn-item" @click="handleNext">
        <img src="@/assets/img/police/rightChange.png" alt="后一路">
        <span>后一路</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import LineNoData from '@/components/LineNoData/index.vue'
import FlvVideo from '@/components/FlvVideo/index.vue'
import { ElMessage } from 'element-plus';
import useStore from "@/store";
const { proxy }:any = getCurrentInstance();
const { app } = useStore();
import { v1 as uuidv1 } from 'uuid';
const props = defineProps({
  deviceId:{
    type:Number,
    default: null
  },
  noDataText:{
    type:String,
    default:''
  },
  deviceIdList:{
    type:Array,
    default:()=>[]
  }
})
const dataList = ref<any>([])
const videoIndex = ref(0)
const videoList = ref<any>([])
// 上一个
const handlePrev = ()=>{
  console.log('上一条')
  if(videoIndex.value>0){
    videoIndex.value--
  }else{
    ElMessage.error('已经是第一路了!')
    return
  }

  dataList.value = videoList.value.slice(videoIndex.value*2,2+videoIndex.value*2)
  dataList.value[0].uuid = uuidv1()
  dataList.value[1].uuid = uuidv1()
}
// 下一个
const handleNext = ()=>{
  if(videoIndex.value<Math.floor(videoList.value.length/2)-1){
    videoIndex.value++
  }else{
    ElMessage.error('已经是最后一路了!')
    return
  }
  dataList.value = videoList.value.slice(videoIndex.value*2,2+videoIndex.value*2)
  if(dataList.value.length==2){
    dataList.value[0].uuid = uuidv1()
    dataList.value[1].uuid = uuidv1()
  }
  if(dataList.value.length==1){
    dataList.value[0].uuid = uuidv1()
  }
}
// 获取视频
const recordCameraParamInfo = async()=>{//现场视频
  if(Array.isArray(props.deviceIdList)&&props.deviceIdList.length){
    const list = []
    await getVideoList(list)
    videoList.value = list
    dataList.value = videoList.value.slice(0,2)
    if(dataList.value.length==2){
      dataList.value[0].uuid = uuidv1()
      dataList.value[1].uuid = uuidv1()
    }
    if(dataList.value.length==1){
      dataList.value[0].uuid = uuidv1()
    }
  }else{
    const params = {
      id:props.deviceId
      // id:56
    }
    if(!params.id)return
    const api = await proxy.$api();
    const res = await api.api.cameraRest.recordCameraParamInfo.request(params)
    if(res.success){
      videoList.value = res.result.paramInfoDtoList
      // videoList.value = [...res.result.paramInfoDtoList,...res.result.paramInfoDtoList,...res.result.paramInfoDtoList,...res.result.paramInfoDtoList,...res.result.paramInfoDtoList]
      dataList.value = videoList.value.slice(0,2)
      if(dataList.value.length==2){
        dataList.value[0].uuid = uuidv1()
        dataList.value[1].uuid = uuidv1()
      }
      if(dataList.value.length==1){
        dataList.value[0].uuid = uuidv1()
      }
    }
  }
}
const getVideoList = async(list:any[])=>{
  for(let i in props.deviceIdList){
    await getVideo(props.deviceIdList[i],list)
  }
}
const getVideo = async (id:any,list:any[])=>{
  const api = await proxy.$api();
  const res = await api.api.cameraRest.recordCameraParamInfo.request({id})
  if(res&&res.success){
    list.push(...res.result.paramInfoDtoList)
  }
}
watch(()=>props.deviceIdList,()=>{
  recordCameraParamInfo()
},{
  deep:true
})
onMounted(()=>{
  recordCameraParamInfo()
})
</script>

<style lang="scss" scoped>
.scene-video{
  // height:v-bind(height);
  height: auto;
  position: relative;
  overflow-y: auto;
  padding-bottom:40px;
  // overflow: hidden;
  .header-title{
    padding-bottom: 10px;
    display: flex;
    >img{
      width: 30px;
      display: inline-block;
      vertical-align: middle;
    }
    .name{
      padding-left: 10px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
    }
  }
  .video-com{
    position: relative;
    min-height: 50%;
    display: flex;
    .carVideo-playVideo{
      display: inline-block;
      height: auto;
      width: 48%;
    }
  }

  .bottom-btn{
    position: absolute;
    width: 100%;
    display: flex;
    justify-content: center;
    padding-top: 10px;
    .select-btn-item{
      cursor: pointer;
      &:nth-last-child(1){
        margin-left: 30px;
      }
      img,span{
        display: inline-block;
        vertical-align: middle;
      }
      span{
        margin-left: 10px;
      }
    }

  }
}
</style>
