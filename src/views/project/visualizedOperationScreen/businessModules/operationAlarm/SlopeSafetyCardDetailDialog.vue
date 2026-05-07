<template>
  <!-- 坡道安全详情 -->
  <div class="dialog-info-box">
    <p class="dialog-info" style="font-weight: bold">基础信息</p>
    <el-row v-if='false'>
      <el-col :span="24">
        <p class="dialog-info">边坡名称：{{ props.dialogInfo.structureName ? props.dialogInfo.structureName : '---' }}</p>
      </el-col>
      <el-col :span="24">
        <p class="dialog-info">所在位置：{{ props.dialogInfo.structureName ?
          props.dialogInfo.structureName + '(' + props.dialogInfo.structureStartMileage + '~' +
          props.dialogInfo.structureEndMileage + ')'
          : '---' }}</p>
      </el-col>
      <el-col :span="12">
        <p class="dialog-info">报警等级： {{ props.dialogInfo.alertLevelNo ? alertLevelName : '---' }}</p>
      </el-col>
      <el-col :span="12">
        <p class="dialog-info">报警指标：{{ props.dialogInfo.indexName ? props.dialogInfo.indexName : '---' }}</p>
      </el-col>
      <!-- <el-col :span="8">
        <p class="dialog-info">报警测点：{{ props.dialogInfo.deviceName ? props.dialogInfo.deviceName : '---' }}</p>
      </el-col> -->
      <el-col :span="24">
        <p class="dialog-info">报警设备：{{ props.dialogInfo.deviceName ? props.dialogInfo.deviceName : '---' }}</p>
      </el-col>
      <el-col :span="24">
        <p class="dialog-info">报警开始时间：{{
          props.dialogInfo.startDate
            ? moment(props.dialogInfo.startDate).format(
              'YYYY年MM月DD日 HH:mm:ss'
            )
            : '---'
        }}</p>
      </el-col>
      <el-col :span="24">
        <p class="dialog-info">报警结束时间：{{
          props.dialogInfo.endDate
            ? moment(props.dialogInfo.endDate).format(
              'YYYY年MM月DD日 HH:mm:ss'
            )
            : '---'
        }}</p>
      </el-col>
      <el-col :span="24">
        <p class="dialog-info">报警持续时长：{{
          getFormatSeconds(dialogInfo.startDate, dialogInfo.endDate)
          || '---'
        }}</p>
      </el-col>
    </el-row>
    <div class="dialog-info-grid">
      <div class="dialog-info-title">边坡名称：</div>
      <div class="dialog-info">
        {{ dialogInfo.structureName.split('_')[dialogInfo.structureName.split('_').length - 1] }}
      </div>
      <div class="dialog-info-title">所在位置：</div>
      <div class="dialog-info">
        {{ dialogInfo?.structureName?.split('_').splice(0, Math.min(dialogInfo?.structureName?.split('_').length,
          3)).join('>') }}({{ dialogInfo?.startMileage || '--' }}~{{ dialogInfo?.endMileage || '--' }})
      </div>
      <div class="dialog-info-title">报警等级：</div>
      <div class="dialog-info">{{ dialogInfo.alertLevelNo ? alertLevelName : '---' }}</div>
      <div class="dialog-info-title">报警指标：</div>
      <div class="dialog-info">{{ dialogInfo.indexName || '---' }}</div>
      <div class="dialog-info-title">报警设备：</div>
      <div class="dialog-info">{{ dialogInfo.deviceName || '---' }}</div>
      <div class="dialog-info-title">报警开始时间：</div>
      <div class="dialog-info">{{ dialogInfo.startDate ? moment(dialogInfo.startDate).format('YYYY年MM月DD日 HH:mm:ss') :
        '---' }}</div>
      <div class="dialog-info-title">报警结束时间：</div>
      <div class="dialog-info">{{ dialogInfo.endDate ? moment(dialogInfo.endDate).format('YYYY年MM月DD日 HH:mm:ss') : '---'
      }}</div>
      <div class="dialog-info-title" style="padding-bottom: 10px;">报警持续时长：</div>
      <div class="dialog-info" style="padding-bottom: 10px;">{{ getFormatSeconds(dialogInfo.startDate,
        dialogInfo.endDate) || '---' }}</div>
    </div>
    <p class="dialog-info" style="font-weight: bold;display: flex;justify-content: space-between;padding-right: 20px;">
      监测数据
    </p>
    <div class="search-box">
      <el-date-picker @change="handleChangeDateRange" v-model="dataRangeValue" value-format="YYYY-MM-DD HH:mm:ss"
        type="datetimerange" range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间"
        class="el-date-picker-box" />
      <!-- <el-button type="primary" :icon="Search" size="small">查询</el-button> -->
      <el-button class="button-icon" type="primary" :icon="Search" size="small" @click="handleSearch"></el-button>
      <el-button class="button-icon" type="primary" icon="RefreshRight" size="small" @click="handleReset"></el-button>
    </div>
    <TabsEcharts v-if="chartData[0].dataSource.length" :tabsList="tabsList" :activeName="activeName"
      :chartData="chartData" />
    <LineNoData v-else :text="emptyText" />
    <!-- @tabsEchartsChange="tabsEchartsChange" -->
  </div>
</template>
<script setup lang="ts">
import type { TabsPaneContext } from 'element-plus';
import { Search } from '@element-plus/icons-vue';
import useStore from '@/store';
import moment from 'moment';
import { getFormatSeconds } from '@/utils';
import LineNoData from '@/components/LineNoData/index.vue'
import TabsEcharts from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/TabsEcharts.vue';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
const { proxy }: any = getCurrentInstance();
const props = defineProps({
  dialogInfo: {
    type: Object,
    default: () => { }
  },
  bgColor: {
    type: String,
    default: '#f5f8ff'

  }
})
watch(props.dialogInfo, (newVal) => {
  console.log('dialogInfo---视频报警弹窗', newVal)
}, { deep: true, immediate: true });
const { app } = useStore();
const emptyText = ref('暂无数据');
const dataRangeValue = ref([moment(props.dialogInfo.startDate).clone().subtract(1, 'days').format('YYYY-MM-DD HH:mm:ss'), moment(props.dialogInfo.startDate).clone().add(1, 'days').format('YYYY-MM-DD HH:mm:ss')]);
const activeName = ref('');
const tabsList = ref([
  {
    name: '',
    id: 'deformation'
  },
  // {
  //   name: '水平位移',
  //   id: 'horizontalDisplacement'
  // },
]);
// const chartData = ref([]);
const chartData = ref<any>([
  {
    name: '',
    dataSource: [],
    areaStyleArray: [
      ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
      ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
    ],
  },
]);
//大于24小时按日统计
const getPeriod = computed(() => {
  return moment(dataRangeValue.value[1]).diff(moment(dataRangeValue.value[0]), 'hours') > 24 ? '1D' : "1H"
})
// #region 定时刷新
interface queryParamsType {
  id: number,
  period: string,
  method: string,
  beginTime: string,
  endTime: string
}
const queryParams = ref<queryParamsType>({
  id: props.dialogInfo.channelId,
  period: getPeriod.value,
  method: "LAST",
  beginTime: dataRangeValue.value[0] || moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
  endTime: dataRangeValue.value[1] || moment().format("YYYY-MM-DD HH:mm:ss"),
})
const getDataList = async (value: queryParamsType) => {
  if (!dataRangeValue.value.length) {//时间框也没有值 每次定时要更新时间
    updateParamsHis({
      id: props.dialogInfo.channelId,
      period: getPeriod.value,
      beginTime: dataRangeValue.value[0] || moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
      endTime: dataRangeValue.value[1] || moment().format("YYYY-MM-DD HH:mm:ss"),
    })
  }
  await channelHisDataApi(value)
}
const { start: startHis, stop: stopHis, updateParams: updateParamsHis } = refreshInterval<queryParamsType>(
  getDataList,
  60000,
  queryParams.value
)
// #endregion 定时刷新

const handleClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event);
};
let deviceAlarmLevel = app.dictMap['slope_alarm_level'].map(item => {
  // let deviceAlarmLevel = app.dictMap['device_alarm_level'].map(item => {
  return {
    ...item,
    leavel: item.code,
    classname: `alarm-level-${item.code}`
  };
});
const alertLevelName = computed(() => {
  const name =
    deviceAlarmLevel.find(item => item.code == props.dialogInfo.alertLevelNo).name +
    '报警';
  return name;
});
function msToTime(milliseconds) {
  var hours = Math.floor(milliseconds / 3600000);
  var minutes = Math.floor((milliseconds % 3600000) / 60000);
  var seconds = Math.floor(((milliseconds % 3600000) % 60000) / 1000);
  return (
    hours +
    '小时' +
    (minutes < 10 ? '0' + minutes : minutes) +
    '分钟' +
    (seconds < 10 ? '0' + seconds : seconds) +
    '秒'
  );
}
// 生成随机数据的工具函数
// const generateRandomData = () => {
//   return Array.from({ length: 24 }, (_, index) => ({
//     name: `${String(index).padStart(2, '0')}:00`,
//     value: Math.floor(Math.random() * 100)
//   }));
// };

// 生成完整的图表数据
// const generateChartData = () => {
//   return [
//     {
//       name: '线段1',
//       dataSource: generateRandomData(),
//       areaStyleArray: [
//         ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
//         ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
//       ],
//       xAxisMarkLine: {
//         index: '12:00',
//         name: '事件发生'
//       },
//       lineStyleArray: [
//         {
//           type: 'solid',
//           color: '#4f7aff'
//         },
//         {
//           type: 'dashed',
//           color: '#1890ff'
//         }
//       ],
//       yAxisMarkLine: [
//         {
//           lineName: '事件发生',
//           yAxis: Math.floor(Math.random() * 100) // 随机生成标记线位置
//         }
//       ]
//     },
//     {
//       name: '线段2',
//       dataSource: generateRandomData()
//     }
//   ];
// };
// 折线图
const channelHisDataApi = async (obj: queryParamsType) => {
  // const obj = {
  //   id:props.dialogInfo.channelId,
  //   period:'1H',
  //   method:"LAST",
  //   beginTime: dataRangeValue.value[0]||moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
  //   endTime: dataRangeValue.value[1]||moment().format("YYYY-MM-DD HH:mm:ss"),
  // }
  const api = await proxy.$api();
  const res = await api.api.monitorRest.channelHisData.request(obj);
  if (res.success && res.result?.datas.length) {
    chartData.value[0].dataSource = res.result.datas.map((item: any) => {
      return {
        name: moment(item.time).format(obj.period == '1H' ? 'HH:mm' : (obj.period == '1D' ? 'MM-DD' : 'MM-DD')),
        value: item.value || 0
      };
    })
    const { name, unit } = res.result
    activeName.value = `${name}${unit}`
    tabsList.value[0].name = `${name}${unit}`
    chartData.value[0].name = `${name}${unit}`
  } else {
    chartData.value[0].dataSource = []
    emptyText.value = res.message || '暂无数据'
  }
}
// 时间选择
const handleChangeDateRange = (value: any) => {
  stopHis()
  if (!value) {
    dataRangeValue.value = []
  }
  updateParamsHis({
    id: props.dialogInfo.channelId,
    period: getPeriod.value,
    method: "LAST",
    beginTime: dataRangeValue.value[0] || moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1] || moment().format("YYYY-MM-DD HH:mm:ss"),
  })
  startHis()
}
// 查询按钮
function handleSearch() {
  stopHis()
  updateParamsHis({
    id: props.dialogInfo.channelId,
    period: getPeriod.value,
    method: "LAST",
    beginTime: dataRangeValue.value[0] || moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1] || moment().format("YYYY-MM-DD HH:mm:ss"),
  })
  startHis()
}
// 重置按钮
function handleReset() {
  dataRangeValue.value = []
  stopHis()
  updateParamsHis({
    id: props.dialogInfo.channelId,
    period: getPeriod.value,
    method: "LAST",
    beginTime: dataRangeValue.value[0] || moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1] || moment().format("YYYY-MM-DD HH:mm:ss"),
  })
  startHis()
}
// 修改 tabsEchartsChange 函数
// function tabsEchartsChange(val) {
//   console.log('tabsEchartsChange', val);
//   activeName.value = val;
//   // 根据不同的 tab 生成不同范围的数据
//   const rangeMap = {
//     沉降: [0, 120],
//     水平位移: [0, 50]
//   };
//   const range = rangeMap[val] || [0, 100];
//   const generateRangedData = () => {
//     return Array.from({ length: 24 }, (_, index) => ({
//       name: `${String(index).padStart(2, '0')}:00`,
//       value: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
//     }));
//   };
//   chartData.value = [
//     {
//       name: `${val}`,
//       dataSource: generateRangedData(),
//       areaStyleArray: [
//         ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
//         ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
//       ],
//       xAxisMarkLine: {
//         index: '12:00',
//         name: '事件发生'
//       },
//       lineStyleArray: [
//         {
//           type: 'solid',
//           color: '#4f7aff'
//         },
//         {
//           type: 'dashed',
//           color: '#1890ff'
//         }
//       ],
//       yAxisMarkLine: [
//         {
//           lineName: '事件发生',
//           yAxis: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
//         }
//       ]
//     },
//     {
//       name: `${val}2`,
//       dataSource: generateRangedData()
//     }
//   ];
// }
onBeforeUnmount(() => {
  stopHis()
})
onMounted(() => {
  // channelHisDataApi()//折线图
  startHis()
  // chartData.value = generateChartData();
});
</script>
<style lang="scss" scoped>
.dialog-info-box {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 26px;
  padding-top: 6px;
  color: #262626;

  .dialog-info {
    padding-top: 10px;
    font-size: 12px;
  }

  .search-box {
    display: flex;
    margin-top: 5px;
    margin-bottom: 10px;
    padding-right: 20px;

    :deep(.el-date-picker-box) {
      margin-right: 12px;
    }

    .button-icon {
      width: 40px;
    }
  }

  .dialog-info {
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    color: #262626;
    font-size: 12px;
    padding-left: 5px;
  }

  .dialog-info-title {
    @extend .dialog-info;
    display: flex;
    justify-content: flex-end;
    border-right: 5px solid white;

  }

  .dialog-info-grid {
    display: grid;
    grid-template-columns: 22% 78%;
    background-color: v-bind('bgColor');
    gap: 1px;
    padding-bottom: 0px;
    margin: 10px 20px 0 0;
  }
}
</style>
