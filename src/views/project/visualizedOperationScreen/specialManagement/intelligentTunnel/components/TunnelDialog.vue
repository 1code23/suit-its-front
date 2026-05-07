<template>
  <div class="dialog-info-box">
    <!-- 展示父组件传过来的键和值 -->
    <div v-for="(value, key) in dialogInfo.infoData" :key="key" style="margin-bottom: 8px;">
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
  </div>
</template>
<script setup lang="ts">
import useStore from '@/store';
import moment from 'moment';
const { app } = useStore();
const props = defineProps({
  dialogInfo: {
    type: Object,
    default: () => {}
  },
  dialogStyle: {
    type: Object,
    default: () => {}
  }
})
// 将data数组每两个元素分成一组
const chunkedData = computed(() => {
  console.log(props.dialogInfo.chunkedData,props.dialogInfo,'参数参数');
  return props.dialogInfo.chunkedData.reduce((result, item, index) => {
    const chunkIndex = Math.floor(index / 2);
    if (!result[chunkIndex]) {
      result[chunkIndex] = [];
    }
    result[chunkIndex].push(item);
    return result;
  }, []);
});
watch(props.dialogInfo, (newVal) => {
},{deep: true, immediate:true});

</script>
<style lang="scss" scoped>
.dialog-info-box {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding: 6px 26px 0;
  color: #262626;
}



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
  color: #1990ff;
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
