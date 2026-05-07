<template>
  <div>
    <el-drawer
      v-model="visible"
      size="50%"
      :destroy-on-close="true"
      @close="customClose({isRefresh: true})"
      class="lx-device-drawer"
    >
      <template #header="{ titleClass }">
        <div class="df">
          <div :class="[titleClass, 'color3', 'fw7']">
            {{ props.type == 'look' ? '风险预警查看' : '风险预警处置' }}
          </div>
        </div>
      </template>
      <template #default>
        <div class="container">
          <RiskWarningSectionComponent  :dialogVisible="visible" :dialogInfo='info' :isShowDisposal="type!=='look'"/>
          <div class="m-title" v-if="type=='look'">
            <div class="disfr jsb ac fz14 color3 fw7">
              处置流程
            </div>
            <TimeLineCom @handleBtn="handleBtnTimeLine" :info="info"></TimeLineCom>
          </div>
        </div>
        <!-- <div class="container">
          <div>
            <div class="mb20 disfr ac jsb color3 fz14 fw7">
              基础信息：
            </div>

            <div class="color26 mb10 fz14 fw4">
              <div class="disfr ac mb20">
                <div class="mr10">风险路段:</div>
                {{ props.info.structureName ? props.info.structureName+props.info.deviceDirection+props.info.deviceMileage : '---' }}
              </div>
              <div class="disfr ac mb20">
                <div class="mr10">风险预警等级:{{ props.info.alertLevel }}</div>
              </div>

              <div class="disfr jsb ac mb20">
                <div class="mr10">
                  <div class="disfr ac">
                    <div class="mr10">预警开始时间：</div>
                    {{
                      props.info.startDate
                        ? moment(props.info.startDate).format(
                            'YYYY年MM月DD日 HH:mm:ss'
                          )
                        : '---'
                    }}
                  </div>
                </div>
                <div class="disfr ac">
                  <div class="mr10">预警结束时间：</div>
                  {{
                    props.info.endDate
                      ? moment(props.info.endDate).format(
                          'YYYY年MM月DD日 HH:mm:ss'
                        )
                      : '---'
                  }}
                </div>
              </div>
              <div class="disfr ac mb20">
                <div class="mr10">预警持续时长:</div>
                {{
                  props.info.endDate
                    ? msToTime(
                        new Date(props.info.endDate).getTime() -
                          new Date(props.info.startDate).getTime()
                      )
                    : '---'
                }}
              </div>
            </div>
            <div class="m-title mgt20 fz14 color3 fw7 mb20">风险趋势</div>
            <div class="select">
            <data-query
              :channelList="channelList"
              @channelChange="channelChange"
              @clickHandle="channelHisData"
              @removeHighChart="removeHighChart"
              @channels="channels"
              ref="dataQueryRef"
            />
          </div>
          <HighCharts :height="'305px'" :options="chartOptions" class="hCharts" v-if="isShowChart" ref="charts"/>

            <div class="m-title mgt20">
              <div class="disfr jsb ac fz14 color3 fw7">
                预警处置
                <div>
                <el-button
                  type="primary"
                  color="#4f7aff"
                  style="width: auto; font-size: 12px; font-weight: 800"
                  @click="DistributeWorkOrders"
                  >派发巡视工单</el-button
                >
                <el-button
                  type="primary"
                  color="#4f7aff"
                  style="width: auto; font-size: 12px; font-weight: 800"
                  @click="DistributeWorkOrders"
                  >信息发布</el-button
                >
                </div>
              </div>
            </div>
          </div>
        </div> -->
      </template>
      <template #footer>
        <el-button
          v-show="props.type != 'look'"
          color="#4f7aff"
          @click="handleClick(1)"
          >误报关闭</el-button
        >
        <el-button
          v-show="props.type != 'look'"
          color="#4f7aff"
          @click="handleClick(2)"
          >无需处置</el-button
        >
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
  ref,
  onMounted,
} from 'vue';
import TimeLineCom from '@/views/project/monitorAlert/Components/TimeLineCom/index.vue'//处置流程
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import {Channel, ChannelDataParam, ChannelMonitorData, FormConfig, ProjectDeviceItem} from '@/types';
import PieChart from '@/views/dashboard/components/Chart/PieChart.vue';
import { api } from '@/api/api';
import { getTimeFormat } from '@/utils';
import { ElMessage, ElForm, ElMessageBox } from 'element-plus';
import useStore from '@/store';
import moment from 'moment';
import func from 'vue-temp/vue-editor-bridge';
import RiskWarningSectionComponent from '@/views/project/visualizedOperationScreen/businessModules/operationAlert/riskWarningSectionComponent/contentPage.vue'
// import QueryComponent from './QueryComponent.vue';
import {useDetailDialog} from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/DetailDialog/useDetailDialog'
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const nowZero = new Date().setHours(0, 0, 0);
const nowLast = new Date().setHours(23, 59, 59);
// let deviceAlarmLevel = app.dictMap['vehicle_alert_type'].map(item => {
  let deviceAlarmLevel = app.dictMap['congestion_warning_level'].map(item => {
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
  name: '', //作业单名称
  laiyuan: '', //作业来源
  date: '', //结束时间
  ziben: '', //责任班组
  location: '', //作业位置
  region: '1', //图片视频
  type: '',
  value: '',
  value1: '', //资产分类
  value2: '' //所在空间
});
const rules = reactive({
  name: [{ required: true, message: '请输入作业单名称', trigger: 'blur' }],
  laiyuan: [{ required: true, message: '请选择作业来源', trigger: 'change' }],
  ziben: [{ required: true, message: '请选择责任班组', trigger: 'change' }],
  date: [{ required: true, message: '请选择结束时间', trigger: 'change' }],
  location: [{ required: true, message: '请选择作业位置', trigger: 'change' }],
  region: [{ required: true, message: '请选择图片/视频', trigger: 'change' }]
});
const options = [
  {
    value: 'Option1',
    label: 'Option1'
  }
];
const options1 = [
  {
    value: 'guide',
    label: 'Guide',
    children: [
      {
        value: 'disciplines',
        label: 'Disciplines',
        children: [
          {
            value: 'consistency',
            label: 'Consistency'
          },
          {
            value: 'feedback',
            label: 'Feedback'
          },
          {
            value: 'efficiency',
            label: 'Efficiency'
          },
          {
            value: 'controllability',
            label: 'Controllability'
          }
        ]
      }
    ]
  }
];
const srcList = [
  'https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg',
  'https://fuss10.elemecdn.com/1/34/19aa98b1fcb2781c4fba33d850549jpeg.jpeg'
];
let imageUrl='https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg,https://fuss10.elemecdn.com/1/34/19aa98b1fcb2781c4fba33d850549jpeg.jpeg'
const alertLevelClass = computed(() => {
  // console.log(props.info,222222288888,deviceAlarmLevel);
  // const levelItem = deviceAlarmLevel.find(item => item.code.split('_')[1] == props.info.alertLevelNo);
  const levelItem = deviceAlarmLevel.find(
    item => item.code == props.info.alertLevelNo
  );
  return levelItem ? levelItem.classname : 'alarm-level-default';
});
const alertLevelName = computed(() => {
 const name =app.dictMap['congestion_warning_level'].find(item => item.code == props.info.alertLevelNo).name;
  // const name =
  //   deviceAlarmLevel.find(item => item.code == props.info.alertLevelNo).name +
  //   '预警';
  return name;
});

const vehicleNmae = computed(() => {
  const name =
    app.dictMap['vehicle_alert_type'].find(item => item.code == props.info.alertType).name
  return name;
});
function msToTime(milliseconds) {
  // let minutes = Math.floor(milliseconds / 60000); // 将毫秒转换为分钟
  // if (minutes < 1) {
  //   return '0分钟'; // 不足1分钟时返回 "0分钟"
  // } else {
  //   return minutes + '分钟'; // 否则返回具体的分钟数
  // }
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
    default: {}
  }
});
const emits = defineEmits(['update:drawerVisible', 'refreshData']);

const visible = computed(() => {
  return props.drawerVisible;
});
// 自定义关闭函数：与视频报警一致，支持刷新父级列表
const customClose = (payload?: any) => {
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

const {handleClick,handleActionButton} = useDetailDialog({
  dialogInfo:props.info,
  dialogVisible:visible,
  emit: customEmit as any
})
function close() {
  removeHighChart()
  emits('update:drawerVisible', false);
}
// function handleClick(type: number) {
//   let obj = {
//     id: props.info.id,
//     alertStatus: type == 1 ? false : true, // 1误报关闭  2无需处理
//     dealStatus: type == 1 ? 'processed' : 'unprocessed', // 处置类型 1误报关闭  2无需处理
//     dealType: type == 1 ? 'false_positives' : 'unneeded' // 处置方式 1误报关闭  2无需处理
//   };
//   let handeTyleString = type == 1 ? '误报关闭' : '无需处置';
//   ElMessageBox.confirm(`是否确定${handeTyleString}？`, '提示', {
//     confirmButtonText: '确定',
//     cancelButtonText: '取消',
//     type: 'warning'
//   }).then(() => {
//     // console.log(obj);
//      handleSubmit(obj)
//   });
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
  dialogVisible.value = true;
}
async function submit() {
  if (!ruleFormRef.value) {
    console.error('表单引用未绑定');
    return;
  }
  try {
    await ruleFormRef.value.validate();
    console.log(ruleForm, 2222);
    dialogVisible.value = false;
  } catch (error) {
    ElMessage.error('请填写完整信息');
  }
  // dialogVisible.value = false;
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
let param:any = ref({})

let oldHour = ref<number>(0);
let isShowExportB = ref<boolean>(false);
let realDataInter: any = null
function channelChange(e: any,b:any) {
  removeHighChart();
  channel.value = e;
}

// 清除highchart
function removeHighChart() {
  isShowChart.value = false;
  isShowExportB.value = false;
  if(realDataInter) clearInterval(realDataInter)
}
let dataQueryRef = ref(null);
async function channelHisData(params: ChannelDataParam, isReal?: boolean) {
  removeHighChart();
  resetChartOptions();
  param.value = {...params}
  const res = await Api.api.monitorRest.channelHisData.request(params);
  if(res && res.success) {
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
    if(channel.value.maxLimit !== undefined) {
      chartOptions.value.yAxis.plotLines.push({ ...line, value: channel.value.maxLimit});
      if(!param.value.method || (param.value.method && param.value.method !== 'SUM' && param.value.method !== 'COUNT' && param.value.method !== 'INTEGRAL' && param.value.method !== 'SPREAD')) {
        chartOptions.value.yAxis.max = channel.value.maxLimit;
      }
    }
    if(channel.value.minLimit !== undefined) {
      chartOptions.value.yAxis.plotLines.push({ ...line, value: channel.value.minLimit});
      if(!param.value.method || (param.value.method && param.value.method !== 'SUM' && param.value.method !== 'COUNT' && param.value.method !== 'INTEGRAL' && param.value.method !== 'SPREAD')) {
        chartOptions.value.yAxis.min = channel.value.minLimit;
      }
    }
    if(channel.value.maxValue !== undefined) chartOptions.value.yAxis.plotLines.push({ ...line, ...valueLine, value: channel.value.maxValue});
    if(channel.value.minValue !== undefined) chartOptions.value.yAxis.plotLines.push({ ...line, ...valueLine, value: channel.value.minValue});
    if(channel.value.standard !== undefined) chartOptions.value.yAxis.plotLines.push({ ...line, color: '#A1DEC7', width: 1.5, value: channel.value.standard});
    if(param.value.method && (param.value.method === 'COUNT' || param.value.method === 'INTEGRAL')) {
      chartOptions.value.tooltip = {
        formatter: function() {
          return moment(this.x).format('YYYY-MM-DD HH:mm:ss')+'<br/><b>'+
            this.series.name + ': ' + this.y + '</b>';
        }
      }
    }
    if(isReal) {
      const time = new Date(param.value.beginTime).getTime()
      chartOptions.value.xAxis.min = time
      chartOptions.value.xAxis.max = time + 3600 * 1000
      chartOptions.value.chart.events = {
        load: function() {
          realDataInter = setInterval(function() {
            param.value = {
              ...param.value,
              beginTime: moment(Number(channelData.value[channelData.value.length - 1].time) + 1000).format('YYYY-MM-DD HH:mm:ss'),
              endTime: moment().format('YYYY-MM-DD HH:mm:ss')
            }
            if(new Date().getHours() !== oldHour.value) {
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
    if(res) ElMessage.warning(res.message);
    if(isReal) {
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
  if(res && res.success) {
    const datas = res.result.datas && res.result.datas.length > 0 ? res.result.datas.map(item => {
      return {
        time: getTimeFormat('timestamp', item.time),
        value: item.value
      }
    }) : []
    channelData.value.push(...datas);
    if(proxy.$refs.charts) proxy.$refs.charts.addPoint(datas, true);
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
        format: '{value}' + (channel.value.unit?channel.value.unit:'')
      }
    },
    xAxis: {
      type: 'datetime',
      dateTimeLabelFormats:{
        millisecond: '%H:%M:%S',
        second: '%H:%M:%S',
        minute: '%H:%M',
        hour: '%H:%M',
        day: '%m-%d',
        week: '%m-%d',
        month:'%Y-%m',
        year:'%Y'
      },
      min: undefined,
      max: undefined,
      showLastLabel: true,
      startOnTick: true,
      endOnTick: true,
      maxPadding: 0.05,
      minPadding: 0.05
    },
    tooltip:{
      formatter: function() {
        return moment(this.x).format('YYYY-MM-DD HH:mm:ss')+'<br/><b>'+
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
  if(res && res.success) {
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

// 处置流程按钮点击
const handleBtnTimeLine = ()=>{}
onMounted(async () => {
  Api = await proxy.$api();
  channels()
})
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
:deep(.el-drawer.rtl){
  top:50px!important;
  height: calc(100% - 50px);
}
</style>
