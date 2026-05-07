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
  
  // 定义props来接收外部传入的数值和颜色数组
  // const props = defineProps({
  //   values: {
  //     type: Array,
  //     required: true
  //   },
  //   colors: {
  //     type: Array,
  //     required: true
  //   }
  // });
  //分段区间值
  const customValues = ['<=50', '50-200', '200-500', '500-1000', '1000-10000', '>10000'];
  //分段区间颜色
  const customColors = [
    '#9ce8f3',
    '#59c6f7',
    '#51a7f8',
    '#4681ea',
    '#1564ef',
    '#1111c4',
  ];
  // 计算每个颜色段的宽度，考虑间隔后进行调整
  const segmentWidth = ref('');
  function calculateSegmentWidth() {
    const totalSegments =customColors.length;
    // 总宽度减去间隔宽度（间隔数比段数少2）
    const adjustedWidth = `calc((100% - ${(totalSegments)}px) / ${totalSegments})`;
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
    justify-content: space-around;
    font-size:12px;
    padding:0px 10px;
  }
  </style>