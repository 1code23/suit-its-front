<template>
  <div class="chart-container" :style="containerStyle">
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
  chartXData: Array, // 柱状图X轴数据
  chartYData: Array, // 柱状图Y轴数据
  legendNames: Array, // 图例名称数组
});
// 定义组件自身状态
const chartRef = ref(null);
let chartInstance = null;

// 初始化ECharts实例
onMounted(() => {
  chartInstance = echarts.init(chartRef.value);
  if(props.chartXData.length > 0) {
    renderChart();
    // 监听窗口大小变化
    window.addEventListener('resize', handleResize);
  }
});

// 移除监听器，避免内存泄漏
onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});

// 处理窗口大小变化
const handleResize = () => {
  if (chartInstance) {
    chartInstance.resize();
  }
};

// 监听chartData变化以重新渲染图表
watch(
  () => props.chartXData,
  () => {
    renderChart();
    // 监听窗口大小变化
    window.addEventListener('resize', handleResize);
  },
  {deep: true}
);

// 渲染图表
const renderChart = () => {
  if (chartInstance) {
    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
        formatter: function (params) {
          let tooltip = '';
          params.forEach((param) => {
            tooltip += `${param.name}<br/>`;
            tooltip += `${param.seriesName}：${param.value} Kw.h<br/>`;
          });
          return tooltip;
        },
      },
      legend: {
        data: props.legendNames,
        bottom: '1%', // 将图例位置设置为底部
        left: 'center', // 图例居中对齐
        // top: '10%',
        // right: '10%',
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
        name: "能耗 Kw.h",
        nameLocation: "end",
        nameGap: 15
      },
       grid: {
        left: '0%', // 左边距为0
        right: '0%', // 右边距为0
        top: '5%', // 上边距为20%
        bottom: '5%', // 下边距为10%
        containLabel: true, // 确保标签包含在网格内
      },
      series: props.chartYData.map((data, index) => ({
        name: props.legendNames ? props.legendNames[index] : `柱状图${index + 1}`,
        type: 'bar', // 使用bar类型
        data: data,
        itemStyle: {
          borderRadius: [7, 7, 0, 0], // 设置柱子的圆角
          color: new echarts.graphic.LinearGradient(
            0, 0, 0, 1, // 渐变方向为从上到下
            [
              { offset: 0, color: '#409eff' }, // 顶部颜色
              { offset: 1, color: '#e5e9f2' }, // 底部颜色
            ]
          ),
        },
      })),
    };
    chartInstance.setOption(option);
  }
};
</script>

<style scoped>
.chart-container {
  display: flex;
  flex-direction: column;
  /* padding: 20px; */
  background: #fff;
  /* border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); */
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
