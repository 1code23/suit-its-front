<template>
  <div>
    <el-drawer v-model="visible" size="50%" :destroy-on-close="true" @close="customClose({isRefresh: true})" class="lx-device-drawer">
      <template #header="{ titleClass }">
        <div class="df">
          <div :class="[titleClass, 'color3', 'fw7']">
            {{ props.type == 'look' ? '报警查看' : '报警处置' }}
          </div>
        </div>
      </template>
      <template #default>
        <div class="container">
          <div>
            <div class="mb20 disfr ac color3 fz14 fw7">
              报警信息：<div :class="['alarm-level-box', alertLevelClass]">{{ alertLevelName }}</div>
            </div>
            <div class="disfr jsb">
              <div class="mb20 color26 w33 fz12 fw4">
                <div>
                  <div class="color8c mb8">报警设备</div>
                  {{ props.info.deviceName ? props.info.deviceName : '---' }}
                </div>
                <div>
                  <div class="color8c mb8 mt20">空间里程</div>
                  {{
                    props.info.deviceMileage ? props.info.deviceMileage : '---'
                  }}
                </div>
                <div>
                  <div class="color8c mb8 mt20">报警持续时长</div>
                  {{
                    getFormatSeconds(props.info.startDate, props.info.endDate)
                    || '---'
                  }}
                </div>
              </div>
              <div class="mb20 color26 borderLRd9 borderBox w33 mlr20 plr20 fz12 fw4">
                <div>
                  <div class="color8c mb8">设备编码</div>
                  {{ props.info.deviceCode ? props.info.deviceCode : '---' }}
                </div>
                <div>
                  <div class="color8c mb8 mt30">报警开始时间</div>
                  {{
                    props.info.startDate
                      ? moment(props.info.startDate).format(
                        'YYYY年MM月DD日 HH:mm:ss'
                      )
                      : '---'
                  }}
                </div>
              </div>
              <div class="mb20 color26 w33 fz12 fw4">
                <div>
                  <div class="color8c mb8">所在空间</div>
                  {{ props.info.structureName ?
                    props.info.structureName + '(' + props.info.structureStartMileage + '~' +
                    props.info.structureEndMileage + ')' :
                    '---' }}
                </div>
                <div>
                  <div class="color8c mb8 mt30">报警结束时间</div>
                  {{
                    props.info.endDate
                      ? moment(props.info.endDate).format(
                        'YYYY年MM月DD日 HH:mm:ss'
                      )
                      : '---'
                  }}
                </div>
              </div>
            </div>
          </div>
          <div class="m-title mb8 fz14 color3 fw7">实时监测</div>
          <div class="select" v-if="false">
            <data-query :channelList="channelList" @channelChange="channelChange" @clickHandle="channelHisData"
              @removeHighChart="removeHighChart" @channels="channels" ref="dataQueryRef" />
          </div>
          <div class="search-box">
            <el-date-picker v-model="dataRangeValue" value-format="YYYY-MM-DD HH:mm:ss" type="datetimerange"
              range-separator="至" start-placeholder="开始时间" end-placeholder="结束时间" style="margin-right:12px"
              @change='handleChangeDateRange' />
            <el-button class="button-icon" type="primary" :icon="Search" size="small" @click="handleSearch"></el-button>
            <el-button class="button-icon" type="primary" icon="RefreshRight" size="small"
              @click="handleReset"></el-button>
          </div>
          <TabsEcharts v-if="chartData[0].dataSource.length" :tabsList="tabsList" :activeName="activeName"
            :chartData="chartData" :optionsEcharts="optionsEcharts" @tabsEchartsChange="tabsEchartsChange"
            :tipFormatter=tipFn />
          <!-- :tipFormatter=tipFn -->
          <LineNoData v-else :text="emptyText"></LineNoData>
          <div class="m-title" v-if="type == 'handle'">
            <div class="disfr jsb ac fz14 color3 fw7">
              报警处置
              <el-button style="width: auto;font-size: 12px;font-weight:800;" color="#4f7aff"
                @click="DistributeWorkOrders">派发巡视工单</el-button>
            </div>
          </div>
          <div class="m-title" v-if="type == 'look'">
            <div class="disfr jsb ac fz14 color3 fw7">
              处置流程
            </div>
            <TimeLineCom :info='info' @handleBtn="handleBtnTimeLine"></TimeLineCom>
          </div>
        </div>
      </template>
      <template #footer>
        <el-button v-show="props.type != 'look'" color="#4f7aff" @click="handleClick(1)">误报关闭</el-button>
        <el-button v-show="props.type != 'look'" color="#4f7aff" @click="handleActionButton('上报缺陷')">上报缺陷</el-button>
        <el-button v-show="props.type != 'look'" color="#4f7aff" @click="handleClick(2)">无需处置</el-button>
        <el-button @click="customClose({isRefresh: true})">取消</el-button>
      </template>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  reactive,
  toRefs,
  getCurrentInstance,
  watch,
  ref, onMounted
} from 'vue';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { Channel, ChannelDataParam, ChannelMonitorData, FormConfig, ProjectDeviceItem } from '@/types';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue';
import { api } from '@/api/api';
import { getNameByCode, getTimeFormat, getFormatSeconds } from '@/utils';
import { ElMessage, ElForm, ElMessageBox, dayjs } from 'element-plus';

import { Search } from '@element-plus/icons-vue';
import TabsEcharts from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/TabsEcharts.vue';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import LineNoData from '@/components/LineNoData/index.vue'

import TimeLineCom from '@/views/project/monitorAlert/Components/TimeLineCom/index.vue'//处置流程
import useStore from '@/store';
import moment from 'moment';
import { useDetailDialog } from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/DetailDialog/useDetailDialog'
const notifyVisualizedScreenWrap: any = inject('notifyVisualizedScreenWrap');
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const nowZero = new Date().setHours(0, 0, 0);
const nowLast = new Date().setHours(23, 59, 59);
let deviceAlarmLevel = app.dictMap['device_operation_alarm_level'].map(item => {
  return {
    ...item,
    leavel: item.code,
    classname: `alarm-level-${item.code}`
  };
});
import type {
  FormItemProps,
  FormProps,
  FormInstance,
  FormRules
} from 'element-plus';
import DataQuery from "@/views/project/monitorAlert/deviceAlarm/components/dataQuery.vue";

const labelPosition = ref<FormProps['labelPosition']>('right');
const itemLabelPosition = ref<FormItemProps['labelPosition']>('top');
interface RuleForm {
  name: string;
  region: string;
  type: string;
  value: string;
}
// 定义表单的 ref，并明确类型为 ElForm
const ruleFormRef = ref<InstanceType<typeof ElForm>>();
const ruleForm = reactive({
  name: '',//作业单名称
  laiyuan: '',//作业来源
  date: '',//结束时间
  ziben: '',//责任班组
  location: '',//作业位置
  region: '1',//图片视频
  type: '',
  value: '',
  value1: '',//资产分类
  value2: ''//所在空间
});
const tipFn = (params: any) => {
  let res = ''
  let total = ''
  let code = ''
  let text = ''
  params.forEach((param: any) => {
    res += param.axisValue

    total += param.marker + param.seriesName + `<span style="padding-left:20px;">${param.value==1? '正常' : '故障'}</span>`
    // total += param.marker + param.seriesName + `<span style="padding-left:20px;">${param.value}</span>`
    code += '故障码: ' + param.data.faultCode
    text += '故障描述: ' + param.data.faultDetail
  })
  return res + '<br/>' + total + '<br/>' + code + '<br/>' + text;
}
const alertLevelClass = computed(() => {
  const levelItem = deviceAlarmLevel.find(
    item => item.code == props.info.alertLevelNo
  );
  return levelItem ? levelItem.classname : 'alarm-level-default';
});
const alertLevelName = computed(() => {
  const name =
    deviceAlarmLevel.find(item => item.code == props.info.alertLevelNo)?.name +
    '报警';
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
const props = defineProps({
  drawerVisible: {
    type: Boolean,
    default: false
  },
  id: {
    type: Number,
    default: 0
  },
  type: {
    type: String,
    default: 'look'
  },
  info: {
    type: Object,
    default: () => { }
  }
});
const emits = defineEmits(['update:drawerVisible', 'refreshData']);

const visible = computed(() => {
  return props.drawerVisible;
});
// 自定义关闭函数：与视频报警一致，支持在处置完成后刷新父级列表
const customClose = (payload?: any) => {
  removeHighChart()
  emits('update:drawerVisible', false);
  if (payload?.isRefresh && props.type != 'look') {
    emits('refreshData');
  }
}

// 拦截 useDetailDialog 内部的 closeDialog 事件
const customEmit = (event: string, ...args: any[]) => {
  if (event === 'closeDialog') {
    customClose(args[0]);
  } else {
    emits(event as any, ...args);
  }
}

const { handleClick, handleActionButton } = useDetailDialog({ dialogInfo: props.info, dialogVisible: visible, emit: customEmit as any })
function close() {
  customClose();
}
// function handleClick(type: number) {
//   let obj = {
//     id: props.info.id,
//     alertStatus: type == 1 ? false : true, // 1误报关闭  2无需处理
//     dealStatus: type == 1 ? 'processed' : 'unprocessed', // 处置类型 1误报关闭  2无需处理
//     dealType: type == 1 ? 'false_positives' : 'unneeded', // 处置方式 1误报关闭  2无需处理
//   }
//   let handeTyleString = type == 1 ? '误报关闭' : '无需处置';
//   ElMessageBox.confirm(
//     `是否确定${handeTyleString}？`,
//     '提示',
//     {
//       confirmButtonText: '确定',
//       cancelButtonText: '取消',
//       type: 'warning',
//     }
//   )
//     .then(() => {
//       handleSubmit(obj)
//     })
// }
// async function handleSubmit(obj) {
//   const api = await proxy.$api();
//   const res = await api.api.opAlertRest.deal.request(obj);
//   if (res && res.success) {
//     emits('refreshData');
//     close();
//   } else {
//     if (res) ElMessage.error(res.message);
//   }
// }
let dialogVisible = ref(false);
function DistributeWorkOrders() {
  // dialogVisible.value = true;
  notifyVisualizedScreenWrap(
    'EmergencyRescue',
    Object.assign(props.info, {
      planEndTime: dayjs(new Date()).add(5, 'hour').valueOf(),
      emergencyOrderClass: 'em_inspection',
      sourceStructureId: props.info.structureId,
      sourceId: props.info.id,
      sourceType: 'op_alert',
      comeinType: 'alertDetails',//区分来源 从路网运行监测模块中的报警页面处置按钮操作页面中点击派发巡视工单sourceType:'op_alert'
      dialogTitle: `【${props.info.structureName}】派发巡视工单`
    })
  );
}

// region 时程曲线相关
let Api = {} as any;
// 跟时程曲线有关
let channelList = ref<Channel[]>([]);
let channelParam = ref<api.DeviceIdDto>({});
let channel = ref<any>({});
// 查询通道一段时间的数据
let channelData = ref<ChannelMonitorData[]>([]);
let isShowChart = ref<boolean>(false);
let chartOptions = ref<any>({});
let line = {
  color: '#FFCECE',
  dashStyle: 'Solid',
  width: 1.5,
  value: 0,
  zIndex: 5
}
const valueLine = {
  color: 'rgba(255,217,159,0.8)',
  dashStyle: 'Dash',
  width: 2
}
let param: any = ref({})

let oldHour = ref<number>(0);
let isShowExportB = ref<boolean>(false);
let realDataInter: any = null
function channelChange(e: any, b: any) {
  removeHighChart();
  channel.value = e;
}

// 清除highchart
function removeHighChart() {
  isShowChart.value = false;
  isShowExportB.value = false;
  if (realDataInter) clearInterval(realDataInter)
}
let dataQueryRef = ref(null);
async function channelHisData(params: ChannelDataParam, isReal?: boolean) {
  removeHighChart();
  resetChartOptions();
  param.value = { ...params }
  const res = await Api.api.monitorRest.channelHisData.request(params);
  if (res && res.success) {
    oldHour.value = new Date(params.endTime).getHours();
    channelData.value = res.result.datas.map(item => {
      return {
        time: getTimeFormat('timestamp', item.time),
        value: item.value
      }
    });
    chartOptions.value.series[0].name = param.value.method ? channel.value.name + '（' + getNameByCode(param.value.method, 'statistic_method') + '）' : channel.value.name;
    chartOptions.value.series[0].data = channelData.value.map(item => {
      return {
        x: item.time,
        y: item.value
      }
    })
    if (channel.value.maxLimit !== undefined) {
      chartOptions.value.yAxis.plotLines.push({ ...line, value: channel.value.maxLimit });
      if (!param.value.method || (param.value.method && param.value.method !== 'SUM' && param.value.method !== 'COUNT' && param.value.method !== 'INTEGRAL' && param.value.method !== 'SPREAD')) {
        chartOptions.value.yAxis.max = channel.value.maxLimit;
      }
    }
    if (channel.value.minLimit !== undefined) {
      chartOptions.value.yAxis.plotLines.push({ ...line, value: channel.value.minLimit });
      if (!param.value.method || (param.value.method && param.value.method !== 'SUM' && param.value.method !== 'COUNT' && param.value.method !== 'INTEGRAL' && param.value.method !== 'SPREAD')) {
        chartOptions.value.yAxis.min = channel.value.minLimit;
      }
    }
    if (channel.value.maxValue !== undefined) chartOptions.value.yAxis.plotLines.push({ ...line, ...valueLine, value: channel.value.maxValue });
    if (channel.value.minValue !== undefined) chartOptions.value.yAxis.plotLines.push({ ...line, ...valueLine, value: channel.value.minValue });
    if (channel.value.standard !== undefined) chartOptions.value.yAxis.plotLines.push({ ...line, color: '#A1DEC7', width: 1.5, value: channel.value.standard });
    if (param.value.method && (param.value.method === 'COUNT' || param.value.method === 'INTEGRAL')) {
      chartOptions.value.tooltip = {
        formatter: function () {
          return moment(this.x).format('YYYY-MM-DD HH:mm:ss') + '<br/><b>' +
            this.series.name + ': ' + this.y + '</b>';
        }
      }
    }
    if (isReal) {
      const time = new Date(param.value.beginTime).getTime()
      chartOptions.value.xAxis.min = time
      chartOptions.value.xAxis.max = time + 3600 * 1000
      chartOptions.value.chart.events = {
        load: function () {
          realDataInter = setInterval(function () {
            param.value = {
              ...param.value,
              beginTime: moment(Number(channelData.value[channelData.value.length - 1].time) + 1000).format('YYYY-MM-DD HH:mm:ss'),
              endTime: moment().format('YYYY-MM-DD HH:mm:ss')
            }
            if (new Date().getHours() !== oldHour.value) {
              param.value.beginTime = moment().format('YYYY-MM-DD HH') + ':00:00';
              chartOptions.value.series[0].data = [];
              oldHour.value = new Date().getHours();
              const time = new Date(param.value.beginTime).getTime()
              chartOptions.value.xAxis.min = time
              chartOptions.value.xAxis.max = time + 3600 * 1000
            }
            realHandle(param.value);
          }, 2000);
        }
      }
    } else {
      chartOptions.value.xAxis.min = new Date(param.value.beginTime).getTime();
      chartOptions.value.xAxis.max = new Date(param.value.endTime).getTime();
    }
    isShowChart.value = true;
    isShowExportB.value = true;
  } else {
    if (res) ElMessage.warning(res.message);
    if (isReal) {
      setTimeout(() => {
        if (dataQueryRef.value) {
          dataQueryRef.value.clickHandle(); // 调用子组件的 clickHandle 方法
        }
      }, 3000);
    }
  }
}

// 实时更新
async function realHandle(params: ChannelDataParam) {
  const res = await Api.api.monitorRest.channelHisData.request(params);
  if (res && res.success) {
    const datas = res.result.datas && res.result.datas.length > 0 ? res.result.datas.map(item => {
      return {
        time: getTimeFormat('timestamp', item.time),
        value: item.value
      }
    }) : []
    channelData.value.push(...datas);
    if (proxy.$refs.charts) proxy.$refs.charts.addPoint(datas, true);
    // charts.value.addPoint(res.result.datas);
  }
}

function resetChartOptions() {
  chartOptions.value = {
    chart: {
      type: 'line',
      zoomType: 'x',
      resetZoomButton: {
        position: {
          x: -95,
          y: 0
        },
        relativeTo: 'chart'
      },
      spacingTop: 60
    },
    yAxis: {
      title: {
        text: null
      },
      plotLines: [] as any[],
      labels: {
        format: '{value}' + (channel.value.unit ? channel.value.unit : '')
      }
    },
    xAxis: {
      type: 'datetime',
      dateTimeLabelFormats: {
        millisecond: '%H:%M:%S',
        second: '%H:%M:%S',
        minute: '%H:%M',
        hour: '%H:%M',
        day: '%m-%d',
        week: '%m-%d',
        month: '%Y-%m',
        year: '%Y'
      },
      min: undefined,
      max: undefined,
      showLastLabel: true,
      startOnTick: true,
      endOnTick: true,
      maxPadding: 0.05,
      minPadding: 0.05
    },
    tooltip: {
      formatter: function () {
        return moment(this.x).format('YYYY-MM-DD HH:mm:ss') + '<br/><b>' +
          this.series.name + ': ' + this.y + channel.value.unit + '</b>';
      }
    } as any,
    series: [
      {
        name: '',
        turboThreshold: 0,
        data: [] as any[],
        lineWidth: 1.5,
        marker: {
          enabled: false,
          radius: 0,
        },
        color: '#1890FF'
      }
    ]
  }
}

async function channels(isTreeClick?: boolean, node?: any) {
  // channelParam.value.deviceId = device.id;
  channelParam.value.deviceId = 15062;
  // state.device = device;
  const res = await Api.api.deviceRest.channels.request(channelParam.value);
  if (res && res.success) {
    channelList.value = res.result;
    // if(res.result.length > 0) {
    //   if(JSON.stringify(channel.value) !== '{}' && !channel.value.code) {
    //     channel.value = channelChange(res.result[0]);
    //   } else {
    //     const index = res.result.findIndex((item: any) => item.code === channel.value.code);
    //     index !== -1 ? channelChange(res.result[index]) : channelChange(res.result[0]);
    //   }
    // } else {
    //   channel.value = {}
    // }
  }
  removeHighChart();
}
// endregion

// 事件处置按钮带年纪
const handleBtnTimeLine = (text: string) => [
  console.log(text, '999999986')
]
onMounted(async () => {
  // Api = await proxy.$api();
  // channels()
  startHis()
})
onBeforeUnmount(() => {
  stopHis()
})
// 新版实时监测相关start
const emptyText = ref('暂无数据');
const dataRangeValue = ref([moment().clone().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"), moment().clone().add(1, 'days').format("YYYY-MM-DD HH:mm:ss")]);


const activeName = ref('运行状态');
const tabsList = ref([
  {
    name: '运行状态',
    id: 'deformation'
  }
]);
const optionsEcharts = ref({
  xAxis: {
    axisLabel: {
      rotate: 40
    }
  },
});
const chartData = ref<any>([
  {
    name: '运行状态',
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
// #region 定时刷新折线图
interface queryParamsType {
  beginTime: string,
  endTime: string,
  // period: string,
  // method: string,
  codeList: string[],
  deviceId: number
}
const queryParams = ref<queryParamsType>({
  beginTime: dataRangeValue.value[0] || moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
  endTime: dataRangeValue.value[1] || moment().format("YYYY-MM-DD HH:mm:ss"),
  // period: getPeriod.value,
  // method: "LAST",
  codeList: props.info.channelCode ? ["faultDetail", "faultCode", props.info.channelCode] : ["faultDetail", "faultCode"],
  // codeList: [
  //   "devStatus"
  // ],
  // deviceId: 78
  deviceId: props.info.deviceId
})
const getDataList = async (value: queryParamsType) => {
  if (!dataRangeValue.value.length) {//时间框也没有值 每次定时要更新时间
    updateParamsHis({
      beginTime: moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
      endTime: moment().format("YYYY-MM-DD HH:mm:ss"),
      // period: getPeriod.value,
      codeList: props.info.channelCode ? ["faultDetail", "faultCode", props.info.channelCode] : ["faultDetail", "faultCode"],
      deviceId: props.info.deviceId
    })
  }
  await channelHisDataByCode(value)
}
const { start: startHis, stop: stopHis, updateParams: updateParamsHis } = refreshInterval<queryParamsType>(
  getDataList,
  15000,
  queryParams.value
)
// #endregion 定时刷新折线图
// 折线图api
const channelHisDataByCode = async (obj: queryParamsType) => {
  try {
    const api = await proxy.$api();
    const res = await api.api.monitorRest.channelHisDataByCode.request(obj);
    if (res.success && res.result) {
      chartData.value[0].dataSource = res.result.map((item: any) => {
        return {
          faultDetail: item.faultDetail || '',
          faultCode: item.faultCode || '',
          name: moment(item.time).format(obj.period == '1H' ? 'HH:mm' : (obj.period == '1D' ? 'MM-DD' : 'MM-DD')),
          value: item.devStatus || 0
        };
      })
    } else {
      emptyText.value = res.message || '暂无数据'
      chartData.value[0].dataSource = []
    }
  } catch (err) {
    chartData.value[0].dataSource = []
  }
}
// 查询
const handleSearch = () => {
  stopHis()
  updateParamsHis({
    beginTime: dataRangeValue.value[0] || moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1] || moment().format("YYYY-MM-DD HH:mm:ss"),
    // period: getPeriod.value,
    deviceId: props.info.deviceId
  })
  startHis()
}
// 重置
const handleReset = () => {
  dataRangeValue.value = []
  stopHis()
  updateParamsHis({
    beginTime: dataRangeValue.value[0] || moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1] || moment().format("YYYY-MM-DD HH:mm:ss"),
    // period: getPeriod.value,
    deviceId: props.info.deviceId
  })
  startHis()
}
// 时间选择变化
const handleChangeDateRange = (value: any) => {
  stopHis()
  if (!value) {
    dataRangeValue.value = []
  }
  updateParamsHis({
    beginTime: dataRangeValue.value[0] || moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1] || moment().format("YYYY-MM-DD HH:mm:ss"),
    // period: getPeriod.value,
    deviceId: props.info.deviceId
  })
  startHis()
}
// 修改 tabsEchartsChange 函数
function tabsEchartsChange(val) {
  console.log('tabsEchartsChange', val);
  activeName.value = val;
  // 根据不同的 tab 生成不同范围的数据
  const rangeMap = {
    沉降: [0, 120],
    水平位移: [0, 50]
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
// 新版实时监测相关end
</script>

<style scoped lang="scss">
@import 'src/styles/mods/roadMonitor';
@import 'src/styles/mods/common';

.alarm-level {
  background-color: #ffb800;
  width: 80px;
  height: 20px;
  border: 1px solid #ffb800;
  color: #fff;
}

:deep .el-dialog {
  width: 90% !important;
}

:deep(.el-drawer.rtl) {
  top: 50px !important;
  height: calc(100% - 50px);
}

:deep(.el-drawer__footer) {
  padding-bottom: 10px;
}
</style>
