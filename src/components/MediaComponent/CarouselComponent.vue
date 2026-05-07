<template>
  <div class="carousel-container" :class="{'single-carousel': carousels.length === 1}">
    <div v-for="(carousel, index) in carousels" :key="index" :style="{width: carouselWidth }">
      <el-carousel :interval="4000" :height="carouselHeight" :loop="always" :initial-index="currentIndex" indicator-position="none" :arrow="carousels[index].items.length > 1 ? 'always' : 'never' " :autoplay="false">
        <el-carousel-item v-for="(item, idx) in carousel.items" :key="idx">
          <div class="carousel-item" :class="{'image-item': item.type === 'image', 'video-item': item.type === 'video'}">
            <img v-if="item.type === 'image'" :src="item.src" alt="carousel image" />
            <VideoPlayer v-else-if="item.type === 'video'" :options="videoOptions(item)" />
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';
import { VideoPlayer } from '@videojs-player/vue';

const props = defineProps({
  carousels: {
    type: Array,
    required: true,
    default: () => [],
  },
  carouselHeight: {
    type: String,
    default: '300px',
  },
  carouselWidth: {
    type: String,
    default: '98%',
  },
});

const videoOptions = (item) => {
  return {
    autoplay: false,
    controls: true,
    sources: [{
      src: item.src,
      type: 'video/mp4'
    }],
    width: '100%',
    height: '100%',
    fluid: true,
    playbackRates: [0.5, 1, 1.5, 2],
    poster: '',  // 如果你有视频的封面图片，可以在这里设置
  };
};
</script>

<style scoped>
.carousel-container {
  display: flex;
  justify-content: space-around;
  padding: 20px;
  width: 100%;
}

.single-carousel {
  justify-content: center;
}

.carousel-item {
  width: 100%;
  height: 100%;
}

.image-item img {
  width: 100%;
  height: 100%;
  /* object-fit: cover; */
  border-radius: 4px;
}

.video-item {
  width: 100%;
  height: 100%;
}

.video-js {
  border-radius: 4px;
  overflow: hidden;
}

.el-carousel--horizontal {
  width: 100%;
}

.el-dialog__body {
  padding: 0;
  width: 100%;
}

:deep .el-carousel__arrow {
  background: #262626;
}
.video-js{
  height: 100% !important;
}
.v-video-player{
  padding-top: 0 !important;
}
</style>
