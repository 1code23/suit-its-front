<template>
  <!-- 电力系统 -->
  <div class="dialog-info-box">
    <p class="dialog-info" style="font-weight: bold">基础信息</p>
    <div class="dialog-info-grid">
      <div class="dialog-info-title">变电所名称：</div>
      <div class="dialog-info">
        {{ dialogInfo.structureName || '---' }}
      </div>
      <div class="dialog-info-title">所在位置：</div>
      <div class="dialog-info">
        <!-- {{dialogInfo.structureName
              ? dialogInfo.structureName +
                '(' +
                (dialogInfo.startMileage||'--') +
                '~' +
                (dialogInfo.endMileage||'--') +
                ')'
              : '---'}} -->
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
      <div class="dialog-info" style="padding-bottom: 10px;">{{
        getFormatSeconds(dialogInfo.startDate, dialogInfo.endDate) || '---' }}</div>
    </div>
    <p class="dialog-info monitor-data">监测数据</p>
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
import { defineProps } from 'vue';
import moment from 'moment';
import type { TabsPaneContext } from 'element-plus';
import { Search } from '@element-plus/icons-vue';
import useStore from '@/store';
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
});
const { app } = useStore();
const emptyText = ref('暂无数据');
const dataRangeValue = ref([moment(props.dialogInfo.startDate).clone().subtract(1, 'days').format('YYYY-MM-DD HH:mm:ss'), moment(props.dialogInfo.startDate).clone().add(1, 'days').format('YYYY-MM-DD HH:mm:ss')]);
const activeName = ref('A相电压');
const tabsList = ref([
  {
    // name: 'A相电压',
    name: '',
    id: 'speed'
  },
]);
// const chartData = ref<any>([]);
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
// watch(
//   props.dialogInfo,
//   newVal => {
//     tabsEchartsChange(newVal)
//   },
//   { deep: true, immediate: true }
// );
const handleClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event);
};
let deviceAlarmLevel = app.dictMap['device_operation_alarm_level'].map(item => {
  return {
    ...item,
    leavel: item.code,
    classname: `alarm-level-${item.code}`
  };
});
const alertLevelName = computed(() => {
  const name =
    deviceAlarmLevel.find(item => item.code == props.dialogInfo.alertLevelNo)
      .name + '报警';
  return name;
});
function msToTime(milliseconds) {
  let minutes = Math.floor(milliseconds / 60000); // 将毫秒转换为分钟
  if (minutes < 1) {
    return '0分钟'; // 不足1分钟时返回 "0分钟"
  } else {
    return minutes + '分钟'; // 否则返回具体的分钟数
  }
}

// 修改 tabsEchartsChange 函数
function tabsEchartsChange(itemParams: any) {
  // 根据不同的 tab 生成不同范围的数据
  chartData.value = [
    {
      name: `A相电压`,
      dataSource: itemParams.echartData.map(item => ({ name: item.hour, value: item.avgSpeed }))
    }
  ];
  console.log('图表数据000', chartData.value);
}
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
onBeforeUnmount(() => {
  stopHis()
})
onMounted(() => {
  startHis()
})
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

  .monitor-data {
    display: flex;
    justify-content: space-between;
    padding-right: 20px;
    font-weight: bold;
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
    background: #1e6ace;
    border-radius: 5px;
    color: #fff;
    text-align: center;
    line-height: 22px;
    margin-left: 10px;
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
