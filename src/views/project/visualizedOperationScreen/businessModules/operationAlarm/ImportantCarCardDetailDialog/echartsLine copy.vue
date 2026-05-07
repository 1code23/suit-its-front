<template>
  <div class="ImportantCarCardDetailDialogEchartsLine">
    <div class="search-box">
      <el-date-picker
        v-model="dataRangeValue"
        value-format="YYYY-MM-DD HH:mm:ss"
        type="datetimerange" :clearable="false"
        start-placeholder="请选择开始时间"
        end-placeholder="请选择结束时间"
        class="el-date-picker-box"
      />
      <el-button type="primary" :icon="Search" size="small" @click="handleSearch">查询</el-button>
    </div>
    <TabsEcharts
      :tabsList="tabsList"
      :activeName="activeName"
      :chartData="chartData"
      @tabsEchartsChange="tabsEchartsChange"
    />
  </div>
</template>

<script lang='ts' setup>
import moment from 'moment';
import { Search } from '@element-plus/icons-vue';
import TabsEcharts from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/TabsEcharts.vue';
const dataRangeValue = ref([moment().clone().subtract(30, 'minutes').format('YYYY-MM-DD HH:mm:ss'),moment().clone().add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss')]) // 折线查询时间
const activeName = ref('速度');
const chartData = ref([]);
const tabsList = ref([
  {
    name: '速度',
    id: 'speed'
  },
  {
    name: '压线',
    id: 'pressureLine'
  },
  {
    name: '急加速',
    id: 'rapidAcceleration'
  },
  {
    name: '急减速',
    id: 'rapidDeceleration'
  },
  {
    name: '急转弯',
    id: 'sharpTurn'
  },
  {
    name: '超速',
    id: 'overspeed'
  },
  {
    name: '急变道',
    id: 'sharpChangeLane'
  }
]);
const handleSearch = ()=> {
}
// 生成随机数据的工具函数
const generateRandomData = () => {
  return Array.from({ length: 24 }, (_, index) => ({
    name: `${String(index).padStart(2, '0')}:00`,
    value: Math.floor(Math.random() * 100)
  }));
};
// 生成完整的图表数据
const generateChartData = () => {
  return [
    {
      name: '线段1',
      dataSource: generateRandomData(),
      areaStyleArray: [
        ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
        ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
      ],
      xAxisMarkLine: {
        index: '12:00',
        name: '事件发生'
      },
      lineStyleArray: [
        {
          type: 'solid',
          color: '#4f7aff'
        },
        {
          type: 'dashed',
          color: '#1890ff'
        }
      ],
      yAxisMarkLine: [
        {
          lineName: '事件发生',
          yAxis: Math.floor(Math.random() * 100) // 随机生成标记线位置
        }
      ]
    },
    {
      name: '线段2',
      dataSource: generateRandomData()
    }
  ];
};
// 修改 tabsEchartsChange 函数
function tabsEchartsChange(val) {
  console.log('tabsEchartsChange', val);
  activeName.value = val;
  // 根据不同的 tab 生成不同范围的数据
  const rangeMap = {
    速度: [0, 120],
    压线: [0, 50],
    急加速: [0, 80],
    急减速: [0, 80],
    急转弯: [0, 60],
    超速: [20, 150],
    急变道: [0, 40]
  };
  const range = rangeMap[val] || [0, 100];
  const generateRangedData = () => {
    return Array.from({ length: 24 }, (_, index) => ({
      name: `${String(index).padStart(2, '0')}:00`,
      value: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
    }));
  };
  chartData.value = [
    {
      name: `${val}`,
      dataSource: generateRangedData(),
      areaStyleArray: [
        ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
        ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
      ],
      xAxisMarkLine: {
        index: '12:00',
        name: '事件发生'
      },
      lineStyleArray: [
        {
          type: 'solid',
          color: '#4f7aff'
        },
        {
          type: 'dashed',
          color: '#1890ff'
        }
      ],
      yAxisMarkLine: [
        {
          lineName: '事件发生',
          yAxis: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
        }
      ]
    },
    {
      name: `${val}2`,
      dataSource: generateRangedData()
    }
  ];
}
onMounted(() => {
  chartData.value = generateChartData();
});
</script>

<style lang='scss' scoped>
.ImportantCarCardDetailDialogEchartsLine{
  .search-box {
    display: flex;
    margin-top: 5px;
    margin-bottom: 10px;
    padding-right: 20px;
    :deep(.el-date-picker-box) {
      margin-right: 12px;
    }
  }
}

</style>