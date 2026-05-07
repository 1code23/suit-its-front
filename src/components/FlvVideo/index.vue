<template>
  <div class="playVideo">
    <video ref="videoRef" controls autoplay></video>
  </div>
</template>

<script setup lang="ts">
import { ref, onBeforeUnmount, watch, nextTick } from 'vue';
import flvjs from 'flv.js';
import { ElMessage } from 'element-plus';

const prop = defineProps({
  playURL: {
    type: String,
    default: ''
  },
  idKey: {
    type: String,
    default: 'player'
  }
});

const videoRef: any = ref(null);
let flvPlayer: any;
function videoInit() {
  if (!flvjs.isSupported()) return ElMessage.error('您的浏览器不支持播放此视频');

  flvPlayer = flvjs.createPlayer(
    {
      type: 'flv',
      url: prop.playURL,
      isLive: true, //数据源是否为直播流
      hasAudio: true, //数据源是否包含有音频
      hasVideo: true, //数据源是否包含有视频
      cors: true //是否启用CORS进行http提取
    },
    {
      enableWorker: false, // 是否启用分离的线程进行转换
      enableStashBuffer: false, //关闭IO隐藏缓冲区
      autoCleanupSourceBuffer: true //自动清除缓存
    }
  );
  flvPlayer.attachMediaElement(videoRef.value);
  flvPlayer.load();
  flvPlayer.volume = 0;
  setTimeout(() => {
    flvPlayer.play();
  }, 500);
}

function destroyVideo() {
  if (flvPlayer) {
    flvPlayer.pause(); //暂停播放数据流
    flvPlayer.unload(); //取消数据流加载
    flvPlayer.detachMediaElement(); //将播放实例从节点中取出
    flvPlayer.destroy(); //销毁播放实例
    flvPlayer = null;
  }
}

watch(
  () => prop,
  () => {
    destroyVideo();
    nextTick(() => {
      videoInit();
    });
  },
  {
    immediate: true,
    deep: true
  }
);

onBeforeUnmount(() => {
  destroyVideo();
});
defineExpose({
  videoRef,
})
</script>

<style lang="scss" scoped>
.playVideo {
  width: 100%;
  height: 100%;
  video {
    width: 100%;
    height: 100%;
    object-fit: fill;
  }
}
</style>
