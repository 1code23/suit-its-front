<!-- TitleHeader.vue -->
<template>
  <div class="titleContainer">
    <!-- <div class="markLine"></div> -->
    <div class="titleClass">{{ title }}</div>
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
  margin-bottom: 6px;
}
.titleClass{
  font-size: 18px;
  text-align: left;
  color: #262626;
}
</style>
