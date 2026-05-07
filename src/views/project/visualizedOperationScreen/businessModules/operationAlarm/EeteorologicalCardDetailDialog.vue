<template>
  <!-- 气象环境详情 -->
  <div class="dialog-info-box">
    <p class="dialog-info" style="font-weight: bold">基础信息</p>
    <div class="dialog-info-grid">
      <div class="dialog-info-title">气象站名称：</div>
      <div class="dialog-info">
        {{ dialogInfo.structureName || '---' }}
      </div>
      <div class="dialog-info-title">所在位置：</div>
      <div class="dialog-info">
        {{ dialogInfo?.structureName?.split('_').splice(0, Math.min(dialogInfo?.structureName?.split('_').length,
          3)).join('>') }}({{ dialogInfo?.startMileage || '--' }}~{{ dialogInfo?.endMileage || '--' }})
      </div>
      <div class="dialog-info-title">报警等级：</div>
      <div class="dialog-info">{{ dialogInfo.alertLevel || '---' }}</div>
      <div class="dialog-info-title">报警指标：</div>
      <!-- <div class="dialog-info">{{ dialogInfo.structureName ? dialogInfo?.structureName||''+dialogInfo?.deviceDirection||''+dialogInfo?.deviceMileage||'' : '---' }}</div> -->
      <div class="dialog-info">{{ dialogInfo?.indexName || '---' }}</div>
      <div class="dialog-info-title">报警设备：</div>
      <div class="dialog-info">{{ dialogInfo.deviceName || '---' }}</div>
      <div class="dialog-info-title">报警开始时间：</div>
      <div class="dialog-info">{{ dialogInfo.startDate ? moment(dialogInfo.startDate).format('YYYY年MM月DD日 HH:mm:ss') :
        '---' }}</div>
      <div class="dialog-info-title">报警结束时间：</div>
      <div class="dialog-info">{{ dialogInfo.endDate ? moment(dialogInfo.endDate).format('YYYY年MM月DD日 HH:mm:ss') : '---'
      }}</div>
      <div class="dialog-info-title" style="padding-bottom: 10px;">报警持续时长：</div>
      <div class="dialog-info" style="padding-bottom: 10px;">{{
        getFormatSeconds(dialogInfo.startDate, dialogInfo.endDate) || '---' }}</div>
    </div>
    <p class="dialog-info" style="font-weight: bold">监测数据</p>
    <div class="search-box">
      <el-date-picker v-model="dataRangeValue" value-format="YYYY-MM-DD HH:mm:ss" type="datetimerange"
        range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间" class="el-date-picker-box"
        @change='handleChangeDateRange' />
      <!-- <el-button type="primary" :icon="Search" size="small">查询</el-button> -->
      <el-button class="button-icon" type="primary" :icon="Search" size="small" @click="handleSearch"></el-button>
      <el-button class="button-icon" type="primary" icon="RefreshRight" size="small" @click="handleReset"></el-button>
    </div>
    <TabsEcharts v-if="chartData[0].dataSource.length" :optionsEcharts="optionsEcharts" :tabsList="tabsList"
      :activeName="activeName" :chartData="chartData" @tabsEchartsChange="tabsEchartsChange" />
    <LineNoData v-else :text="emptyText"></LineNoData>
  </div>
</template>
<script setup lang="ts">
import moment from 'moment';
import type { TabsPaneContext } from 'element-plus';
import { Search } from '@element-plus/icons-vue';
import TabsEcharts from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/TabsEcharts.vue';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import LineNoData from '@/components/LineNoData/index.vue'
import { getFormatSeconds } from '@/utils';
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
const emptyText = ref('暂无数据');
const dataRangeValue = ref([moment(props.dialogInfo.startDate).subtract(1, 'hour').format('YYYY-MM-DD HH:mm:ss'), moment(props.dialogInfo.startDate).add(1, 'hour').format('YYYY-MM-DD HH:mm:ss')]);
const activeName = ref('');
const tabsList = ref([
  {
    name: '',
    id: 'temperature',
  }
]);
const optionsEcharts = ref({});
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
// #region 折线定时刷新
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
// #endregion 折线定时刷新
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
// 修改 tabsEchartsChange 函数
function tabsEchartsChange(val) {
  console.log('tabsEchartsChange', val);
  activeName.value = val;
  // 根据不同的 tab 生成不同范围的数据
  const rangeMap = {
    温度: [0, 120],
  };
  const range = rangeMap[val] || [0, 100];
  const generateRangedData = () => {
    return Array.from({ length: 24 }, (_, index) => ({
      name: `${String(index).padStart(2, '0')}:00`,
      value: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
    }));
  };
  // chartData.value = [
  //   {
  //     name: `${val}`,
  //     dataSource: generateRangedData(),
  //     areaStyleArray: [
  //       ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
  //       ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
  //     ],
  //     xAxisMarkLine: {
  //       index: '12:00',
  //       name: '事件发生'
  //     },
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
  //     yAxisMarkLine: [
  //       {
  //         lineName: '事件发生',
  //         yAxis: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
  //       }
  //     ]
  //   },
  //   {
  //     name: `${val}2`,
  //     dataSource: generateRangedData()
  //   }
  // ];
}
// 折线图api
const channelHisDataApi = async (obj: queryParamsType) => {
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
// 查询
const handleSearch = () => {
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
// 重置
const handleReset = () => {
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
onBeforeUnmount(() => {
  stopHis()
})
onMounted(() => {
  startHis()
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

  .img-box {
    display: flex;
    gap: 6px;

    img {
      height: 80px;
    }
  }

  .demo-tabs {
    :deep(.el-tabs__nav-wrap) {
      &:after {
        display: none;
      }
    }
  }

  .traffic-level {
    display: inline-block;
    width: 60px;
    height: 22px;
    font-size: 12px;
    background: #e95454;
    border-radius: 5px;
    color: #fff;
    text-align: center;
    line-height: 22px;
    margin-left: 10px;
  }

  .road-monitor {
    display: inline-block;
    width: 60px;
    height: 22px;
    font-size: 12px;
    background: #1E6ACE;
    border-radius: 5px;
    color: #fff;
    text-align: center;
    line-height: 22px;
    margin-left: 10px;
  }

  .theme-color {
    background: #4f7aff;
    border: 1px solid #4f7aff;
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
    background-color: v-bind(bgColor);
    gap: 1px;
    padding-bottom: 0px;
    margin: 10px 20px 0 0;
  }
}
</style>
