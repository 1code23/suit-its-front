<template>
  <div>
    <div class="disfr jsb ac mb20">
      <div style="width: 200px">
        <el-date-picker
      v-model="dateTimeRange"
      type="datetimerange"
      range-separator="To"
      start-placeholder="Start date"
      end-placeholder="End date"
      :clearable='false'
    />
      </div>
      <el-button type="primary" @click="handleQuery">查询</el-button>
    </div>
    <div>
      <!-- 单选框组 -->
      <el-radio-group v-model="selectedOption" @change="selectChange">
        <el-radio-button
          v-for="option in radioOptions"
          :key="option.id"
          :label="option.id"
          >{{ option.name }}</el-radio-button
        >
      </el-radio-group>
    </div>
    <div>
      <LineChart :options="chartOptions" width="600px" height="400px" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted,getCurrentInstance, } from 'vue';
import { api } from '@/api/api';
const { proxy }: any = getCurrentInstance();
const nowZero = new Date().setHours(0, 0, 0);
const nowLast = new Date().setHours(23, 59, 59);
import moment from 'moment';
import LineChart from '@/views/project/components/LineChartEchart/index.vue'; // 引入折线图组件
// 定义 props
const props = defineProps({
  radioOptions: {
    type: Array,
    required: true
  }
});

// 定义响应式变量
const dateTimeRange = ref<[Date, Date]>([
  new Date(2000, 10, 10, 10, 10,12),
  new Date(2000, 10, 11, 10, 10,23),
]); // 时间范围
const selectedOption = ref<number | null>(null);// 选中的单选框值
// 查询按钮点击事件
const handleQuery = () => {
  if (selectedOption.value !== null) {
    init(selectedOption.value);
  }
};
const selectChange = (val: number) => {
  init(val);
}
// 定义图表配置
const chartOptions = ref({
  // title: {
  //   text: '折线图示例'
  // },
  tooltip: {
    trigger: 'axis'
  },
  xAxis: {
    type: 'category',
    data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      name: '销量',
      type: 'line',
      data: [150, 230, 224, 218, 135, 147, 260]
    }
  ]
});
onMounted(async () => {
  if ((props.radioOptions as { id: number }[]).length > 0) {
    selectedOption.value = (props.radioOptions as { id: number }[])[0].id;
    await init(selectedOption.value);
  }
});
async function init(type: number) {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    startTime: dateTimeRange.value[0]?moment(dateTimeRange.value[0]).format('YYYY-MM-DD HH:mm:ss') : undefined,
    endTime: dateTimeRange.value[1]?moment(dateTimeRange.value[1]).format('YYYY-MM-DD HH:mm:ss') : undefined,
    pageNum: 1,
    pageSize: 1000,
    textType: type
  });
  if (res && res.success) {
    // const channels = res.result.list.map(item => {
    //   return {
    //     label: item.name,
    //     value: item.id
    //   };
    // });
    // channelList = channels;
    // chartOptions.value.series[0].data = res.result.list.map(item => item.count);
    // chartOptions.value.xAxis.data = res.result.list.map(item => moment(item.date).format('YYYY-MM-DD'));
  chartOptions.value.xAxis.data=['1','2','3']
  chartOptions.value.series[0].data=[10,2,70]
  }
}
</script>

<style scoped lang="scss">
.disfr {
  display: flex;
}
.ac {
  align-items: center;
}
.jsb {
  justify-content: space-between;
}
.mb20 {
  margin-bottom: 20px;
}
</style>
