<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-28 15:55:29
 * @Description: 路况态势
 * @FilePath: \suit-its-front\src\views\intelHighway\RightComPanel\EmergencyManage\EmergencyDetail\roadConditionSituation.vue
 * @LastEditTime: 2025-05-30 15:18:52
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->
<template>
<div style="padding-left:10px;background:#0c2a4d">
  <div class="roadConditionSituation">
    <ul class="top-text">
      <li v-for="(item,index) in dataList" :key="index">
        <span class="color" :style="`background:${item.color}`"></span>
        <span class="title">{{ item.name }}</span>
      </li>
    </ul>
    <HeatMapComponent
      :xData="roadSections"
      :yData="timePoints"
      :gridData="trafficStatus"
      :borderedRows="borderedRows"
    />
    <!-- <pie-chart id="roadConditionSituation" :height="'100%'" :width="'100%'" :options="options"></pie-chart> -->
  </div>
  </div>
</template>

<script setup lang='ts'>
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import HeatMapComponent from "./HeatMapComponent.vue"
import * as echarts from 'echarts';
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
const { intelHighway } = useStore();
import moment from 'moment';
const dataList = [
  {color: '#47FF99', name: '畅通'},
  {color: '#FFEA47', name: '轻度拥堵'},
  {color: '#FF9147', name: '中度拥堵'},
  {color: '#FF1F1F', name: '重度拥堵'},
]
const objName = {
  4:'畅通',
  3:'轻度拥堵',
  2:'中度拥堵',
  1:'重度拥堵',
}
const options = ref( {
  // title: {
  //   text: '路况态势',
  //   left: 'left',
  //   textStyle: {
  //     color: '#fff',
  //     fontSize: 20
  //   }
  // },
  tooltip: {
    position: 'top',
    formatter: (params: any) => {
      const str = `<div>
      <div>${objName[params.data[2]]}</div>
        ${params.marker}<span>${params.name}</span>
      </div>`
      return str
    }

  },
  grid: {
    left: 40,
    top: 30,
    right: 0,
    bottom: 10
  },
  xAxis: {
    type: 'category',
    data: ['K1+000', 'K1+400', 'K1+800', 'K2+000', 'K2+400', 'K2+800', 'K3+000'],
    position:'top',
    splitArea: {
      show: true
    },
    axisLabel: {
      color: '#6499DA',
      fontSize:12
    },

  },
  yAxis: {
    type: 'category',
    data: [
      '08:15', '08:20', '08:25', '08:30', '08:35',
      // '08:40', '08:45', '08:50', '08:55', '09:00', '09:05'
    ],
    splitArea: {
      show: true
    },
    // axisLabel: {
    //   color: '#fff'
    // },
    axisLine: {
        show: false
    },
    axisTick: {
        show: false
    },
    axisLabel: {
      color: "#6499DA",
      fontSize: 12
    },
    // splitLine: {
    //     show: true,
    //     lineStyle: {
    //         color: "black", //同背景色
    //         width: 10,
    //     },
    // },
  },
  legend:{
    data: ['AQI'],
  },
  visualMap: {
    show: false,
    min: 0,
    max: 3,
    calculable: true,
    orient: 'horizontal',
    left: 'center',
    top:10,
    inRange: {
        color: ['#47FF99', '#FFEA47', '#FF9147', '#FF1F1F'],
    },
    textStyle: {
        color: "#A3C7E7"
    },
  },
  series: [{
    // name: '路况',
    type: 'heatmap',
    itemStyle: {
        emphasis: {
            shadowBlur: 10,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
        },
        borderWidth: 10,
        borderColor: '#032A50'
    },
    data: [
      // [x, y, value]  x: 列索引, y: 行索引, value: 0~3
      // 例如 [0, 0, 0] 表示 K1+000 08:15 畅通
      // 你可以根据实际数据填充
      [0, 0, 0], [1, 0, 1], [2, 0, 2], [3, 0, 3], [4, 0, 0], [5, 0, 0], [6, 0, 4],
      [0, 1, 0], [1, 1, 0], [2, 1, 0], [3, 1, 0], [4, 1, 0], [5, 1, 0], [6, 1, 1],
      [0, 2, 0], [1, 2, 0], [2, 2, 0], [3, 2, 2], [4, 2, 3], [5, 2, 0], [6, 2, 1],
      [0, 3, 0], [1, 3, 0], [2, 3, 0], [3, 3, 2], [4, 3, 3], [5, 3, 0], [6, 3, 1],
      [0, 4, 0], [1,4, 0], [2, 4, 0], [3, 4, 2], [4, 4, 3], [5, 4, 0], [6, 4, 0],
      // ... 依次补全所有格子
    ],
    label: {
      show: false
    }
  }]
})
// 父组件数据
const roadSections1 = ref([
  '1234567K1+000', 'K1+800', 'K2+400', 'K3+000', 'K3+800', 'K4+600'
]);

const timePoints1 = ref([
  '08:05', '08:10', '08:15', '08:20', '08:25', '08:30'
]);
const trafficStatus1 = ref([
  [1, 4, 2, 3, 2, 1],  // 08:05
  [2, 2, 2, 3, 1, 4],  // 08:10
  [3, 2, 2, 1, 2, 4],  // 08:15
  [4, 2, 4, 1, 2, 3],  // 08:20
  [1, 2, 3, 3, 2, 1],  // 08:25
  [2, 3, 3, 2, 1, 4]   // 08:30
]);
const roadSections = ref([]);//x轴里程号
const timePoints = ref([]);//y轴时间
const trafficStatus = ref([]);//网格数据
const borderedRows=ref([])//预测数据下标
const allRoadConditionsData=ref([])//实时和预测总数据
const realDataEndIndex = ref(-1);// 存储实时数据和预测数据的边界索引
const getCongestionList = async () => {
  if(!intelHighway.eventDetail.occurTime){
    ElMessage.warning('暂无事件发生时间')
    return
  }
  let obj={
    direction:false,
    distance:3000,
    // startDate:'2025-04-20 09:08:00',
    // endDate:'2025-04-20 10:08:00',//
    startDate:moment(intelHighway.eventDetail.occurTime).format('YYYY-MM-DD HH:mm:ss'),
    endDate:moment(intelHighway.eventDetail.occurTime).add(1, 'hours').format('YYYY-MM-DD HH:mm:ss'),//intelHighway.eventDetail.emergencyEndTime
    startMileageId:intelHighway.eventDetail.mileageId,
    trafficIndexType:'congestion'//congestionPredict:拥堵预测 congestion:拥堵
  }
  const api = await proxy.$api();
  const res = await api.api.trafficIndexRest.countTrafficSituation.request(obj);
  if (res && res.success) {
    // allRoadConditionsData.value = [...res.result];
    return res.result;
  } else {
    if (res) ElMessage.error(res.message);
    return []
  }
};
const getCongestionPredictList = async () => {
  if(!intelHighway.eventDetail.occurTime){
    ElMessage.warning('暂无事件发生时间')
    return
  }
  let obj={
    direction:false,
    distance:3000,
    // startDate:'2025-05-10 10:08:00',
    // endDate:'2025-05-10 10:38:00',//
    // startMileageId:15623,
    startDate:moment(intelHighway.eventDetail.occurTime).format('YYYY-MM-DD HH:mm:ss'),
    endDate:moment(intelHighway.eventDetail.occurTime).add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss'),//intelHighway.eventDetail.emergencyEndTime
    startMileageId:intelHighway.eventDetail.mileageId,
    trafficIndexType:'congestionPredict'//congestionPredict:拥堵预测 congestion:拥堵
  }
  const api = await proxy.$api();
  const res = await api.api.trafficIndexRest.countTrafficSituation.request(obj);
  if (res && res.success) {
    // allRoadConditionsData.value = [...allRoadConditionsData.value, ...res.result];
    return res.result;
  } else {
    if (res) ElMessage.error(res.message);
    return []
  }
};
watch(
  () => intelHighway.eventDetail.id,
 async (newId, oldId) => {
    if (newId && newId !== oldId) {
      try {
        // 清空之前的数据
        allRoadConditionsData.value = [];
        roadSections.value=[]
        timePoints.value=[]
        trafficStatus.value=[]
        borderedRows.value=[]
        // 先执行实时请求
        const realData = await getCongestionList();
        // 再执行预测请求
        const predictData = await getCongestionPredictList();
        allRoadConditionsData.value = [...realData, ...predictData];
        realDataEndIndex.value = realData.length - 1;
        processData(allRoadConditionsData.value);//处理数据
        setBorderedRows(predictData);// 设置borderedRows为预测数据的行索引
      } catch (error) {
        console.error('请求过程中出错', error);
        ElMessage.error('获取路况数据失败，请重试');
      }
    }
  },
  { immediate: true } // 组件加载时立即执行一次
);

// 处理数据函数
const processData = (data: any[]) => {
  // 清空现有数据
  roadSections.value = [];
  timePoints.value = [];
  trafficStatus.value = [];

  if (!data || data.length === 0) return;

  // 提取startMileage并去重
  const mileageSet = new Set<string>();
  data.forEach(item => {
    mileageSet.add(item.startMileage);
  });
  roadSections.value = Array.from(mileageSet);

  // 提取时间并去重排序
  const timeSet = new Set<string>();
  data.forEach(item => {
    const timeStr = `${item.hour.toString().padStart(2, '0')}:${item.minute.toString().padStart(2, '0')}`;
    timeSet.add(timeStr);
  });
  timePoints.value = Array.from(timeSet).sort();

  // 构建trafficStatus数据
  // 注意：这里需要根据roadSections和timePoints的顺序重新组织数据
  buildTrafficStatus(data);
};
// 构建trafficStatus数据
const buildTrafficStatus = (data: any[]) => {
  // 确保roadSections和timePoints已排序
  if (roadSections.value.length === 0 || timePoints.value.length === 0) return;
  // 创建二维数组框架
  trafficStatus.value = new Array(timePoints.value.length).fill(null).map(() =>
    new Array(roadSections.value.length).fill(0)
  );
  // 填充数据
  data.forEach(item => {
    const timeStr = `${item.hour.toString().padStart(2, '0')}:${item.minute.toString().padStart(2, '0')}`;
    const timeIndex = timePoints.value.indexOf(timeStr);
    const mileageIndex = roadSections.value.indexOf(item.startMileage);

    if (timeIndex !== -1 && mileageIndex !== -1) {
      trafficStatus.value[timeIndex][mileageIndex] = item.congestionLevel;
    }
  });
  // console.log(trafficStatus.value,'数据',timePoints.value,roadSections.value);
};
const setBorderedRows = (predictData: any[]) => {
  if (predictData.length === 0) {
    borderedRows.value = [];
    return;
  }
  // 获取预测数据在timePoints中的行索引
  const predictTimePoints = new Set<string>();
  predictData.forEach(item => {
    const timeStr = `${item.hour.toString().padStart(2, '0')}:${item.minute.toString().padStart(2, '0')}`;
    predictTimePoints.add(timeStr);
  });
  // 转换为有序索引
  const borderIndices = Array.from(predictTimePoints).sort().map(timeStr => timePoints.value.indexOf(timeStr)).filter(index => index !== -1);
  borderedRows.value = borderIndices;
  // console.log('预测数据行索引:', borderedRows.value);
};
</script>

<style lang="scss" scoped>
.roadConditionSituation{
  width: 100%;
  height: 250px;
  position:relative;
  .top-text{
    display: flex;
    position:absolute;
    top: -30px;
    right: 0;
    li{
      padding-left: 10px;
      .color{
        display: inline-block;
        width: 8px;
        height: 8px;
        margin-right: 8px;
      }
      .title{
        font-family: PingFang SC, PingFang SC;
        font-weight: 400;
        font-size: 10px;
        color: #99BCD9;
        text-align: left;
        font-style: normal;
        text-transform: none;
      }
    }
  }
}
</style>
