<template>
  <div>
    <div class="chartTitle">断面交通态势</div>
    <div class="disfr jsb">
      <div>
        <span
          v-for="tab in tabs"
          :key="tab.value"
          class="tab-button"
          :class="{ active: selectedTab === tab.value }"
          @click="switchTab(tab.value)"
          >{{ tab.label }}</span
        >
      </div>
      <div class="disfr ac jsb" style=" font-size: 12px;padding-right: 10px">
      监测断面： <el-select size="small" style="width: 120px" v-model="value" placeholder="请选择">
          <el-option
            v-for="item in options"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
    </div>
    <AreaChart
      width="100%"
      ref="alarmLevel"
      id="trafficChart"
      :options="alarmOptions"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs } from 'vue';
import AreaChart from './AreaChart.vue'; // 假设你有一个 AreaChart 组件
// 保存当前选中的按钮
const selectedTab = ref('1'); // 默认选中第一个按钮
const tabs = [
  { value: '1', label: '流量' },
  { value: '2', label: '平均速度' }
];
let alarmLevel = ref(null);
const state = reactive({
  alarmOptions: {
    title: {
      text: ''
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['今天', '昨天']
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '今天',
        type: 'line',
        areaStyle: {},
        data: [1, 2, 3, 4, 5, 6, 6, 7, 8, 9, 10]
      },
      {
        name: '昨天',
        type: 'line',
        areaStyle: {},
        data: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]
      }
    ]
  }
});
const { alarmOptions } = toRefs(state);
const switchTab = (type: string) => {
  selectedTab.value = type; // 更新选中的按钮
  switch (type) {
    case '1':
      state.alarmOptions.series[0].data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      state.alarmOptions.series[1].data = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
      break;
    case '2':
      state.alarmOptions.series[0].data = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1];
      state.alarmOptions.series[1].data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      break;
  }
  alarmLevel.value.initChart();
};
const value = ref('');
const options = [
  {
    value: 'Option1',
    label: 'Option1'
  },
  {
    value: 'Option2',
    label: 'Option2'
  }
];
</script>

<style scoped lang="scss">
@import './chart.scss';
// .tab-button{
//   width: 50px;
// }
.disfr {
  display: flex;
}
.ac {
  align-content: center;
}
</style>