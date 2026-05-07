<template>
  <div class="dialog-info-box">
    <p class="dialog-info" style="font-weight: bold">基础信息</p>
    <div class="dialog-info-grid">
      <div class="dialog-info-title">报警路段：</div>
      <div class="dialog-info" style="display: flex">
        {{ dialogInfo?.structureName?.split('_').splice(0, Math.min(dialogInfo?.structureName?.split('_').length,
          3)).join('>') }}({{ dialogInfo?.startMileage || '--' }}~{{ dialogInfo?.endMileage || '--' }})
      </div>
      <div class="dialog-info-title">拥堵等级：</div>
      <div class="dialog-info" style="display: flex">
        {{ alertLevelName }}
        <div :class="['alarm-level-box', alertLevelClass]" style="margin-left: 10px">
          {{ dialogInfo.alertLevel }}
        </div>
      </div>
      <div class="dialog-info-title">报警开始时间：</div>
      <div class="dialog-info">{{ dialogInfo.startDate ? moment(dialogInfo.startDate).format('YYYY年MM月DD日 HH:mm:ss') :
        '---' }}</div>
      <div class="dialog-info-title">报警结束时间：</div>
      <div class="dialog-info">{{ dialogInfo.endDate ? moment(dialogInfo.endDate).format('YYYY年MM月DD日 HH:mm:ss') : '---'
      }}</div>
      <div class="dialog-info-title">报警持续时长</div>
      <div class="dialog-info">{{ getFormatSeconds(dialogInfo.startDate, dialogInfo.endDate) || '--' }}</div>
    </div>
    <p class="dialog-info" style="font-weight: bold">监测数据</p>
    <div class="search-box">
      <el-date-picker v-model="dataRangeValue" value-format="YYYY-MM-DD HH:mm:ss" type="datetimerange"
        :clearable="false" start-placeholder="请选择开始时间" end-placeholder="请选择结束时间" class="el-date-picker-box" />
      <el-button type="primary" :icon="Search" size="small" @click="handleSearch">查询</el-button>
    </div>
    <TabsEcharts :tabsList="tabsList" :activeName="activeName" :chartData="chartData"
      @tabsEchartsChange="tabsEchartsChange" />
  </div>
</template>
<script setup lang="ts">
import useStore from '@/store';
import type { TabsPaneContext } from 'element-plus';
import { Search } from '@element-plus/icons-vue';
import * as echarts from 'echarts';
import Echarts from './components/echarts.vue';
import moment from 'moment';
import TabsEcharts from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/TabsEcharts.vue';
import { getFormatSeconds } from '@/utils';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
const { proxy }: any = getCurrentInstance()
const { app } = useStore();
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
let deviceAlarmLevel = app.dictMap['congestion_level'].map((item: any) => {
  return {
    ...item,
    leavel: item.code,
    classname: `alarm-level-${item.code}`
  };
});
const dataRangeValue = ref([moment(props.dialogInfo.startDate).clone().subtract(1, 'hour').format('YYYY-MM-DD HH:mm:ss'), moment(props.dialogInfo.startDate).clone().add(1, 'hour').format('YYYY-MM-DD HH:mm:ss')]);
const dateDay = ref(moment().format('YYYY-MM-DD'))//存储日期
const activeName = ref('平均车速');
const nowActiveName = ref('平均车速')//选中的折线tab
const tabsList = ref([
  {
    name: '平均车速',
    id: 'averageSpeed',
  },
  {
    name: '车流量',
    id: 'trafficFlow'
  },
  {
    name: '剩余通行能力',
    id: 'remainingCapacity'
  }
]);
const chartData = ref([
  {
    name: '',
    dataSource: [],
    yAxisMarkLine: [
      {
        lineName: '严重拥堵限值',
        yAxis: 20,
        lineColor: 'red',
      }, {
        lineName: '中度拥堵限值',
        yAxis: 40,
        lineColor: 'orange',
      }, {
        lineName: '一般拥堵限值',
        yAxis: 60,
        lineColor: 'yellow',
      }
    ],
    areaStyleArray: [
      ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
      ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
    ],
  },
]);

const alertLevelName = computed(() => {
  const name = app.dictMap['congestion_level'].find(
    item => item.code == props.dialogInfo.alertLevelNo
  ).name;
  return name;
});
const alertLevelClass = computed(() => {
  const levelItem = deviceAlarmLevel.find(
    item => item.code == props.dialogInfo.alertLevelNo
  );
  return levelItem ? levelItem.classname : 'alarm-level-default';
});
const handleSearch = () => {
  tabsEchartsChange(nowActiveName.value)
}
// 修改 tabsEchartsChange 函数
function tabsEchartsChange(val: string) {
  nowActiveName.value = val
  stopHis()
  updateParamsHis({
    startDate: dataRangeValue.value[0],
    endDate: dataRangeValue.value[1]
  })
  startHis()
}
// 获取折线图
async function transferApi(path: string, key: string, obj?: any) {
  const params = {
    array: true,
    method: "post",
    params: {
      // structureIds: "2521",
      // date: "2025-04-20",
      structureIds: props.dialogInfo.structureId,
      startDate: obj.startDate || dataRangeValue.value[0],
      endDate: obj.endDate || dataRangeValue.value[1]
    },
    path
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(params)
  if (res.success) {
    chartData.value[0].dataSource = res.result.map((item: any) => {
      return {
        name: (item.date ? moment(item.date).format('YYYY/MM/DD') : '') + ' ' + ((item.hour.length == 1 ? '0' + item.hour : item.hour) + ':' + (item.minute.length == 1 ? '0' + item.minute : item.minute) + ':00'),
        value: item[key] || 0
      };
    })
  }
}
// 时间范围选择
// #region 实时刷新
interface queryParamsType {
  startDate: string,
  endDate: string
}
const getDataList = async (params: queryParamsType) => {
  if (nowActiveName.value == '平均车速') {
    await transferApi('/trafficDirectionSection/avgSpeed', 'avgSpeed', params)//平均车速
  }
  if (nowActiveName.value == '车流量') {
    await transferApi('/trafficDirectionSection/vehNum', 'totalVehNum', params)//车流量
  }
  if (nowActiveName.value == '剩余通行能力') {
    await transferApi('/trafficDirectionSection/countTrafficCapacityByPredict', 'trafficCapacity', params)//剩余通行能力
  }
}
const { start: startHis, stop: stopHis, updateParams: updateParamsHis } = refreshInterval<queryParamsType>(
  getDataList,
  60000,
  {} as any
)
// #endregion 实时刷新
onMounted(() => {
  startHis()
});
</script>
<style lang="scss" scoped>
@import 'src/styles/mods/roadMonitor';
@import 'src/styles/mods/common';

.alarm-level {
  background-color: #ffb800;
  width: 80px;
  height: 20px;
  border: 1px solid #ffb800;
  color: #fff;
}

.dialog-info-box {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 26px;
  padding-top: 6px;
  color: #262626;

  .search-box {
    display: flex;
    margin-top: 5px;
    margin-bottom: 10px;
    padding-right: 20px;

    :deep(.el-date-picker-box) {
      margin-right: 12px;
    }
  }

  .dialog-info {
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    color: #262626;
    font-size: 12px;
    padding-left: 5px;
    padding-top: 10px;
    font-size: 12px;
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
    // background-color: #f5f8ff;
    background-color: v-bind(bgColor);
    gap: 1px;
    padding-bottom: 0px;
    margin: 10px 20px 0 0;
  }
}
</style>
