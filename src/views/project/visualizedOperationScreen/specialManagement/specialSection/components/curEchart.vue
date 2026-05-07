<template>
  <div class="chart-container" :style="containerStyle">
    <span class="title">{{ title }}</span>
    <div class="hrClass"></div>
    <div class="content">
      <div class="left-content">
        <span
          v-for="(item, index) in radioOptions"
          :key="item.value"
          :class="['radio-option', { 'selected': selectedRadio == item.value }]"
          @click="handleRadioChange(item)"
        >
          {{ item.label }}
        </span>
      </div>
      <div class="right-content" v-if="showSelect">
        <span style="margin-right: 5px">{{selectLabel}}：</span>
        <el-select v-model="selectedSelect" @change="handleSelectChange" placeholder="请选择">
          <el-option
            v-for="(option, index) in selectOptions"
            :key="index"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
      </div>
    </div>
    <div class="chart-area" :style="chartStyle" ref="chartRef"></div>
  </div>
</template>

<script setup>
import { ref, onMounted,onBeforeUnmount, watch } from 'vue';
import * as echarts from 'echarts';

// 父组件传入的属性
const props = defineProps({
  title: String, // 大标题
  radioOptions: Array, // 横向文字单选选项
  selectOptions: Array, // 下拉单选选项
  selectLabel: String, // 下拉单选label
  containerStyle: Object, // 容器宽高样式
  chartStyle: Object, // 图表宽高样式
  chartData: Array, // 面积图数据
  legendNames: Array, // 图例名称数组
  showSelect: Boolean, // 是否显示下拉单选
  checkedRadio: {
    type: [String, Number],
    default: '',
  },//下拉框选中的默认值
});

// 定义组件自身状态
const selectedRadio = ref(props.radioOptions.length > 0 ? props.radioOptions[0].value : '');
const selectedSelect = ref('');
const chartRef = ref(null);
let chartInstance = null;
watch(
  () => props.checkedRadio,
  (newVal) => {
    selectedSelect.value = newVal;
  }
);
// 初始化ECharts实例
onMounted(() => {
  chartInstance = echarts.init(chartRef.value);
  renderChart();
   window.addEventListener('resize', handleResize);
});
// 移除窗口大小变化的监听器
onBeforeUnmount(() => {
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
  () => props.chartData,
  () => {
    renderChart();
  }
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
            tooltip += `${param.seriesName}: ${param.value}<br/>`;
          });
          return tooltip;
        },
      },
      legend: {
        data: props.legendNames || props.chartData.map((_, index) => `面积${index + 1}`),
        top: '5%',
        // right: '10%',
        left: 'center', // 水平居中
      },
       grid: {
        left: '2%', // 左边距为0
        right: '0%', // 右边距为0
        top: '20%', // 上边距为20%
        bottom: '5%', // 下边距为10%
        containLabel: true, // 确保标签包含在网格内
      },
      xAxis: {
        type: 'category',
        data: Array.from({ length: 24 }, (_, i) => `${i}:00`),
        axisLabel: {
          interval: 0, // 强制显示所有标签
          rotate: 45, // 斜着显示标签
          margin: 10,
        },
      },
      yAxis: {
        type: 'value',
      },
      series: props.chartData.map((data, index) => ({
        name: props.legendNames ? props.legendNames[index] : `面积${index + 1}`,
        type: 'line', // 使用line类型
        data: data,
        areaStyle: {}, // 添加areaStyle来实现面积图效果
      })),
    };
    chartInstance.setOption(option);
  }
};

// 处理横向文字单选变化
const handleRadioChange = (val) => {
  selectedRadio.value = val.value;
  emit('update:selectedRadio', val.value);
  fetchData();
};

// 处理下拉单选变化
const handleSelectChange = (value) => {
  selectedSelect.value = value;
  emit('update:selectedSelect', value);
  fetchData();
};

// 定义组件事件
const emit = defineEmits(['update:selectedRadio', 'update:selectedSelect', 'fetchData']);

// 发送请求获取面积图数据，这里仅触发事件，具体请求逻辑需要父组件实现
const fetchData = () => {
  emit('fetchData', {
    radio: selectedRadio.value,
    select: selectedSelect.value,
  });
};
</script>

<style scoped lang='scss'>
.chart-container {
  display: flex;
  flex-direction: column;
  padding: 20px 0;
  /* background-color: #f0f2f5; */
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  width: 100%; /* 确保宽度铺满 */
  height: 100%; /* 确保高度铺满 */
}

.title {
  font-weight: bold;
  // margin-bottom: 10px;
  text-align: center;
  color: #4f7aff;
  font-size: 16px;
  padding-bottom: 8px;
  margin-left: 20px;
  display: inline-block;
  width: 100px;
  border-bottom: 5px solid #4f7aff;
}
.hrClass{
  width: 100%;
  margin-bottom: 10px;
  height: 0px;
  border: 1px solid #bfbfbf !important;
}
.content {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  padding:0 20px;
  flex-wrap: wrap; 
}

.left-content {
  display: flex;
  gap: 10px;
  flex-wrap: wrap; 
  margin-bottom: 10px;
}

.radio-option {
  cursor: pointer;
  padding-bottom: 2px;
  position: relative;
  color: #262626;
  font-size: 12px;
}
.radio-option.selected::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 2px;
  background-color: #409eff;
  top: 20px;
}
.selected{
  color: #409eff;
}
.right-content {
  display: flex;
  align-items: center;
  color: #262626;
  font-size: 12px;
  margin-bottom: 10px;
}

.right-content .el-select {
  width: 200px;
}
.chart-area{
  padding: 0 20px;
}
</style>
