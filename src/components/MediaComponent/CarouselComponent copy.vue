<template>
  <div class="carousel-container" :class="{'single-carousel': carousels.length === 1}">
    <div v-for="(carousel, index) in carousels" :key="index" :style="{width: carousels.length > 1 ? '48%' : '98%' }">
      <el-carousel :interval="4000" height="300px" :loop="always" :initial-index = "currentIndex" indicator-position="none" :arrow="carousels[index].items.length > 1 ? 'always' :'never' " :autoplay="false">
      <el-carousel-item v-for="(item, idx) in carousel.items" :key="idx">
        <div class="carousel-item" :class="{'image-item': item.type === 'image', 'video-item': item.type === 'video'}">
          <img v-if="item.type === 'image'" :src="item.src" alt="carousel image" />
          <video v-else-if="item.type === 'video'" :src="item.src" autoplay controls></video>
        </div>
      </el-carousel-item>
    </el-carousel>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

defineProps({
  carousels: {
    type: Array,
    required: true,
    default: () => [],
  },
});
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
  object-fit: cover;
  border-radius: 4px;
}

.video-item video {
  width: 100%;
  height: 100%;
  border-radius: 4px;
}

.el-carousel__item {
  border-radius: 4px;
  overflow: hidden;
}
.el-carousel--horizontal{
    width: 100%;
}
.el-dialog__body{
    padding: 0;
    width: 100%;
}
:deep .el-carousel__arrow{
  background: #262626;
}
</style>
