<template>
  <div class="chart-container" :style="containerStyle" ref="containerRef">
    <div class="title">{{ title }}</div>
    <div class="chart-area" :style="chartStyle" ref="chartRef"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted } from 'vue';
import * as echarts from 'echarts';

// 父组件传入的属性
const props = defineProps({
  title: String, // 大标题
  containerStyle: Object, // 容器宽高样式
  chartStyle: Object, // 图表宽高样式
  chartXData: Array, // 面积图数据
  chartYData: Array, // 面积图数据
  legendNames: Array, // 图例名称数组
});

// 定义组件自身状态
const chartRef = ref(null);
const containerRef = ref(null);
let chartInstance = null;

// 初始化ECharts实例
onMounted(() => {
  chartInstance = echarts.init(chartRef.value);
  if(props.chartYData){
    renderChart();
    // 监听窗口大小变化
    window.addEventListener('resize', resizeChart);
  }
});

// 监听chartData变化以重新渲染图表
watch(
  () => props.chartYData,
  () => {
    renderChart();
    window.addEventListener('resize', resizeChart);
  },
  {
    deep: true,
  }
);

// 渲染图表
const renderChart = () => {
  if (chartInstance) {
    const option = {
      tooltip: {
        trigger: 'axis',
        // axisPointer: {
        //   type: 'shadow',
        // },
        formatter: function (params) {
          let tooltip = '';
          params.forEach((param) => {
            tooltip += `${param.name}<br/>`;
            tooltip += `${param.seriesName}：${param.value}<br/>`;
          });
          return tooltip;
        },
      },
      legend: {
        data: props.legendNames,
        bottom: '1%', // 将图例位置设置为底部
        left: 'center', // 图例居中对齐
      },
        grid: {
        left: '0%', // 左边距为0
        right: '0%', // 右边距为0
        top: '5%', // 上边距为20%
        bottom: '5%', // 下边距为10%
        containLabel: true, // 确保标签包含在网格内
      },
      xAxis: {
        type: 'category',
        data: props.chartXData,
        axisLabel: {
          interval: 0, // 强制显示所有标签
          rotate: 45, // 斜着显示标签
          margin: 10,
        },
      },
      yAxis: {
        type: 'value',
      },
      series: props.chartYData.map((data, index) => ({
        name: props.legendNames ? props.legendNames[index] : `面积图${index + 1}`,
        type: 'line', // 使用line类型来创建面积图
        data: data,
        smooth: true, // 使线条平滑
        // areaStyle: {}, // 添加areaStyle属性以显示面积
      })),
    };
    chartInstance.setOption(option);
    chartInstance.resize(); // 初始化时也调用resize确保图表大小正确
  }
};

// 调整图表大小
const resizeChart = () => {
  if (chartInstance) {
    chartInstance.resize();
  }
};

// 组件卸载时移除窗口大小监听事件
onUnmounted(() => {
  window.removeEventListener('resize', resizeChart);
});
</script>

<style scoped>
.chart-container {
  display: flex;
  flex-direction: column;
  background: #fff;
}

.title {
  font-weight: bold;
  margin-bottom: 10px;
  text-align: left;
  color: #4f7aff;
  font-size: 16px;
}

.chart-area {
  flex: 1;
}
</style>
