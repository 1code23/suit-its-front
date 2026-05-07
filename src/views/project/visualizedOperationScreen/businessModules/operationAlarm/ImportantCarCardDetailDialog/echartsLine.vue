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
import { ref, watch, defineProps } from 'vue';
import useStore from '@/store';
const { app } = useStore();
import moment from 'moment';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
import { Search } from '@element-plus/icons-vue';
import TabsEcharts from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/TabsEcharts.vue';
import { get } from 'http';
// const dataRangeValue = ref([moment().clone().subtract(30, 'minutes').format('YYYY-MM-DD HH:mm:ss'),moment().clone().add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss')]) // 折线查询时间
const dataRangeValue = ref([]) // 折线查询时间
const props = defineProps({
  info:{
    type: Object,
    default: () => ({})
  },
});
const activeName = ref('速度');
const chartData = ref([]);
const tabsList = ref([
  // {
  //   name: '速度',
  //   id: 'speed'
  // },
  // {
  //   name: '压线',
  //   id: 'pressureLine'
  // },
  // {
  //   name: '急加速',
  //   id: 'rapidAcceleration'
  // },
  // {
  //   name: '急减速',
  //   id: 'rapidDeceleration'
  // },
  // {
  //   name: '急转弯',
  //   id: 'sharpTurn'
  // },
  // {
  //   name: '超速',
  //   id: 'overspeed'
  // },
  // {
  //   name: '急变道',
  //   id: 'sharpChangeLane'
  // }
]);
const handleSearch = ()=> {tabsEchartsChange(activeName.value)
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
      // xAxisMarkLine: {
      //   index: '12:00',
      //   name: '事件发生'
      // },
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
      // yAxisMarkLine: [
      //   {
      //     lineName: '事件发生',
      //     yAxis: Math.floor(Math.random() * 100) // 随机生成标记线位置
      //   }
      // ]
    },
    // {
    //   name: '线段2',
    //   dataSource: generateRandomData()
    // }
  ];
};
// 修改 tabsEchartsChange 函数
function tabsEchartsChange(val) {
  console.log('tabsEchartsChange', val);
  activeName.value = val;
  // // 根据不同的 tab 生成不同范围的数据
  // const rangeMap = {
  //   速度: [0, 120],
  //   压线: [0, 50],
  //   急加速: [0, 80],
  //   急减速: [0, 80],
  //   急转弯: [0, 60],
  //   超速: [20, 150],
  //   急变道: [0, 40]
  // };
  // const range = rangeMap[val] || [0, 100];
  // const generateRangedData = () => {
  //   return Array.from({ length: 24 }, (_, index) => ({
  //     name: `${String(index).padStart(2, '0')}:00`,
  //     value: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
  //   }));
  // };
  // chartData.value = [
  //   {
  //     name: `${val}`,
  //     dataSource: generateRangedData(),
  //     areaStyleArray: [
  //       ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
  //       ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
  //     ],
  //     // xAxisMarkLine: {
  //     //   index: '12:00',
  //     //   name: '事件发生'
  //     // },
  //     lineStyleArray: [
  //       {
  //         type: 'solid',
  //         color: '#4f7aff'
  //       },
  //       {
  //         type: 'dashed',
  //         color: '#1890ff'
  //       }
  //     ],
  //     // yAxisMarkLine: [
  //     //   {
  //     //     lineName: '事件发生',
  //     //     yAxis: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
  //     //   }
  //     // ]
  //   },
  //   // {
  //   //   name: `${val}2`,
  //   //   dataSource: generateRangedData()
  //   // }
  // ];
  if(val=='速度'){
    getSpeedData(val)
  }else{
    getChartData(tabsList.value.find(item => item.name == val))
  }
}
onMounted(() => {
  // console.log(111111111111222222222,props.info,dataRangeValue.value);
  dataRangeValue.value=[moment(props.info.startDate).subtract(30, 'minutes').format('YYYY-MM-DD HH:mm:ss'),moment(props.info.startDate).add(30, 'minutes').format('YYYY-MM-DD HH:mm:ss')]
  let tabArr=app.dictMap['vehicle_alert_type']||[]
  let List=[]
  tabArr.forEach(item => {
    List.push({
      name: item.name,
      id: item.code
    })
  })
  tabsList.value = [
    {
      name: '速度',
      id: 'speed'
    },...List]
  // chartData.value = generateChartData();
  tabsEchartsChange('速度');
});

const getSpeedData = async(val) => {
  let obj=   {
    array: true,
    method: "post",
    params:{
      plateNo: props.info.vehiclePlate,
      startDate: moment(dataRangeValue.value[0], 'DD-MM-YYYY HH:mm:ss').valueOf(),
      endDate:moment(dataRangeValue.value[1], 'DD-MM-YYYY HH:mm:ss').valueOf()
      // plateNo: "浙AS2KLT",
      // startDate: 1753266707501,
      // endDate: 1753266729402
    },
    path: "/trafficAnalysis/countSpeed"
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(obj);
  if (res && res.success) {
      let XYData = res.result.length>0?res.result.map(item => {
        return {
          name: moment(item.captureTime).format('YYYY-MM-DD HH:mm:ss'),
          value: item.speed
        }
      }):[]
      chartData.value = [
        {
          name: `${val}`,
          // dataSource: [{name: '00:00', value: 100},{name: '01:00', value: 50},{name: '02:00', value: 70}],
          dataSource: XYData,
          areaStyleArray: [
            ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
            ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
          ],
          // xAxisMarkLine: {
          //   index: '12:00',
          //   name: '事件发生'
          // },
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
          // yAxisMarkLine: [
          //   {
          //     lineName: '事件发生',
          //     yAxis: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
          //   }
          // ]
        }
        // {
        //   name: `${val}2`,
        //   dataSource: generateRangedData()
        // }
      ];
  }else {
    if (res) ElMessage.error(res.message);
  }
}
const getChartData = async(val) => {
  let obj=   {
    array: true,
    method: "post",
    params:{
      alertType: val.id,
      plateNo: props.info.vehiclePlate,
      startDate: dataRangeValue.value[0],
      endDate:dataRangeValue.value[1]
      // plateNo: "冀AF47608",
      // startDate: '2021-01-20 13:00:00',
      // endDate: '2026-01-23 12:28:47'
    },
    path: "/trafficAnalysis/countAlert"
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if (res && res.success) {
      let XYData = res.result.length>0?res.result.map(item => {
        return {
          name: item.date,
          value: item.count
        }
      }):[]
      chartData.value = [
        {
          name: `${val.name}`,
          // dataSource: [{name: '00:00', value: 100},{name: '01:00', value: 50},{name: '02:00', value: 70}],
          dataSource: XYData,
          areaStyleArray: [
            ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
            ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
          ],
          // xAxisMarkLine: {
          //   index: '12:00',
          //   name: '事件发生'
          // },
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
          // yAxisMarkLine: [
          //   {
          //     lineName: '事件发生',
          //     yAxis: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
          //   }
          // ]
        }
        // {
        //   name: `${val}2`,
        //   dataSource: generateRangedData()
        // }
      ];
  }else {
    if (res) ElMessage.error(res.message);
  }
}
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