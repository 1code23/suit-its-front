<template>
  <div
    v-if="dialogVisible"
    :style="dialogStyle"
    style="
      width: 500px;
      border: 1px solid #ebeef5;
      border-radius: 4px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
     padding-bottom: 20px;
      background-color: white;
    "
  >
    <div class="my-header">
 <div class="my-header-left">
 <el-icon color="#ffffff" size="20"><Tickets /></el-icon>
<span class="dialog-title">风险预警路段</span>
<el-tag
          :color="getColorByWarningLevel(clickItem.alertLevelNo)"
          style="color: #ffffff;margin-left: 10px"
        >
          {{ getName(clickItem.alertLevelNo) }}
        </el-tag>
 </div>
<div class="my-header-right">

 <el-icon
 @click="closeDialog(false)"
 color="#ffffff"
 size="24"
 class="el-icon--left"
 ><Close
 /></el-icon>
 </div>
</div>
<div class="content-top">
  <!-- :dialogStyle='dialogStyle' -->
  <contentPage :dialogVisible="dialogVisible" :dialogInfo="dialogInfo"/>
    <!-- <div class="content-top-left">
      <p class="dialog-info" style="font-weight: bold">基础信息</p>
      <p class="dialog-info">风险路段:{{clickItem.structureName}}&nbsp;&nbsp; ({{ clickItem.structureEndMileage }})</p>
      <p class="dialog-info">预警等级：{{getName(clickItem.alertLevelNo)}}</p>
      <p class="dialog-info">预警开始时间:{{formatTime(clickItem.startDate)}}</p>
      <p class="dialog-info">预警结束时间:{{formatTime(clickItem.endDate)}}</p>
      <p class="dialog-info">预警持续时间:{{durationText}}</p>
    </div>
    <div class="content-top-right">
      <Echart
            id="riskRadar"
            style="width: 100%;"
            v-if="dialogVisible"
            :height="'200px'"
            :full-options="riskRadarechartsOptions"
            :loading="riskRadarEchartsloading"
          >
          </Echart>
    </div>
    </div>
    <div style="width: 100%;padding: 0 20px; margin-top: 10px">
      <Echart
        id="lineChartEcharts"
        style="width: 100%"
        v-if="dialogVisible"
        :full-options="echartsOptions"
        :height="'250px'"
        :loading="loadingEcharts"
      >
      </Echart>
      <div>
        <div class="emergency-option">
          <span class="emergency-option-title">预警处置</span>
          <div style="display: flex">
            <div
              class="emergency-order"
              @click="updateEmergencyPatrolWorkOrderVisible(true)"
            >
              派发巡视工单
            </div>
            <div class="emergency-order" @click="informationDelivery">信息发布</div>
          </div>
        </div>
      </div> -->
      <div class="dialog-footer">
        <el-button type="primary" @click="falseAlarm(1)">误报关闭</el-button>
        <el-button type="primary" @click="falseAlarm(2)">无需处理</el-button>
        <el-button @click="closeDialog(false)"> 取消 </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import moment from 'moment';
import { watch } from 'vue';
import { ElIcon, ElTag, ElButton, ElMessageBox,ElMessage } from 'element-plus';
import { Tickets, CircleCloseFilled } from '@element-plus/icons-vue';
import Echart from '@/views/project/components/echarts/index.vue';
import { chartOption } from './components/echartsoptions';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import contentPage from './riskWarningSectionComponent/contentPage.vue'
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  dialogStyle: {
    type: Object,
    required: true
  },
  dialogInfo: {
    type: Object,
    required: true
  }
});
const notifyVisualizedScreen: any = inject('notifyVisualizedScreen');
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
//根据警报等级获取name
const getName = value => {
  return value
    ? app.dictMap['risk_warning_level'].find(item => item.code == String(value))
        ?.name
    : '';
};
const dialogVisible = ref<boolean>(true);
const clickItem = ref<any>({});
watch(props, (data: any) => {
  dialogVisible.value = true;
  clickItem.value=data.dialogInfo
  echartsData.xAxisData = data.dialogInfo.xAxisData;
  echartsData.yAxisData = data.dialogInfo.yAxisData;
  // 数据更新后重新初始化ECharts
  echartsOptions.options.xAxis.data = echartsData.xAxisData;
  echartsOptions.options.series[0].data = echartsData.yAxisData;
  echartsOptions.options.series[0].markLine.data[0].xAxis=data.dialogInfo.flagTime;
  riskRadarechartsOptions.options = generateRadarOptions(data.dialogInfo);
  initChart()//初始化图表
});
// 监听dialogInfo的变化，更新echarts数据
// watch(
//   () => props.dialogInfo,
//   (newVal) => {
//     if (newVal && newVal.xAxisData && newVal.yAxisData) {
//       echartsData.xAxisData = newVal.xAxisData;
//       echartsData.yAxisData = newVal.yAxisData;
//       // 数据更新后重新初始化ECharts
//       echartsOptions.options.xAxis.data = echartsData.xAxisData;
//       echartsOptions.options.series[0].data = echartsData.yAxisData;
//       echartsOptions.options.series[0].markLine.data[0].xAxis=newVal.flagTime
//         // clickItem.value=data.dialogInfo
//       initChart()//初始化图表
//     }
//   },
//   { deep: true }
// );
const notifyBDMap: any = inject('notifyBDMap');

const emit = defineEmits(['closeDialog']);
const closeDialog = (isRefresh = false) => {
  dialogVisible.value = false;
  emit('closeDialog',{type:'close',isRefresh:isRefresh});
};
// 格式化日期
function formatTime(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}
// 两个时间计算差值转为时分秒
const durationText = computed(() => {
  const start = moment(clickItem.value.startDate);
  const end = moment(clickItem.value.endDate);
  const duration = moment.duration(end.diff(start));
  const hours = duration.hours();
  const minutes = duration.minutes();
  const seconds = duration.seconds();
  return `${hours}小时${minutes}分${seconds}秒`;
});
// 根据状态返回对应颜色
const getColorByWarningLevel = level => {
  switch (level) {
    case 1:
      return 'red';
    case 2:
      return 'orange';
    case 3:
      return '#e9e320';
    case 4:
      return '#31b9ff';
  }
};
const updateEmergencyPatrolWorkOrderVisible = (value: boolean) => {
  notifyVisualizedScreen('EmergencyPatrol');
};
// 误报关闭
const falseAlarm = (type) => {
  let obj = {
    id: clickItem.value.id,
    alertStatus: type == 1 ? false : true, // 1误报关闭  2无需处理
    dealStatus: type == 1 ? 'processed' : 'unprocessed', // 处置类型 1误报关闭  2无需处理
    dealType: type == 1 ? 'false_positives' : 'unneeded' // 处置方式 1误报关闭  2无需处理
  };
  ElMessageBox.confirm(`是否确定${type==1?'误报关闭':'无需处理'}？`, '提示', {
    customClass: 'info',
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    //处置处理
    handleSubmit(obj)
  });
};
//处置处理
async function handleSubmit(obj) {
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.deal.request(obj);
  if (res && res.success) {
    // emits('refreshData');
    closeDialog()
    ElMessage.success('处置成功！');
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 信息发布按钮
const informationDelivery = () => {
  notifyBDMap({
    source: 'riskWarningSectionDetail',
    operationType: MapOperationTypeEnum.REMOVE_POLYLINE
  });
}
// ------图表相关-----
//初始化图表
const initChart=()=>{
  //折线图
  // echartsOptions.options=chartOption.riskLineChart(echartsData.value.xAxisData,echartsData.value.predictData,echartsData.value.realList);
  loadingEcharts.value=false
  //雷达图
  // riskRadarechartsOptions.options = chartOption.riskRadarOption();
  riskRadarEchartsloading.value = false;
}
//echarts数据，后面从接口获取
// let echartsData = ref({
//   xAxisData: [
//     '10:00',
//     '11:00',
//     '12:00',
//     '13:00',
//     '14:00',
//     '15:00',
//     '16:00',
//     '17:00',
//     '18:00',
//     '19:00',
//     '20:00',
//     '21:00'
//   ],
//   predictData: [5, 21, 36, 10, 10, 20, 5, 20, 36, 10, 10, 20],
//   realList: [50, 20, 36, 10, 20, 20, 5, 10, 16, 20, 10, 20]
// });
//风险详情预警雷达图加载状态
let riskRadarEchartsloading = ref(true);
let loadingEcharts = ref(true);
//风险详情预警雷达图配置
const riskRadarechartsOptions = reactive({
  options: {} as any,
  init: false
});
//风险详情折线图表配置
// const echartsOptions = reactive({
//   options: {},
//   init: false
// });
const echartsData = reactive({
  xAxisData: [],
  yAxisData: []
});
const echartsOptions = reactive({
  color:['#1890ff'],
  options: {
    title: {
      top: '0',
      left: 'left',
      text: `预测风险趋势`,
      textStyle: {
        align: 'left',
        color: '#262626',
        fontSize: 12
      }
    },
    tooltip: {trigger:'axis'},
    xAxis: {
      data: echartsData.xAxisData
    },
    yAxis: {
      name:'风险指数'
    },
    series: [
      {
        name: '风险指数',
        type: 'line',
        data: echartsData.yAxisData,
        markLine: {
          data: [
            {
              name: '预测开始时间',
              xAxis: '六月',//标记线对应的x轴
              lineStyle: {
                type: 'solid',
                color: '#555',
                width: 1,
                symbol: 'none',
                opacity: 0.8
              },
              symbol: 'none',// 取消端点标记
              symbolSize: 0,// 标记大小设为0
              label: {
                formatter: '预测开始时间',
                position: 'end',
                show: true,
                color: '#555'
              }
            }
          ]
        }
      }
    ]
  },
  init: false
});
// 雷达图配置生成函数（示例）
function generateRadarOptions(data: any) {
  return {
    grid: {
      left: '10%',
      right: '10%',
      top: '0%',
      bottom: '15%'
    },
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderColor: '#4f7aff',
      borderWidth: 1,
      textStyle: {
        color: '#333',
        fontSize: 12
      },
      // formatter: function(params: any) {
      //   const indicator = params.series.radar.indicator[params.dataIndex];
      //   return `<div style="font-weight:bold">${params.seriesName}</div>
      //          <div>${indicator.name}: ${params.value}</div>
      //          <div>最大值: ${indicator.max}</div>`;
      // }
    },
    legend: {
      type: 'plain',
      show: true,
      orient: 'horizontal',
      left: 'center',
      bottom: '1%',
      itemWidth: 12,
      itemHeight: 12,
      textStyle: {
        color: '#333',
        fontSize: 12
      },
      data: ['实际值', '安全值']
    },
    radar: {
      radius: ['20%', '60%'],
      center: ['50%', '45%'],
      indicator:data.indicator
      // indicator: [
      //   { name: '道路', max: 50 },
      //   { name: '车辆', max: 50 },
      //   { name: '运行环境', max: 50 },
      //   { name: '驾驶员', max: 50 },
      //   { name: '气象环境', max: 50 }
      // ]
    },
    series: [
      {
        name: '',
        type: 'radar',
        data: [
          {
            // value: [43, 60, 20, 30, 40],
            value: data.radarData,
            name: '实际值',
            areaStyle: {
              color: '#15470c6' // 阴影的颜色
            }
          },
          {
            // value: [50, 50, 50, 50, 50],
            value: data.secure,
            name: '安全值',
            areaStyle: {
              color: '#91cc75' // 阴影的颜色
            }
          },
        ],

      }
    ]
  };
}
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
// 跟随地图弹窗样式
// .my-header {
//   display: flex;
//   flex-direction: row;
//   justify-content: space-between;
//   .dialog-title {
//     margin:0 8px;
//     height: 16px !important;
//     display: flex;
//     align-items: center;
//   }
// .static-alert-class{
//   width: 53px;
// height: 16px;
// font-size: 12px;
// color: #ffffff;
// // padding: 3px;
// display: flex;
// align-items: center;
// justify-content: center;
// box-sizing: border-box;
// border-radius: 3px;
// }
//   .el-icon--left {
//     cursor: pointer;
//   }

//   // gap: 16px;
//   .my-header-content {
//     width: 400px;
//     display: flex;
//     height: 40px;
//     display: flex;
//     align-content: center;
//   }
//   .my-header-content-title {
//     margin-left: 10px;
//   }
// }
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
 .dialog-title { font-size: 16px; color: #ffffff; margin-left: 4px; line-height: 1px;
 }
 .el-icon--left {
  cursor: pointer;
  margin-left: 10px;
 }
 .my-header-left { display: flex; align-items: center;
 }
 .my-header-right { display: flex; align-items: center;
 }
 .tag-box { background: #1e6ace; border-radius: 5px; color: #ffffff; font-size: 12px; width: 70px; height: 22px; line-height: 22px; text-align: center; margin-right: 10px;
 }
 }
.dialog-info {
  margin-top: 10px;
  font-size: 12px;
}
.emergency-option {
  display: flex;
  justify-content: space-between;
  margin: 10px 10px;

  .emergency-order {
    cursor: pointer;
    padding: 3px 10px;
    background: #4f7aff;
    color: #ffffff;
    margin-left: 20px;
    // width: 100px;
  }
}
.dialog-footer {
  align-content: center;
  margin-top: 40px;
  width: 100%;
  display: flex;
  justify-content: center;
}
.content-top {
      // width: 100%;
      // //   background: #4f7aff;
      // height: 230px;
      // display: flex;
      // justify-content: space-between;
      // padding: 0 20px;
      // .content-top-left {
      //   width: 60%;
      //   .dialog-info {
      //     margin-top: 15px;
      //     font-size: 12px;
      //   }
      // }
      // .content-top-right {
      //   width: 40%;
      // }
    }
</style>
