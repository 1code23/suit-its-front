<template>
  <!-- 视频上一路下一轮切换展示 -->
  <div>
    <div :class="['video-switch-container', direction === 'horizontal' ? 'horizontal' : 'vertical']">
      <div v-for="(videoList, listIndex) in videoLists" :key="listIndex" class="video-section">
        <div class="video-block">
          <div class="video-header">
            <img src="@/assets/img/police/camer.png" alt="Thumbnail" class="video-thumbnail"/>
            <span v-if="videoList[currentIndices[listIndex]]" class="video-title">{{ videoList[currentIndices[listIndex]].title }}</span>
            <span v-if="videoList[currentIndices[listIndex]]" class="video-name">{{ videoList[currentIndices[listIndex]].name }}</span>
          </div>
          <div class="video-player1">
            <video-player
              ref="videoPlayer"
              class="video-js vjs-default-skin"
              :style="{ width: width, height: height }"
              v-if="videoList[currentIndices[listIndex]]"
              :options="videoOptions(videoList[currentIndices[listIndex]], listIndex)"
              :key="currentIndices[listIndex]"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  <div style="display: flex; justify-content: center; align-items: center; margin-bottom: 10px">
    <div class="switch-controls" :style="{ width: '260px', height: '30px' }">
      <div class="switchBox" @click="prevVideo" :disabled="isFirstVideo()">
        <img src="@/assets/img/police/leftChange.png" alt="">前一路
      </div>
      <div class="switchBox" @click="nextVideo" :disabled="isLastVideo()">
        <img src="@/assets/img/police/rightChange.png" alt="">后一路
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits, ref, watch, computed } from 'vue';
import { VideoPlayer } from '@videojs-player/vue';
import { ElMessage, ElMessageBox } from 'element-plus';
const props = defineProps({
  videoLists: {
    type: Array as () => Array<Array<{ title: string; name: string; src: string }>>,
    required: true,
    default: () => [[], []]
  },
  direction: {
    type: String,
    required: false,
    default: 'horizontal',
    validator: (value) => ['horizontal', 'vertical'].includes(value)
  },
  width: {
    type: String,
    required: false,
    default: '300px'
  },
  height: {
    type: String,
    required: false,
    default: '300px'
  }
});

const emit = defineEmits(['update:currentIndex']);

// 初始化每个 videoList 的 currentIndex
const currentIndices = ref(props.videoLists.map(() => 0));

// 监听 props 的 videoLists 变化，确保 currentIndices 与视频列表长度匹配
watch(
  () => props.videoLists,
  (newVideoLists) => {
    currentIndices.value = newVideoLists.map(() => 0);
  },
  { immediate: true, deep: true }
);

// 监听 props 的 currentIndex 变化，更新 local 的 currentIndex
watch(
  () => props.currentIndex,
  (newVal) => {
    currentIndices.value = props.videoLists.map(() => newVal);
  }
);

// 监听 local 的 currentIndex 变化，更新 props 的 currentIndex
watch(currentIndices, (newValues) => {
  emit('update:currentIndex', newValues[0]); // 假设只关心第一个 videoList 的 currentIndex
}, { deep: true });

// function prevVideo() {
//   currentIndices.value = currentIndices.value.map((currentIndex, index) => {
//     if (currentIndex > 0) {
//       return currentIndex - 1;
//     }
//     ElMessage.error('已经是第一路了哦');
//     return currentIndex;
//   });
// }

// function nextVideo() {
//   currentIndices.value = currentIndices.value.map((currentIndex, index) => {
//     if (currentIndex < props.videoLists[index].length - 1) {
//       return currentIndex + 1;
//     }
//    ElMessage.error('已经是最后一路了哦');
//     return currentIndex;
//   });
// }
function nextVideo() {
  let hasChanged = false;
  let hasReachedEnd = false;

  currentIndices.value = currentIndices.value.map((currentIndex, index) => {
    if (currentIndex < props.videoLists[index].length - 1) {
      hasChanged = true;
      return currentIndex + 1;
    } else {
      hasReachedEnd = true;
      return currentIndex;
    }
  });

  if (!hasChanged && hasReachedEnd) {
    ElMessage.error('已经是最后一路了哦');
  }
}

function prevVideo() {
  let hasChanged = false;
  let hasReachedStart = false;

  currentIndices.value = currentIndices.value.map((currentIndex, index) => {
    if (currentIndex > 0) {
      hasChanged = true;
      return currentIndex - 1;
    } else {
      hasReachedStart = true;
      return currentIndex;
    }
  });

  if (!hasChanged && hasReachedStart) {
    ElMessage.error('已经是第一路了哦');
  }
}

function isFirstVideo() {
  return currentIndices.value.every((currentIndex) => currentIndex === 0);
}

function isLastVideo() {
  return currentIndices.value.every((currentIndex, index) => currentIndex === props.videoLists[index].length - 1);
}

// 定义视频选项
function videoOptions(video, listIndex) {
  return {
    autoplay: true,
    controls: true,
    sources: [{
      src: 'https://tech.suitbim.com/stec-platform-doc/img/423d28ee-aa4c-465d-a189-ad02f742c592.mp4',
      type: 'video/mp4'
    }],
    width: props.width, // 设置视频宽度
    height: props.height, // 设置视频高度
    // fluid: true, // false禁用自适应布局
    notSupportedMessage: '此视频无法播放'
  };
}
</script>

<style scoped>
.video-switch-container.horizontal {
  display: flex;
  flex-direction: row;
  gap: 20px;
}

.video-switch-container.vertical {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.video-block {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.video-header {
  display: flex;
  align-items: center;
}

.video-thumbnail {
  width: 27px;
  height: 18px;
  margin-right: 8px;
}

.video-title, .video-name {
  font-size: 15px;
  color: #262626;
  margin-right: 8px;
}

.video-player1 {
  margin-top: 12px;
  width: 100%;
  height: 100%;
}

.switch-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
}

.switchBox {
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

.switchBox img {
  margin-right: 8px;
}
</style>
