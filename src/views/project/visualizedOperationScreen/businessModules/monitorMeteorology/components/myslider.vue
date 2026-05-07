<template>
    <div class="demo">
      <el-slider
        v-model="sliderIndex"
        range
        :min="0"
        :max="rainLevels.length - 1"
        :step="1"
        :format-tooltip="formatTooltip"
        show-stops
        @change="handleChange"
      />
    </div>
  </template>
  
  <script setup>
  import { ref, computed, defineProps, defineEmits } from 'vue';
  
  const props = defineProps({
    // 区间配置参数（必须包含 min/max/name）
    rainLevels: {
      type: Array,
      required: true,
      validator: (value) => {
        return value.every(item => 
          'name' in item && 
          'min' in item && 
          'max' in item
        );
      }
    },
    // 初始选中区间索引（可选）
    initialRange: {
      type: Array,
      default: () => [0, 0]
    }
  });
  
  const emit = defineEmits(['range-change']);
  
  // 滑块绑定值（存储区间索引）
  const sliderIndex = ref(props.initialRange);
  
  // 当滑块值变化时触发事件
  const handleChange = () => {
    // 向父组件传递实际范围数据
    emit('range-change', getActualRange());
  };
  
  // ------------ 核心计算逻辑 ------------
  // 获取实际数值范围（单位：mm）
  const getActualRange = () => {
    return [
      props.rainLevels[sliderIndex.value[0]].min,
      props.rainLevels[sliderIndex.value[1]].max
    ];
  };
  
  // 当前选中范围文本
  const currentRange = computed(() => {
    return [
      getRangeText(sliderIndex.value[0]),
      getRangeText(sliderIndex.value[1])
    ];
  });
  
  // 格式化标记和提示
  const formatTooltip = (index) => {
    const level = props.rainLevels[index];
    return `${level.name} (${formatValue(level.min, level.max)})`;
  };
  
  const marks = computed(() => {
    const marks = {};
    props.rainLevels.forEach((level, index) => {
      marks[index] = {
        label: `${level.name}\n${formatValue(level.min, level.max)}`,
        style: { 
          marginTop: '35px',
          whiteSpace: 'pre'
        }
      };
    });
    return marks;
  });
  
  // ------------ 工具函数 ------------
  const formatValue = (min, max) => {
    if (max === Infinity) return `≥${min}`;
    return max < min + 1 ? `${min}` : `${min}~${max}`;
  };
  
  const getRangeText = (index) => {
    const level = props.rainLevels[index];
    return `${level.name} (${formatValue(level.min, level.max)})`;
  };
  </script>
  
  <style scoped>
  .demo {

  }
  .result {
    margin-top: 30px;
    font-size: 16px;
    color: #2c3e50;
    font-weight: bold;
  }
  
  :deep(.el-slider__marks-text) {
    white-space: pre;
    line-height: 1.4;
    text-align: center;
  }
  </style>