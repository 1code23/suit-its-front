<template>
<div>
  <TitleHeader :title="title" />
  <div class="block-container">
    <div v-for="(item, index) in topData" :key="index" class="item-block" :style="{ backgroundColor: item.backgroundColor }">
<!--      <img :src="item.image" alt="Image" class="item-image" />-->
      <div class="item-content">
        <div class="item-title">{{ item.title }}</div>
        <div class="additional-info" :style="{ color: item.textColor }">
          {{ item.additionalInfo }}
        </div>
      </div>
    </div>
  </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElTooltip, ElIcon } from 'element-plus';
import { QuestionFilled } from '@element-plus/icons-vue';
import TitleHeader from './TitleHeader.vue';

// 定义数据类型
interface TopDataItem {
  image: string;
  title: string;
  info: string;
  info2?: string;
  info3?: string;
  backgroundColor: string; // 新增背景颜色属性
  additionalInfo: string; // 新增附加信息属性
}
// 定义 props
const props = defineProps<{
  topData: TopDataItem[];
  title: string;
}>();

</script>

<style scoped lang="scss">
.block-container {
  display: flex;
  flex-wrap: wrap; // 新增换行属性
  justify-content: space-around;
}

.item-block {
  width: 165px; // 修改宽度
  height: 100px; // 修改高度
  border-radius: 7px;
  display: flex;
  align-items: center;
  padding: 10px;
  // margin: 10px;
  box-sizing: border-box;
}

.item-content {
  display: flex;
  flex-direction: column; // 修改为列方向
  justify-content: center; // 使内容上下分散排列
  align-items: center;
  height: 100%; // 使内容高度占满item-block
  margin-left: 33px; // 距离img的间距
}

.item-image {
  width: 55px; // 修改宽度
  height: 55px; // 修改高度
}

.item-title {
  font-size: 16px;
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  font-weight: 400;
  text-align: left;
  color: #595959;
}

.additional-info {
  font-size: 14px;
  font-weight: 400;
  margin-top: 12px; // 文字下方的间距
}
</style>
