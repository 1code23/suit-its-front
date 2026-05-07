<template>
  <video :id="divId" class="video-js vjs-big-play-centered vjs-fluid" controls preload="auto" :width="width" :height="height"></video>
</template>

<script setup lang="ts">
  import 'video.js/dist/video-js.css'
  // import 'videojs-flvjs-es6'
  // import 'videojs-flash'
  import Videojs from 'video.js'
  import { withDefaults } from "vue";
  interface videoProps {
    divId: string
    width: string
    height: string
    videoUrl: string
  }
  const props = withDefaults(defineProps<videoProps>(), {
    divId: 'mmiid',
    width: '100px',
    height: '100px',
    videoUrl: ''
  })
  watch(
    () => props.videoUrl,
    () => {
      initVideo()
    }
  )
  const initVideo = () => {
    const dom:any  = document.querySelector('#' + props.divId)
    Videojs(dom, {
      autoplay: 'muted', // 自动播放
      controls: true, // 用户可以与之交互的控件
      loop: true, // 视频一结束就重新开始
      muted: false, // 默认情况下将使所有音频静音
      aspectRatio: '16:9', // 显示比率
      fullscreen: {
        options: { navigationUI: 'hide' }
      },
      techOrder: ['html5', 'flvjs'], // 兼容顺序
      flvjs: {
        mediaDataSource: {
          isLive: false,
          cors: true,
          withCredentials: false
        }
      },
      sources: [
        {
          src: props.videoUrl,
          type: 'video/x-flv'
        }
      ]
    } as any)
  }
</script>

<style scoped lang="scss"></style>
