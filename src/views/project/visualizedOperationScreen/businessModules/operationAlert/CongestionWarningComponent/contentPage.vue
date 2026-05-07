<template>
  <div class="content-page-congestion-warning" style="padding: 0px 20px 20px 20px">
    <p class="dialog-info" style="font-weight: bold;padding-left:0;">基础信息</p>
<!--    <span style="font-size:12px;color:#262626;font-weight: bold">基础信息</span>-->
    <div style="display: flex; gap: 1px">
      <div class="dialog-info-box-left">
        <div class="dialog-info-title">拥堵路段：</div>
        <div class="dialog-info-title">预警等级：</div>
        <div class="dialog-info-title">预警开始时间：</div>
        <div class="dialog-info-title">预警结束时间：</div>
        <div class="dialog-info-title">预警持续时间：</div>
      </div>
      <div class="dialog-info-box-right">
        <div class="dialog-info">
          {{ dialogInfo.structureName }}&nbsp;&nbsp; ({{
            dialogInfo.structureEndMileage
          }})
        </div>
        <div class="dialog-info">
          {{ dialogInfo.alertLevel }}
        </div>
        <div class="dialog-info">{{ formatTime(dialogInfo.startDate) }}</div>
        <div class="dialog-info">{{ formatTime(dialogInfo.endDate) }}</div>
        <div class="dialog-info">{{ getFormatSeconds(dialogInfo.startDate, dialogInfo.endDate) }}</div>
      </div>
    </div>
    <div style="width: 100%; margin-top: 10px;">
      <!-- style="width: 450px;" -->
      <Echarts ref="refEcharts" v-if="echartsOptions.options.series[0].data.length > 0" :full-options="echartsOptions"
        :loading="loadingEcharts">
      </Echarts>
      <div v-if="echartsOptions.options.series[0].data.length <= 0">
        <span style="font-size:12px;color:#262626;font-weight: bold">预测拥堵趋势</span>
        <LineNoData style="width:100%;height:250px;margin-top:-18px"></LineNoData>
      </div>
    </div>
    <div v-if='earlyWarning'>
      <div class="emergency-option">
<!--        <span class="emergency-option-title">预警处置</span>-->
        <span style="font-size:12px;color:#262626;font-weight: bold">预警处置</span>
        <div style="display: flex">
          <div class="emergency-order" @click="updateEmergencyPatrolWorkOrderVisible(true)">
            派发巡视工单
          </div>
          <!-- <div class="emergency-order">信息发布</div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { processTime } from '@/utils/date';
import moment from 'moment';
import { watch } from 'vue';
import {
  dayjs,
  ElMessage
} from 'element-plus';
import Echarts from '../components/echarts.vue';
import LineNoData from '@/components/LineNoData/index.vue'
import { getFormatSeconds } from '@/utils';
const { proxy }: any = getCurrentInstance();
const notifyVisualizedScreenWrap: any = inject('notifyVisualizedScreenWrap');
const props = defineProps({
  dialogInfo: {
    type: Object,
    required: true
  },
  dialogStyle: {
    type: Object,
    required: true
  },
  earlyWarning: {//预警处置是否展示默认展示
    type: Boolean,
    default: true
  },
  bgColor: {
    type: String,
    default: '#f5f8ff'
  }
});
const refEcharts = ref();
let loadingEcharts = ref(false);
const echartsData = reactive({
  xAxisData: [],
  yAxisData: []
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
//     }
//   },
//   { deep: true }
// );
//图表
const echartsOptions = reactive({
  options: {
    color: ['#1890ff'],
    title: {
      top: '0',
      left: 'left',
      text: `预测拥堵趋势`,
      textStyle: {
        align: 'left',
        color: '#262626',
        fontSize: 12
      }
    },
    tooltip: { trigger: 'axis' },
    xAxis: {
      data: echartsData.xAxisData
    },
    yAxis: {
      name: '拥堵指数'
    },
    series: [
      {
        name: '拥堵指数',
        type: 'line',
        data: echartsData.yAxisData,
        z: 2,  // 设置数据点的层级
        markLine: {
          z: 1,  // 设置标记线的层级，使其低于数据点
          silent: true,  // 禁用标记线的交互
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
// 格式化日期
function formatTime(dateString) {
  if (!dateString) return ' ';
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
  const start = moment(props.dialogInfo.startDate);
  const end = moment(props.dialogInfo.endDate);
  const duration = moment.duration(end.diff(start));
  const hours = duration.hours();
  const minutes = duration.minutes();
  const seconds = duration.seconds();
  return `${hours}小时${minutes}分${seconds}秒`;
});
const updateEmergencyPatrolWorkOrderVisible = (value: boolean) => {
  notifyVisualizedScreenWrap(
    'EmergencyRescue',
    Object.assign(props.dialogInfo, {
      planEndTime: dayjs(new Date()).add(5, 'hour').valueOf(),
      emergencyOrderClass: 'em_inspection',
      sourceStructureId: props.dialogInfo.structureId,
      sourceType: 'op_alert',
      comeinType: 'alertDetails',//区分来源 从路网运行监测模块中的报警页面处置按钮操作页面中点击派发巡视工单sourceType:'op_alert'
      dialogTitle: `【${props.dialogInfo.structureName}】派发巡视工单`
    })
  );
};
const initEcharts = (value) => {
  // if (newVal && newVal.xAxisData && newVal.yAxisData) {
  echartsData.xAxisData = value?.xAxisData;
  echartsData.yAxisData = value?.yAxisData;
  // 数据更新后重新初始化ECharts
  echartsOptions.options.xAxis.data = echartsData.xAxisData;
  echartsOptions.options.series[0].data = echartsData.yAxisData;
  echartsOptions.options.series[0].markLine.data[0].xAxis = value?.flagTime
  // }
  refEcharts.value?.resizeHandler()
}
// 折线图api
const handleDetail = async (item: any) => {
  const params = {
    array: true,
    method: "post",
    params: {
      // structureId:272,
      // startDate: '2025-04-20 09:32:44',
      // endDate: '2025-04-20 09:42:44'
      structureId: item.structureId,
      startDate: processTime(item.startDate, -10),
      endDate: moment(item.startDate).format('YYYY-MM-DD HH:mm:ss')
    },
    path: "/trafficDirection/congestionLevelByNow"
  };
  // 构建第二个请求参数
  const obj = {
    ...JSON.parse(JSON.stringify(params)),
    params: {
      ...params.params,
      // startDate: '2025-04-20 09:42:44',
      // endDate: '2025-04-20 10:12:44'
      startDate: moment(item.startDate).format('YYYY-MM-DD HH:mm:ss'),
      endDate: processTime(item.startDate, 30)
    },
    path: "/trafficDirection/congestionLevelByPredict"
  };
  try {
    const api = await proxy.$api();
    const [res, res1] = await Promise.all([
      api.api.dataWayDorisRest.transfer.request(params),
      api.api.dataWayDorisRest.transfer.request(obj)
    ]);
    // 检查两个接口是否都成功
    if (res.success && res1.success) {
      // item.xAxisData=item.id==192?['1yue','2yue','3yue']:['1月','2月','3月']
      // item.yAxisData=item.id==192?[1,2,3]:[10,27,5]
      // 处理res数据
      const resTimeData = res.result.map(item => {
        const hour = item.hour < 10 ? `0${item.hour}` : item.hour;
        const minute = item.minute < 10 ? `0${item.minute}` : item.minute;
        return `${item.date} ${hour}:${minute}`;
      });
      // 处理res1数据
      const res1TimeData = res1.result.map(item => {
        const hour = item.hour < 10 ? `0${item.hour}` : item.hour;
        const minute = item.minute < 10 ? `0${item.minute}` : item.minute;
        return `${item.date} ${hour}:${minute}`;
      });

      const resYData = res.result.map(item => {
        return item.avgCongestionLevel;
      });
      // 处理res1数据
      const res1YData = res1.result.map(item => {
        return item.avgCongestionLevel;
      });
      // 合并数据到item.xAxisData
      item.xAxisData = [...resTimeData, ...res1TimeData];
      item.yAxisData = [...resYData, ...res1YData];
      item.flagTime = moment(params.params.endDate).format('YYYY-MM-DD HH:mm')
    } else {
      // 至少一个接口失败
      const errorMsg = res.success ? res1.message : res.message;
      ElMessage.error(errorMsg || "接口请求失败");
    }
    initEcharts(item)
  } catch (error: any) {
    // 处理请求异常
    ElMessage.error(error.message || "请求过程中发生错误");
  }
};
onMounted(() => {
  handleDetail(props.dialogInfo)
})
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';

.dialog-info {
  font-family: Microsoft YaHei, Microsoft YaHei-Regular;
  padding-left: 11px;
  // padding-top: 6px;
  color: #262626;
  margin: 10px 0px;
  font-size: 12px;
  height: 16px;
}

.dialog-info-box-left {
  width: 23%;
  // background-color: #f5f8ff;
  background-color: v-bind(bgColor)
}

.dialog-info-box-right {
  width: 77%;
  // background-color: #f5f8ff;
  background-color: v-bind(bgColor)
}

.dialog-info-title {
  @extend .dialog-info;
  display: flex;
  justify-content: flex-end;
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
</style>
