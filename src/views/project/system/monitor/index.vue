<template>
  <div class="app-container monitorC">
    <el-card class="monitor mxCard box-border">
      <el-container>
        <el-aside width="320px">
          <h1>监测设备列表</h1>
          <!-- 搜索 -->
           <el-input
              v-model="selectedSpace.name"
              placeholder="选择空间"
              readonly
              clearable
              @click="checkstructure"
              style="width: 260px;margin:10px 10px -5px 0;"
            />
          <!-- <el-tree-select
            v-model="deviceQuery.deviceType"
            :data="deviceTypeFTreeData"
            :filter-node-method="deviceTypeFilterMethod"
            placeholder="请选择设备类型"
            @change="getDeviceList"
            class="one-s"
            filterable
            clearable
          /> -->
          <el-tree-select
              v-model="deviceQuery.deviceType"
              :data="deviceTypeFTreeData"
              placeholder="请选择测控设备类型"
              :render-after-expand="false"
              clearable
              filterable
              class="one-s"
              :disabled="!selectedSpace.id"
              @change="getDeviceList"
            />
          <div class="device">
            <el-select
              v-model="deviceQuery.device"
              value-key="id"
              placeholder="请选择设备"
              filterable
              clearable
              @change="deviceChange"
            >
              <el-option
                v-for="item in deviceOptions"
                :key="item.id"
                :label="item.name"
                :value="item"
              />
            </el-select>
            <!-- 详情按钮 -->
            <div class="detail">
              <i class="icon iconfont icon-a-lujing20140" @click="deviceHandle"></i>
            </div>
          </div>
          <!-- 树形结构 -->
          <!-- <LazyTree class="tree" @loadNode="treeData" @nodeClick="channels" ref="asyncTree">
            <template v-slot:nodeIcon="slotProps">
              <img :src="imgUrl(slotProps.data.type)" alt="">
            </template>
            <template v-slot:detail="slotProps">
              <i class="icon iconfont icon-a-lujing20140 tree-detail" v-if="slotProps.data.type === 'device'" @click="getDevice(slotProps.data.id);dialogVisible=true;"></i>
            </template>
          </LazyTree> -->
        </el-aside>
        <el-main>
          <!-- title -->
          <div class="title">
            数据监测与统计
            <div class="timeP" v-if="JSON.stringify(channel) !== '{}' && channel !== ''">
              监测时间段：{{monitorTimePeriod.startTime}}({{monitorTimePeriod.startValue}}) ~ {{monitorTimePeriod.endTime}}({{monitorTimePeriod.endValue}})
              <i class="icon iconfont icon-shuaxin1" @click="channelLastData(channel.id)"></i>
            </div>
          </div>
          <!-- 查询 -->
          <div class="select">
            <Query
              :channelList="channelList"
              :device="device"
              @channelChange="channelChange"
              @clickHandle="channelHisData"
              @removeHighChart="removeHighChart"
              @channels="channels"
            />
          </div>
          <!-- highcharts图 -->
          <HighCharts :options="chartOptions" class="hCharts" v-if="isShowChart" ref="charts"/>
          <!-- 导出 -->
          <el-button type="primary" class="export" @click="exportHandle" v-if="isShowExportB">导出</el-button>
        </el-main>
      </el-container>
    </el-card>
    <!-- 设备详情 -->
    <DetailDialog :title="title" :data="deviceDetail" v-model:dialogVisible="dialogVisible" />
     <!-- 选择空间 -->
     <SpaceDialog :multiSelect="false" ref="spaceDialogRef" @selectSpace="selectSpace" />
  </div>
</template>
<script lang="ts">
export default {
  name: 'Monitor'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, onUnmounted, reactive, ref, toRefs } from 'vue';
import { Channel, ChannelDataParam, ChannelMonitorData, DeviceQuery, DeviceTypeItem, MonitorTimePeriod, MonitorTreeQuery, Project, ProjectDeviceItem, ProjectDeviceQueryParam } from '@/types';
import { sessionStorage } from '@/utils/storage';
import { api } from '@/api/api';
import { downLoadCsv, getNameByCode, getTimeFormat, listToTree } from '@/utils';
import moment from 'moment';
import Query from './query.vue';
import { ElMessage } from 'element-plus';
import SpaceDialog from '@/views/project/monitorAlert/intelligentInspection/components/SpaceDialog.vue';

const { proxy }: any = getCurrentInstance();

const state = reactive({
  monitorTimePeriod: {
    startTime: '-',
    startValue: '-',
    endTime: '-',
    endValue: '-'
  } as MonitorTimePeriod,
  project: {} as Project,
  deviceTypeParam: {
    projectId: 0
  } as api.ProjectDeviceTypeQueryDto,
  deviceTypeList: [] as DeviceTypeItem[],
  treeData: {} as any,
  deviceTypeTreeData: [] as DeviceTypeItem[],
  deviceTypeFTreeData: [] as DeviceTypeItem[],
  deviceQuery: {
    deviceType: undefined,
    device: undefined
  } as DeviceQuery,
  device: {} as ProjectDeviceItem,
  deviceDetail: {} as api.Device,
  deviceParam: {
    currPage: 1,
    pageSize: 10000,
    params: {
      deviceTypeId: undefined, 
      projectId: undefined
    }
  } as ProjectDeviceQueryParam,
  deviceList: [] as ProjectDeviceItem[],
  deviceOptions: [] as ProjectDeviceItem[],
  dTLoading: false,
  monitorTreeParam: {} as MonitorTreeQuery,
  iconObj: {
    'project': 'rootnode',
    'structure': 'node1',
    'device': 'node'
  } as any,
  title: '设备信息',
  dialogVisible: false
})
const {
  monitorTimePeriod,
  deviceTypeFTreeData,
  deviceQuery,
  deviceOptions,
  title,
  deviceDetail,
  dialogVisible,
  device
} = toRefs(state)

  let Api = {} as any;
  onMounted(async () => {
    state.project = sessionStorage.get('project');
    if(state.project.id) state.deviceTypeParam.projectId = state.deviceParam.params.projectId = state.project.id;
    Api = await proxy.$api();
    getDeviceTypes();
    // getDeviceList();
  })

  function imgUrl(type: string) {
    return new URL(`/src/assets/img/${state.iconObj[type]}.png` , import.meta.url).href;
  }

 async function getDeviceTypes() {
    // Promise.all([getDeviceType(), getDeviceTypeList()])
    //   .then((values) => {
    //     state.deviceTypeList = values[0];
    //     const idL = values[0].map((item: DeviceTypeItem) => item.parentId);
    //     deviceTypeParentIdL = Array.from(new Set(idL));
    //     const list = values[1].filter((item: DeviceTypeItem) => !item.parentId && deviceTypeParentIdL.includes(item.id));
    //     state.deviceTypeList.push(...list);
    //     state.deviceTypeList.forEach((item: any) => {
    //       item.pid = item.parentId,
    //       item.value = item.id,
    //       item.label = item.name
    //     });
    //     state.deviceTypeFTreeData = state.deviceTypeTreeData = listToTree(state.deviceTypeList);
    //   })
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
        state.deviceTypeFTreeData  = listToTree(flatData);
      }
  }
// 选择空间
const checkstructure = () => {
  spaceDialogRef.value.open()
}
const selectedSpace = ref({id: '', name: ''});
const spaceDialogRef = ref<any>(null)
const clearSpaceSelect = () => {
  selectedSpace.value = {id: '', name: ''};
}
const selectSpace = async (dataArray: Array<any>) => {
  selectedSpace.value=dataArray[0];
  state.deviceQuery.device = undefined;
  channelList.value = [];
  state.device = {} as ProjectDeviceItem;
  removeHighChart();
  // await getChannelList(selectedSpace.value);
}
const getChannelList = async (device: any) => {
    channelParam.value.deviceId = device.id;
    state.device = device;
    const res = await Api.api.deviceRest.channels.request(channelParam.value);
    if(res && res.success) {
      channelList.value = res.result;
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
  // 查询设备类型-小类
  let deviceTypeParentIdL = [] as number[];
  async function getDeviceType() {
    const res = await Api.api.deviceTypeRest.getDeviceType.request(state.deviceTypeParam);
    if(res && res.success) {
      return res.result
    }
  }

  // 获取设备大类
  async function getDeviceTypeList() {
    const res = await Api.api.deviceTypeRest.list.request({currPage: 1, pageSize: 999, params: {projectId: state.project.id}});
    if(res && res.success) {
      return res.result.list
    }
  }

  // 设备类型搜索
  function deviceTypeFilterMethod(deviceType: string, data: any) {
    if (!deviceType) return true
    return data.label.includes(deviceType)    
  }

  function deviceChange(device: ProjectDeviceItem) {
    clearIntervalHan();
    if(device.deviceTypeId) {
      state.deviceQuery.deviceType = device.deviceTypeId;
      // getDeviceList(device.deviceTypeId)
      state.deviceQuery.device = device;
    }
    state.device = device;
    channels(device);
    removeHighChart();
    proxy.$refs.asyncTree?.cancelNodeClick();
  }

  function deviceHandle() {
    if(state.device && state.device.id) {
      getDevice(state.device.id);
      state.dialogVisible=true;
    } else {
      ElMessage.warning('请选择设备');
    }
  }

  // 查询设备
  async function getDeviceList(id?: number) {
    if(id) state.deviceParam.params.deviceTypeId = id;
    state.deviceQuery.device = undefined;
    channelList.value = [];
    if(!id && state.deviceList.length > 0) {
      state.deviceOptions = JSON.parse(JSON.stringify(state.deviceList));
    } else {
        if(!selectedSpace.value.id) {
          ElMessage.warning('请选择空间');
          return;
        }
      const res = await Api.api.trafficDeviceRest.list.request({params: {...state.deviceParam.params, structureId: selectedSpace.value.id}});
      // const res = await Api.api.deviceRest.list.request(state.deviceParam);
      if(res && res.success) {
        state.deviceList = JSON.parse(JSON.stringify(res.result.list));
        state.deviceOptions = JSON.parse(JSON.stringify(res.result.list));
      }
    }
    removeHighChart();
  }

  // 查询设备详情
  async function getDevice(id: number) {
    const res = await Api.api.deviceRest.getDevice.request({id: id});
    if(res && res.success) {
      state.deviceDetail = res.result;
    }  
  }

  // 查询异步树
  async function treeData(node: any, resolve: any) {
    const api = await proxy.$api();
    if(node.level === 0) state.treeData = [{ id: state.project.id, name: state.project.name, type: 'project', leaf: false, children: [] }]
    state.monitorTreeParam = {
      id: node.level !== 0 ? node.data.id : state.project.id ? state.project.id : undefined,
      type: node.level === 0 ? 'project' : node.data.type
    }
    const res = await api.api.monitorRest.treeData.request(state.monitorTreeParam);
    if(res && res.success) {
      if(node.level === 0) {
        if(res.result.length > 0) {
          state.treeData[0].children = res.result;
        } else {
          state.treeData[0].leaf = true;
        }
        const list = state.monitorTreeParam.type === 'structure' 
          ? state.treeData.filter(item => (item.type === 'structure' && item.entity && !item.entity.facility) || item.type !== 'structure') 
          : state.treeData
        return resolve(list)
      } else {
        return resolve(res.result)
      }
    }    
  }

  // 查询测点
  let channelList = ref<Channel[]>([]);
  let channelParam = ref<api.DeviceIdDto>({});
  let channel = ref<any>({});
  async function channels(device: ProjectDeviceItem, isTreeClick?: boolean, node?: any) {
    channelParam.value.deviceId = device.id;
    state.device = device;
    const res = await Api.api.deviceRest.channels.request(channelParam.value);
    if(res && res.success) {
      channelList.value = res.result;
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
    if(isTreeClick) {
      state.deviceQuery = {
        deviceType: undefined,
        device: undefined
      }
    }   
  }

  // 测点改变时调用
  let realDataInter: any = null
  function channelChange(channelV: Channel) {
    removeHighChart();
    channel.value = channelV;
    if(!channel.value.unit){
      channel.value.unit = ''
    }
    if(channelV && channelV.id) {
      channelLastData(channelV.id);
      channelFirstData(channelV.id);
    }
  }

  // 查询通道最新一帧数据
  async function channelLastData(id: number) {
    const res = await Api.api.monitorRest.channelLastData.request({id: id});
    if(res && res.success) {
      state.monitorTimePeriod.endTime = res.result.data.time?moment(res.result.data.time).format('YYYY-MM-DD HH:mm:ss'):'-';
      state.monitorTimePeriod.endValue = res.result.data.value;
    } else {
      state.monitorTimePeriod.endTime = '-';
      state.monitorTimePeriod.endValue = '-';
    }
  }

  // 查询通道第一帧数据
  async function channelFirstData(id: number) {
    const res = await Api.api.monitorRest.channelFirstData.request({id: id});
    if(res && res.success) {
      state.monitorTimePeriod.startTime = res.result.data.time?moment(res.result.data.time).format('YYYY-MM-DD HH:mm:ss'):'-';
      state.monitorTimePeriod.startValue = res.result.data.value?res.result.data.value:'-';
    } else {
      state.monitorTimePeriod.startTime = '-';
      state.monitorTimePeriod.startValue = '-';
    }
  }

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
      if(res) ElMessage.error(res.message);
    }
  }

  // 清除setInterval
  function clearIntervalHan() {
    if(realDataInter) clearInterval(realDataInter)
  }

  // 清除highchart
  function removeHighChart() {
    isShowChart.value = false;
    isShowExportB.value = false;
    if(realDataInter) clearInterval(realDataInter)
  }

  // 重置chartOptions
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
          format: '{value}' + channel.value.unit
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

  // 导出
  function exportHandle() {
    const fileName = state.device.name + '_' + channel.value.name;
    const csvTrName = '时间,' + channel.value.name + '（' + channel.value.unit + '）';
    const data = channelData.value.map((item: ChannelMonitorData) => {
      return {
        time: moment(item.time).format('YYYY-MM-DD HH:mm:ss'),
        value: item.value
      }
    })
    downLoadCsv(data, csvTrName, fileName);
  }

  onUnmounted(() => {
    removeHighChart();
  })

</script>
<style lang="scss" scoped>
.monitorC {
  height: calc(100vh - 100px);

  .monitor {
    border-radius: 8px;
    height: 100%;

    :deep(.el-card__body) {
      padding: 20px !important;

      .el-container {
        height: 100%;

        .icon-a-lujing20140 {
          color: var(--el-color-info);
        }

        .el-aside {
          border: 1px solid var(--el-border-color);
          border-radius: 4px;
          padding: 20px 0 20px 20px;

          h1 {
            font-size: 20px;
            font-weight: 550;
            letter-spacing: 1px;
            margin: 0;
          }

          .el-select {
            width: 259px !important;
          }

          .one-s {
            margin: 20px 0 14px 0;
          }

          .device {
            .detail {
              float: right;
              width: 28px;
              height: 26px;
              padding: 4px 6px;
              background: var(--el-bg-color-hover);
              border-radius: 50% 0px 0px 50%;
              margin-top: 3px;
              cursor: pointer;
              i {
                font-size: 16px;
                color: var(--el-color-info);
              }
            }
          }
          .tree {
            margin: 5px 18px 0 0;
            height: calc(100% - 130px);
            overflow: auto;
            .tree-detail {
              position: absolute;
              right: 10px;
            }
          }
        }

        .el-main {
          padding: 21px 10px 0 32px;
          position: relative;
          .title {
            border-left: 4px solid var(--el-color-primary);
            padding-left: 6px;
            line-height: 24px;
            font-size: 20px;
            font-family: var(--el-font-family-bold);
            letter-spacing: 1px;
            margin-bottom: 22px;

            .timeP {
              font-size: 14px;
              font-weight: 400;
              color: var(--el-text-color-secondary);
              letter-spacing: 0.7px;
              display: inline-block;
              float: right;
              i {
                cursor: pointer;
                &:hover {
                  color: var(--el-color-primary);
                }
              }
            }
          }
          .select {
            height: 73px;
            width: 100%;
          }

          .hCharts {
            height: calc(100% - 150px);
            margin-top: 30px;
          }
          .export {
            position: absolute;
            top: 170px;
            right: 10px;
          }
        }
      }      
    }
  }
}
</style>