<template>
  <!-- 图片和视频混合缩略图展示组件 -->
  <div class="media-container">
    <div v-for="(item, index) in mediaItems" :key="index" class="media-item">
      <img v-if="isImage(item)" :src="item" alt="image" class="image" @click="showPreview(index)"/>
      <!-- <video-player v-else :options="getVideoOptions(item)" class="video" @click.stop="showPreview(index)"></video-player> -->
      <div style="width:80px;height:80px;" v-else-if="isVideo(item)">
      <video-player :options="getVideoOptions(item)"  @click.stop="showPreview(index)"></video-player>
      </div>
    </div>
    <el-dialog @close="closeBtn" v-model="dialogVisible" title="预览" width="500" custom-class="preview-dialog">
      <div class="carousel-container">
        <el-carousel v-if="showCarousel" height="400px" :autoplay="false" :arrow="mediaItems.length > 1 ? 'always' :'never'" :interval="3000" :loop="true" :initial-index="currentIndex" indicator-position="none">
          <el-carousel-item v-for="(media, idx) in mediaItems" :key="idx">
            <img v-if="isImage(media)" :src="media" class="preview-image" />
            <video-player v-else-if="isVideo(media)" :options="getVideoOptions(media)" autoplay controls class="preview-video"></video-player>
          </el-carousel-item>
        </el-carousel>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, defineProps } from 'vue';
import { ElDialog, ElCarousel, ElCarouselItem } from 'element-plus';
import { VideoPlayer } from '@videojs-player/vue';

const props = defineProps<{
  mediaItems: string[];
}>();

const dialogVisible = ref(false);
const showCarousel = ref(false);
const currentIndex = ref(0);

const isImage = (src: string): boolean => {
  return /\.(jpg|jpeg|png|gif|bmp)$/i.test(src);
};

const isVideo = (src: string): boolean => {
  return /\.(mp4|webm|ogg)$/i.test(src);
};

const getVideoOptions = (src: string) => {
  let videoType = 'video/mp4';
  if (/\.webm$/i.test(src)) {
    videoType = 'video/webm';
  } else if (/\.ogg$/i.test(src)) {
    videoType = 'video/ogg';
  }
  return {
    fluid: true,
    sources: [
      {
        src: src,
        width: 80,
        height: 80,
        type: videoType
      }
    ],
    notSupportedMessage: '此视频暂无法播放，请稍后再试',
    controlBar: false
  };
};
const showPreview = (index: number) => {
  dialogVisible.value = true;
  currentIndex.value = index;
  showCarousel.value = true;
};

const closeBtn = () => {
  showCarousel.value = false;
  dialogVisible.value = false;
};
</script>

<style scoped>
@import 'video.js/dist/video-js.min.css';
.media-container {
  display: flex;
  flex-wrap: wrap;
}

.media-item {
  margin: 5px;
  cursor: pointer; /* 添加鼠标指针样式以提示点击 */
}

.image {
  width: 80px;
  height: 80px;
  object-fit: cover;
}

.video {
  width: 92px;
  height: 80px;
  /* object-fit: cover; */
}

.preview-dialog {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0; /* 移除 dialog 的默认 padding */
}

.carousel-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 20px;
}

.preview-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.preview-video {
  width: 100%;
  height: 100%;
  /* object-fit: contain; */
}

.el-carousel--horizontal {
  width: 100%;
}

.el-dialog__body {
  padding: 0; /* 移除 dialog body 的默认 padding */
}
.video-js {
  width: 100%;
  height: 100% !important;
  padding-top: 0px !important;
}
</style>
