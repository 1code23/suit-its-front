<template>
  <div>
    <div class="disfr ac mt27">
      <span class="labelClass">{{ statusTitle }}</span>
      <el-checkbox-group v-model="checkedStatus">
        <el-checkbox v-for="status in statusOptions" :key="status.value" :label="status.value">{{ status.label }}</el-checkbox>
      </el-checkbox-group>
    </div>
    <div class="disfr ac mb10">
     <span class="labelClass">{{ typeTitle }}</span>
      <el-checkbox-group v-model="checkedTypes">
        <el-checkbox v-for="type in typeOptions" :key="type.value" :label="type.value">{{ type.label }}</el-checkbox>
      </el-checkbox-group>
    </div>
    <div ref="chartRef" :style="{ width: width, height: height }"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import * as echarts from 'echarts';
import { ElCheckboxGroup, ElCheckbox } from 'element-plus';

// 从父组件接收的属性
const props = defineProps({
  statusOptions: Array,
  typeOptions: Array,
  initialData: Array,
  statusTitle: String, // 动态标题
  typeTitle: String,   // 动态标题
  width: {
    type: String,
    default: '100%'
  },
  height: {
    type: String,
    default: '340px'
  }
});

// 向父组件发送事件，请求数据
const emit = defineEmits(['fetchData']);

// 存储复选框选中状态
const checkedStatus = ref([]);
const checkedTypes = ref([]);

// 存储图表数据
const chartData = ref(props.initialData);

// 获取 ECharts 容器的引用
const chartRef = ref(null);

// ECharts 实例
let chartInstance = null;

// 当复选框状态变化时，请求数据
watch([checkedStatus, checkedTypes], ([newStatus, newTypes]) => {
  emit('fetchData', { status: newStatus, types: newTypes });
}, { deep: true });

// 接收父组件传递的数据并更新图表数据
defineExpose({
  updateData(newData) {
    chartData.value = newData;
    updateChart();
  }
});

// 初始化 ECharts 图表
onMounted(() => {
  chartInstance = echarts.init(chartRef.value);
  updateChart();
});

// 更新 ECharts 图表
function updateChart() {
  // 提取所有数据的名称（用于 x 轴）
  const xAxisData = chartData.value[0]?.data.map(item => item.name) || [];
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
        label: {
          show: true
        }
      }
    },
    legend: {
      data: chartData.value.map(item => item.name)
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: [
      {
        type: 'category',
        data: xAxisData
      }
    ],
    yAxis: [
      {
        type: 'value'
      }
    ],
    series: chartData.value.map(item => ({
      name: item.name,
      type: 'bar',
      stack: 'total',
      label: {
        show: true,
        position: 'inside'
      },
      emphasis: {
        // focus: 'series' // 确保鼠标悬浮时不会隐藏其他部分
      },
    //   series: seriesData
      data: item.data.map(subItem => subItem.value),
    }))
  };
//   console.log(option.series,666);
  chartInstance.setOption(option);
}
</script>

<style scoped>
/* 可以根据需要添加样式 */
.labelClass {
  margin: 0px 10px 0px 0;
  color: #595959;
  font-size: 16px;
}
.disfr{
    display: flex;
}
.ac{
    align-items: center;
}
.mt27{
    margin-top: 27px;
}
.mb10{
    margin-bottom: 10px;
}
</style>
