<template>
  <el-dialog v-model="isVisible" :show-close="false" width="50%" :draggable="false">
    <template #header="{ close, titleId }">
      <div class="disfr jsb">
        <div :id="titleId" class="disfr ac titleBox"><el-tooltip
        class="box-item"
        effect="dark"
        :content="title"
        placement="top-start"
      ><div class="title-text">{{ title }}</div> </el-tooltip></div>
        <div class="disfr ac">
          <div class="mr10 rightBtn" @click="rightBtnClick">{{ rightBtnText }}</div>
          <el-icon @click="close"><Close /></el-icon>
        </div>
      </div>
    </template>
    <!-- 展示父组件传过来的键和值 -->
    <div v-for="(value, key) in info" :key="key" style="margin-bottom: 8px;">
      <div class="disfr ac">
        <div class="w80px"><span v-if="key">{{ key }}:</span></div>
        <span class="colorBlue">{{ value }}</span>
      </div>
    </div>
    <!-- 循环展示item -->
     <div class="itembox">
      <div v-for="(itemPair, index) in chunkedData" :key="index" class="item-pair">
        <div class="item" v-for="(item, itemIndex) in itemPair" :key="itemIndex">
          <div class="item-top" style="background: #deebfe; border-radius: 7px; display: flex; justify-content: center; align-items: flex-start;padding: 7px; 0">
            <span class="value">{{ item.bottomLeftText }}</span>
            <el-tooltip :content="item.bottomLeftText" placement="top">
              <el-icon color="#4f7aff"><QuestionFilled /></el-icon>
            </el-tooltip>
          </div>
          <div class="item-bottom" style="background: #f3f8ff; border-radius: 7px; display: flex; justify-content: center; align-items: flex-end;padding: 15px; 0">
            <div class="bottom-left" style="display: flex; align-items: center;">
              <img :src="item.topLeftImg" alt="Top Left Image" class="top-left-img" />
              <span class="bottom-left-text" :style="{ color: item.textColor }">{{ item.value }}</span>
            </div>
            <div style="color: #262626; font-size: 12px;padding-bottom: 7px;">
              <!-- 这里可以放置右侧的文字内容 -->
              <span>{{ item.unit }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </el-dialog>
</template>

<script setup>
import { ref, computed, defineProps } from 'vue';
const props = defineProps({
  data: {
    type: Array,
    required: true
  },
  info: {
    type: Object,
  },
  title: {
    type: String,
    required: true
  },
  rightBtnText: {
    type: String,
  },
  // position: {
  //   type: Object,
  //   default: () => ({
  //     top: '42vh',
  //     left: '20px'
  //   })
  // }
});
// 计算弹窗样式
//const dialogStyle = computed(() => {
//   return {
//     position: 'fixed',
//     margin: '0',
//     top: props.position.top || '42vh',
//     left: props.position.left || '20px',
//     transform: 'none'  // 覆盖 el-dialog 的默认 transform
//   };
// });
const isVisible = ref(false);

// 将data数组每两个元素分成一组
const chunkedData = computed(() => {
  return props.data.reduce((result, item, index) => {
    const chunkIndex = Math.floor(index / 2);
    if (!result[chunkIndex]) {
      result[chunkIndex] = [];
    }
    result[chunkIndex].push(item);
    return result;
  }, []);
});
console.log(props.data,'props.data');
console.log(props.info,'props.info');
function close() {
  isVisible.value = false;
}

const rightBtnClick = () => {
  console.log(2222);
};

defineExpose({
  show: () => {
    isVisible.value = true;
  },
  hide: () => {
    isVisible.value = false;
  }
});
</script>

<style scoped lang="scss">
.item-pair {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.item {
  background: linear-gradient(114deg, #f2f7ff 8%, #e0ecfc 91%);
  border-radius: 6px;
  box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
  color: #262626;
  font-size: 12px;
  // padding: 10px;
  width: 201px;
  // flex: 1;
  margin-right: 8px;
  &:last-child {
    margin-right: 0;
  }
}

.item-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.item-top-left {
  display: flex;
  align-items: center;
  justify-content: center;
}

.top-left-img {
  width: 40px;
  height: 40px;
  margin-right: 8px;
}

.item-top-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.value {
  color: #262626;font-size: 14px;font-weight: 700;
  margin-right: 4px;
}

.unit {
  color: #262626;
}

.tooltip-container {
  display: flex;
  align-items: center;
  margin-top: 4px;
}

.bottom-left-text {
  margin-right: 10px;
  margin-left: 20px; font-weight: 700; font-size: 24px; color: #ff0000;
}

.flagBtn {
  background: #15af15;
  border-radius: 5px;
  color: #ffffff;
  font-size: 12px;
  padding: 2px 8px;
  margin-right: 8px;
}

.disfr {
  display: flex;
}

.ac {
  align-items: center;
}

.jsb {
  justify-content: space-between;
}

.ml28 {
  margin-left: 28px;
}

.colorBlue {
  // color: #1990ff;
}

.w80px {
  width: 80px;
}
.titleBox{
 max-width: 270px;
  overflow: hidden !important;
  .title-text {
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
    width: 100% !important;
    display: block !important;
  }
}
.rightBtn {
  background: #1e6ace;
  border-radius: 5px;
  color: #fff;
  padding: 5px 12px;
  font-size: 12px;
}

.mr10 {
  margin-right: 10px;
}
.itembox{
    margin: 30px 0;
}
</style>
