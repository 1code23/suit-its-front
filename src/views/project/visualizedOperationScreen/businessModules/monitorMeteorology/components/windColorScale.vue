<template>
    <div class="color-scale-container">
      <div class="color-segments">
        <div
          v-for="(color, index) in customColors"
          :key="index"
          :style="{ width: segmentWidth, background: color }"
        ></div>
      </div>
      <!-- :style="{padding:`0px ${segmentWidth}px` }" -->
      <div class="values" >
        <span class="value-span" v-for="(value, index) in customValues" :key="index">{{ value }}</span>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  //分段区间值
  const customValues = ['0级','6级','12级'];
  //分段区间颜色
  const customColors = [
    '#b44ee8',
    '#8f5eeb',
    '#555ae4',
    '#4681ea',
    'cyan',
    '#6ef5e7',
    '#81f77e',
    '#cef72a',
    '#c9d926',
    '#ffe203',
    '#ffc970',
    '#ff8e42',
     '#ff5050'
  ];
  // 计算每个颜色段的宽度，考虑间隔后进行调整
  const segmentWidth = ref('');
  function calculateSegmentWidth() {
    const totalSegments =customColors.length;
    // 总宽度减去间隔宽度（间隔数比段数少2）
    const adjustedWidth = `calc((100% - ${(totalSegments - 2)}px) / ${totalSegments})`;
    segmentWidth.value = adjustedWidth;
  }
  
  // 在组件创建时调用计算宽度的函数
  calculateSegmentWidth();
  </script>
  
  <style scoped lang="scss">
  .color-scale-container {
    width: 100%;
    margin: 0px auto;
    text-align: center;
  }
  
  .color-segments {
    display: flex;
    height: 10px;
  }
  
  .color-segments div {
    flex: 1;
    margin-right: 2px; /* 添加右侧间隔 */
    background-clip: padding-box; /* 确保背景不延伸到间隔区域 */
  }
  
  .color-segments div:last-child {
    margin-right: 0; /* 最后一个颜色段去掉右侧间隔 */
  }
  
  .values {
    margin-top: 10px;
    display: flex;
    justify-content: space-between;
    font-size:12px;
    padding:0px 10px;
  }
  </style>