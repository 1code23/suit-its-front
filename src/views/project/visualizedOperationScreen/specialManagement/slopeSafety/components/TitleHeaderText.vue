<!-- TitleHeader.vue -->
<template>
  <!-- <div class="titleContainer">
    <div class="markLine"></div>
    <div class="titleClass">{{ title }}</div>
  </div> -->
  <div class="topBox">
    <div class="textClass">{{ title }}</div>
    <div class="hrClass"></div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  }
})
</script>

<style scoped lang="scss">
.titleContainer {
  display: flex;
  align-items: flex-end; // 标记线与标题底部对齐
}

.markLine {
  width: 0;
  height: 10px;
  border-left: 3px solid #4f7aff; // 使用 border-left 来实现标记线
  margin-right: 8px; // 标记线与标题之间的间距
  margin-bottom: 18px;
}
.titleClass{
  font-size: 18px;
  text-align: left;
  color: #262626;
}
.hrClass{
  width: 100%;
  height: 0px;
  border: 1px solid #bfbfbf;
}
.textClass{
  color: #4f7aff;
  font-size: 16px;
  border-bottom: 4px solid #4f7aff;
  padding-bottom: 3px;
  margin-left: 15px;
  width: 64px;
  text-align: center;
  margin-bottom: 1px;
}
</style>
