<template>
  <div class="video-item-con">
    <span class="left-top"></span>
    <span class="right-top"></span>
    <span class="left-bottom"></span>
    <span class="right-bottom"></span>
    <div class='top-text'>
      <!-- 摄像机-001 K+100上行 -->
      {{detail?.outerConfig.name}}
    </div>
    <div class="video-con">
      <!-- <VideoCom :video-url="urlVideo" div-id="car-video" width="100%" height="100%"></VideoCom> -->
      <flvVideo ref='refFlvVideo' :idKey="uuid" :playURL="detail.cameraUrl"></flvVideo>
    </div>
    <div class="bottom-text">
      <!-- <span class="left-time">
        12:00:00
      </span> -->
      <img @click="handleFullScreen" src="@/assets/images/intelHighway/rightComPanel/videoSurveillance/fullScreen.png"/>
    </div>
  </div>
</template>

<script lang="ts" setup>
import VideoCom from '@/views/intelHighway/Components/VideoCom/index.vue'
import FlvVideo from '@/components/FlvVideo/index.vue'
import { v1 as uuidv1 } from 'uuid';
import moment from 'moment';
const props  = defineProps({
  detail:{
    type:Object,
    default:()=>null
  }
})
const refFlvVideo = ref<any>(null)
const uuId = uuidv1()
const handleFullScreen = ()=>{
  const videoElement = refFlvVideo.value.videoRef
  if (videoElement.requestFullscreen) {
    videoElement.requestFullscreen();
  } else if (videoElement.webkitRequestFullscreen) { // Safari
    videoElement.webkitRequestFullscreen();
  } else if (videoElement.msRequestFullscreen) { // IE11
    videoElement.msRequestFullscreen();
  }
}
</script>

<style lang="scss" scoped>
.video-item-con{
  background: url('@/assets/images/intelHighway/rightComPanel/videoSurveillance/videoItemBg.png') no-repeat center;
  width: 100%;
  height: 100%;
  position: relative;
  .top-text{
    padding: 5px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 12px;
    color: #FFFFFF;
    text-align: left;
    font-style: normal;
    text-transform: none;
    &:before{
      content:'';
      display: inline-block;
      top:50%;
      transform: translateY(-50%);
      width: 5px;
      height: 5px;
      background: #18FAFE;
      border-radius: 50%;
    }
  }
  .video-con{
    width: 199px;
    height: 118px;
    border-radius: 2px 2px 2px 2px;
    // border:1px solid #ccc;
    margin: auto;
  }
  .bottom-text{
    padding: 4px;
    font-family: PingFang SC, PingFang SC;
    font-weight: 400;
    font-size: 12px;
    color: #FFFFFF;
    text-align: left;
    font-style: normal;
    text-transform: none;
    display:flex;
    justify-content: space-between;
    >img{
      cursor: pointer;
      z-index: 1;
    }
  }
  .left-top,.right-top,.left-bottom,.right-bottom{
    position: absolute;
    display: inline-block;
    width: 17px;
    height: 18px;
  }
  .left-top{
    background: url('@/assets/images/intelHighway/rightComPanel/videoSurveillance/angle.png') no-repeat center;
  }
  .right-top{
    right: 0;
    transform: rotate(90deg);
    background: url('@/assets/images/intelHighway/rightComPanel/videoSurveillance/angle.png') no-repeat center;
  }
  
  .left-bottom{
    bottom: 0;
    transform: rotate(-90deg);
    background: url('@/assets/images/intelHighway/rightComPanel/videoSurveillance/angle.png') no-repeat center;
  }
  .right-bottom{
    right: 0;
    bottom: 0;
    transform: rotate(180deg);
    background: url('@/assets/images/intelHighway/rightComPanel/videoSurveillance/angle.png') no-repeat center;
  }
}
</style>