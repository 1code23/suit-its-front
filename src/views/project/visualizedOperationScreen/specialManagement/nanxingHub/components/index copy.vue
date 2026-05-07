<template>
  <div class="app-container">
<!--    <div style="display: flex; justify-content: center; align-items: center">-->
<!--      <div class="chartBox">-->
<!--        <div class="chartTitle">总体趋势</div>-->
<!--        <div>-->
<!--          <span-->
<!--            v-for="tab in tabs"-->
<!--            :key="tab.value"-->
<!--            class="tab-button"-->
<!--            :class="{ active: selectedTab === tab.value }"-->
<!--            @click="switchTab(tab.value)"-->
<!--          >-->
<!--            {{ tab.label }}-->
<!--          </span>-->
<!--        </div>-->
<!--        <AreaChart-->
<!--          width="100%"-->
<!--          ref="alarmLevel"-->
<!--          id="alarmLevel"-->
<!--          :options="alarmOptions"-->
<!--        />-->
<!--      </div>-->
      <!-- <div class="chartBox">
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
          id="alarmLevel2"
          :options="alarmOptions"
        />
      </div>
      <div class="chartBox">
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
          id="alarmLevel3"
          :options="alarmOptions"
        />
      </div> -->
<!--    </div>-->
    <!-- <MyCard title="" class="">
      <div class="titleClass">南星枢纽</div>
      <div class="block-container">
        <div v-for="(item, index) in topData" :key="index" class="item-block">
          <img :src="item.image" alt="Image" class="item-image" />
          <div class="item-content">
            <div class="item-title">{{ item.title }}</div>
            <div class="item-info">
              <div class="desc">
                <el-tooltip
                  class="item-tooltip"
                  effect="dark"
                  content="更多信息"
                >
                  <el-icon color="#4f7aff"><QuestionFilled /></el-icon>
                </el-tooltip>
              </div>
              <div class="uniClass">
                {{ item.info }}
                <span class="danwei">{{ item.info2 || 'm' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MyCard>
    <div class="intelligence-board">
      <BDMap
        ref="bdMap"
        :center-lng="CENTER_LNG"
        :center-lat="CENTER_LAT"
      ></BDMap>
    </div> -->
  </div>
</template>

<script setup lang="ts">
// import { Pointer } from '@/types/api/map/baidu';
// import {
//   getCurrentInstance,
//   onMounted,
//   provide,
//   ref,
//   toRefs,
//   nextTick,
//   reactive
// } from 'vue';
// import { ElMessage } from 'element-plus';
// import * as echarts from 'echarts'; // 导入echarts
// import useStore from '@/store';
// import AreaChart from '../AreaChart.vue';
//
// declare const BMapGL: any;
// const { app } = useStore();
// const { proxy }: any = getCurrentInstance();
// let bdMap: any;
// const CENTER_LNG = 111.63011;
// const CENTER_LAT = 22.214669;
// const equipmentList = ref<Array<any>>([]);
// const mileageList = ref<Array<any>>([]);
// let eventList = [] as Array<any>;
// let workList = [] as Array<any>;
// const pointers = ref<Array<any>>([]);
// const drawerRef = ref<any>(null);
// let mileageData = new Map();
// let currPointer = null as any;
// const orderTypeList = ref<Array<any>>(app.dictMap['order_type']);
// const prevType = ref<number>(1);
// let searchData = {};
//
// provide('getBdMapRef', () => proxy.$refs.bdMap);
// provide('getMileageList', () => mileageList.value);
// provide('getPointers', () => pointers.value);
//
// // 顶部横向位置信息
// const topData = ref<any[]>([]);
// const fetchData = async () => {
//   topData.value = [
//     {
//       image:
//         'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
//       title: '标题1',
//       info: '信息1'
//     },
//     {
//       image:
//         'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
//       title: '标题2',
//       info: '信息2'
//     },
//     {
//       image:
//         'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
//       title: '标题3',
//       info: '信息3'
//     },
//     {
//       image:
//         'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
//       title: '标题4',
//       info: '信息4'
//     },
//     {
//       image:
//         'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
//       title: '标题5',
//       info: '信息5'
//     }
//   ];
// };
//
// onMounted(() => {
//   fetchData();
// });
// // 保存当前选中的按钮
// const selectedTab = ref('congestion'); // 默认选中第一个按钮
// const tabs = [
//   { value: 'congestion', label: '拥堵长度' },
//   { value: 'vehicles', label: '在途车辆' },
//   { value: 'trafficEvents', label: '交通事件' },
//   { value: 'alarmEvents', label: '报警事件' }
// ];
// const switchTab = (type: string) => {
//   selectedTab.value = type; // 更新选中的按钮
//   switch (type) {
//     case 'congestion':
//       // 更新数据为拥堵长度
//       state.alarmOptions.series[0].data = [
//         1, 2, 3, 4, 5, 6, 7, 8, 9, 10
//       ]; /* 拥堵长度今日数据 */
//       state.alarmOptions.series[1].data = [
//         10, 9, 8, 7, 6, 5, 4, 3, 2, 1
//       ]; /* 拥堵长度昨日数据 */
//       break;
//     case 'vehicles':
//       // 更新数据为在途车辆
//       state.alarmOptions.series[0].data = [
//         10, 9, 8, 7, 6, 5, 4, 3, 2, 1
//       ]; /* 在途车辆今日数据 */
//       state.alarmOptions.series[1].data = [
//         1, 2, 3, 4, 5, 6, 7, 8, 9, 10
//       ]; /* 在途车辆昨日日数据 */
//       break;
//     case 'trafficEvents':
//       state.alarmOptions.series[0].data = [
//         1, 2, 3, 4, 5, 6, 7, 8, 9, 10
//       ]; /* 交通事件今日数据 */
//       state.alarmOptions.series[1].data = [
//         10, 9, 8, 7, 6, 5, 4, 3, 2, 1
//       ]; /* 交通事件昨日数据 */
//       break;
//     case 'alarmEvents':
//       // 更新数据为报警事件
//       state.alarmOptions.series[0].data = [
//         10, 9, 8, 7, 6, 5, 4, 3, 2, 1
//       ]; /* 报警事件今日数据 */
//       state.alarmOptions.series[1].data = [
//         1, 2, 3, 4, 5, 6, 7, 8, 9, 10
//       ]; /* 报警事件昨日数据 */
//       break;
//   }
//   alarmLevel.value.initChart();
// };
// let alarmLevel = ref<any>(null);
// const state = reactive({
//   alarmOptions: {
//     title: {
//       text: ''
//     },
//     tooltip: {
//       trigger: 'axis'
//     },
//     legend: {
//       data: ['今天', '昨天']
//     },
//     xAxis: {
//       type: 'category',
//       boundaryGap: false,
//       data: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
//     },
//     yAxis: {
//       type: 'value'
//     },
//     series: [
//       {
//         name: '今天',
//         type: 'line',
//         areaStyle: {},
//         data: [1, 2, 3, 4, 5, 6, 6, 7, 8, 9, 10]
//       },
//       {
//         name: '昨天',
//         type: 'line',
//         areaStyle: {},
//         data: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]
//       }
//     ]
//   }
// });
// const { alarmOptions } = toRefs(state);
</script>

<style scoped lang="scss">
//@import './index.scss';
//@import './chart.scss';
//.app-container {
//  position: relative;
//  :deep(.el-card__body) {
//    padding: 8px 10px 0px 10px !important;
//  }
//  :deep(.mxCard) {
//    height: 150px !important;
//  }
//  .intelligence-board {
//    width: 100%;
//    height: calc(100% - 48px - 100px);
//    margin-top: 15px;
//
//    :deep(.BMap_bubble_pop) {
//      width: 75px !important;
//      height: 58px !important;
//      background-size: 100% 100% !important;
//      border-radius: 0 !important;
//      border: none !important;
//      padding: 0 !important;
//      background-color: transparent !important;
//
//      .BMap_bubble_center {
//        width: 100% !important;
//        height: 100% !important;
//      }
//
//      .BMap_bottom {
//        display: none !important;
//      }
//      .BMap_bubble_bottom {
//        display: none !important;
//      }
//
//      .BMap_bubble_top {
//        display: none !important;
//      }
//
//      .BMap_bubble_content {
//        width: 100% !important;
//        height: 100% !important;
//        color: #ffffff !important;
//        font-size: 12px;
//        top: 0 !important;
//      }
//
//      .infoBox {
//        font-size: 12px;
//        height: 100% !important;
//        div {
//          height: 50% !important;
//          display: flex !important;
//          align-items: center !important;
//          justify-content: center !important;
//          cursor: pointer;
//        }
//        .commandPreview {
//          background-color: #0d3b86 !important;
//          height: 29px !important;
//        }
//        .commandControl {
//          background-color: #ffffff !important;
//          color: #262626 !important;
//          height: 29px !important;
//        }
//        .relevanceQueue {
//          background-color: #ffffff !important;
//          color: #262626 !important;
//          height: 29px !important;
//        }
//        .updateCommand {
//          background-color: #ffffff !important;
//          color: #262626 !important;
//          height: 29px !important;
//        }
//      }
//
//      img {
//        display: none;
//      }
//    }
//  }
//}
</style>
