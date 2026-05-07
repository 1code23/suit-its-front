<template>
    <div ref="chart" :style="{ width: width, height: height }"></div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue';
import * as echarts from 'echarts';

const props = defineProps({
  width: {
    type: String,
    default: '100%'
  },
  height: {
    type: String,
    default: '400px'
  },
  chartData: {
    type: Array,
    required: true
  },
  markLineName: {
    type: String,
    required: false
  },
  realTimeLineName: {
    type: String,
    required: false,
    default: '实际拥堵值'
  },
  predictionLineName: {
    type: String,
    required: false,
    default: '预计拥堵值'
  }
});

const chart = ref(null);
let chartInstance = null;

const initChart = async () => {
  await nextTick();
  if (chart.value) {
    chartInstance = echarts.init(chart.value);
    setOptions();
    chartInstance.resize();
  }
};

const setOptions = () => {
  // 找到markLineName对应的索引
  const markLineIndex = props.chartData.findIndex(item => item.name === props.markLineName);
  
  // 验证markLineIndex有效性
  if (markLineIndex === -1 || markLineIndex >= props.chartData.length) {
    console.error('标记线索引无效:', markLineIndex);
    return;
  }
  
  // 分割数据
  const realData = props.chartData.slice(0, markLineIndex + 1).map(item => item.value);
  const predictData = Array(markLineIndex).fill(null).concat(
    props.chartData.slice(markLineIndex).map(item => item.value)
  );
  
  const options = {
    xAxis: {
      type: 'category',
      data: props.chartData.map(item => item.name),
    },
    yAxis: {
      type: 'value'
    },
    grid: {
      top: '30px',
      left: '40px',
      right: '10px',
      bottom: '50px'
    },
    legend: { // 添加图例配置
      bottom: '0', // 将图例放置在图表底部
      left: 'center', // 图例水平居中
       itemWidth: 20, // 设置图例项宽度
      itemHeight: 0, // 设置图例项高度为2px，使其看起来像条线
       textStyle: {
        rich: {
          line2: {
            color: 'red',
            width: 10,
            height: 2,
            padding: [0, 0]
          }
        }
       }
    },
    toolbox: {
      show: true,
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'line'
      },
      formatter: function(params) {
        if (!params || params.length === 0) return '';
        const isBeforeMarkLine = params[0].dataIndex < markLineIndex;
        let tipContent = `<div style="font-size:12px;font-weight:bold">${params[0].axisValue}</div>`;
        if (isBeforeMarkLine) {
          const realData = params.find(p => p.seriesName === props.realTimeLineName);
          if (realData && realData.data !== null) {
            tipContent += `<div style="margin-top:5px;color:#4472c4"><span style="display:inline-block;width:8px;height:8px;background:#4472c4;border-radius:2px;margin-right:5px"></span>${props.realTimeLineName}：${realData.data}</div>`;
          }
        } else {
          const predictData = params.find(p => p.seriesName === props.predictionLineName);
          if (predictData && predictData.data !== null) {
            tipContent += `<div style="margin-top:5px;color:#6389ce"><span style="display:inline-block;width:8px;height:8px;background:#6389ce;border-radius:2px;margin-right:5px"></span>${props.predictionLineName}：${predictData.data}</div>`;
          }
        }
        return tipContent;
      }
    },
    series: [
      {
        name: props.realTimeLineName,//'实际拥堵值'
        data: realData,
        type: 'line',
        lineStyle: {
          color: '#4472c4',// 设置标记线样式为实线
          width: 2,
          type: 'solid'
        },
        // showSymbol: false // 隐藏拐点符号
      },
      {
        name: props.predictionLineName,//'预计拥堵值'
        data: predictData,
        type: 'line',
        lineStyle: {
          color: '#6389ce',// 设置不同的颜色以便区分
          width: 2,
          type: 'dashed'// 设置标记线样式为虚线
        },
        showSymbol: false,// 隐藏拐点符号
        markLine: {
          symbol: ['none', 'none'], // 不显示两端符号
          label: {
            show: true,
        position: 'end', // 设置标记线标签的位置
        formatter: () => '事件发生' // 显示标记线名称
          },
          lineStyle: {
            color: '#000', // 黑色标记线，更醒目
            width: 2, // 线宽
            type: 'solid' // 设置标记线样式为实线
          },
          data: [
           {
          name: '事件发生',
          xAxis: markLineIndex
        }
          ],
          z: 20, // 提高层级，避免被遮挡
          silent: false // 允许交互
        }
      },
    ],
  };
  
  chartInstance.setOption(options);
};

onMounted(() => {
  initChart();
  window.addEventListener('resize', resizeChart);
});

const resizeChart = () => {
  if (chartInstance) {
    chartInstance.resize();
  }
};

watch(() => props.chartData, () => {
  if (chartInstance) {
    setOptions();
    chartInstance.resize();
  }
});

watch([() => props.width, () => props.height], () => {
  if (chartInstance) {
    chartInstance.resize();
  }
});
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
}
</style>