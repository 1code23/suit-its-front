<template>
  <div v-if="dialogVisible" :style="dialogStyle" class="video-alarm-dialog">
    <div class="my-header">
      <div class="my-header-left">
        <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
        <span class="dialog-title">设备详情</span>
        <el-tag
          :color="DEVICE_STATUS[dialogInfo.alertType]?.color"
          style="color: #ffffff; margin-left: 10px"
        >
          {{ DEVICE_STATUS[dialogInfo.alertType]?.label }}
        </el-tag>
      </div>
      <div class="my-header-right">
        <el-tag
          v-if="dialogInfo.alertType != 1"
          style="margin-right: 10px"
          @click="handle"
        >
          上报缺陷
        </el-tag>
        <el-icon
          @click="closeDialog(false)"
          color="#ffffff"
          size="24"
          class="el-icon--left"
          ><Close
        /></el-icon>
      </div>
    </div>
    <!-- 中间内容 -->
    <div class="form-content">
      <div class="dialog-info"  style="font-weight: bold">基本信息</div>
      <div style="display: flex; gap: 1px">
        <div class="dialog-info-box-left">
          <div class="dialog-info-title">设备名称：</div>
          <div class="dialog-info-title">所在空间：</div>
          <div class="dialog-info-title">里程号：</div>
          <div class="dialog-info-title">供应商：</div>
          <div class="dialog-info-title">历史故障：</div>
          <div v-if="dialogInfo.alertType != '1'" class="dialog-info-title">故障详情：</div>
        </div>
        <div class="dialog-info-box-right">
          <div class="dialog-info">
            {{ dialogInfo.name || '--'}}
          </div>
          <div class="dialog-info">
            {{ dialogInfo.space||'--' }}
          </div>
          <div class="dialog-info">
            {{ dialogInfo.startMileage }}~{{ dialogInfo.endMileage||'--' }}
          </div>
          <div class="dialog-info">{{ dialogInfo.manufacturer||'--' }}</div>
          <div class="dialog-info">{{ dialogInfo.histDeviceFaults }}起</div>
          <div v-if="dialogInfo.alertType != '1'" class="dialog-info">{{ faultDetail }}</div>
        </div>
      </div>
      <div style="display: flex;justify-content: space-between;align-items: center;margin-top: 5px;">
        <div class="dialog-info"  style="font-weight: bold">运行监测</div>
        <el-select style="width: 40%" v-model="activeChannelKey" placeholder="请选择测控参数" @change="channelChange">
          <el-option v-for="item in channelList"
                     :key="item.id"
                     :label="item.name"
                     :value="item.id"></el-option>
        </el-select>
      </div>

      <div style="width: 100%; margin-top: 5px;">
        <el-radio-group v-model="selectMethod" class="radio" style="display: flex" @change="selectMethodChange">
          <el-radio label="realTime" class="real_radio" :class="selectMethod !== 'realTime' ? 'disableCheck' : ''">实时</el-radio>
          <el-radio label="history" class="his_radio" :class="selectMethod !== 'history' ? 'disableCheck' : ''">历史</el-radio>
          <el-date-picker
            v-model="dateList"
            type="datetimerange"
            start-placeholder="Start date"
            end-placeholder="End date"
            value-format="YYYY-MM-DD HH:mm:ss"
            format="YYYY-MM-DD HH:mm:ss"
            :disabled="selectMethod !== 'history'"
          />
          <el-button
            class="search-button other-button"
            icon="Search"
            size="small"
            :disabled="selectMethod !== 'history'"
            @click="handleSearch"
          ></el-button>
        </el-radio-group>

        <HighCharts
          :height="'250px'"
          :width="'100%'"
          :options="chartOptions"
          v-if="isShowChart && !isConfigValueStr"
          class="hCharts"
          ref="deviceCharts"
        />
        <div v-if="isShowChart && isConfigValueStr" style="max-height: 260px;width: 100%;font-size: 12px">
          <el-table :data="channelData" style="width: 100%;max-height: 260px;overflow: auto" :cell-style="{ backgroundColor: '#f5f5f5', fontSize: '12px' }" :header-cell-style="{ fontSize: '12px', height: '28px', padding: '0px' }" >
            <el-table-column label="序号" width="60" align="center">
              <template #default="scope">
                {{ scope.$index + 1 }}
              </template>
            </el-table-column>
            <el-table-column label="时间" width="200" prop="time"/>
            <el-table-column label="值" width="200" prop="value"/>
          </el-table>
        </div>
      <div v-if="!isShowChart" class='no-data'></div>
      </div>
    </div>
    <facilityDiseasesEorkorder
      @closeDialog="closeDialogFacilityDiseases"
      v-if="visibleFacility"
      :info="dialogInfo"
    ></facilityDiseasesEorkorder>
  </div>
</template>
    <script setup lang="ts">
import { Tickets } from '@element-plus/icons-vue';
import { chartOption } from './echartsoptions';
import useStore from '@/store';
import facilityDiseasesEorkorder from './facilityDiseasesEorkorder.vue';
import Echarts from '@/views/project/components/echarts/index.vue';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import moment from 'moment';
import { computed, ref } from 'vue';
import { Channel, ChannelDataParam, ChannelMonitorData } from '@/types';
import { getNameByCode, getTimeFormat } from '@/utils';
import { ElMessage } from 'element-plus';
import { number } from 'mathjs';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const props = defineProps({
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: Object,
    required: true
  }
});


// region 曲线数据相关的变量
let selectMethod = ref<string>('realTime'); // 统计方式：'realTime' 'history'
let stockDate = computed(() => {
  const now = new Date();
  const year = now.getFullYear(); //得到年份
  let month = now.getMonth(); //得到月份
  const date = now.getDate(); //得到日期
  var hour =" 00:00:00"; //默认时分秒 如果传给后台的格式为年月日时分秒，就需要加这个，如若不需要，此行可忽略
  month = month + 1;
  const Month = month.toString().padStart(2, "0");
  const ddate = date.toString().padStart(2, "0");
  var defaultDate = `${year}-${Month}-${ddate}${hour}`;
  return defaultDate;
})
const dateList = ref<[any, any]>([stockDate.value, moment(new Date(stockDate.value).getTime() + 24 * 3600 * 1000).format('YYYY-MM-DD HH:mm:ss')])

// 设备通道数据变量
let channelList = ref<Channel[]>([]);
let activeChannelKey: any = ref<any>('');
let channel: any = ref<Channel>();
let chartOptions = ref<any>({});
let oldHour = ref<number>(0);
// 查询通道一段时间的数据
let channelData = ref<ChannelMonitorData[]>([]);
let configChannelList = ref<any[]>([]);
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
let realDataInter: any = null;
let isShowChart = ref<boolean>(false);
let isShowExportB = ref<boolean>(false);
let isConfigValueStr = ref<boolean>(false);
// 故障详情
let faultDetail = ref<any>('');

// endregiond的变量

const DEVICE_STATUS = {
  1: { color: '#15af15', label: '正常' },
  2: { color: '#ff0000', label: '故障' },
  0: { color: '#c8c8c8', label: '离线' }
};
const dialogInfo = ref<any>({});
watch(
  props,
  newValue => {
    console.log('获取到数据了', newValue);
    dialogInfo.value = newValue.dialogInfo;
  },
  { deep: true, immediate: true }
);
//弹框展示
const dialogVisible = ref<boolean>(true);
//  ------ 图表相关 -----
//图表展示
const visible = ref(false);
//图表
const echartsOptions = reactive({
  options: {},
  init: false
});

// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyVisualizedScreen: any = inject('notifyVisualizedScreen');
//图表加载状态
const loadingEcharts = ref(true);
// 折线图数据
let echartsData:any = reactive({
  data: {
    // xData: [
    //   '00:00',
    //   '02:00',
    //   '04:00',
    //   '06:00',
    //   '08:00',
    //   '10:00',
    //   '12:00',
    //   '14:00',
    //   '16:00',
    //   '18:00',
    //   '20:00',
    //   '22:00',
    //   '24:00'
    // ],
    // yData: [12, 5, 12, 46, 22, 24, 15, 5, 54, 18, 24, 18, 31]
    xData: [],
    yData: []
  }
});

// #region 定时刷新
interface queryParamsType {
  beginTime: string,
  endTime:string,
  period: string,
  method: string,
  codeList: string[],
  deviceId: number
}
const queryParams = ref<queryParamsType>({
  beginTime: moment().startOf('day').format('YYYY-MM-DD HH:mm:ss'),
  endTime: moment().format("YYYY-MM-DD HH:mm:ss"),
  period: '1H',
  method: "LAST",
  codeList: [
    "devStatus"
  ],
  deviceId: props.dialogInfo.id
})
const getDataList = async(value:queryParamsType)=>{
  updateParamsHis({
    beginTime: moment().startOf('day').format('YYYY-MM-DD HH:mm:ss'),
    endTime: moment().format("YYYY-MM-DD HH:mm:ss"),
    deviceId: props.dialogInfo.id
  })
  // await channelHisDataByCode(value)
}
const {start:startHis, stop:stopHis,updateParams:updateParamsHis} = refreshInterval<queryParamsType>(
  getDataList,
  60000,
  queryParams.value
)
// #endregion 定时刷新

// 折线图api
const channelHisDataByCode = async(obj:queryParamsType)=>{
  try{
    const api = await proxy.$api();
    const res = await api.api.monitorRest.channelHisDataByCode.request(obj);
    if (res.success&&res.result) {
      echartsData.data.xData = res.result.map((item: any) => {
        return moment(item.time).format('HH:mm')
      })
      echartsData.data.yData = res.result.map((item: any) => {
        return item.devStatus||0
      })
    }else{
      echartsData.data.xData = []
      echartsData.data.yData = []
    }
  }catch(err){
    echartsData.data.xData = []
    echartsData.data.yData = []
  }
  initEchart(echartsData.data);
}

// 获取设备历史故障
const getCountHistDeviceFaults = async () => {
  let obj = {
    projectId: app.projectId,
    deviceId: dialogInfo.value.id
  };
  const api = await proxy.$api();
  const res = await api.api.trafficOpAlertRest.countHistDeviceFaults.request(
    obj
  );
  dialogInfo.value.histDeviceFaults = res.result;
  // diviceList.value = res.result.list;
  console.log('获取', res);
};

//初始图表
const initEchart = data => {
  visible.value = true;
  //初始化图表
  echartsOptions.options = chartOption.operationStatusOption(data);
  loadingEcharts.value = false;
};
const emit = defineEmits(['closeDialog']);
const closeDialog = (isRefresh = false) => {
  dialogVisible.value = false;
  emit('closeDialog', { type: 'close', isRefresh: isRefresh });
};
const visibleFacility = ref(false);
const handle = () => {
  visibleFacility.value = true;
  dialogInfo.value = Object.assign(props.dialogInfo, {
    type: 'device_disease',
    diseaseLevel: 'non_urgent_disease',
    dialogTitle: '上报缺陷'
  });
  // notifyVisualizedScreen('FacilityDiseases', Object.assign( props.dialogInfo,{ type: 'device_disease',diseaseLevel: 'non_urgent_disease',dialogTitle:'上报缺陷'}))
};
//关闭上报缺陷
const closeDialogFacilityDiseases = () => {
  visibleFacility.value = false;
};

// region 曲线数据相关的方法
// 获取通道数据
const getChannels = async () => {
  let obj = {
    deviceId: dialogInfo.value.id
  };
  const api = await proxy.$api();
  const res = await api.api.deviceRest.channels.request(obj);
  if(res.result.length > 0) {
    channelList.value = res.result.filter((item: any) => ['measure','status'].includes(item.type));
    activeChannelKey.value = channelList.value[0].id
    channel.value = channelList.value[0];
    // 获取通道数据后开始请求实时数据
    initRealtimeData()
  }else{
    channelList.value = []
  }
}

// 通道改变获取实时曲线
const channelChange = (val: any)=>{
  removeHighChart();
  channel.value = channelList.value.find((item: any) => item.id === val);
  // 获取实时曲线
  if(selectMethod.value === 'realTime') {
    initRealtimeData()
  }
}

// 查询历史数据
const handleSearch = () => {
  let params = {
    id: channel.value.id,
    beginTime: dateList.value[0],
    endTime: dateList.value[1],
  } as any
  channelHisData(params, false);
}

// 获取通道历史数据
async function channelHisData(params: ChannelDataParam, isReal?: boolean) {
  removeHighChart();
  resetChartOptions();
  console.log('查询通道数据:', params);
  const api = await proxy.$api();
  const res = await api.api.monitorRest.channelHisData.request(params);
  if (res && res.success) {
    isShowChart.value = true;

    if(channel.value.type === 'status') {
      // 通道数据配置数据为字符串
      const configList = res.result.configList;
      if(configList.length > 0) {
        isConfigValueStr.value = isNaN(Number(configList[0].value))
      }
      channelData.value = res.result.datas.map(item => {
        return {
          time: getTimeFormat('timestr', item.time, 'YYYY-MM-DD HH:mm:ss'),
          value: item.value
        };
      });
      configChannelList.value = res.result.configList;
      if(isConfigValueStr.value) return
    }

    // 通道数据配置数据为数值
    oldHour.value = new Date(params.endTime).getHours();
    channelData.value = res.result.datas.map(item => {
      return {
        time: getTimeFormat('timestamp', item.time),
        value: item.value
      };
    });
    chartOptions.value.series[0].name = params.method
      ? channel.value.name +
      '（' +
      getNameByCode(params.method, 'statistic_method') +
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
        !params.method ||
        (params.method &&
          params.method !== 'SUM' &&
          params.method !== 'COUNT' &&
          params.method !== 'INTEGRAL' &&
          params.method !== 'SPREAD')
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
        !params.method ||
        (params.method &&
          params.method !== 'SUM' &&
          params.method !== 'COUNT' &&
          params.method !== 'INTEGRAL' &&
          params.method !== 'SPREAD')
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
      params.method &&
      (params.method === 'COUNT' || params.method === 'INTEGRAL')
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
      const time = new Date(params.beginTime).getTime();
      chartOptions.value.xAxis.min = time;
      chartOptions.value.xAxis.max = time + 3600 * 1000;
      chartOptions.value.chart.events = {
        load:  function() {
          console.log('加载完成');
          realDataInter = setInterval(function () {
            params = {
              ...params,
              beginTime: moment(
                Number(channelData.value[channelData.value.length - 1].time) +
                1000
              ).format('YYYY-MM-DD HH:mm:ss'),
              endTime: moment().format('YYYY-MM-DD HH:mm:ss')
            };
            if (new Date().getHours() !== oldHour.value) {
              params.beginTime =
                moment().format('YYYY-MM-DD HH') + ':00:00';
              chartOptions.value.series[0].data = [];
              oldHour.value = new Date().getHours();
              const time = new Date(params.beginTime).getTime();
              chartOptions.value.xAxis.min = time;
              chartOptions.value.xAxis.max = time + 3600 * 1000;
            }
            realHandle(params);
          }, 2000);
        }
      };
    } else {
      chartOptions.value.xAxis.min = new Date(params.beginTime).getTime();
      chartOptions.value.xAxis.max = new Date(params.endTime).getTime();
    }
    isShowExportB.value = true;
  } else {
    // if (res) ElMessage.warning(res.message);
  }
}

// 清除highchart
const removeHighChart = () => {
  isShowChart.value = false;
  isShowExportB.value = false;
  if (realDataInter) clearInterval(realDataInter);
}

const resetChartOptions = () => {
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
    // tooltip: {
    //   formatter: function () {
    //     return (
    //       moment(this.x).format('YYYY-MM-DD HH:mm:ss') +
    //       '<br/><b>' +
    //       this.series.name +
    //       ': ' +
    //       this.y +
    //       '</b>'
    //     );
    //   }
    // } as any,
    tooltip: {
      formatter: function () {
        // 处理显示文本
        let displayValue = this.y;
        const unit = channel.value.unit || ''; // 处理单位可能为空的情况

        if (channel.value.type=='status') {
          displayValue = configChannelList.value.find(item => item.value == this.y )?.name || this.y;
        }
        // 处理"是否故障"系列
        // if (this.series.name === '是否故障') {
        //   displayValue = this.y == 1 ? '正常' : '故障';
        // }
        // // 处理"设备状态"系列
        // else if (this.series.name === '设备状态') {
        //   displayValue = this.y == 1 ? '在线' : '离线';
        // }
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

// 实时更新
const realHandle =async (params: ChannelDataParam) => {
  const api = await proxy.$api();
  const res = await api.api.monitorRest.channelHisData.request(params);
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
    if (proxy.$refs.deviceCharts) proxy.$refs.deviceCharts.addPoint(datas, true);
  }
}

// 初始化实时数据更新
const initRealtimeData = () => {
  const isReal = selectMethod.value === 'realTime';
  let params = {
    id: channel.value.id,
    endTime: moment().format('YYYY-MM-DD HH:mm:ss'),
  } as any
  if(isReal) {
    params.beginTime = moment().format('YYYY-MM-DD HH') + ':00:00';
  } else {
    params.beginTime = dateList.value[0];
    params.endTime = dateList.value[1];
  }
  channelHisData(params, isReal);
}

// 实时和历史切换事件
const selectMethodChange = (e) => {
  if(e === 'realTime') {
    initRealtimeData()
  }
}

const getDeviceFaultsDetail = async () => {
  const params = {
    "beginTime": dateList.value[0],
    "codeList": [
      "faultDetail"
    ],
    "deviceId": props.dialogInfo.id,
    "endTime": dateList.value[1],
    "method": "last"

  }
  console.log(dateList, 'dateList');
  const api = await proxy.$api();
  const res = await api.api.monitorRest.channelHisDataByCode.request(params);
  if (res && res.success) {
    faultDetail.value = res.result.length > 0 ? res.result[0].faultDetail : '';
  }
}

// endregion

onBeforeUnmount(()=>{
  removeHighChart();
})
onMounted(() => {
  // 获取通道数据
  getChannels()
  // startHis()//定时刷新
  getCountHistDeviceFaults(); //获取设备历史故障
  // 获取故障详情
  if(props.dialogInfo.alertType != "1") getDeviceFaultsDetail();
});
watch(()=>props.dialogInfo, () => {
  if(props.dialogInfo.alertType != "1") getDeviceFaultsDetail();
  // 获取通道数据
  getChannels()
  // 初始化数据查看方式
  selectMethod.value = 'realTime';
  dateList.value = [stockDate.value, moment(new Date(stockDate.value).getTime() + 24 * 3600 * 1000).format('YYYY-MM-DD HH:mm:ss')]
},{
  deep:true
})
</script>
    <style scoped lang="scss">
.video-alarm-dialog {
  width: 520px;
  min-height: 610px;
  border: 1px solid #ebeef5;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  background-color: white;
  overflow: hidden;
  .no-data{
    position: relative;
    width:100%;
    height:250px;
    background: url("@/assets/img/transfer0.png") no-repeat center;
    &::before{
        content: '暂无数据';
        position: absolute;
        bottom:30px;
        font-size: 14px;
        font-weight: 400;
        color: var(--el-color-primary);
        text-align: center;
        width:100%;
        left:50%;
        transform: translateX(-50%);
    }
  }
  .my-header {
    height: 40px;
    width: 100%;
    line-height: 40px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding-left: 26px;
    background: #4f7aff;
    border-radius: 4px 4px 0px 0px;
    .dialog-title {
      font-size: 16px;
      color: #ffffff;
      margin-left: 4px;
      line-height: 1px;
    }
    .el-icon--left {
      cursor: pointer;
    }
    .my-header-left {
      display: flex;
      align-items: center;
    }
    .my-header-right {
      display: flex;
      align-items: center;
    }
    .tag-box {
      background: #1e6ace;
      border-radius: 5px;
      color: #ffffff;
      font-size: 12px;
      width: 70px;
      height: 22px;
      line-height: 22px;
      text-align: center;
      margin-right: 10px;
    }
  }
}
.form-content {
  height: 520px !important;
  overflow: hidden;
  padding: 0px 20px;
  font-size: 14px;
  .content-title {
    margin: 10px 0px 5px 0px;
  }
  &::-webkit-scrollbar {
    width: 4px !important; /* 滚动条宽度 */
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1; /* 滚动条轨道背景颜色 */
  }

  &::-webkit-scrollbar-thumb {
    background: #c7c9cc !important; /* 滚动条滑块的颜色 */
    border-radius: 4px; /* 滑块圆角 */
  }

  &::-webkit-scrollbar-thumb:hover {
    background: #c7c9cc !important; /* 滑块悬停时的颜色 */
  }

  :deep(.el-select__wrapper, .el-select-dropdown) {
    font-size: 12px;
    padding: 4px 8px;
    line-height: 28px;
    min-height: 28px;
  }

  /* Firefox */
  scrollbar-width: thin; /* 滚动条宽度 */
  scrollbar-color: #c7c9cc #f1f1f1 !important; /* 滑块颜色 轨道颜色 */
  .center-cont {
    width: 100%;
    // display: flex;
    padding: 10px;
    font-size: 14px;
    border-radius: 3px;
    .center-cont-info {
      margin: 5px 0;
    }
    // color:#9d9d9d;
  }

  .search-button {
    background: #4f7aff;
    color: #fff;
    width: 48px;
    padding: 0;
    border-top-left-radius: 0px;
    border-bottom-left-radius: 0px;

    :deep(.el-icon) {
      font-size: 20px;
    }
  }

  .other-button {
    background: #4f7aff;
    color: #fff;
    width: 36px;
    height: 30px;
    border-radius: 4px;
    margin-left: 8px;
    outline: none;
    border: none;
  }

  .el-radio-group {
    flex-wrap: nowrap;
    background: var(--el-bg-color-list);
    width: 100%;
    padding: 5px 10px 5px 0;

    .real_radio {
      margin-right: 5px;
    }
    .his_radio {
      margin-right: 10px;
    }

    :deep(.el-button) {
      font-size: 12px;
    }

    & > .el-radio {
      padding-left: 5px;
    }

    & > .el-col {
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
      :deep(.el-checkbox__label), :deep(.el-radio__label) {
        color: var(--el-text-color-placeholder);
      }
    }

    & .el-radio {
      :deep(.el-radio__inner::after){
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
      width: 45% !important;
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
    :deep(.el-date-editor) {
      .el-input__inner{
        width: 146px;
        margin: 0 10px;
      }
      .el-range-input{
        font-size: 12px;
      }
      .el-range-separator{
        font-size: 12px;
        padding:0;
      }

    }

    .el-checkbox {
      margin: 0 9px 0 20px;
      height: 32px;
    }
    :deep(.el-checkbox__label), .el-text, :deep(.el-radio__input.is-checked+.el-radio__label), :deep(.el-radio__label) {
      font-size: 12px;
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

          &> div {
            width: 100%;
            .el-select, .el-select__wrapper {
              width: 100%;
            }
          }
        }
        .searchBarItem:first-child {
          width: 50%;
        }
        .searchBarItem:nth-child(2), .searchBarItem:nth-child(3) {
          width: 28%;
        }
        & > div > .el-button {
          display: none;
        }
      }
    }

  }
}
.dialog-info {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 11px;
  // padding-top: 6px;
  color: #262626;
  margin: 10px 0px;
  font-size: 12px;
}
.dialog-info-title {
  @extend .dialog-info;
  display: flex;
  justify-content: flex-end;
}
.dialog-info-box-left {
  width: 15%;
  background-color: #f5f8ff;
}
.dialog-info-box-right {
  width: 85%;
  background-color: #f5f8ff;
}
</style>
