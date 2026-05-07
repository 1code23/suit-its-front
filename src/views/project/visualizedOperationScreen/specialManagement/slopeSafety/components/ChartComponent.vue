<template>
  <div class="chart-container">
    <el-row :gutter="20" class="select-row">
      <el-col :span="7" v-if="showNameSelector">
        <el-select
          style="width: 220px"
          v-model="selectedNameOption"
          @change="onNameChange"
          placeholder="请选择变电所"
          clearable
        >
          <el-option
            v-for="option in subStationList"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
      </el-col>
      <el-col :span="7">
        <el-select
          style="width: 220px"
          v-model="selectedOption"
          @change="onDeviceChange"
          placeholder="请选择监测设备"
          clearable
        >
          <el-option
            v-for="option in deviceList"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
      </el-col>
      <el-col :span="7">
        <el-select
          style="width: 220px"
          v-model="activeChannel"
          @change="channelselect"
          placeholder="请选择通道"
          clearable
        >
          <el-option
            v-for="option in channelList"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
      </el-col>
    </el-row>
    <el-row :gutter="20" class="text-toggle-row">
      <div class="QueryCon">
        <div class="radio-select">
          <el-radio-group
            v-model="selectMethod"
            class="radio"
            @change="selectMethodChange"
          >
            <el-radio
              label="realTime"
              class="real_radio"
              :class="selectMethod !== 'realTime' ? 'disableCheck' : ''"
              >实时</el-radio
            >
            <el-row>
              <el-radio
                label="history"
                class="his_radio"
                :class="selectMethod !== 'history' ? 'disableCheck' : ''"
                >历史</el-radio
              >
              <el-date-picker
                v-model="dateList"
                type="datetimerange"
                start-placeholder="Start date"
                end-placeholder="End date"
                value-format="YYYY-MM-DD HH:mm:ss"
                format="YYYY-MM-DD HH:mm:ss"
                :disabled="selectMethod === 'realTime'"
              />
              <el-checkbox
                v-model="isStat"
                label="统计"
                size="large"
                :disabled="selectMethod === 'realTime'"
                :class="
                  selectMethod === 'realTime' && !isStat ? 'disableCheck' : ''
                "
              />
              <search-bar
                v-model="queryParams"
                :list="searchConfig"
              ></search-bar>
            </el-row>
          </el-radio-group>
        </div>
        <el-button type="primary" @click="clickHandle">查询</el-button>
      </div>
    </el-row>
    <HighCharts
      :height="'285px'"
      :options="chartOptions"
      class="hCharts"
      v-if="isShowChart"
      ref="charts"
    />
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  ComputedRef,
  getCurrentInstance,
  onMounted,
  onUnmounted,
  ref,
  watch
} from 'vue';
import { ElDatePicker, ElMessage, ElOption, ElSelect } from 'element-plus';
import moment from 'moment/moment';
import { Channel, ChannelDataParam, ChannelMonitorData, FormConfig } from '@/types';
import useStore from '@/store';
import a from '@/api/mods/operationHandler/getHealth';
import { getNameByCode, getTimeFormat } from '@/utils';

const { proxy }: any = getCurrentInstance();
const props = defineProps({
  options: Array,
  nameOptionsArray: Array,
  showDateSelector: Boolean,
  showNameSelector: Boolean,
  texts: Array,
  width: String,
  height: String,
  initialSelectedOption: String,
  nameSelectedOption: String,
  initialSelectedText: String,
  initialSelectedDate: Date,
  data: Object // 从父组件传入的数据
});
const { app } = useStore();
const selectedOption = ref(props.initialSelectedOption);
const selectedNameOption = ref(props.nameSelectedOption);
const selectedDate = ref(props.initialSelectedDate);
const selectedText = ref(props.initialSelectedText);

// region 定义组件变量
const activeChannel = ref('');
const queryParams = ref({
  statisticMethod: '',
  statisticPeriod: '1',
  unit: 'H'
});

let searchConfig: ComputedRef<FormConfig> = computed(() => {
  let list = [
    {
      tag: 's-select',
      prop: 'statisticMethod',
      placeholder: '请选择统计方式',
      options: app.dictMap['statistic_method'].map((i: any) => ({
        label: i.name,
        value: i.code
      })),
      disabled: selectMethod.value === 'realTime' || !isStat.value
    },
    {
      tag: 's-select',
      prop: 'statisticPeriod',
      placeholder: '请选择',
      options: periodList.value,
      disabled: selectMethod.value === 'realTime' || !isStat.value
    },
    {
      tag: 's-select',
      prop: 'unit',
      placeholder: '请选择单位',
      options: [
        { label: '天', value: 'D' },
        { label: '小时', value: 'H' },
        { label: '分钟', value: 'M' },
        { label: '秒', value: 'S' }
      ],
      disabled: selectMethod.value === 'realTime' || !isStat.value,
      onChange: getOptions
    }
  ] as FormConfig;
  if (queryParams.value.unit === 'D') {
    list[1] = {
      tag: 'el-input',
      prop: 'statisticPeriod',
      placeholder: '统计周期',
      disabled: !isStat.value
    };
  }
  getOptions(queryParams.value.unit);
  return list;
});

const subStationList = ref<any[]>([]);
const deviceList = ref<any[]>([]);
const channelList = ref<any[]>([]);
const channel = ref<Channel>({});
let selectMethod = ref<string>('realTime'); // 统计方式：'realTime' 'history'
let stockDate = computed(() => {
  const now = new Date();
  const year = now.getFullYear(); //得到年份
  let month = now.getMonth(); //得到月份
  const date = now.getDate(); //得到日期
  var hour = ' 00:00:00'; //默认时分秒 如果传给后台的格式为年月日时分秒，就需要加这个，如若不需要，此行可忽略
  month = month + 1;
  const Month = month.toString().padStart(2, '0');
  const ddate = date.toString().padStart(2, '0');
  var defaultDate = `${year}-${Month}-${ddate}${hour}`;
  return defaultDate;
});
const dateList = ref<[any, any]>([
  stockDate.value,
  moment(new Date(stockDate.value).getTime() + 24 * 3600 * 1000).format(
    'YYYY-MM-DD HH:mm:ss'
  )
]);
const isStat = ref<boolean>(false); // 是否统计
let isShowChart = ref<boolean>(false);
let isShowExportB = ref<boolean>(false);
let realDataInter: any = null;
let chartOptions = ref<any>({});
let configChannelList = ref<any[]>([]);
let Api = {} as any;
let channelData = ref<ChannelMonitorData[]>([]);
let param: any = ref({});
let oldHour = ref<number>(0);
let line = {
  color: '#FFCECE',
  dashStyle: 'Solid',
  width: 1.5,
  value: 0,
  zIndex: 5
};
const valueLine = {
  color: 'rgba(255,217,159,0.8)',
  dashStyle: 'Dash',
  width: 2
};

// endregion

// region 定义方法变量
// 获取变电所数据
const getSubstationList = async () => {
  const api = await proxy.$api();
  const res = await api.api.structureRest.listAll.request({
    projectId: app.projectId,
    structureType: 'substation'
  });

  if (res.result) {
    subStationList.value = res.result.map(i => ({
      ...i,
      pid: i.parentId,
      label: i.name,
      value: i.id
    }));
  } else {
    subStationList.value = [];
  }
};

// 获取监测设备数据
const getDeviceList = async structureId => {
  const api = await proxy.$api();
  const res = await api.api.trafficDeviceRest.list.request({
    params: { monitor: true, projectId: app.projectId, structureId },
    currPage: 1,
    pageSize: 1000
  });

  if (res.result) {
    const flatData = res.result.list.map(i => ({
      ...i,
      label: i.name,
      value: i.id
    }));
    deviceList.value = flatData;
  } else {
    deviceList.value = [];
  }
};

// 获取设备通道数据
const getChannelList = async value => {
  const channelParam = { deviceId: value };
  const api = await proxy.$api();
  const res = await api.api.deviceRest.channels.request(channelParam);
  if (res && res.success) {
    if (res.result.length > 0) {
      const filteredChannels = res.result.filter((item: any) => ['measure', 'status'].includes(item.type));
      channelList.value = filteredChannels.map(i => ({
        ...i,
        label: i.name,
        value: i.id
      }));
      // 自动选择第一个通道
      if (filteredChannels.length > 0) {
        activeChannel.value = filteredChannels[0].id;
        channel.value = {
          ...filteredChannels[0],
          label: filteredChannels[0].name,
          value: filteredChannels[0].id
        };
        // 自动选择第一个通道后，默认显示实时数据
        selectMethod.value = 'realTime';
        removeHighChart();
        // 延迟一下确保图表已清除，然后自动查询实时数据
        setTimeout(() => {
          clickHandle();
        }, 100);
      }
    } else {
      channelList.value = [];
      activeChannel.value = '';
      channel.value = {} as Channel;
    }
  }
};

// 选择变电所触发事件
const onNameChange = value => {
  getDeviceList(value);
};

// 选择选项时触发事件
function onDeviceChange(value) {
  activeChannel.value = '';
  channel.value = {} as Channel;
  removeHighChart();
  if (value) {
    getChannelList(value);
  } else {
    channelList.value = [];
  }
}

function channelselect(val: any) {
  const channelV = channelList.value.find((item: any) => item.value === val);
  if (channelV) {
    channel.value = channelV;
    removeHighChart();
    // 选择通道后，默认显示实时数据
    selectMethod.value = 'realTime';
    // 延迟一下确保图表已清除，然后自动查询实时数据
    setTimeout(() => {
      clickHandle();
    }, 100);
  }
}

// 实时或历史选择触发事件
const selectMethodChange = value => {
  removeHighChart();
};

const clickHandle = () => {
  if (!channel.value || !channel.value.id) {
    ElMessage.warning('请先选择通道');
    return;
  }
  const isReal = selectMethod.value === 'realTime';
  let params = {
    id: channel.value.id,
    endTime: moment().format('YYYY-MM-DD HH:mm:ss')
  } as any;
  if (isReal) {
    params.beginTime = moment().format('YYYY-MM-DD HH') + ':00:00';
  } else {
    params.beginTime = dateList.value[0];
    params.endTime = dateList.value[1];
    if (isStat.value) {
      if (queryParams.value.statisticMethod === '') {
        ElMessage.error('请选择统计方式');
        return;
      } else {
        params.method = queryParams.value.statisticMethod;
      }
      params.period =
        queryParams.value.statisticPeriod + queryParams.value.unit;
    }
  }
  channelHisData(params, isReal);
};

// 统计周期下拉框的数据
let periodList = ref<any[]>([]);
function getOptions(type: string) {
  let options = [] as any;
  let number = 0;
  type = queryParams.value.unit;
  if (type === 'H') {
    number = 24;
  } else if (type === 'M' || type === 'S') {
    number = 60;
  }
  for (let i = 0; i <= number; i++) {
    if (number % i === 0 || i === 0)
      options.push({
        label: i,
        value: i
      });
  }
  periodList.value = options;
}

// 清除highchart
function removeHighChart() {
  isShowChart.value = false;
  isShowExportB.value = false;
  if (realDataInter) clearInterval(realDataInter);
}

async function channelHisData(params: ChannelDataParam, isReal?: boolean) {
  if (!Api || !Api.api) {
    ElMessage.error('API未初始化');
    return;
  }
  removeHighChart();
  resetChartOptions();
  param.value = { ...params };
  console.log('查询通道数据:', params);
  const res = await Api.api.monitorRest.channelHisData.request(params);
  if (res && res.success) {
    oldHour.value = new Date(params.endTime).getHours();
    channelData.value = res.result.datas.map(item => {
      return {
        time: getTimeFormat('timestamp', item.time),
        value: item.value
      };
    });
    configChannelList.value = res.result.configList;
    chartOptions.value.series[0].name = param.value.method
      ? channel.value.name +
        '（' +
        getNameByCode(param.value.method, 'statistic_method') +
        '）'
      : channel.value.name;
    chartOptions.value.series[0].data = channelData.value.map(item => {
      return {
        x: item.time,
        y: item.value
      };
    });
    if (channel.value.maxLimit !== undefined) {
      chartOptions.value.yAxis.plotLines.push({
        ...line,
        value: channel.value.maxLimit
      });
      if (
        !param.value.method ||
        (param.value.method &&
          param.value.method !== 'SUM' &&
          param.value.method !== 'COUNT' &&
          param.value.method !== 'INTEGRAL' &&
          param.value.method !== 'SPREAD')
      ) {
        chartOptions.value.yAxis.max = channel.value.maxLimit;
      }
    }
    if (channel.value.minLimit !== undefined) {
      chartOptions.value.yAxis.plotLines.push({
        ...line,
        value: channel.value.minLimit
      });
      if (
        !param.value.method ||
        (param.value.method &&
          param.value.method !== 'SUM' &&
          param.value.method !== 'COUNT' &&
          param.value.method !== 'INTEGRAL' &&
          param.value.method !== 'SPREAD')
      ) {
        chartOptions.value.yAxis.min = channel.value.minLimit;
      }
    }
    if (channel.value.maxValue !== undefined)
      chartOptions.value.yAxis.plotLines.push({
        ...line,
        ...valueLine,
        value: channel.value.maxValue
      });
    if (channel.value.minValue !== undefined)
      chartOptions.value.yAxis.plotLines.push({
        ...line,
        ...valueLine,
        value: channel.value.minValue
      });
    if (channel.value.standard !== undefined)
      chartOptions.value.yAxis.plotLines.push({
        ...line,
        color: '#A1DEC7',
        width: 1.5,
        value: channel.value.standard
      });
    if (
      param.value.method &&
      (param.value.method === 'COUNT' || param.value.method === 'INTEGRAL')
    ) {
      chartOptions.value.tooltip = {
        formatter: function () {
          return (
            moment(this.x).format('YYYY-MM-DD HH:mm:ss') +
            '<br/><b>' +
            this.series.name +
            ': ' +
            this.y +
            '</b>'
          );
        }
      };
    }
    if (isReal) {
      const time = new Date(param.value.beginTime).getTime();
      chartOptions.value.xAxis.min = time;
      chartOptions.value.xAxis.max = time + 3600 * 1000;
      chartOptions.value.chart.events = {
        load: function () {
          realDataInter = setInterval(function () {
            param.value = {
              ...param.value,
              beginTime: moment(
                Number(channelData.value[channelData.value.length - 1].time) +
                  1000
              ).format('YYYY-MM-DD HH:mm:ss'),
              endTime: moment().format('YYYY-MM-DD HH:mm:ss')
            };
            if (new Date().getHours() !== oldHour.value) {
              param.value.beginTime =
                moment().format('YYYY-MM-DD HH') + ':00:00';
              chartOptions.value.series[0].data = [];
              oldHour.value = new Date().getHours();
              const time = new Date(param.value.beginTime).getTime();
              chartOptions.value.xAxis.min = time;
              chartOptions.value.xAxis.max = time + 3600 * 1000;
            }
            realHandle(param.value);
          }, 2000);
        }
      };
    } else {
      chartOptions.value.xAxis.min = new Date(param.value.beginTime).getTime();
      chartOptions.value.xAxis.max = new Date(param.value.endTime).getTime();
    }
    isShowChart.value = true;
    isShowExportB.value = true;
  } else {
    if (res) ElMessage.warning(res.message);
  }
}

// 实时更新
async function realHandle(params: ChannelDataParam) {
  const res = await Api.api.monitorRest.channelHisData.request(params);
  if (res && res.success) {
    const datas =
      res.result.datas && res.result.datas.length > 0
        ? res.result.datas.map(item => {
            return {
              time: getTimeFormat('timestamp', item.time),
              value: item.value
            };
          })
        : [];
    channelData.value.push(...datas);
    configChannelList.value = res.result.configList;
    if (charts.value) {
      charts.value.addPoint(datas, true);
    }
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
      // formatter: function () {
      //   return (
      //     moment(this.x).format('YYYY-MM-DD HH:mm:ss') +
      //     '<br/><b>' +
      //     this.series.name +
      //     ': ' +
      //     this.y +
      //     channel.value.unit +
      //     '</b>'
      //   );
      // }
      formatter: function () {
        // 处理显示文本
        let displayValue = this.y;
        const unit = channel.value.unit || ''; // 处理单位可能为空的情况

        // 处理"状态类型"系列
        if (channel.value.type=='status') {
          displayValue = configChannelList.value.find(item => item.value == this.y )?.name || this.y;
        }
        // 其他系列保留原始值和单位
        else {
          displayValue = this.y + unit;
        }
        return (
          moment(this.x).format('YYYY-MM-DD HH:mm:ss') +
          '<br/><b>' +
          this.series.name +
          ': ' +
          displayValue +
          '</b>'
        );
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
          radius: 0
        },
        color: '#1890FF'
      }
    ]
  };
}

// endregion

watch(
  () => [queryParams.value, selectMethod.value],
  ([queryParamsVal, selectMethodVal]) => {
    // 只有在已有通道的情况下才清除图表，避免初始化时清除
    if (channel.value && channel.value.id) {
      removeHighChart();
    }
  },
  {
    deep: true
  }
);

// 初始化图表
onMounted(async () => {
  Api = await proxy.$api();
  getOptions('H');
  await getSubstationList();
});
onUnmounted(() => {
  removeHighChart();
});

const emit = defineEmits(['optionChange', 'dateChange', 'textChange']);
const charts = ref<any>(null);
</script>

<style scoped lang="scss">
.chart-container {
  padding: 20px 0;
  //background-color: #f9f9f9;
  border-radius: 8px;
  //box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.select-row {
  margin-bottom: 20px;
}

.text-toggle-row {
  margin-bottom: 20px;
}

.text-spans {
  display: flex;
  flex-wrap: wrap;
}

/* .text-spans span {
  margin-right: 10px;
  margin-bottom: 10px;
  padding: 8px 16px;
  background-color: #f0f2f5;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s, border-color 0.3s, color 0.3s;
} */

/* .text-spans span.highlight {
  background-color: #ecf5ff;
  border-color: #5470C6;
  font-weight: bold;
  text-decoration: underline;
  color: #5470C6;
} */

.chart {
  width: 100%;
  height: 400px;
}
.left-content {
  display: flex;
  gap: 10px;
}

.radio-option {
  font-size: 16px;
  cursor: pointer;
  padding-bottom: 2px;
  position: relative;
}

.radio-option.selected::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 2px;
  background-color: #409eff;
}
.selected {
  color: #409eff;
}

.QueryCon {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 50px;
  width: 100%;
  .channel,
  .el-radio-group {
    height: 50px;
    background: var(--el-bg-color-list);
    border-radius: 5px;
  }
  .channel {
    width: 20%;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    .el-select {
      width: 100%;
    }
    .channel_detail {
      cursor: pointer;
      margin-left: 10px;
      font-size: 20px;
    }
  }

  .radio-select {
    width: 90%;
  }

  .el-radio-group {
    flex-wrap: nowrap;
    background: var(--el-bg-color-list);
    width: 100%;
    padding: 20px 20px 20px 0;

    .real_radio {
      margin-right: 20px;
    }
    .his_radio {
      margin-right: 10px;
    }

    & > .el-radio,
    .el-col {
      padding-left: 20px;
    }
    & > .el-row {
      border-left: 1px solid #707070;
      height: 32px;
      width: 90%;
      & > .el-radio {
        padding-left: 20px;
      }
    }

    .disableCheck {
      :deep(.el-checkbox__label),
      :deep(.el-radio__label) {
        color: var(--el-text-color-placeholder);
      }
    }

    & .el-radio {
      :deep(.el-radio__inner::after) {
        box-sizing: content-box;
        border: 1px solid #ffffff;
        background-color: transparent;
        border-radius: 0;
        border-left: 0;
        border-top: 0;
        height: 7px;
        left: 4px;
        top: 1px;
        width: 3px;
        transform-origin: center;
        transform: rotate(45deg);
      }
    }

    :deep(.el-date-editor) {
      width: 15% !important;
      padding: 0;
      border-left: 1px solid #e4e7ed;
      border-right: 1px solid #e4e7ed;
      .el-range__icon {
        display: none;
      }
      .el-icon {
        display: none;
      }
      .el-range-input {
        width: 45%;
      }
      & > .el-range-input:first-child {
        border-left: 1px solid #e4e7ed;
      }
      & > .el-range-input:last-child {
        border-right: 1px solid #e4e7ed;
      }
    }
    :deep(.el-date-editor.el-input__inner) {
      width: 146px;
      margin: 0 10px;
    }

    .el-checkbox {
      margin: 0 9px 0 20px;
      height: 32px;
    }
    :deep(.el-checkbox__label),
    .el-text,
    :deep(.el-radio__input.is-checked + .el-radio__label),
    :deep(.el-radio__label) {
      font-size: 14px;
      font-weight: 550;
      color: var(--el-text-color-primary);
    }

    :deep(.searchBarWrapper) {
      width: 35%;
      .flex {
        width: 100%;
        .searchBarItem {
          height: 32px;
          .el-input .el-input__wrapper {
            height: 32px;
            border-bottom: 1px solid #e4e7ed;
          }

          .el-select {
            min-width: 50px;
          }

          & > div {
            width: 100%;
            .el-select,
            .el-select__wrapper {
              width: 100%;
            }
          }
        }
        .searchBarItem:first-child {
          width: 50%;
        }
        .searchBarItem:nth-child(2),
        .searchBarItem:nth-child(3) {
          width: 28%;
        }
        & > div > .el-button {
          display: none;
        }
      }
    }
  }
}
</style>
