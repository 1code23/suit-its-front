<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-28 20:09:09
 * @Description:
 * @FilePath: \suit-its-front-yangxin\src\views\intelHighway\RightComPanel\EmergencyManage\VideoSurveillance\videoLists.vue
 * @LastEditTime: 2025-06-16 17:46:01
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->
<template>
  <div class='video-item-surveillance'>
    <el-carousel v-if='videoList.length' ref="refVideoCarousel" class="video-carousel" height="171px" :autoplay="false" indicator-position="none" arrow="never">
      <img class="prev" src="@/assets/images/intelHighway/rightComPanel/videoSurveillance/prevArrow.png" @click="handlePrev"/>
      <img class="next" src="@/assets/images/intelHighway/rightComPanel/videoSurveillance/nextArrow.png" @click="handleNext"/>
      <el-carousel-item class="video-list" v-for="(item,index) in Math.ceil(videoList.length/2)" :key="item">
        <div class='video-item'>
          <videoItem v-if="videoList[index * 2]" :detail="videoList[index * 2]" :divId="`divIdOne${index * 2}`"/>
        </div>
        <div class='video-item'>
          <videoItem v-if="videoList[index * 2+1]" :detail="videoList[index * 2+1]" :divId="`divIdTwo${index * 2+1}`"/>
        </div>
      </el-carousel-item>
    </el-carousel>
    <LineNoData v-if='!videoList.length' text='暂无视频' style="height:180px"/>
  </div>
</template>

<script lang='ts' setup>
import LineNoData from '@/components/LineNoData/index.vue'
import videoItem from './videoItem.vue'
import useStore from "@/store";
const { proxy }:any = getCurrentInstance();
const { app,intelHighway } = useStore();
const activeIndex = ref(0)
const refVideoCarousel = ref()
const videoList = ref([])
const deviceIdList = ref([])
// 上一个
const handlePrev = ()=>{

  if (activeIndex.value <= 0){
    activeIndex.value = 3
  }else{
    activeIndex.value-=1
  }
  refVideoCarousel.value.setActiveItem(activeIndex.value);
}
// 下一个
const handleNext = ()=>{
  if (activeIndex.value >= 3){
    activeIndex.value = 0
  }else{
    activeIndex.value+=1
  }
  refVideoCarousel.value.setActiveItem(activeIndex.value);
}

// 获取视频
const recordCameraParamInfo = async()=>{//现场视频
  const list = []
  await getVideoList(list)
  videoList.value = list
}
const getVideoList = async(list:any[])=>{
  for(let i in deviceIdList.value){
    await getVideo(deviceIdList.value[i],list)
  }
}
const getVideo = async (id:any,list:any[])=>{
  const api = await proxy.$api();
  const res = await api.api.cameraRest.recordCameraParamInfo.request({id})
  if(res&&res.success){
    list.push(...res.result.paramInfoDtoList)
  }
}
// 获取详情
const getInfo = async(data)=>{
  const api = await proxy.$api();
  const res = await api.api.opEmergencyRest.getInfo.request({
    projectId: app.projectId,id:data.id,
  });
  console.log('res', res);
  if(res && res.success){
    getNearDeviceList(res.result.mileageId)
  }
}
// 获取摄像头设备
const getNearDeviceList = async(mileageId:number)=>{
  const params = {
    currPage:1,
    pageSize:10,
    params:{
      projectId:app.projectId,
      coverageDistance:300,
      chkDevStatus:1,
      deviceTypeCodes:["E_SP_GQS",'E_SP_YSXJ','E_SP_QJ_GDQ','E_SP_QJ_DJQ','E_SP_QJ_CPS','E_SP_QJ_ZPS','E_SP_QJ_YJS','E_SP_BQS','E_SP_QJS'],
      startMileageId:mileageId
    }

  }
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.nearDeviceList.request(params);
  if(res && res.success){
    deviceIdList.value = res.result.list.map((item:any)=>item.id)
    recordCameraParamInfo()//获取视频
  }
}
const emergencyEventData = computed(() => intelHighway.eventDetail);
watch(emergencyEventData, (newData:any) => {
  if (newData&&newData.id) {
    getInfo(newData)
  }
});
onMounted(()=>{

})
</script>

<style lang='scss' scoped>
.video-item-surveillance{
  padding-top:13px;
  .video-carousel{
    position: relative;
    .prev,.next{
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      cursor: pointer;
      z-index: 1;
    }
    .prev{
      left: 0;
    }
    .next{
      right: 0;
    }
    .video-list{
      display: flex;
      justify-content: space-around;
      .video-item{
        width:207px;
        height: 171px;
      }
    }
  }
}
</style>
