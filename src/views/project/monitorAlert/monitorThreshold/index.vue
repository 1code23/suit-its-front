<template>
  <div class="app-container">
    <!-- <MyCard title="数据监测与阈值" class="mgt20"> -->
      <div class="container">
        <div class="left-panel pr10">
          <div class="filters">
            <div class="disfr ac">
              <el-input
              v-model="selectedSpace.name"
              placeholder="选择空间"
              readonly
              clearable
              @click="checkstructure"
            />
            <el-button type="primary" class="ml10" @click="clearSpaceSelect">清除</el-button>
            </div>
            <div class="disfr ac mt10 mb10">
              <el-tree-select
                v-model="selectedControlType"
                :data="monitorDeviceTypes"
                placeholder="选择测控设备类型"
                :render-after-expand="false"
                clearable
              />
              <el-button type="primary" class="ml10" @click="search"
                >搜索</el-button
              >
            </div>
          </div>
          <div class="mt20 mb10">设备列表</div>
          <div class="infinite-scroll-list" :style="{ height: listHeight + 'px' }" @scroll="onScroll">
            <div
              v-for="item in deviceItems"
              :key="item.id"
              class="item"
              :class="{ selected: selectedItemId === item.id }"
              @click="selectItem(item)"
            >
              <div class="disfr jsb ac">
                <span class="item-name">{{ item.name }}</span>
                <el-dropdown placement="right">
                  <el-icon class="rotate-icon"><More /></el-icon>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item @click="thresholdBtn(item, 1)"
                        >复制阈值到其它设备</el-dropdown-item
                      >
                      <el-dropdown-item @click="thresholdBtn(item, 2)"
                        >从其它设备复制阈值</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </div>
            </div>
            <div v-if="loading">加载中...</div>
          </div>
        </div>
        <!-- 右侧内容 -->
        <div class="right-panel">
          <MyCard title="" class="mgt20">
            <div>
              <div class="fz14 color26 fw6">设备信息</div>
              <div class="fz14">
                <div class="disfr ac jsb mt20">
                  <div class="color26 disfr ac w60">
                    <div class="color8c label100px">设备名称:</div>{{ deviceInfo.name }}
                  </div>
                  <div class="color26 disfr ac w20">
                    <div class="color8c label100px">测控设备类型:</div>
                    {{ deviceInfo.deviceType }}
                  </div>
                  <div class="color26 disfr ac w20">
                    <div class="color8c label100px">设备编码:</div>
                    {{ deviceInfo.code }}
                  </div>
                </div>
                <div class="disfr ac mt20">
                  <div class="color26 disfr ac w60">
                    <div class="color8c label100px">所在空间:</div>
                    {{ deviceInfo.structureName }}
                  </div>
                  <div class="color26 disfr ac w40">
                    <div class="color8c label100px">里程号:</div>
                    {{ deviceInfo.startMileage}}--{{ deviceInfo.endMileage }}
                  </div>
                </div>
              </div>
            </div>
            <div>
              <!-- <MyCard title="数据检测与统计" v-if="isloadCharts" class="mgt20"> -->
              <div class="fz14 color26 fw6 mt30 mb20 disfr ac jsb" v-if="false">
                数据检测与统计
                <div class="disfr ac fz14 color26" v-if="isloadCharts">
                  <div class="fc ac jc cursor" @click="showThresholdBtn"><el-icon><Tools /></el-icon>
                  报警阈值</div>
                  <div v-if="channelList.length >0 " class="ml10 fcc" @click="clickAlarm">
                   <el-icon  class="pointer" color="#409EFF" v-if="channel.alert"><CircleCheckFilled /></el-icon>
                   <el-icon  class="pointer" v-if="!channel.alert"><CircleCheckFilled /></el-icon>
                   <span class="fz14 color26 cursor" >是否报警</span></div>
                </div>
              </div>
              <div class="select" v-if="isloadCharts">
                <data-query
                  :channelList="channelList"
                  @channelChange="channelChange"
                  @clickHandle="channelHisData"
                  @removeHighChart="removeHighChart"
                  @showThresholdBtn="showThresholdBtn"
                  @clickAlarm="clickAlarm"
                  :channelAlert="channel.alert"
                  @channels="channels"
                  ref="dataQueryRef"
                />
              </div>
              <!-- highcharts图 -->
              <HighCharts
                :height="'285px'"
                :options="chartOptions"
                class="hCharts"
                v-if="isShowChart"
                ref="charts"
              />
              <!-- </MyCard>  -->
            </div>
          </MyCard>
        </div>
      </div>
    <!-- </MyCard> -->
    <el-dialog
      v-model="thresholdVisible"
      :title="thresholdType === 1 ? '复制阈值到其它设备' : '从其它设备复制阈值'"
      width="50%"
      align-center
      :before-close="thresholdClose"
    >
      <ThresholdModal
        v-if="thresholdVisible"
        :deviceInfo="deviceInfo"
        :thresholdType="thresholdType"
        @confirm="handleConfirm"
        @cancel="thresholdClose"
      />
    </el-dialog>
    <HandleDrawer
      v-model:drawerVisible="drawerVisible"
      :info="deviceInfo"
      type=""
      :id="deviceInfo.id"
      @refreshData="getTableList">
    </HandleDrawer>
    <SpaceDialog :multiSelect="false" ref="spaceDialogRef" @selectSpace="selectSpace" />
  </div>
</template>

<script setup lang="ts">
import { ref, getCurrentInstance, onMounted, onBeforeUnmount, reactive } from 'vue';
import {
  Channel,
  ChannelDataParam,
  ChannelMonitorData,
  FormConfig,
  ProjectDeviceItem
} from '@/types';

import ThresholdModal from './components/thresholdModal.vue';
// import DataQuery from '@/views/project/monitorAlert/deviceAlarm/components/dataQuery.vue';
import DataQuery from './components/dataQuery.vue';
import HandleDrawer from './components/HandleDrawer.vue';
// import SpaceDialog from '@/views/project/projectManage/operationControlConfig/components/SpaceDialog.vue'
import SpaceDialog from './components/SpaceDialog.vue'
import { api } from '@/api/api';
import { getNameByCode, getTimeFormat } from '@/utils';
import { ElMessage, ElForm, ElMessageBox } from 'element-plus';
import useStore from '@/store';
import moment from 'moment';
import func from 'vue-temp/vue-editor-bridge';
import {listToTree} from "@/utils";
import { de, pa } from 'element-plus/es/locale';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const nowZero = new Date().setHours(0, 0, 0);
const nowLast = new Date().setHours(23, 59, 59);
const spaceDialogRef = ref<any>(null)
const monitorDeviceTypes = ref<Array<any>>([])
const selectedSpace = ref({id: '', name: ''});
const selectedControlType = ref('');//测控设备类型
const deviceItems = ref<any[]>([]);
const loading = ref(false);

const currentPage = ref(1); // 当前页数
const totalPage = ref(0); // 总页数
const pageSize = 20; // 每页数据条数
const fetchData = async (page: number, isFirst: boolean) => {
  loading.value = true;
  let obj={
    params:{
      monitor:true,
      projectId:app.projectId,//undefined
      deviceTypeId:selectedControlType.value?selectedControlType.value:undefined,//|| undefined,//测控设备类型
      structureId:selectedSpace.value?selectedSpace.value.id: undefined,//空间
    },
    currPage:page,
    pageSize:pageSize,
  }
  const api = await proxy.$api();
  // const res = await api.api.deviceRest.list.request(obj);
  const res = await api.api.trafficDeviceRest.list.request(obj);
    if (res && res.success){
    totalPage.value = res.result.total; // 保存总数据页数
    currentPage.value = page; // 更新当前页数
    loading.value = false;
    if(page == 1){
      deviceItems.value = res.result.list
    }else{
      deviceItems.value.push(...res.result.list)
    }
    if (isFirst && deviceItems.value.length > 0) {
      selectedItemId.value = deviceItems.value[0].id; // 设置选中的项
      deviceInfo.value = deviceItems.value[0]; //设备信息
    }
    }else{
    loading.value = false;
    ElMessage.error(res.message)
   }
};

const search = () => {
  // console.log('搜索:', selectedSpace, selectedControlType.value);
  fetchData(1, true)
};

const onScroll = (event: any) => {
  const { scrollTop, clientHeight, scrollHeight } = event.target;
   // 判断是否滚动到底部
  if (scrollTop + clientHeight >= scrollHeight - 10) {
    if (currentPage.value < totalPage.value) {
      fetchData(currentPage.value + 1, false);
    } else {
      // console.log('已加载所有数据');
    }
  }
};

const selectedItemId = ref<number | null>(null);
const deviceInfo = ref<any>({});
const selectItem = (item: any) => {
  selectedItemId.value = item.id;
  deviceInfo.value = item; //设备信息
  channels();
};

// 复制阈值相关
function thresholdBtn(item: object, type: number) {
  // console.log('复制阈值:', item, type);
  thresholdType.value = type;
  deviceInfo.value = item; //设备信息
  thresholdVisible.value = true;
}
const thresholdType = ref(1);
const thresholdVisible = ref(false);
const thresholdClose = () => {
  thresholdVisible.value = false;
};
// 复制阈值提交
const handleConfirm = async (data) => {
  const api = await proxy.$api();
  const res = await api.api.deviceRest.copyChannelAlertToDevice.request(data);
  if (res.result) {
    channels();
    ElMessage.success('操作成功')
    thresholdVisible.value = false;
  }else {
    ElMessage.error(res.message);
  }
};

// region 时程曲线相关
let Api = {} as any;
let isloadCharts = ref<boolean>(false);
// 跟时程曲线有关
let channelList = ref<Channel[]>([]);
let channelParam = ref<api.DeviceIdDto>({});
let channel = ref<any>({});
// 查询通道一段时间的数据
let channelData = ref<ChannelMonitorData[]>([]);
let configChannelList = ref<any[]>([]);
let isShowChart = ref<boolean>(false);
let chartOptions = ref<any>({});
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
let param: any = ref({});

let oldHour = ref<number>(0);
let isShowExportB = ref<boolean>(false);
let realDataInter: any = null;
function channelChange(e: any, b: any) {
  removeHighChart();
  channel.value = e;
}

// 清除highchart
function removeHighChart() {
  isShowChart.value = false;
  isShowExportB.value = false;
  if (realDataInter) clearInterval(realDataInter);
}
let dataQueryRef = ref(null);
async function channelHisData(params: ChannelDataParam, isReal?: boolean) {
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
    if(isReal) {
      // 临时注释刷新操作 后期还是要该操作的
      // setTimeout(() => {
      //   if (dataQueryRef.value) {
      //     dataQueryRef.value.clickHandle(); // 调用子组件的 clickHandle 方法
      //   }
      // }, 3000);
    }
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

async function channels(isTreeClick?: boolean, node?: any) {
  channelParam.value.deviceId = deviceInfo.value.id;
  // channelParam.value.deviceId = 15062;
  const res = await Api.api.deviceRest.channels.request(channelParam.value);
  isloadCharts.value = true;
  if (res && res.success) {
    // channelList.value = res.result;
    if(res.result.length > 0) {
      channelList.value = res.result.filter((item: any) => ['measure','status'].includes(item.type));
    }else{
      channelList.value = []
    }
    if(res.result.length > 0) {
      if(JSON.stringify(channel.value) !== '{}' && !channel.value.code) {
        channel.value = channelChange(res.result[0]);
      } else {
        const index = res.result.findIndex((item: any) => item.code === channel.value.code);
        index !== -1 ? channelChange(res.result[index]) : channelChange(res.result[0]);
      }
    } else {
      channel.value = {}
    }
  }
  removeHighChart();
}
onMounted(async () => {
   calculateHeight(); // 组件挂载时计算高度
  window.addEventListener('resize', calculateHeight); // 监听窗口大小变化以更新高度
  await getMonitorDeviceTypeData();
  await fetchData(1, true);
  Api = await proxy.$api();
  await channels();
});
// 在组件销毁之前执行 removeHighChart
onBeforeUnmount(() => {
  removeHighChart();
  window.removeEventListener('resize', calculateHeight);
});
// region 阈值相关
let isAlarm = ref<boolean>(false);
function clickAlarm(item: any) {
  if(channel.value.alert){
    handleAlarm(channel.value);
  }else{
    handleAlarmRequest(channel.value);
  }
}
function handleAlarm(item: any) {
  ElMessageBox.confirm('确认要取消报警吗？').then(() => {
    handleAlarmRequest(item);
  });
}
async function handleAlarmRequest(item: any) {
  const api = await proxy.$api();
  const res = await api.api.deviceRest.saveChannel.request({
    deviceId: deviceInfo.value.id,
    channelCode: item.code,
    id: item.id,
    alert: !channel.value.alert,
    measurePointId: item.measurePointId,
  });
  if (res.success) {
    ElMessage.success('操作成功');
    channels();
  } else {
    ElMessage.error(res.message);
  }
}
let drawerVisible = ref<boolean>(false);
async function showThresholdBtn() {
  if(channel.value.type === 'status'){
    const api = await proxy.$api();
    const res = await api.api.deviceTypeRest.getMeasureAndConfig.request({
      id:channel.value.measurePointId,
    });
    if(res.success) {
      const { configList,measurePoint } = res.result;
      deviceInfo.value.channelSelectinfo = channel.value;// console.log('选择的测控参数',channel.value);
      deviceInfo.value.channelSelectinfo.configList = configList;
      deviceInfo.value.measurePoint = measurePoint;
      drawerVisible.value = true;
    }
  }else{
    deviceInfo.value.channelSelectinfo = channel.value;// console.log('选择的测控参数',channel.value);
    drawerVisible.value = true;
  }
}
function getTableList() {

}
// endregion
// 提前获取测控设备类型数据
async function getMonitorDeviceTypeData() {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    currPage: 1,
    pageSize: 1000,
    params: {
      projectId: 1
    }
  });
  if (res.result) {
    const flatData = res.result.list.map((i: any) => ({
      ...i,
      pid: i.parentId,
      label: i.name,
      value: i.id
    }));
    monitorDeviceTypes.value = listToTree(flatData);
  }
}
// 选择空间
const checkstructure = () => {
  spaceDialogRef.value.open()
}
const clearSpaceSelect = () => {
  selectedSpace.value = {id: '', name: ''};
  fetchData(1, true)
}
const selectSpace = (dataArray: Array<any>) => {
  const temps = [] as Array<any>
  selectedSpace.value=dataArray[0];
  fetchData(1, true)
}
const listHeight = ref(0); // 用于存储列表高度
const calculateHeight = () => {
  // 获取页面高度
  const pageHeight = window.innerHeight;
  // 获取 infinite-scroll-list 距离顶部的高度
  const offsetTop = document.querySelector('.left-panel')?.getBoundingClientRect().top || 0;
  // 计算高度
  listHeight.value = pageHeight - offsetTop - 170; // 减去距离顶部的高度和 40px
};
</script>

<style scoped lang="scss">
@import 'src/styles/mods/common';
@import './index.scss';
:deep .el-dialog {
  width: 30% !important;
}
.fcc {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  :deep .el-checkbox{
    margin-right: 0 !important;
    height: 14px !important;
  }
}
.mgt20 {
  margin-top: 10px;
}
.label100px{
  width: 100px;
  padding-right: 8px;
  text-align: right;
}
</style>
<style>
.el-card__body{
  overflow-y: scroll !important;
}
</style>
