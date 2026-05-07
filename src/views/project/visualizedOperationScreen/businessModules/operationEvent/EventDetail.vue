<template>
  <!-- 两车相撞 -->
  <div class="two-cars-collide-detail">
    <div class="two-cars-collide-detail-header">
      <div class="two-cars-collide-detail-header-left">
        <!-- 左侧返回按钮加图标 -->
        <el-button
          type="primary"
          icon="ArrowLeft"
          class="back-button"
          size="small"
          @click="handleBack"
          >返回</el-button
        >
        <img
          src="@/assets/images/project/visualizedOperationScreen/two-cars-collide-detail.png"
          alt=""
          style="margin-top: -3px"
        />
        <span class="two-cars-collide-detail-header-left-text">{{
          eventDetailData.eventCategoryName
        }}</span>
      </div>
      <div class="two-cars-collide-detail-header-right">
        <!-- 图像视频 -->
        <el-button
          type="primary"
          size="small"
          class="all-process-btn"
          @click="handleImageVideo"
          >图像视频</el-button
        >
        <!-- 图像视频 -->
        <el-button
          type="primary"
          size="small"
          class="all-process-btn"
          @click="handlePlanTreatment"
          >预案处置</el-button
        >
      </div>
    </div>
    <!-- <div class="body-content-custom" :style="{ height: listHeight }"> -->
    <div class="body-content-custom">
      <div class="base-title">基础信息</div>
      <el-form label-width="auto">
        <el-form-item label="发生位置：" class="el-form-item-custom">
          <div class="el-form-item-custom-content">
            <div class="el-form-item-custom-content-title">
              {{eventDetailData?.structureName?.split('_')?.splice(0,Math.min(eventDetailData?.structureName.split('_').length, 3)).join('>')}}
              ({{ eventDetailData.mileage }})
            </div>
          </div>
        </el-form-item>
        <el-form-item label="发生时间：" class="el-form-item-custom">
          <div
            class="el-form-item-custom-content"
            v-if="eventDetailData.occurTime"
          >
            {{ formatEmergencyStartTime(eventDetailData.occurTime) }}（已持续{{
              getTimeDifference(eventDetailData.occurTime)
            }}）
          </div>
        </el-form-item>
        <el-form-item label="占用车道：" class="el-form-item-custom">
          <div class="el-form-item-custom-content">
            <span
              v-if="eventDetailData.occupiedLane && eventDetailData.laneName"
              >{{ eventDetailData.occupiedLane }}条({{
                eventDetailData.laneName
              }})</span
            >
            <span
              v-if="eventDetailData.occupiedLane && !eventDetailData.laneName"
              >{{ eventDetailData.occupiedLane }}条</span
            >
          </div>
        </el-form-item>
      </el-form>
      <!-- 处置工单、交通管控等详细信息 -->
      <div class="detail-info-content" style="margin-top: 2px">
        <el-row justify="space-between" :gutter="10">
          <el-col :span="12">
            <div class="detail-card">
              <div class="detail-card-header">调度资源</div>
              <div class="detail-card-content">
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">
                    {{
                      eventDetailData.dealOrderCount ? eventDetailData.dealOrderCount : '-'
                    }}
                  </div>
                  <div class="detail-card-content-item-label">处置工单</div>
                </div>
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">
                    {{
                      eventDetailData.personCount ? eventDetailData.personCount : '-'
                    }}
                  </div>
                  <div class="detail-card-content-item-label">调度人员</div>
                </div>
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">
                    {{
                      eventDetailData.vehicleCount ? eventDetailData.vehicleCount : '-'
                    }}
                  </div>
                  <div class="detail-card-content-item-label">调度车辆</div>
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="detail-card">
              <div class="detail-card-header">伤亡情况</div>
              <div class="detail-card-content">
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">
                    {{
                      eventDetailData.injuriesToll ||
                      eventDetailData.injuriesToll == 0
                        ? eventDetailData.injuriesToll
                        : '-'
                    }}
                  </div>
                  <div class="detail-card-content-item-label">受伤</div>
                </div>
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">
                    {{
                      eventDetailData.deathToll ||
                      eventDetailData.deathToll == 0
                        ? eventDetailData.deathToll
                        : '-'
                    }}
                  </div>
                  <div class="detail-card-content-item-label">死亡</div>
                </div>
              </div>
            </div>
          </el-col>
          <el-col :span="24" style="margin-top: 6px">
            <div class="detail-card">
              <div class="detail-card-header">交通影响</div>
              <div class="detail-card-content">
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">{{trafficData?.congestion_length}}m</div>
                  <div class="detail-card-content-item-label">
                    后方实时拥堵长度
                  </div>
                </div>
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value middle-color">
                    {{trafficData?.congestion_level||'-'}}
                  </div>
                  <div class="detail-card-content-item-label">拥堵预警等级</div>
                </div>
                <div class="detail-card-content-item">
                  <div class="detail-card-content-item-value">{{trafficData?.minute}}分钟</div>
                  <div class="detail-card-content-item-label">预计拥堵时长</div>
                </div>
                <div class="detail-card-content-item">
                  <!-- <div class="detail-card-content-item-value bad-color" v-if="trafficData?.congestion_trend==3">
                    <el-icon v-if="trafficData?.congestion_trend==3" color="#FF4A4A" size="20"><Top /> </el-icon>
                    <el-icon v-if="trafficData?.congestion_trend==1" color="#67c23a" size="20"><Bottom /></el-icon>
                    ({{trafficData?.congestion_trend==1?'缓解':'恶化'}})
                  </div> -->
                  <div class="detail-card-content-item-value bad-color" v-if="trafficData?.congestion_trend==3">
                    <el-icon color="#FF4A4A" size="20"><Top /> </el-icon>(恶化)
                  </div>
                  <div class="detail-card-content-item-value suc-color" v-if="trafficData?.congestion_trend==1">
                    <el-icon color="#67c23a" size="20"><Bottom /></el-icon>(缓解)
                  </div>
                  <div class="detail-card-content-item-value" v-if="trafficData?.congestion_trend!=1&&trafficData?.congestion_trend!=3">-</div>
                  <div class="detail-card-content-item-label">拥堵趋势</div>
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
      <!-- 路况态势 -->
      <div class="traffic-situation">
        <div class="header-title">路况态势</div>
        <div class="traffic-situation-content">
          <el-tabs
            v-model="activeName"
            class="demo-tabs"
            @tab-click="handleClick"
          >
            <el-tab-pane label="后方拥堵长度" name="queueLength">
              <div class="traffic-situation-content-item" v-if="activeName=='queueLength'">
                <LineNoData v-if="LineChartData.length<=0" :isShowtext='false' style="width:100%;height:180px"></LineNoData>
                <div class="chart-container">
                <!-- <SegmentationLineEchart
                :chart-data="LineChartData"
                :event-index="eventIndex"
                :yAxisName="'长度（米）'"
                height="180px"
                :width="'100%'"
              /> -->
                  <LineChart
                    :chartData="LineChartData"
                    :width="'100%'"
                    height="180px"
                    :markLineName="markLineName"
                  />
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="过车量" name="carFlow">
              <div class="traffic-situation-content-item" v-if="activeName=='carFlow'">
                <LineNoData v-if="LineCarData.length<=0" :isShowtext='false' style="width:100%;height:180px"></LineNoData>
                <div class="chart-container">
                  <LineChart
                    :chartData="LineCarData"
                    :width="'100%'"
                    height="180px"
                    :markLineName="markLineHour"
                    realTimeLineName='实际过车量'
                    predictionLineName='预计过车量'
                  />
                   <!-- <SegmentationLineEchart
                    :chart-data="LineCarData"
                    :event-index="eventIndex"
                    :solid-line-name="'实际过车量'"
                    :dashed-line-name="'预计过车量'"
                    :yAxisName="'车辆（辆）'"
                    height="180px"
                    :width="'100%'"
                  /> -->
                </div>
              </div>
            </el-tab-pane>
            <el-tab-pane label="平均车速" name="evaluateSpeed">
              <div class="traffic-situation-content-item" v-if="activeName=='evaluateSpeed'">
                <LineNoData v-if="LineSpeedData.length<=0" :isShowtext='false' style="width:100%;height:180px"></LineNoData>
                <div class="chart-container">
                  <LineChart
                    :chartData="LineSpeedData"
                    :width="'100%'"
                    height="180px"
                    :markLineName="markLineHour"
                    realTimeLineName='实际平均车速'
                    predictionLineName='预计平均车速'
                  />
                   <!-- <SegmentationLineEchart
                    :chart-data="LineSpeedData"
                    :event-index="eventIndex"
                    :solid-line-name="'实际平均车速'"
                    :dashed-line-name="'预计平均车速'"
                    :yAxisName="'平均车速（KM/h）'"
                    height="180px"
                    :width="'100%'"
                  /> -->
                </div>
              </div>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>
      <!-- 查看资源 -->
      <div class="header-title" style="margin-top: 14px">查看资源</div>
      <div class="resource-content">
        <el-checkbox-group
          v-model="lookResourceSelected"
          class="resource-content-checkbox"
        >
          <el-checkbox
            v-for="item in lookResourceList"
            :key="item.code"
            :label="item.name"
            :value="item.code"
            @change="checked => handleLookResourceChange(item)"
          />
        </el-checkbox-group>
      </div>
      <!-- 自行处置 -->
      <div class="header-title" style="margin-top: 2px">自行处置</div>
      <div class="self-processing-content">
        <el-row :gutter="10" justify="space-between">
          <el-col :span="6" v-for="item in actionButtonList" :key="item">
            <el-button
              type="primary"
              class="self-processing-content-btn"
              :class="{ active: actionButtonActive === item }"
              @click="handleActionButton(item)"
              >{{ item }}</el-button
            >
          </el-col>
        </el-row>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ElMessage, ElMessageBox, dayjs } from 'element-plus';
import type { TabsPaneContext } from 'element-plus';
import LineChart from './LineChart.vue';
import SegmentationLineEchart from './segmentationLineEchart.vue';
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
import { formatEmergencyStartTime, getTimeDifference,processTime } from '@/utils/date';
import moment from 'moment';
import LineNoData from '@/components/LineNoData/index.vue'
import {MapOperationTypeEnum} from "@/views/project/visualizedOperationScreen/components/layerEnum";
const { visualScreen } = useStore();
const props = defineProps({
  flag: {
    type: String,
    default: ''
  },
  itemData: {
    type: Object,
    default: () => {}
  }
});
const emit = defineEmits([
  'hideTwoCarsCollideDetail',
  'handlePlanTreatment',
  'itemClick'
]);

// const chartLineData = ref([
//   { name: '08:00', value: 60 },
//   { name: '09:00', value: 80 },
//   { name: '10:00', value: 75 },
//   { name: '11:00', value: 90 },
//   { name: '12:00', value: 120 }, // 事件发生点
//   { name: '13:00', value: 110 },
//   { name: '14:00', value: 95 },
//   { name: '15:00', value: 85 },
//   { name: '16:00', value: 70 }
// ]);
const layer: any = visualScreen.findLayer('operation_event');
const markLineName=ref();
// const markLineHour=ref();
const eventIndex=ref(1);//事件发生标记线的下标
const LineChartData = ref([
  // { name: '00:00', value: 20 },
  // { name: '01:00', value: 100 },
  // { name: '02:00', value: 80 },
  // { name: '03:00', value: 80 },
  // { name: '04:00', value: 70 },
  // { name: '05:00', value: 90 },
  // { name: '06:00', value: 30 },
  // { name: '07:00', value: 50 },
  // { name: '08:00', value: 100 },
  // { name: '09:00', value: 40 },
  // { name: '10:00', value: 20 },
  // { name: '11:00', value: 10 },
  // { name: '12:00', value: 80 },
  // { name: '13:00', value: 60 },
  // { name: '14:00', value: 40 },
  // { name: '15:00', value: 20 },
  // { name: '16:00', value: 100 },
  // { name: '17:00', value: 80 },
  // { name: '18:00', value: 60 },
  // { name: '19:00', value: 40 },
  // { name: '20:00', value: 20 },
  // { name: '21:00', value: 10 },
  // { name: '22:00', value: 20 },
  // { name: '23:00', value: 40 }
]);
const LineCarData=ref([])//过车量数据
const LineSpeedData=ref([])//平均速度数据
// 查看资源
const defaultLookResourceSelect = [...visualScreen.leftLayers, ...visualScreen.rightLayers]
  .filter(layer => layer.name !== '事件处置');

const lookResourceList = layer.children
  .filter(child => child.name !== '事件处置')
  .map(child => {
    const matchingLayer = defaultLookResourceSelect.find(layer => layer.code === child.code);
    if (matchingLayer) {
      child.active = matchingLayer.active;
      child.position = matchingLayer.position;
    }
    return child;
  });

// 查看资源勾选的值
const lookResourceSelected = ref<string[]>([]);
watch(
  [
    () => visualScreen.leftLayers,
    () => visualScreen.rightLayers
  ],
  ([newLeftLayers, newRightLayers]) => {
    const newArr =[...newLeftLayers, ...newRightLayers].filter(item => item.name !== '事件处置');
    lookResourceSelected.value = newArr.map(item => item.code);
  },
  { deep: true, immediate: true } // 深度监听对象内部变化
);
onMounted(async () => {
  await getInfo(visualScreen.layerInteractionData);
});

const notifyBDMap: any = inject('notifyBDMap');
const notifyVisualizedScreen: any = inject('notifyVisualizedScreen');
const notifyVisualizedScreenWrap: any = inject('notifyVisualizedScreenWrap');
const notifyVisualizedScreenSP: any = inject('notifyVisualizedScreenSP');
const notifyVisualizedScreenSubmit:any = inject('notifyVisualizedScreenSubmit');
const eventDetailData = ref<any>({});
const getInfo = async itemDataParams => {
  console.log('itemDataParams000', itemDataParams);
  const api = await proxy.$api();
  const res = await api.api.opEmergencyRest.getInfo.request({
    id: itemDataParams.id
  });
  if (res && res.success) {
    eventDetailData.value = res.result;
    markLineName.value=moment(res.result.occurTime).format('HH:mm')
    // markLineHour.value=moment(res.result.occurTime).format('HH')
    getStatisticsData()//交通影响统计
    getQueueData()//交通拥堵
    getPassingCarData()//车流量
    getSpeedData()//平均车速
  } else {
    if (res) ElMessage.error(res.message);
  }
};
const requestParams=ref({
  array: true,
  method: "post",
  params: {
  structureIds: "",//5004
  startDate: "2025-04-20 09:32:44",
  endDate: "2025-04-20 09:42:44"
  },
  path: "/trafficDirectionSection/avgSpeed"
})
// 获取过车量数据
const getPassingCarData=async ()=>{
  let params={
    ...JSON.parse(JSON.stringify(requestParams.value)),
     params: {
      ...requestParams.value.params,
      // startDate: '2025-04-20 09:42:44',
      // endDate: '2025-04-20 10:12:44'
      structureIds:eventDetailData.value.structureId,
      startDate: moment(eventDetailData.value.occurTime).format('YYYY-MM-DD HH:mm:ss'),
      endDate: processTime(eventDetailData.value.occurTime, -10)
    },
    path:'/trafficDirectionSection/vehNum'
  }
  let obj={
    ...JSON.parse(JSON.stringify(requestParams.value)),
    params: {
      ...requestParams.value.params,
      // startDate: '2025-04-20 09:42:44',
      // endDate: '2025-04-20 10:12:44'
      structureIds:eventDetailData.value.structureId,
      startDate: moment(eventDetailData.value.occurTime).format('YYYY-MM-DD HH:mm:ss'),
      endDate: processTime(eventDetailData.value.occurTime, 30)
    },
    path: "/trafficDirectionSection/vehNumByPredict"
  }
   try {
    const api = await proxy.$api();
    const [res, resPrediction] = await Promise.all([
      api.api.dataWayDorisRest.transfer.request(params),//实时
      api.api.dataWayDorisRest.transfer.request(obj),//预测
    ]);
    if (res.success && resPrediction.success) {
      let actual=res.result.map(item => ({
        ...item,
        // minute:0,
        value: item.totalVehNum
      }));//实际拥堵值
      let prediction=resPrediction.result.map(item => ({
        ...item,
        // minute:0,
        value: item.totalVehNum
      }));//预测拥堵值
      let temperArr=[...actual,...prediction]
      if(temperArr.length>0){
      let handleObj=processCongestionData(temperArr,'08:36')
      eventIndex.value=handleObj.insertIndex
      LineCarData.value=handleObj.data
      }
    } else {
      // 至少一个接口失败
      const errorMsg = res.success ? resPrediction.message : res.message;
      ElMessage.error(errorMsg || "接口请求失败");
    }
  } catch (error: any) {
    // 处理请求异常
    ElMessage.error(error.message || "请求过程中发生错误");
  }
}
// 获取速度数据
const getSpeedData=async ()=>{
  let params={
    ...JSON.parse(JSON.stringify(requestParams.value)),
     params: {
      ...requestParams.value.params,
      structureIds:eventDetailData.value.structureId,
      startDate: moment(eventDetailData.value.occurTime).format('YYYY-MM-DD HH:mm:ss'),
      endDate: processTime(eventDetailData.value.occurTime, -10)
    },
  }
  let obj={
    ...JSON.parse(JSON.stringify(requestParams.value)),
    params: {
      ...requestParams.value.params,
      structureIds:eventDetailData.value.structureId,
      startDate: moment(eventDetailData.value.occurTime).format('YYYY-MM-DD HH:mm:ss'),
      endDate: processTime(eventDetailData.value.occurTime, 30)
    },
    path: "/trafficDirectionSection/vehNumByPredict"
  }
   try {
    const api = await proxy.$api();
    const [res, resPrediction] = await Promise.all([
      api.api.dataWayDorisRest.transfer.request(params),//实时
      api.api.dataWayDorisRest.transfer.request(obj),//预测
    ]);
    if (res.success && resPrediction.success) {
      let actual=res.result.map(item => ({
        ...item,
        // name: `${item.hour.toString().padStart(2, '0')}:${item.minute.toString().padStart(2, '0')}`,
        // name: `${item.hour.toString().padStart(2, '0')}:00`,
        // minute:0,
        value: item.avgSpeed
      }));//实际拥堵值
      let prediction=resPrediction.result.map(item => ({
        ...item,
        // name: `${item.hour.toString().padStart(2, '0')}:${item.minute.toString().padStart(2, '0')}`,
        // name: `${item.hour.toString().padStart(2, '0')}:00`,
        // minute:0,
        value: item.avgSpeed
      }));//预测拥堵值
      // let actual=[{ name: '08:00', value: 80 },{ name: '09:00', value: 20 }]
      // let prediction=[{ name: '10:00', value: 20 },{ name: '11:00', value: 10 },{ name: '12:00', value: 80 },]
      // LineSpeedData.value=[...actual,...prediction]
      let temperArr=[...actual,...prediction]
      if(temperArr.length>0){
      let handleObj=processCongestionData(temperArr,'08:36')
      eventIndex.value=handleObj.insertIndex
      LineSpeedData.value=handleObj.data
      }
    } else {
      // 至少一个接口失败
      const errorMsg = res.success ? resPrediction.message : res.message;
      ElMessage.error(errorMsg || "接口请求失败");
    }
  } catch (error: any) {
    // 处理请求异常
    ElMessage.error(error.message || "请求过程中发生错误");
  }
}
// 获取拥堵数据
const getQueueData=async ()=>{
  let params={
    ...JSON.parse(JSON.stringify(requestParams.value)),
     params: {
      ...requestParams.value.params,
      sourceType:"op_emergency",
      // sourceId:366,
      // startDate: "2025-06-19 08:32:44",
      // endDate: "2025-06-19 08:42:44"
      sourceId:eventDetailData.value.id,
      structureIds:eventDetailData.value.structureId,
      startDate: moment(eventDetailData.value.occurTime).format('YYYY-MM-DD HH:mm:ss'),
      endDate: processTime(eventDetailData.value.occurTime, -10)
    },
    path:'/trafficDirection/countCongestionLength'
  }
  let obj={
    ...JSON.parse(JSON.stringify(requestParams.value)),
    params: {
      ...requestParams.value.params,
      sourceType:"op_emergency",
      // sourceId:366,
      // startDate: "2025-06-19 08:42:44",
      // endDate: "2025-06-19 09:12:44"
      sourceId:eventDetailData.value.id,
      structureIds:eventDetailData.value.structureId,
      startDate: moment(eventDetailData.value.occurTime).format('YYYY-MM-DD HH:mm:ss'),
      endDate: processTime(eventDetailData.value.occurTime, 30)
    },
    path: "/trafficDirection/countCongestionLengthByPredict"
  }
   try {
    const api = await proxy.$api();
    const [res, resPrediction] = await Promise.all([
      api.api.dataWayDorisRest.transfer.request(params),//实时
      api.api.dataWayDorisRest.transfer.request(obj),//预测
    ]);
    if (res.success && resPrediction.success) {
      let actual=res.result.map(item => ({
        ...item,
        value: item.congestion_length
      }));//实际拥堵值
      let prediction=resPrediction.result.map(item => ({
        ...item,
        value: item.congestion_length
      }));//预测拥堵值
      let temperArr=[...actual,...prediction]
      if(temperArr.length>0){
      let handleObj=processCongestionData(temperArr,markLineName.value)
      eventIndex.value=handleObj.insertIndex
      LineChartData.value=handleObj.data
      }
    } else {
      // 至少一个接口失败
      const errorMsg = res.success ? resPrediction.message : res.message;
      ElMessage.error(errorMsg || "接口请求失败");
    }
  } catch (error: any) {
    // 处理请求异常
    ElMessage.error(error.message || "请求过程中发生错误");
  }
}
// 交通影响数据
const trafficData=ref({})
const getStatisticsData=async ()=>{
  let obj={
  array: true,
  method: "post",
  params: {
    sourceType:"op_emergency",
    // sourceId:366,
    sourceId:eventDetailData.value.id,
    lastDate:moment().format('YYYY-MM-DD HH:mm:ss')
  },
  path: "/trafficDirection/getCongestionIndex"
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(obj);
  if(res&&res.success){
  trafficData.value=res.result
  }else if(!res.success){
    ElMessage.error(res.message)
    return
  }
}
/**
 * 处理拥堵数据，按时间排序并插入指定时间点，返回处理后数据和插入下标
 * @param {Array} data - 原始数据数组
 * @param {string} insertTime - 要插入的时间点，格式为HH:mm
 * @returns {Object} 包含处理后数据和插入下标的对象
 */
function processCongestionData(data, insertTime) {
  // 复制原始数据
  const dataCopy = [...data];
  // 按小时和分钟排序
  dataCopy.sort((a, b) => {
    if (a.hour !== b.hour) {
      return a.hour - b.hour;
    }
    return a.minute - b.minute;
  });
  let insertIndex = -1; // 初始化插入下标
  // 解析插入时间
  if (insertTime) {
    const [insertHour, insertMinute] = insertTime.split(':').map(Number);
    // 查找插入位置
    insertIndex = dataCopy.findIndex(item =>
      item.hour > insertHour || (item.hour === insertHour && item.minute > insertMinute)
    );
    // 如果未找到合适位置，插入到末尾
    if (insertIndex === -1) {
      insertIndex = dataCopy.length;
    }
    // 计算相邻值的平均值
    let avgValue = 0;
    if (insertIndex > 0 && insertIndex < dataCopy.length) {
      const prevValue = dataCopy[insertIndex - 1].value;
      const nextValue = dataCopy[insertIndex].value;
      avgValue = (prevValue + nextValue) / 2;
    } else if (insertIndex > 0) {
      // 插入到末尾，使用最后一个值
      avgValue = dataCopy[insertIndex - 1].value;
    } else {
      // 插入到开头，使用第一个值
      avgValue = dataCopy[0]?.value || 0;
    }

    // 插入新数据
    dataCopy.splice(insertIndex, 0, {
      // date: new Date().toISOString().split('T')[0], // 使用当前日期
      date:moment(eventDetailData.value.occurTime).format('YYYY-MM-DD'),
      value: avgValue,
      hour: insertHour,
      minute: insertMinute
    });
  }
  // 生成新数组，添加name和value字段
  const result = dataCopy.map(item => {
    const hourStr = item.hour.toString().padStart(2, '0');
    const minuteStr = item.minute.toString().padStart(2, '0');
    const name = `${hourStr}:${minuteStr}`;
    return {
      ...item,
      name,
      value: item.value
    };
  });

  return {
    data: result,
    insertIndex: insertTime ? insertIndex : -1 // 没有插入时间时返回-1
  };
}
const handleBack = () => {
  notifyBDMap({
    source: props.flag,
    operationType: MapOperationTypeEnum.REMOVE_WAVE_AND_CIRCLE,
    key: '事件详情',
  })
  notifyVisualizedScreenSP('BackBtn');
};

// 图像视频
const handleImageVideo = () => {
  // 监听事件
   // notifyVisualizedScreen('lookImgEvents');
   notifyVisualizedScreenSP('ImageVideo',eventDetailData.value);
};
// 预案处置
const handlePlanTreatment = () => {
  // notifyVisualizedScreen('handlePlanTreatment', eventDetailData.value);
  if(!eventDetailData.value.id){
    ElMessage.warning('数据正在获取中，请稍后再试！')
    return
  }
  notifyVisualizedScreenSP('PlanHandling', eventDetailData.value);
};
const activeName = ref('queueLength');//evaluateSpeed carFlow queueLength
const handleClick = (tab: TabsPaneContext) => {
  console.log(tab);
};


// 操作按钮
const actionButtonList = ref([
  '事件编辑',
  '派发救援工单',
  '派发巡视工单',
  '派发养护工单',
  '事件结束',
  '派发外协工单',
  '派发设施病害联系单',
  '派发设备故障联系单',
  '交通管制'
]);
const actionButtonActive = ref('');
const handleActionButton = (item: string) => {
  actionButtonActive.value = item;
  if (item === '事件编辑') {
    notifyVisualizedScreen(
      'emitEditEvents',
      Object.assign(eventDetailData.value, {
        eventFlag: 'edit',
        sourceStructureId: eventDetailData.value.roadId
      })
    );
  }
  if (item === '事件结束') {
    ElMessageBox.confirm('是否确认结束事件?', '提示', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      await handleEventEnd();
      // notifyVisualizedScreen('')
      emit('itemClick', null, props.flag);
    });
  }
  if (
    ['派发救援工单', '派发巡视工单', '派发养护工单', '派发外协工单'].includes(
      item
    )
  ) {
    const orderTypeObj = {
      派发救援工单: {
        planEndTime: dayjs(new Date()).add(5, 'hour').valueOf(),
        emergencyOrderClass: 'em_rescue'
      },
      派发巡视工单: {
        planEndTime: dayjs(new Date()).add(5, 'hour').valueOf(),
        emergencyOrderClass: 'em_inspection'
      },
      派发养护工单: {
        planEndTime: dayjs(new Date()).add(5, 'hour').valueOf(),
        emergencyOrderClass: 'em_maintain'
      },
      派发外协工单: {
        planEndTime: dayjs(new Date()).add(5, 'hour').valueOf(),
        emergencyOrderClass: 'em_external'
      }
    };
    notifyVisualizedScreen(
      'EmergencyRescue',
      Object.assign(eventDetailData.value, orderTypeObj[item], {
        dialogTitle: item,
        sourceType: 'op_emergency'
      })
    );
  }
  if (['派发设施病害联系单', '派发设备故障联系单'].includes(item)) {
    const orderTypeObj = {
      派发设施病害联系单: {
        type: 'facility_disease',
        diseaseLevel: 'non_urgent_disease',
        assetTypeId: 1002
      },
      派发设备故障联系单: {
        type: 'device_disease',
        diseaseLevel: 'non_urgent_disease',
        assetTypeId: 1003
      }
    };
    notifyVisualizedScreen(
      'FacilityDiseases',
      Object.assign(eventDetailData.value, orderTypeObj[item], {
        dialogTitle: item,
        sourceType: 'op_emergency'
      })
    );
  }
  if(item=='交通管制'){
    console.log('交通管制')
    notifyVisualizedScreenWrap(
      'TrafficControl',
      eventDetailData.value
    )
  }
};
// 事件结束
const handleEventEnd = async () => {
  const api = await proxy.$api();
  const res = await api.api.opEmergencyRest.end.request({
    // id: props.itemData.id
    id: eventDetailData.value.id
  });
  if (res && res.success) {
    ElMessage.success('事件结束成功');
    handleBack()
  } else {
    if (res) ElMessage.error(res.message);
  }
};


const handleLookResourceChange = (itemParams) => {
  if (!lookResourceSelected.value.includes(itemParams.code)) {
    // 取消选中,移除图层
    visualScreen.removeLayerInteract(itemParams);
    return;
  }
  // 选中时添加图层
  const position = visualScreen.rightLayers.length < 5 ? 'right' : 'left';
  const targetLayers = position === 'right' ? visualScreen.rightLayers : visualScreen.leftLayers;
  itemParams.position = position;
  visualScreen.addLayer(itemParams, targetLayers);
};
// 计算属性来动态设置列表高度
const listHeight = computed(() => {
  return visualScreen.layerInteractionData.isSourceSpecial
    ? 'calc(100vh - 340px)'
    : 'auto';
});
// 是否编辑成功关闭
watch(()=>notifyVisualizedScreenSubmit,async(value)=>{
  if(value){
    await getInfo(visualScreen.layerInteractionData);
  }
},{
  deep:true
})
</script>
<style lang="scss" scoped>
.two-cars-collide-detail {
  width: 100%;
  height: 100%;

  .base-title {
    font-size: 16px;
    font-family: Microsoft YaHei, Microsoft YaHei-Bold;
    font-weight: 700;
    text-align: left;
    color: #262626;
    line-height: 24px;
    margin-bottom: 6px;
  }

  .two-cars-collide-detail-header {
    width: 100%;
    height: 44px;
    border-bottom: 2px solid #dfdfdf;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 12px;

    .two-cars-collide-detail-header-left {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
  }

  .back-button {
    background: #1e6ace;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    color: #ffffff;
    margin-right: 12px;
    width: 60px;
    height: 22px;
    font-size: 12px !important;
    border-radius: 11px;

    :deep(span) {
      margin-left: 0;
    }
  }

  .two-cars-collide-detail-header-left-text {
    font-size: 16px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    color: #4f7aff;
    line-height: 24px;
    margin-left: 6px;
  }

  .all-process-btn {
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    color: #ffffff;
    background: #1e6ace;
    border-radius: 5px;
    font-size: 12px !important;
    margin: 0;
    height: 21px;
    width: 72px;
    text-align: center;
    border: none;
    cursor: pointer;
    margin-right: 10px;

    &:last-child {
      margin-right: 0;
    }
  }

  .body-content-custom {
    padding: 12px;
    padding-top: 14px;
    background: #fff;
    overflow-y: auto;
    &::-webkit-scrollbar {
      width: 6px;
      background-color: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #c7c9cc;
      border-radius: 3px;
    }

    &::-webkit-scrollbar-track {
      background-color: transparent;
      border-radius: 3px;
    }
    .el-form-item-custom {
      margin-top: -11px;

      :deep(.el-form-item__label) {
        font-size: 12px;
        color: #262626;
        padding-right: 0;
      }
    }

    .el-form-item-custom-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      font-size: 12px;
      color: #262626;
    }
  }

  .el-form-item-custom-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }

  .detail-info-content {
    .detail-card {
      width: 100%;
      height: 110px;
      background: #f3f8ff;
      border-radius: 7px;

      .detail-card-header {
        font-size: 15px;
        font-family: Microsoft YaHei, Microsoft YaHei-Bold;
        font-weight: 700;
        color: #262626;
        height: 31px;
        line-height: 30px;
        width: 100%;
        height: 31px;
        text-align: center;
        background: #deebfe;
        border-radius: 7px;
      }

      .detail-card-content {
        display: flex;
        align-items: center;
        justify-content: space-around;
        height: 80px;

        .detail-card-content-item {
          text-align: center;

          .detail-card-content-item-value {
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: Microsoft YaHei, Microsoft YaHei-Bold;
            font-size: 16px;
            line-height: 10px;
            color: #44c6ff;
          }

          .detail-card-content-item-label {
            font-family: Microsoft YaHei, Microsoft YaHei-Regular;
            font-size: 12px;
            color: #262626;
            line-height: 26px;
          }
        }
      }
    }
  }

  .traffic-situation {
    margin-top: 14px;
  }

  .header-title {
    font-size: 16px;
    font-family: Microsoft YaHei, Microsoft YaHei-Bold;
    font-weight: 700;
    text-align: left;
    color: #262626;
    line-height: 24px;
  }

  .demo-tabs {
    :deep(.el-tabs__item) {
      width: auto;
      height: 24px;
      font-size: 14px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      color: #262626;
    }

    :deep(.el-tabs__nav-wrap) {
      &:after {
        display: none;
      }
    }
  }

  .traffic-situation-content-item {
    width: 100%;
    height: 180px;
    background: #f3f8ff;
    border-radius: 7px;

    .chart-container {
      width: 100%;
      height: 180px;
    }
  }

  .dialog-footer {
    text-align: center;
    margin-bottom: 15px;
  }

  .middle-color {
    color: #f59a23 !important;
  }

  .bad-color {
    color: #ff4a4a !important;
  }
 .suc-color {
    color: #67c23a !important;
  }
  .resource-content-checkbox {
    :deep(.el-checkbox) {
      margin-right: 8px;
    }
  }

  .self-processing-content {
    margin-top: 12px;

    .self-processing-content-btn {
      height: 35px !important;
      font-size: 11px !important;
      white-space: normal;
      word-wrap: break-word;
      line-height: 1.2;
      padding: 8px;
      width: 100%;
      color: #262626;
      background: #e5ebff;

      // 为前4个按钮添加底部间距
      &:nth-child(-n + 4) {
        margin-bottom: 7px;
      }

      &.active {
        background: #1e6ace;
        color: #fff;
      }
    }
  }
}
</style>
