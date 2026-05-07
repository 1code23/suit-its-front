<template>
  <div :id="id" :class="className" :style="{ height, width }" />
</template>

<script lang="ts">
export default {
  name: 'Echarts'
};
</script>

<script lang='ts' setup>
import { onMounted, onBeforeUnmount, defineProps, watch } from 'vue';
import * as echarts from 'echarts';

let myChart = (echarts as any).ECharts;
const props = defineProps({
  id: {
    type: String,
    default: 'chart',
    required: true
  },
  className: {
    type: String,
    default: ''
  },
  width: {
    type: String,
    default: '100%'
  },
  height: {
    type: String,
    default: '200px'
  },
  loading: {
    type: Boolean,
    default: true
  },
  fullOptions: {
    type: Object,
    default: () => ({}),
    required: true
  },
  highRiskValue: {
    type: Number,
    default: 60
  }
});

const resizeHandler = () => {
  myChart.resize();
};

const debounce = (fun, delay) => {
  let timer = null;
  return function () {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      fun();
    }, delay) as any;
  };
};

const cancalDebounce = debounce(resizeHandler, 50);

// 添加高风险标记线配置
const addHighRiskLine = (options, highRiskValue) => {
  const newOptions = { ...options };
  if (!newOptions.yAxis) {
    newOptions.yAxis = [{}];
  }
  const yAxisConfig = { ...newOptions.yAxis[0] };

  // 确保 yAxis 的 min 和 max 不会限制标记线的显示
  if (!yAxisConfig.min || highRiskValue < yAxisConfig.min) {
    yAxisConfig.min = highRiskValue - 1;
  }
  if (!yAxisConfig.max || highRiskValue > yAxisConfig.max) {
    yAxisConfig.max = highRiskValue + 1;
  }

  yAxisConfig.markLine = yAxisConfig.markLine || {};
  yAxisConfig.markLine.data = yAxisConfig.markLine.data || [];
  yAxisConfig.markLine.data.push({
    yAxis: highRiskValue,
    lineStyle: {
      color: 'red',
      type: 'dashed'
    },
    label: {
      show: true,
      position: 'end',
      formatter: `高风险: ${highRiskValue}`
    }
  });
  newOptions.yAxis[0] = yAxisConfig;
  return newOptions;
};

onMounted(() => {
  myChart = echarts.init(document.getElementById(props.id), {
    renderer: 'svg'
  });
  myChart.showLoading({
    text: '',
    color: '#409eff',
    textColor: '#000',
    maskColor: 'rgba(255, 255, 255, .95)',
    zlevel: 0,
    lineWidth: 2
  });
  if (!props.loading) {
    myChart.hideLoading();
    const optionsWithHighRiskLine = addHighRiskLine(props.fullOptions.options, props.highRiskValue);
    // console.log('最终的 echarts 配置:', optionsWithHighRiskLine); // 打印配置用于调试
    myChart.setOption(optionsWithHighRiskLine, true);
  }
  window.addEventListener('resize', cancalDebounce);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', cancalDebounce);
  myChart.dispose();
});

watch(
  () => [props.fullOptions.options, props.loading, props.highRiskValue],
  () => {
    if (!props.loading) {
      myChart.hideLoading();
      const optionsWithHighRiskLine = addHighRiskLine(props.fullOptions.options, props.highRiskValue);
      // console.log('更新后的 echarts 配置:', optionsWithHighRiskLine); // 打印配置用于调试
      myChart.setOption(optionsWithHighRiskLine, true);
    }
  },
  { deep: true }
);
</script>