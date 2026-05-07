
<template>
  <div class="info-popup">
    <div class="topBox disfr ac jsb">
      <div class="disfr ac"><img src="@/assets/img/police/traffic.png" alt="" class="leftimgbox">{{title}}</div>
      <div><img src="@/assets/img/closebtn.png" alt="" class="closeimg" @click="closeBtn"></div>
    </div>
     <!-- 展示父组件传过来的键和值 -->
    <div v-for="(value, key) in info" :key="key" class="topInfor">
      <div class="disfr ac">
        <div class="w60px"><span v-if="key">{{ key }}:</span></div>
        <div class="disfr jsb ac" style="width: 100%;"><span class="colorBlue">{{ value }}</span> <div v-if="key === '路段类型'" @click="cameraClick" class="Camera disfr ac jc">{{rightBtnText}}</div></div>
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
  </div>
</template>

<script setup lang="ts">
import { ref, computed, defineProps } from 'vue';
const props = defineProps({
  data: {
    type: Array,
    required: true,
    default: () => [{
    topLeftImg: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    value: '200',
    unit: 'm',
    textColor:'#ff0000',
    bottomLeftText: '拥堵长度'
  },]
  },
  info: {
    type: Object,
    default: () => ({
      "路段类型": '连续长坡路段',
      "路段位置": 'K12+200-K15+200',
      "路段长度": '200m'
    })
  },
  title: {
    type: String,
    required: true
  },
  rightBtnText: {
    type: String,
  }
});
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
const emit = defineEmits(['closeBtn','cameraBtn']);
const closeBtn = () => {
  emit('closeBtn');
};
const cameraClick = () => {
  emit('cameraBtn');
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
.jc{
  justify-content: center;
}
.ml28 {
  margin-left: 28px;
}

.colorBlue {
  // color: #1990ff;
}

.w60px {
  width: 60px;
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
  margin: 0 12px 19px;
  max-height: 240px;
  overflow-y: auto;
}
.topInfor{
  margin: 9px 12px;
  font-size: 12px;
  color: #262626;
  .Camera{
    width: 84px;
height: 22px;
background: #4f7aff;
border-radius: 5px;
color: #ffffff;
font-size: 12px;
  }
}
.topBox{
  height: 40px;
background: #4f7aff;
border-radius: 4px 4px 0px 0px;
  color: #ffffff;

.leftimgbox{
  width: 24px;
  height: 24px;
  margin: 5px 10px 0 26px;
  font-size: 16px;
}
.closeimg{
  width: 36px;
  height: 36px;
  color: #ffffff;
  margin-right: 3px;
  margin-top: 5px;
}
}
</style>
