<template>
  <div>
    <!-- 下拉筛选框 -->
    <el-select v-model="selectedVideo" placeholder="请选择视频" @change="handleVideoChange">
      <el-option
        v-for="video in videoList"
        :key="video.id"
        :label="video.name"
        :value="video.url"
      />
    </el-select>

    <!-- 视频播放框 -->
    <div v-if="selectedVideo" class="video-container">
      <video :src="selectedVideo" controls autoplay style="width: 100%; height: 100%;"></video>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { ElSelect, ElOption } from 'element-plus';
const props = defineProps({
  videoList: {
    type: Array,
    default: () => []
  },
  id: {
    type: Number,
    default: 0
  }
});
interface Video {
  id: number;
  name: string;
  url: string;
}

const videoList = ref<any>([]);

const selectedVideo = ref<string>('');

const handleVideoChange = (url: string) => {
  selectedVideo.value = url;
};

const fetchVideoList = async (id: number) => {
  try {
    videoList.value = props.videoList
    if (videoList.value.length > 0) {
      selectedVideo.value =  videoList.value[0].url;
    }
  } catch (error) {
    console.error('获取视频列表失败:', error);
  }
};

// 监听父组件传递的 id 变化
watch(
  () => props.id,
  (newId) => {
    if (newId) {
      fetchVideoList(newId); // 调用接口获取视频列表
    }
  },
  { immediate: true }
);
</script>

<style scoped>
.video-container {
  margin: 30px 0;
  width: 100%;
  height: 400px;
}
</style>
