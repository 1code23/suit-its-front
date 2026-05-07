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
            {{ props.type == 'look' ? '气象报警查看' : '气象报警处置' }}
          </div>
        </div>
      </template>
      <template #default>
         <div class="container">
            <EeteorologicalCardDetailDialog :dialogInfo='info' bgColor='#fff'/>
            <div class="m-title" v-if="type=='handle'">
              <div class="disfr jsb ac fz14 color3 fw7">
                报警处置
                <el-button style="width: auto;font-size: 12px;font-weight:800;" color="#4f7aff" @click="DistributeWorkOrders">派发巡视工单</el-button>
              </div>
            </div>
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
              <div class="disfr jsb ac mb20">
                <div class="disfr ac">
                  <div class="mr10">气象站名称：</div>
                  {{ props.info.structureName ? structureName : '---' }}
                </div>
                <div class="disfr ac">
                  <div class="mr10">所在位置:</div>
                {{ props.info.structureName ? props.info.structureName+'('+props.info.structureStartMileage+'~'+props.info.structureEndMileage+')' : '---' }}
                </div>
              </div>
              <div class="disfr jsb ac mb20">
                <div class="disfr ac">
                  <div class="mr10">报警等级：</div>
                  {{ props.info.alertLevel ?  props.info.alertLevel : '---' }}
                </div>
                <div class="disfr ac">
                  <div class="mr10">报警指标:</div>
                {{ props.info.structureName ? props.info.structureName+props.info.deviceDirection+props.info.deviceMileage : '---' }}
                </div>
              </div>

              <div class="disfr ac mb20">
                <div class="mr10">报警设备:</div>
                {{ props.info.deviceName ? props.info.deviceName : '---' }}
              </div>
              <div class="disfr jsb ac mb20">
                <div class="mr10">
                  <div class="disfr ac">
                    <div class="mr10">报警开始时间：</div>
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
                  <div class="mr10">报警结束时间：</div>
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
                <div class="mr10">报警持续时长:</div>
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
            <div class="m-title mgt20 fz14 color3 fw7 mb20">监测数据</div>
            <div class="select" v-if="false">
            <data-query
              :channelList="channelList"
              @channelChange="channelChange"
              @clickHandle="channelHisData"
              @removeHighChart="removeHighChart"
              @channels="channels"
              ref="dataQueryRef"
            />
          </div>

          <div class="search-box">
            <el-date-picker
              v-model="dataRangeValue"
              value-format="YYYY-MM-DD HH:mm:ss"
              type="datetimerange"
              range-separator="至"
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              style="margin-right:12px"
              @change='handleChangeDateRange'
            />
            <el-button class="button-icon" type="primary" :icon="Search" size="small" @click="handleSearch"></el-button>
            <el-button class="button-icon" type="primary" icon="RefreshRight" size="small" @click="handleReset"></el-button>
          </div>
          <TabsEcharts v-if="chartData[0].dataSource.length" :optionsEcharts="optionsEcharts"
            :tabsList="tabsList"
            :activeName="activeName"
            :chartData="chartData"
            @tabsEchartsChange="tabsEchartsChange"
          />
          <LineNoData v-else :text="emptyText"></LineNoData>
            <div class="m-title mgt20">
              <div class="disfr jsb ac fz14 color3 fw7">
                报警处置
                <el-button
                  type="primary"
                  color="#4f7aff"
                  style="width: auto; font-size: 12px; font-weight: 800"
                  @click="DistributeWorkOrders"
                  >派发巡视工单</el-button
                >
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
        <el-button v-show="props.type != 'look'" color="#4f7aff" @click="handleActionButton('上报事件')"
          >上报事件</el-button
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
    <!-- <el-dialog
      v-model="dialogVisible"
      title="新增巡视工单"
      :before-close="handleClose"
      width="800"
    >
      <el-form
        ref="ruleFormRef"
        :model="ruleForm"
        :rules="rules"
        label-width="auto"
        class="demo-ruleForm"
        :size="formSize"
        status-icon
      >
        <div class="disfr">
          <div class="w32 pr20">
            <el-form-item
              label="作业单名称"
              :label-position="itemLabelPosition"
              prop="name"
            >
              <el-input v-model="ruleForm.name" />
            </el-form-item>
            <el-form-item label="设备编码" :label-position="itemLabelPosition">
              <el-input v-model="ruleForm.name" />
            </el-form-item>
            <el-form-item label="设备编码" :label-position="itemLabelPosition">
              <el-select
                v-model="ruleForm.value"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="作业备注" :label-position="itemLabelPosition">
              <el-input
                v-model="ruleForm.name"
                style="width: 240px"
                :autosize="{ minRows: 2, maxRows: 4 }"
                type="textarea"
                placeholder="Please input"
              />
            </el-form-item>
          </div>
          <div class="w32 pr20">
            <el-form-item label="资产分类" :label-position="itemLabelPosition">
              <div style="width: 100%">
                <el-cascader
                  v-model="ruleForm.value1"
                  :options="options1"
                  @change="handleChange"
                />
              </div>
            </el-form-item>
            <el-form-item
              label="作业来源"
              :label-position="itemLabelPosition"
              prop="laiyuan"
            >
              <el-select
                v-model="ruleForm.laiyuan"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
                />
              </el-select>
            </el-form-item>
            <el-form-item
              label="结束时间"
              :label-position="itemLabelPosition"
              prop="date"
            >
              <el-date-picker
                v-model="ruleForm.date"
                type="datetime"
                placeholder="请选择结束时间"
              />
            </el-form-item>
            <el-form-item label="作业备注" :label-position="itemLabelPosition"
              ><el-button type="primary">选择位置</el-button>
            </el-form-item>
          </div>
          <div class="w32 pr20">
            <el-form-item label="所在空间" :label-position="itemLabelPosition">
              <el-input v-model="ruleForm.value2" />
            </el-form-item>
            <el-form-item
              label="责任班组"
              :label-position="itemLabelPosition"
              prop="ziben"
            >
              <el-select
                v-model="ruleForm.ziben"
                placeholder="Select"
                style="width: 240px"
              >
                <el-option
                  v-for="item in options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="item.disabled"
                />
              </el-select>
            </el-form-item>
            <el-form-item
              label="作业位置"
              :label-position="itemLabelPosition"
              prop="location"
            >
              <el-input v-model="ruleForm.location" />
            </el-form-item>
            <el-form-item
              label="缺陷图片/视频"
              :label-position="itemLabelPosition"
              prop="region"
              ><el-button type="primary">上传</el-button>
            </el-form-item>
          </div>
        </div>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submit">提交</el-button>
        </div>
      </template>
    </el-dialog> -->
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
import {getNameByCode, getTimeFormat } from '@/utils';
import { ElMessage, ElForm, ElMessageBox, dayjs } from 'element-plus';
import useStore from '@/store';
import moment from 'moment';
import func from 'vue-temp/vue-editor-bridge';

import { Search } from '@element-plus/icons-vue';
import TabsEcharts from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/TabsEcharts.vue';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import LineNoData from '@/components/LineNoData/index.vue'
import EeteorologicalCardDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/EeteorologicalCardDetailDialog.vue'//弹框信息
import {useDetailDialog} from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/DetailDialog/useDetailDialog.ts'
const notifyVisualizedScreenWrap: any = inject('notifyVisualizedScreenWrap');
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const nowZero = new Date().setHours(0, 0, 0);
const nowLast = new Date().setHours(23, 59, 59);
let deviceAlarmLevel = app.dictMap['meteorological_alarm_level'].map(item => {
  // let deviceAlarmLevel = app.dictMap['device_alarm_level'].map(item => {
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
// const alertLevelClass = computed(() => {
//   // console.log(props.info,222222288888,deviceAlarmLevel);
//   // const levelItem = deviceAlarmLevel.find(item => item.code.split('_')[1] == props.info.alertLevelNo);
//   const levelItem = deviceAlarmLevel.find(
//     item => item.code == props.info.alertLevelNo
//   );
//   return levelItem ? levelItem.classname : 'alarm-level-default';
// });
// const alertLevelName = computed(() => {
//   // const name = deviceAlarmLevel.find(item => item.code.split('_')[1] == props.info.alertLevelNo).name+'报警';
//   const name =
//     deviceAlarmLevel.find(item => item.code == props.info.alertLevelNo).name +
//     '报警';
//   return name;
// });
const vehicleNmae = computed(() => {
  const name =
    app.dictMap['meteorological_alarm_level'].find(item => item.code.split('_')[1] == props.info.alertLevelNo).name+'报警';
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
// const {handleClick,handleActionButton} = useDetailDialog({dialogInfo:props.info,dialogVisible:visible})
// 自定义关闭函数
const customClose = (payload?: any) => {
  removeHighChart();
  emits('update:drawerVisible', false);
  // 如果需要刷新数据
  if (payload?.isRefresh && props.type == 'look') {
    emits('refreshData');
  }
};

// 创建自定义的 emit 函数，拦截 closeDialog 事件
const customEmit = (event: string, ...args: any[]) => {
  if (event === 'closeDialog') {
    customClose(args[0]);
  } else {
    emits(event as any, ...args);
  }
};

const {handleClick,handleActionButton} = useDetailDialog({
  dialogInfo:props.info,
  dialogVisible:visible,
  emit: customEmit as any
})
function close() {
  // removeHighChart()
  // emits('update:drawerVisible', false);
  customClose();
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
  // dialogVisible.value = true;
  notifyVisualizedScreenWrap(
    'EmergencyRescue',
    Object.assign(props.info, {
      planEndTime: dayjs(new Date()).add(5, 'hour').valueOf(),
      emergencyOrderClass: 'em_inspection',
      sourceStructureId: props.info.structureId,
      sourceType:'op_alert',
      comeinType:'alertDetails',//区分来源 从路网运行监测模块中的报警页面处置按钮操作页面中点击派发巡视工单sourceType:'op_alert'
      dialogTitle: `【${props.info.structureName}】派发巡视工单`
    })
  );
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
const handleBtnTimeLine = (text:string)=>{

}
onMounted(async () => {
  // Api = await proxy.$api();
  // channels()
  startHis()
})
onBeforeUnmount(()=>{
  stopHis()
})
// 新版数据检测start
const emptyText = ref('暂无数据');
const dataRangeValue = ref([]);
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
    dataSource:[],
    areaStyleArray: [
      ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
      ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
    ],
  },
]);
//大于24小时按日统计
const getPeriod = computed(()=>{
  return moment(dataRangeValue.value[1]).diff(moment(dataRangeValue.value[0]),'hours')>24?'1D':"1H"
})
// #region 折线定时刷新
interface queryParamsType {
  id:number,
  period:string,
  method:string,
  beginTime: string,
  endTime: string
}
const queryParams = ref<queryParamsType>({
  id:props.info.channelId,
  period:getPeriod.value,
  method:"LAST",
  beginTime: dataRangeValue.value[0]||moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
  endTime: dataRangeValue.value[1]||moment().format("YYYY-MM-DD HH:mm:ss"),
})
const getDataList = async(value:queryParamsType)=>{
  if(!dataRangeValue.value.length){//时间框也没有值 每次定时要更新时间
    updateParamsHis({
      id:props.info.channelId,
      period:getPeriod.value,
      beginTime: dataRangeValue.value[0]||moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
      endTime: dataRangeValue.value[1]||moment().format("YYYY-MM-DD HH:mm:ss"),
    })
  }
  await channelHisDataApi(value)
}
const {start:startHis, stop:stopHis,updateParams:updateParamsHis} = refreshInterval<queryParamsType>(
  getDataList,
  15000,
  queryParams.value
)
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
const channelHisDataApi = async(obj:queryParamsType)=>{
  const api = await proxy.$api();
  const res = await api.api.monitorRest.channelHisData.request(obj);
  if(res.success&&res.result?.datas.length){
    chartData.value[0].dataSource = res.result.datas.map((item: any) => {
      return {
        name: moment(item.time).format(obj.period=='1H'?'HH:mm':(obj.period=='1D'?'MM-DD':'MM-DD')),
        value: item.value||0
      };
    })
    const {name,unit} = res.result
    activeName.value = `${name}${unit}`
    tabsList.value[0].name = `${name}${unit}`
    chartData.value[0].name = `${name}${unit}`
  }else{
    chartData.value[0].dataSource = []
    emptyText.value = res.message||'暂无数据'
  }
}
// 时间选择
const handleChangeDateRange = (value:any)=>{
  stopHis()
  if(!value){
    dataRangeValue.value = []
  }
  updateParamsHis({
    id:props.info.channelId,
    period:getPeriod.value,
    method:"LAST",
    beginTime: dataRangeValue.value[0]||moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1]||moment().format("YYYY-MM-DD HH:mm:ss"),
  })
  startHis()
}
// 查询
const handleSearch = ()=>{
  stopHis()
  updateParamsHis({
    id:props.info.channelId,
    period:getPeriod.value,
    method:"LAST",
    beginTime: dataRangeValue.value[0]||moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1]||moment().format("YYYY-MM-DD HH:mm:ss"),
  })
  startHis()
}
// 重置
const handleReset = ()=>{
  dataRangeValue.value = []
  stopHis()
  updateParamsHis({
    id:props.info.channelId,
    period:getPeriod.value,
    method:"LAST",
    beginTime: dataRangeValue.value[0]||moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1]||moment().format("YYYY-MM-DD HH:mm:ss"),
  })
  startHis()
}
// #endregion 折线定时刷新
// 新版数据检测end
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
.m-title{
  margin-left: 40px;
}
</style>
