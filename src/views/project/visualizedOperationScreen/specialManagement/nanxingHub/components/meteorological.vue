<template>
  <div>
    <div class="chartTitle">总体趋势</div>
    <div>
      <span
        v-for="tab in tabs"
        :key="tab.value"
        class="tab-button"
        :class="{ active: selectedTab === tab.value }"
        @click="switchTab(tab.value)"
      >
        {{ tab.label }}
      </span>
    </div>
    <AreaChart
      width="100%"
      ref="alarmLevel"
      id="meteorological"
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
  { value: '1', label: '温度' },
  { value: '2', label: '风速' },
  { value: '3', label: '降雨量' },
  { value: '4', label: '能见度' }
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
      // 更新数据为拥堵长度
      state.alarmOptions.series[0].data = [
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10
      ]; /* 拥堵长度今日数据 */
      state.alarmOptions.series[1].data = [
        10, 9, 8, 7, 6, 5, 4, 3, 2, 1
      ]; /* 拥堵长度昨日数据 */
      break;
    case '2':
      // 更新数据为在途车辆
      state.alarmOptions.series[0].data = [
        10, 9, 8, 7, 6, 5, 4, 3, 2, 1
      ]; /* 在途车辆今日数据 */
      state.alarmOptions.series[1].data = [
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10
      ]; /* 在途车辆昨日日数据 */
      break;
    case '3':
      state.alarmOptions.series[0].data = [
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10
      ]; /* 交通事件今日数据 */
      state.alarmOptions.series[1].data = [
        10, 9, 8, 7, 6, 5, 4, 3, 2, 1
      ]; /* 交通事件昨日数据 */
      break;
    case '4':
      // 更新数据为报警事件
      state.alarmOptions.series[0].data = [
        10, 9, 8, 7, 6, 5, 4, 3, 2, 1
      ]; /* 报警事件今日数据 */
      state.alarmOptions.series[1].data = [
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10
      ]; /* 报警事件昨日数据 */
      break;
  }
  alarmLevel.value.initChart();
};
</script>

<style scoped lang="scss">
@import './chart.scss';
</style>