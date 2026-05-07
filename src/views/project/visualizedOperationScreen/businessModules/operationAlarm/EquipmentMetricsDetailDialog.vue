<template>
  <!--  -->
  <div class="dialog-info-box">
    <p class="dialog-info" style="font-weight: bold">基础信息</p>
 <div class="dialog-info-grid">
      <div class="dialog-info-title">报警设备：</div>
      <div class="dialog-info">
        {{ dialogInfo.deviceName ? dialogInfo.deviceName : '---' }}
      </div>
      <div class="dialog-info-title">设备编码：</div>
      <div class="dialog-info">
        {{ dialogInfo.deviceCode ? dialogInfo.deviceCode : '---' }}
      </div>
      <div class="dialog-info-title">所在空间：</div>
      <div class="dialog-info">
        {{dialogInfo?.structureName?.split('_').splice(0,Math.min(dialogInfo?.structureName?.split('_').length, 3)).join('>')}}({{ dialogInfo?.startMileage||'--' }}~{{dialogInfo?.endMileage||'--'}})
        <!-- {{ dialogInfo.structureName ? dialogInfo.structureName + '(' + (dialogInfo?.startMileage||'--') + '~' + (dialogInfo?.structureEndMileage||'--') + ')' : '---' }} -->
      </div>
      <div class="dialog-info-title">里程号：</div>
      <div class="dialog-info">{{ dialogInfo.deviceMileage ? dialogInfo.deviceMileage : '---' }}</div>
      <div class="dialog-info-title">报警开始时间：</div>
      <div class="dialog-info">{{ dialogInfo.startDate ? moment(dialogInfo.startDate).format('YYYY年MM月DD日 HH:mm:ss') : '---' }}</div>
      <div class="dialog-info-title">报警结束时间：</div>
      <div class="dialog-info">{{ dialogInfo.endDate ? moment(dialogInfo.endDate).format('YYYY年MM月DD日 HH:mm:ss') : '---' }}</div>
      <div class="dialog-info-title" style="padding-bottom: 10px;">报警持续时长：</div>
      <div class="dialog-info" style="padding-bottom: 10px;">{{ dialogInfo.endDate ? msToTime(new Date(dialogInfo.endDate).getTime() - new Date(dialogInfo.startDate).getTime()) : '---' }}</div>
    </div>
    <p class="dialog-info" style="font-weight: bold">实时监测</p>
    <div class="search-box">
      <el-date-picker
        v-model="dataRangeValue"
        value-format="YYYY-MM-DD HH:mm:ss"
        type="datetimerange"
        range-separator="至"
        start-placeholder="开始时间"
        end-placeholder="结束时间"
        class="el-date-picker-box"
        @change='handleChangeDateRange'
      />
      <el-button class="button-icon" type="primary" :icon="Search" size="small" @click="handleSearch"></el-button>
      <el-button class="button-icon" type="primary" icon="RefreshRight" size="small" @click="handleReset"></el-button>
    </div>
    <TabsEcharts v-if="chartData[0].dataSource.length"
      :tabsList="tabsList"
      :activeName="activeName"
      :chartData="chartData" :optionsEcharts="optionsEcharts"
      @tabsEchartsChange="tabsEchartsChange"
      :tipFormatter=tipFn
    />
    <LineNoData v-else :text="emptyText"></LineNoData>
    <p class="dialog-info alarm-handling" v-if="!dialogInfo.isNotShowAlarmHandling">
      报警处置
      <!-- <el-button type="primary" size="small" style="width: auto;padding-left: 5px;padding-right: 5px;font-size: 12px !important;" @click="updateEmergencyPatrolWorkOrderVisible">派发巡视工单</el-button> -->
    </p>
  </div>
</template>
<script setup lang="ts">
import moment from 'moment';
import useStore from '@/store';
import type { TabsPaneContext } from 'element-plus';
import { dayjs } from 'element-plus';
import { Search } from '@element-plus/icons-vue';
import TabsEcharts from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/TabsEcharts.vue';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import LineNoData from '@/components/LineNoData/index.vue'
import { Channel, ChannelDataParam, ChannelMonitorData, FormConfig, ProjectDeviceItem } from '@/types';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
const props = defineProps({
  dialogInfo: {
    type: Object,
    default: () => {}
  }
})
watch(props.dialogInfo, (newVal) => {
  console.log('dialogInfo---视频报警弹窗',newVal)
},{deep: true, immediate:true});
const tipFn = (params: any) => {
  let res = ''
  let total = ''
  params.forEach((param: any) => {
    res += param.axisValue
    if(configChannelList.value.length > 0){
    total += param.marker + param.seriesName + `<span style="padding-left:20px;">${param.value==1? '正常' : '故障'}</span>`
    }else{
      total += param.marker + param.seriesName + `<span style="padding-left:20px;">${param.value}</span>`
    }
  })
  return res + '<br/>' + total ;
}
const emptyText = ref('暂无数据');
const dataRangeValue = ref([]);
const activeName = ref('运行状态');
const tabsList = ref([
  {
    name: '运行状态',
    id: 'deformation'
  }
]);
const optionsEcharts = ref({
  xAxis:{
    axisLabel:{
      rotate:40
    }
  },
});
const chartData = ref<any>([
  {
    name: '运行状态',
    dataSource:[],
    areaStyleArray: [
      ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
      ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
    ],
  },
]);
let configChannelList = ref<any[]>([]);
//大于24小时按日统计
const getPeriod = computed(()=>{
  return moment(dataRangeValue.value[1]).diff(moment(dataRangeValue.value[0]),'hours')>24?'1D':"1H"
})

// #region 定时刷新折线图
interface queryParamsType {
  beginTime: string,
  endTime:string,
  period: string,
  method: string,
  codeList: string[],
  deviceId: number
}
const queryParams = ref<queryParamsType>({
  beginTime: dataRangeValue.value[0]||moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
  endTime: dataRangeValue.value[1]||moment().format("YYYY-MM-DD HH:mm:ss"),
  period: getPeriod.value,
  method: "LAST",
  codeList: [
    "devStatus"
  ],
  // deviceId: 78
  deviceId: props.dialogInfo.deviceId
})
const getDataList = async(value:queryParamsType)=>{
  if(!dataRangeValue.value.length){//时间框也没有值 每次定时要更新时间
    updateParamsHis({
      beginTime:moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
      endTime:moment().format("YYYY-MM-DD HH:mm:ss"),
      period: getPeriod.value,
      deviceId: props.dialogInfo.deviceId
    })
  }
  await channelHisDataByCode(value)
}
const {start:startHis, stop:stopHis,updateParams:updateParamsHis} = refreshInterval<queryParamsType>(
  getDataList,
  15000,
  queryParams.value
)
// #endregion 定时刷新折线图
// 折线图api
const channelHisDataByCode = async(obj:queryParamsType)=>{
  try{
    const api = await proxy.$api();
    const res = await api.api.monitorRest.channelHisDataByCode.request(obj);
    if (res.success&&res.result) {
      // chartData.value[0].dataSource = res.result.map((item: any) => {
      //   return {
      //     name: moment(item.time).format(obj.period=='1H'?'HH:mm':(obj.period=='1D'?'MM-DD':'MM-DD')),
      //     value: item.devStatus||0
      //   };
      // })
       let dataSource  = res.result?.datas.map((item: any) => {
        return {
          name: moment(item.time).format('YYYY-MM-DD HH:mm:ss'),
          value: item.value || 0
        };
      })
      if(res.result.type === 'status') {
        dataSource = dataSource.map((item: any) => {
          return {...item, valueName: getChannelValueName(item.value, res.result.value)}
        })
      }
      chartData.value[0].dataSource = dataSource
      const { name } = res.result
      let {unit} = res.result
      unit = unit ? unit : ''
      activeName.value = `${name}${unit}`
      tabsList.value[0].name = `${name}${unit}`
      chartData.value[0].name = `${name}${unit}`
      configChannelList.value = res.result.configList||[]
    }else{
      emptyText.value = res.message||'暂无数据'
      chartData.value[0].dataSource = []
    }
  }catch(err){
    chartData.value[0].dataSource = []
  }
}
// 获取配置数据中的释义数据
function getChannelValueName(value:any, configList: any[]) {
  let configName = ''
  if(value && configList && configList.length > 0) {
    const tempVal = value.toString()
    const tempConfig = configList.find(item => item.name === tempVal)
    configName = tempConfig.name
  }
  return configName
}
// 查询
const handleSearch = ()=>{
  stopHis()
  updateParamsHis({
    beginTime: dataRangeValue.value[0]||moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1]||moment().format("YYYY-MM-DD HH:mm:ss"),
    period: getPeriod.value,
    deviceId: props.dialogInfo.deviceId
  })
  startHis()
}
// 重置
const handleReset = ()=>{
  dataRangeValue.value = []
  stopHis()
  updateParamsHis({
    beginTime: dataRangeValue.value[0]||moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1]||moment().format("YYYY-MM-DD HH:mm:ss"),
    period: getPeriod.value,
    deviceId: props.dialogInfo.deviceId
  })
  startHis()
}
// 时间选择变化
const handleChangeDateRange = (value:any)=>{
  stopHis()
  if(!value){
    dataRangeValue.value = []
  }
  updateParamsHis({
    beginTime: dataRangeValue.value[0]||moment().subtract(1, 'days').format("YYYY-MM-DD HH:mm:ss"),
    endTime: dataRangeValue.value[1]||moment().format("YYYY-MM-DD HH:mm:ss"),
    period: getPeriod.value,
    deviceId: props.dialogInfo.deviceId
  })
  startHis()
}
const handleClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event);
};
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
const generateRandomData = () => {
  return Array.from({ length: 24 }, (_, index) => ({
    name: `${String(index).padStart(2, '0')}:00`,
    value: Math.floor(Math.random() * 100)
  }));
};

// 生成完整的图表数据
const generateChartData = () => {
  console.log(generateRandomData(),'YYYYYY')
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
        // {
        //   type: 'dashed',
        //   color: '#1890ff'
        // }
      ],
      yAxisMarkLine: [
        {
          lineName: '事件发生',
          yAxis: Math.floor(Math.random() * 100) // 随机生成标记线位置
        }
      ]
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
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyVisualizedScreen: any = inject('notifyVisualizedScreen');
const updateEmergencyPatrolWorkOrderVisible = () => {
  const orderTypeObj= {
    planEndTime: dayjs(new Date()).add(5, 'hour').valueOf(),
    emergencyOrderClass: 'em_rescue',
    dialogTitle:'派发巡视工单'
  }
  notifyVisualizedScreen('EmergencyRescue',Object.assign(props.dialogInfo,orderTypeObj))
}
onBeforeUnmount(()=>{
  stopHis()
})
onMounted(() => {
  // chartData.value = generateChartData();
  startHis()
});
</script>
<style lang="scss" scoped>
.dialog-info-box {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 26px;
  padding-top: 6px;
  color: #262626;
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
  .dialog-info {
    // margin-top: 10px;
    padding-top: 10px;
    font-size: 12px;
  }
  .alarm-handling{
    font-weight: bold;
    display: flex;
    justify-content: space-between;
    padding-right: 20px;
  }
  .img-box {
    display: flex;
    gap: 6px;
    img {
      height: 80px;
    }
  }
  .demo-tabs{
    :deep(.el-tabs__nav-wrap){
      &:after{
        display: none;
      }
    }
  }
  .traffic-level{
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
  .road-monitor{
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
  .theme-color{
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
    .button-icon{
      width:40px;
    }
  }
   .dialog-info {
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    // padding-left: 11px;
    // padding-top: 6px;
    color: #262626;
    // margin: 10px 0px;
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
    background-color: #f5f8ff;
    gap: 1px;
    padding-bottom: 0px;
    margin:10px 20px 0 0;
  }
}
</style>
