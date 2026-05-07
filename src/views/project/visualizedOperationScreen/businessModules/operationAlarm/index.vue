<template>
  <!-- 实时报警 -->
  <div class="real-time-events">
    <HeaderCom title="实时报警" />
    <!-- 实时报警类型 -->
    <div class="operation-alarm-type-wrap">
      <el-row :gutter="5">
        <el-col :span="6" v-for="item in operationAlarmTypeList" :key="item.id">
          <div class="operation-alarm-type-item" :class="{ active: activeTitle === item.title }"
            @click="handleTabs(item)">
            <div class="operation-alarm-type-item-title">{{ item.title }}</div>
            <div class="operation-alarm-type-item-content">
              <div class="operation-alarm-type-item-content-status">
                {{ item.status }}
              </div>
              <div class="operation-alarm-type-item-content-num">
                {{ item.count }}
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <div class="traffic-event-content">
      <el-form :model="form" label-width="auto" label-position="left" class="electromechanical-equipment-form-item">
        <el-form-item v-if="['视频报警', '重点车辆'].includes(activeTitle)" label="报警类型：">
          <el-select v-model="form.alertType" placeholder="请选择报警类型" clearable @change="resetPageParams"
            @clear="resetPageParams" size="small">
            <el-option v-for="item in alarmTypeList" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="['边坡安全', '电力系统'].includes(activeTitle)" :label="{ 边坡安全: '报警边坡：', 电力系统: '报警变电所：' }[activeTitle]
          ">
          <el-select v-model="form.structureId" :placeholder="['边坡安全', '电力系统'].includes(activeTitle)
            ? '请选择报警边坡'
            : '请选择报警变电所'
            " clearable @change="resetPageParams" @clear="resetPageParams" size="small">
            <el-option v-for="item in slopeList" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="['气象环境', '边坡安全', '电力系统'].includes(activeTitle)" label="报警指标：">
          <el-select v-model="form.channelCode" placeholder="请选择报警指标" clearable @change="resetPageParams"
            @clear="resetPageParams" size="small">
            <el-option v-for="item in alarmIndicatorsList" :key="item.id" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="
          ['交通态势', '气象环境', '边坡安全', '电力系统'].includes(
            activeTitle
          )
        " label="报警等级：">
          <el-select v-model="form.alertLevelNo" placeholder="请选择报警等级" size="small" :clearable="true"
            @change="resetPageParams" @clear="resetPageParams">
            <el-option v-for="item in alarmLevelList" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="['设备故障','设备指标'].includes(activeTitle)" label="设备类型：" style="margin-top: 10px">
          <el-select v-model="form.deviceTypeId" placeholder="请选择设备类型" size="small" filterable clearable
            @change="resetPageParams" @clear="resetPageParams">
            <el-option v-for="item in equipmentTypeList" :key="item.id" :label="item.name" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="
          ['视频报警', '交通态势', '气象环境', '设备故障','设备指标'].includes(
            activeTitle
          )
        " label="路段类型：" style="margin-top: 0px">
          <el-checkbox-group v-model="form.sectionType" size="small" @change="handleSectionTypeChange">
            <el-checkbox v-for="item in roadTypeList" :key="item.id" :value="item.code" name="type">
              {{ item.name }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
        <el-form-item v-if="
          ['视频报警', '交通态势', '气象环境', '设备故障','设备指标'].includes(
            activeTitle
          )
        " label="" style="margin-top: 0px" label-width="0px">
          <div class="pile-column-wrapper">
            <div class="pile-column-item">
              <el-select v-model="form.road" placeholder="路段" style="width: 100px !important" size="small" clearable
                @change="handleRoadChange">
                <el-option v-for="item in roadList" :key="item.id" :label="item.name" :value="item.id" />
              </el-select>
            </div>
            &nbsp;&nbsp;&nbsp;
            <div class="pile-column-item">
              <el-select v-model="form.startMileage" filterable clearable placeholder="开始里程号"
                style="width: 100px !important" @change="resetPageParams" size="small">
                <el-option v-for="item in mileageList" :key="item.id" :label="item.mileage" :value="item.id" />
              </el-select>
              <!-- <el-input
                v-model="form.startMileage"
                size="small"
                placeholder="开始里程号"
                style="width: 100px !important"
                @change="resetPageParams"
              /> -->
            </div>
            &nbsp;至&nbsp;
            <div class="pile-column-item">
              <el-select v-model="form.endMileage" filterable clearable placeholder="结束里程号"
                style="width: 100px !important" @change="resetPageParams" size="small">
                <el-option v-for="item in mileageList" :key="item.id" :label="item.mileage" :value="item.id" />
              </el-select>
              <!-- <el-input
                v-model="form.endMileage"
                size="small"
                placeholder="结束里程号"
                style="width: 100px !important"
                @change="resetPageParams"
              /> -->
            </div>
            <el-button class="search-button other-button" icon="Search" size="small" @click="handleSearch"></el-button>
            <el-button size="small" class="search-button other-button" icon="RefreshRight"
              @click="handleRefresh"></el-button>
          </div>
        </el-form-item>
        <template v-if="['重点车辆'].includes(activeTitle)">
          <CommonCheckboxGroup v-model="vehicleTypeListRes" :options="vehicleTypeList" label="车辆类型" check-all-text="全部"
            @change="handleVehicleTypeChange" />
          <CommonCheckboxGroup v-model="vehicleLabelListRes" :options="vehicleLabelList" label="车辆标签"
            check-all-text="全部" @change="handleVehicleLabelChange" />
        </template>
      </el-form>
    </div>
    <!-- 列表内容 -->
    <div ref="refScrollContainer" v-if="isActiveComponentDataList.length > 0" v-infinite-scroll="load"
      :infinite-scroll-distance="8" :infinite-scroll-immediate="false" :infinite-scroll-delay="200"
      class="list-content infinite-list"
      :style="`${activeTitle == '气象环境' ? 'height:calc(100vh - 400px)' : (activeTitle == '重点车辆' ? 'height:calc(100vh - 460px)' : 'height:calc(100vh - 365px);')}`">
      <component :is="isActiveComponent" :list-data="isActiveComponentDataList" @itemClick="handleItemDetail" />
    </div>
    <template v-else>
      <div class="empty-content">
        <img src="@/assets/img/icon-null.png" alt="" />
        <div class="empty-content-text">暂无数据</div>
      </div>
    </template>
  </div>
</template>
<script lang="ts">
import VideoAlarmCard from './VideoAlarmCard.vue';
import TrafficSituationCard from './TrafficSituationCard.vue';
import ImportantCarData from './ImportantCarCard.vue';
import PowerSystemCard from './PowerSystemCard.vue';
import SlopeSafetyCard from './SlopeSafetyCard.vue';
import EquipmentFailureCard from './EquipmentFailureCard.vue';
import EquipmentMetrics from './EquipmentMetrics.vue';
import CommonCheckboxGroup from '@/views/project/visualizedOperationScreen/components/useCheckboxGroup/index.vue';
import { ElMessage } from 'element-plus';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
export default {
  components: {
    VideoAlarmCard,
    TrafficSituationCard,
    ImportantCarData,
    PowerSystemCard,
    EquipmentFailureCard,
    EquipmentMetrics,//设备指标
    CommonCheckboxGroup,
    SlopeSafetyCard
  }
};
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, onBeforeUnmount, ref, reactive, toRefs, computed, watch } from 'vue';
import useStore from '@/store';
import HeaderCom from '../../components/HeaderCom.vue';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { getIcon } from '@/views/project/visualizedOperationScreen/components/iconConfig';

import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineData';
import { debounce } from 'lodash-es';
interface QueryParams {
  currPage: number;
  pageSize: number;
  params: any;
}
interface OperationAlarmTypeList {
  id: number;
  title: string;
  status: string;
  count: number;
}
interface FormState {
  alertType: string;
  sectionType: string[]; // 明确指定类型为 string[]
  startMileage: string;
  endMileage: string;
  road: string;
  alertLevelNo: string;
  channelCode: string;
  vehicleTypeList: string[];
  vehicleLabelList: string[];
  deviceTypeId: any;
  structureId: string;
}
const tabsType = {
  视频报警: 'VideoAlarmCard',
  交通态势: 'TrafficSituationCard',
  气象环境: 'TrafficSituationCard',
  边坡安全: 'SlopeSafetyCard',
  重点车辆: 'ImportantCarData',
  设备故障: 'EquipmentFailureCard',
  设备指标: 'EquipmentMetrics',
  电力系统: 'PowerSystemCard'
};
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
const notifyHoverBDMap: any = inject('notifyHoverBDMap');
const mapDialogCloseData: any = inject('mapDialogCloseData');

// 注入父组件提供的时间戳
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
// 列表ref
const refScrollContainer = ref()
// 路段类型
const roadTypeList = ref<Array<any>>(app.dictMap['directional_section']);
// 报警类型
const alarmTypeList = ref<Array<any>>([]);
const alarmTypeListMap = {};
// 里程号
const mileageList = ref<Array<any>>([]);
// 报警来源类型
const sourceTypeList = ref<Array<any>>([...app.dictMap['alert_source_type'],{name:"设备指标",code:"channel"}]);
// const sourceTypeList = ref<Array<any>>(app.dictMap['alert_source_type']);
const sourceTypeListMap = {};
const isDestroyed = ref(false)//页面是否销毁

sourceTypeList.value.forEach((item: any) => {
  sourceTypeListMap[item.name] = item.code;
});
sourceTypeListMap['交通态势'] = sourceTypeListMap['拥堵报警'];
// 设备类型
const equipmentTypeList = ref<Array<any>>([]);
// 路段
const roadList = ref([]);
// 报警指标
const alarmIndicatorsList = ref<Array<any>>([]);
// 报警等级
const alarmLevelList = ref<{ name: string; code: string }[]>([]);
// 车辆类型
const vehicleTypeList = ref<Array<any>>(app.dictMap['traffic_vehicles_type']);
vehicleTypeList.value.forEach((item: any) => {
  item.label = item.name;
  item.value = item.code;
});
const vehicleTypeListRes = ref<string[]>([]);
const vehicleLabelListRes = ref<string[]>([]);
// 车辆标签
const vehicleLabelList = ref<Array<any>>(app.dictMap['traffic_car_tag']);
vehicleLabelList.value.forEach((item: any) => {
  item.label = item.name;
  item.value = item.code;
});
// 报警边坡
const slopeList = ref<Array<any>>([]);
const activeTitle = ref('');
const isActiveComponent = ref('');
const isActiveComponentDataList = ref<any[]>([]);

// 临时数据
let tempMapData: any = [];
// 上次显示详情弹窗的 markerId
let preMarkerClickId: any = null;
// 当前悬停窗的 Id
let markerHoverId: any = null;
const state = reactive({
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {}
  } as QueryParams,
  form: {
    alertType: '',
    sectionType: ['normal_road', 'bridge', 'tunnel'] as string[], // 添加类型断言
    startMileage: '',
    endMileage: '',
    road: '',
    alertLevelNo: '',
    channelCode: '',
    vehicleTypeList: [],
    vehicleLabelList: [],
    deviceTypeId: null,
    structureId: ''
  } as FormState,
  total: 0,
  totalPage: 0,
  prevCurrentPage: 1,//记录下接口请求页码 与上次调用接口是否相同
  // 报警类型
  operationAlarmTypeList: [] as OperationAlarmTypeList[],
});
const { queryParams, form, total, totalPage, prevCurrentPage, operationAlarmTypeList } = toRefs(state);

// #region 实时刷新
// 头部列表刷新
const getStatusList = async () => {
  await getOperationAlarmTypeList()
}
const { start: startStatus, stop: stopStatus, updateParams: updateParamsStatus } = refreshInterval(
  getStatusList,
  15000,
  {}
)
// 列表刷新
interface queryParamsListType {
  currPage: number,
  pageSize: number,
  params: {
    // projectId?: number | undefined;
    // dealStatus: string,
    alertType: string | null,
    sectionType: string | null,
    startMileage: string | null,
    endMileage: string | null,
    sourceType: string,
    vehicleTypeList: string[] | null,
    vehicleLabelList: string[] | null,
    deviceTypeId: number | null,
    alertLevelNo: string | null,
    channelCode: string | null,
    structureId: string | null
  }
}
const queryParamsList = ref<queryParamsListType>({
  currPage: queryParams.value.currPage,
  pageSize: queryParams.value.pageSize,
  params: {
    alertType: form.value.alertType || null,
    sectionType: form.value.sectionType.join(','),
    startMileage: form.value.startMileage || null,
    endMileage: form.value.endMileage || null,
    sourceType: sourceTypeListMap[activeTitle.value],
    vehicleTypeList: vehicleTypeListRes.value?.length
      ? vehicleTypeListRes.value
      : null,
    vehicleLabelList: vehicleLabelListRes.value?.length
      ? vehicleLabelListRes.value
      : null,
    deviceTypeId: form.value.deviceTypeId || null,
    alertLevelNo: form.value.alertLevelNo || null,
    channelCode: form.value.channelCode || null,
    structureId: form.value.structureId || null
  }
})
const getDataList = async (value: queryParamsListType) => {
  await getPageList(value)
}
const { start: startList, stop: stopList, updateParams: updateParamsList } = refreshInterval<queryParamsListType>(
  getDataList,
  15000,
  queryParamsList.value
)
// #endregion 实时刷新

onBeforeMount(async () => {
  isDestroyed.value = false
  startStatus()//开启头部表格定时器
  await getRoadList();
  await getOperationAlarmTypeList();
  await getSlopeList(activeTitle.value);
  await getAlarmIndicators(activeTitle.value);
  await getAlarmLevel(activeTitle.value);
  // await getPageList();
  startList()//开启列表定时器
  getAlarmType(activeTitle.value);
})
onBeforeUnmount(() => {
  isDestroyed.value = true
  stopList();// 关闭列表定时器
  stopStatus();// 关闭头部表格定时器

  clearMapMarkers()//清除图标
  setActiveIcon(false)//清除目标选中
  handleHideDialog('OperationAlarmDialog')//清除弹框
  clearLineLayer('绘制路段')//清除路段
})
// 获取报警等级
const getOperationAlarmTypeList = async () => {
  const alertSourcetypeMap = {};
  [...app.dictMap['alert_source_type'],{name:"设备指标",code:"channel"}]
  .forEach((item: any) => {
    alertSourcetypeMap[item.code] = item.name;
    if (item.name === '拥堵报警') {
      alertSourcetypeMap[item.code] = '交通态势';
    }
  });
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.countBySourceType.request({
    exclSourceTypes: ["channel:QL", "channel:SD", "channel:YB","channel:ZD"],
    projectId: app.projectId,
    alertCategory: 'now'
  });
  const res1 = await api.api.opAlertRest.countAlertStatus.request({
    exclSourceTypes: ["channel:fault","channel:BDS","channel:BP","channel:QXZ"],
    sourceType: "channel",
    projectId: app.projectId,
    alertCategory: 'now'
  });
  if (res && res.success&&res1&&res1.success) {
    let arr=[...res.result,...[{...res1.result,sourceType:"channel"}]]
    if (res.result && res.result?.length) {
      state.operationAlarmTypeList = arr.map(
      // state.operationAlarmTypeList = res.result.map(
        (item: any, index: number) => ({
          id: index + 1,
          title: alertSourcetypeMap[item.sourceType],
          status: '报警中',
          count: item.unprocessedCount || 0
        })
      ).filter((item: any) => item.title !== '边坡安全');

      const titles = ['视频报警', '交通态势', '气象环境', '重点车辆', '设备故障', '边坡安全', '电力系统','设备指标']
      const orderMap = titles.reduce((acc, name, index) => {
        acc[name] = index;
        return acc;
      }, {});
      // 排序
      state.operationAlarmTypeList.sort((a, b) => orderMap[a.title] - orderMap[b.title]);


      activeTitle.value = activeTitle.value || state.operationAlarmTypeList[0].title;
      isActiveComponent.value = isActiveComponent.value || tabsType[state.operationAlarmTypeList[0].title]

    } else {
      state.operationAlarmTypeList = [];
    }
  } else {
    if (res) ElMessage.error(res.message);
  }
};
// 类型切换点击
const handleTabs = async (item: any) => {
  if (item.title == activeTitle.value) {
    return
  }
  refScrollContainer.value?.scrollTo({
    top: 0,
    behavior: "smooth",
  });
  prevCurrentPage.value = 1//切换类型时，将记录页码重置为1
  activeTitle.value = item.title;
  cancelLineApi()//取消画线接口请求
  clearMapMarkers();
  handleHideDialog('OperationAlarmDialog');
  handleHideTip();
  getAlarmLevel(activeTitle.value);
  getAlarmIndicators(activeTitle.value);
  getAlarmType(activeTitle.value);
  handleRefresh();
  getSlopeList(activeTitle.value);
  (item.title === '设备故障'||item.title==='设备指标') && getDeviceTypeList();
  console.log('item.title', item.title, tabsType[item.title]);
  isActiveComponent.value = tabsType[item.title];
  queryParams.value.currPage = 1;
  queryParams.value.pageSize = 10;
  // getPageList();
};
// 获取报警类型
const getAlarmType = async activeTitle => {
  const enumType = {
    视频报警: 'video_alarm_type',
    重点车辆: 'vehicle_alert_type'
  };
  alarmTypeList.value = app.dictMap[enumType[activeTitle]] || [];
  alarmTypeList.value.forEach((item: any) => {
    alarmTypeListMap[item.code] = item.name;
  });
  if (activeTitle == '重点车辆') {
    vehicleTypeListRes.value = vehicleTypeList.value.map(item => item.code)
    vehicleLabelListRes.value = vehicleLabelList.value.map(item => item.code)
  }
  console.log('报警类型----', activeTitle, alarmTypeList.value);
};
// 获取报警等级
const getAlarmLevel = async activeTitle => {
  const enumType = {
    交通态势: 'congestion_level',
    气象环境: 'meteorological_alarm_level',
    边坡安全: 'slope_alarm_level',
    电力系统: 'power_alarm_level'
  };
  alarmLevelList.value = app.dictMap[enumType[activeTitle]] || [];
};
// 报警指标
const getAlarmIndicators = activeTitle => {
  const enumType = {
    // 气象环境: 'weather_alarm_index',
    气象环境: 'weather_station_index',
    边坡安全: 'slope_alarm_index',
    电力系统: 'power_alarm_index'
  };
  alarmIndicatorsList.value = app.dictMap[enumType[activeTitle]] || [];
};
// 报警边坡, 报警变电所
async function getSlopeList(activeTitle: string) {
  const enumType = {
    边坡安全: 'slope',
    电力系统: 'substation'
  };
  const api = await proxy.$api();
  const res = await api.api.structureRest.listAll.request({
    projectId: app.projectId,
    structureType: enumType[activeTitle] || ''
  });
  if (res.result) {
    slopeList.value = res.result;
  } else {
    slopeList.value = [];
  }
}
// 设备类型
async function getDeviceTypeList() {
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({
    currPage: 1,
    pageSize: 999,
    params: { projectId: app.projectId }
  });
  if (res && res.success) {
    equipmentTypeList.value = res.result.list;
  } else {
    ElMessage.error(res.message);
  }
}
// 获取路段
async function getRoadList() {
  const api = await proxy.$api();
  const res = await api.api.structureRest.listAll.request({
    // currPage: 1,
    // pageSize: 9999,
    projectId: app.projectId,
    structureType: 'section',
  });
  if (res && res.success) {
    roadList.value = res.result || [];
  } else {
    ElMessage.error(res.message);
  }
}
const handleRoadChange = (val: number) => {
  if (!val) {
    mileageList.value = [];
    form.value.startMileage = '';
    form.value.endMileage = '';
    return
  }
  getMileageList(val);
}
// // 获取里程号
async function getMileageList(structureId: number) {
  mileageList.value = [];
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.findTrafficMileage.request({
    structureId: structureId,
    projectId: app.projectId
  });
  if (res && res.success) {
    mileageList.value = res.result || [];
  } else {
    ElMessage.error(res.message);
  }
}
// 优化 getTimeAgo 函数
const getTimeAgo = (startDate: string): string => {
  const MINUTE = 60 * 1000;
  const HOUR = 60 * MINUTE;
  const DAY = 24 * HOUR;
  const start = new Date(startDate).getTime();
  const now = new Date().getTime();
  const diff = now - start;
  const days = Math.floor(diff / DAY);
  const hours = Math.floor((diff % DAY) / HOUR);
  const minutes = Math.floor((diff % HOUR) / MINUTE);
  if (days > 0) return `${days}天${hours}小时${minutes}分钟前`;
  if (hours > 0) return `${hours}小时${minutes}分钟前`;
  return `${minutes}分钟前`;
};
// 添加错误处理工具函数
const handleApiError = (res: any) => {
  if (!res?.success && res?.message) {
    ElMessage.error(res.message);
  }
};
const dataList = ref([]) as any
// 优化 getPageList 函数
const getPageList = async (obj: queryParamsListType) => {

  try {
    clearLineLayer('绘制路段')//清除路线
    const { alertType, sectionType, startMileage, endMileage, alertLevelNo, channelCode, vehicleTypeList, vehicleLabelList, deviceTypeId, structureId } = obj.params
    const paramsCopy = {
      currPage: obj.currPage,
      pageSize: obj.pageSize,
      params: {
        projectId: app.projectId,
        alertCategory: "now",
        dealStatus: 'unprocessed',
        sourceType: sourceTypeListMap[activeTitle.value],//来源类型
      }
    }
    if (activeTitle.value == '视频报警') {
      const objParams = {
        // alertType: form.value.alertType || null,//报警类型
        // sectionType:form.value.sectionType.join(','),//路段类型
        // startMileage: form.value.startMileage || null,//开始里程号
        // endMileage: form.value.endMileage || null,//结束里程号
        alertType,//报警类型
        sectionType,//路段类型
        startMileageId: startMileage,//开始里程号
        endMileageId: endMileage
      }
      paramsCopy.params = Object.assign(paramsCopy.params, objParams)
    } else if (activeTitle.value == '交通态势') {
      const objParams = {
        // alertLevelNo: form.value.alertLevelNo || null,//报警等级
        // sectionType:form.value.sectionType.join(','),//路段类型
        // startMileage: form.value.startMileage || null,//开始里程号
        // endMileage: form.value.endMileage || null,//结束里程号
        alertLevelNo,//报警等级
        sectionType,//路段类型
        startMileageId: startMileage,//开始里程号
        endMileageId: endMileage,//结束里程号
      }
      paramsCopy.params = Object.assign(paramsCopy.params, objParams)

    } else if (activeTitle.value == '气象环境') {
      const objParams: any = {
        // channelCode: form.value.channelCode || null,//报警指标
        // alertLevelNo: form.value.alertLevelNo || null,//报警等级
        // sectionType:form.value.sectionType.join(','),//路段类型
        // startMileage: form.value.startMileage || null,//开始里程号
        // endMileage: form.value.endMileage || null,//结束里程号
        channelCode,//报警指标
        alertLevelNo,//报警等级
        sectionType,//路段类型
        startMileageId: startMileage,//开始里程号
        endMileageId: endMileage,//结束里程号
      }
      paramsCopy.params = Object.assign(paramsCopy.params, objParams)
    } else if (activeTitle.value == '重点车辆') {
      const objParams = {
        // alertType: form.value.alertType || null,//报警类型
        // vehicleTypeList: vehicleTypeListRes.value?.length//车辆类型
        //   ? vehicleTypeListRes.value
        //   : null,
        // vehicleLabelList: vehicleLabelListRes.value?.length//车辆标签
        //   ? vehicleLabelListRes.value
        //   : null,
        alertType,//报警类型
        vehicleTypeList,
        vehicleLabelList,
      }
      paramsCopy.params = Object.assign(paramsCopy.params, objParams)
    } else if (activeTitle.value == '设备指标') {
      const objParams: any = {
        // deviceTypeId: form.value.deviceTypeId || null,//设备类型
        // sectionType:form.value.sectionType.join(','),//路段类型
        // startMileage: form.value.startMileage || null,//开始里程号
        // endMileage: form.value.endMileage || null,//结束里程号
        exclSourceTypes: [ "channel:fault","channel:BDS","channel:BP","channel:QXZ"],
        deviceTypeId,//设备类型
        sectionType,//路段类型
        startMileageId: startMileage,//开始里程号
        endMileageId: endMileage
      }
      paramsCopy.params = Object.assign(paramsCopy.params, objParams)
    } else if (activeTitle.value == '设备故障') {
      const objParams: any = {
        // deviceTypeId: form.value.deviceTypeId || null,//设备类型
        // sectionType:form.value.sectionType.join(','),//路段类型
        // startMileage: form.value.startMileage || null,//开始里程号
        // endMileage: form.value.endMileage || null,//结束里程号
        deviceTypeId,//设备类型
        sectionType,//路段类型
        startMileageId: startMileage,//开始里程号
        endMileageId: endMileage
      }
      paramsCopy.params = Object.assign(paramsCopy.params, objParams)
    } else if (activeTitle.value == '边坡安全' || activeTitle.value == '电力系统') {
      const objParams = {
        // structureId: form.value.structureId || null,//报警边坡 or 报警变电所
        // channelCode: form.value.channelCode || null,//报警指标
        // alertLevelNo: form.value.alertLevelNo || null,//报警等级
        structureId,//报警边坡 or 报警变电所
        channelCode,//报警指标
        alertLevelNo,//报警等级
      }
      paramsCopy.params = Object.assign(paramsCopy.params, objParams)
    }
    const api = await proxy.$api();
    const res = await api.api.opAlertRest.list.request(paramsCopy);

    if (isDestroyed.value) {
      stopList();// 关闭列表定时器
      stopStatus();// 关闭头部表格定时器
      return
    }
    clearMapMarkers()//清除撒点
    // &&!isDestroyed.value
    if (res?.success && res?.result?.list?.length > 0) {
      if (queryParams.value.currPage === 1) {
        dataList.value = res.result?.list || [];
      } else {
        if (prevCurrentPage.value != queryParams.value.currPage) {//定时刷新接口页码不相同时
          prevCurrentPage.value = queryParams.value.currPage
          dataList.value = [...dataList.value, ...(res.result.list || [])];
        } else {//页码相同还取原来的值
          dataList.value = [...dataList.value]
        }
      }
      total.value = res.result?.total || 0;
      totalPage.value = res.result?.totalPage || 0;
      // console.log(obj?.params?.vehicleTypeList,!vehicleTypeListRes.value,obj?.params?.vehicleLabelList,!vehicleLabelListRes.value,'99999999999')
      if (activeTitle.value == '重点车辆') {
        if (!vehicleTypeListRes.value.length && !vehicleLabelListRes.value.length) {//复选框为空
          dataList.value = []
          total.value = 0;
          totalPage.value = 0;
        }
      }
      if (!form.value.sectionType.length&&paramsCopy.params.sourceType!='channel') {//复选框为空
        dataList.value = []
        total.value = 0;
        totalPage.value = 0;
      }
      isActiveComponentDataList.value = dataList.value.map((item: any) => ({
        ...item,
        title: alarmTypeListMap[item.alertType],
        gapTime: getTimeAgo(item.startDate)
      }));
      tempMapData = isActiveComponentDataList.value.map((item: any) => {
        return {
          id: item.id,
          lng: item.startLongitude,
          lat: item.startLatitude,
          iconSrc: getIcon(item, activeTitle.value),
          item,
          eventTypeList: ['click', 'mouseover', 'mouseout']
        }
      })

      // 除了交通态势都需要瞄准图标
      if (activeTitle.value != '交通态势') {
        notifyBDMap({
          operationType: MapOperationTypeEnum.ADD_MARKERS,
          data: tempMapData,
          key: '实时报警',
          handleEvent: handleMarkerEvent
        });
      }
      // 交通态势和气象环境都需要绘制路线
      if ((activeTitle.value == '交通态势')) {
        // if((activeTitle.value=='交通态势'||activeTitle.value=='气象环境')){
        getRoadData(dataList.value.map(item => item.structureId), activeTitle.value)
      }
    } else {
      console.log('获取列表数据失败:', res);
      isActiveComponentDataList.value = [];
      total.value = 0;
      handleApiError(res);
    }
  } catch (error) {
    // console.log('获取列表数据失败:', error);
    // ElMessage.error('获取列表数据失败');
  }
};
let controller: any
// 绘制路段
async function getRoadData(params, name) {
  if (!params.length) return
  try {
    controller = new AbortController()
    const { signal } = controller
    const api = await proxy.$api();
    const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(params, signal);
    if (!res.success) {
      ElMessage.error(res.message)
      return
    }
    if (res.success && Object.keys(res.result).length === 0 || !res.result) {
      ElMessage.warning('路段暂无经纬度数据')
      return
    }
    if (name == activeTitle.value) {//防止接口响应和点击都快 进行画线
      notifyBDMap(handleBDLineData(res.result, '绘制路段'))
    }
  } catch (error) {
    ElMessage.error('获取数据失败，请重试。');
  }
}
// 取消画线接口请求
const cancelLineApi = () => {
  // 如果数据量大接口慢 取消未请求成功的接口
  if (!controller) return
  controller.abort()
}
// 清除路段绘制响应中api
const clearLineLayer = (key: string) => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_LINE_LAYER,
    key: key,
  });
}
// 目标选中/清除
const setActiveIcon = (isActive: boolean, item: any = null) => {
  if (isActive) {
    notifyBDMap({
      operationType: MapOperationTypeEnum.ADD_AIM,
      data: item,
      key: '雷达瞄准',
      handleEvent: handleMarkerEvent
    });
  } else {
    notifyBDMap({
      operationType: MapOperationTypeEnum.REMOVE_AIM,
      key: '雷达瞄准'
    });
  }
}
// 统一的事件处理函数
const handleMarkerEvent = async (
  item: any,
  eventType: 'click' | 'mouseover' | 'mouseout'
) => {
  switch (eventType) {
    case 'click':
      console.log('统一的事件处理函数', item, eventType);
      if (preMarkerClickId) {
        if (preMarkerClickId == item.id) {
          // 如果当前点击的标记和上一个相同，隐藏当前标记的弹窗
          handleHideDialog('OperationAlarmDialog');
          preMarkerClickId = null;
        } else {
          // 隐藏上一个标记的弹窗，显示当前点击的标记的弹窗
          handleHideDialog('OperationAlarmDialog');
          handleShowDialog(item);
          preMarkerClickId = item.id;
        }
      } else {
        handleShowDialog(item);
        preMarkerClickId = item.id;
      }
      break;
    case 'mouseover':
      handleShowTip(item);
      markerHoverId = item.id;
      console.log('鼠标移入标记：', item);
      break;
    case 'mouseout':
      if (markerHoverId) {
        console.log('鼠标移出标记00000');
        handleHideTip();
      }
      markerHoverId = null;
      console.log('鼠标移出标记：', item);
      break;
  }
};

// 清空地图撒点数据
const clearMapMarkers = () => {
  tempMapData = [];
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '实时报警',
  });
  // notifyBDMap({
  //   operationType: MapOperationTypeEnum.REMOVE_AIM,
  //   // key: 'OperationAlarm',
  //   key: '雷达瞄准',
  // });
  // setActiveIcon(false)//清除雷达瞄准
};

// 加载更多
const load = async () => {
  if (queryParams.value.currPage >= totalPage.value) {
    return; // 数据已加载完成，停止加载
  }
  queryParams.value.currPage += 1
  stopList()
  updateParamsList({
    currPage: queryParams.value.currPage,
    pageSize: queryParams.value.pageSize,
    params: {
      alertType: form.value.alertType || null,
      sectionType: form.value.sectionType.join(','),
      startMileage: form.value.startMileage || null,
      endMileage: form.value.endMileage || null,
      sourceType: sourceTypeListMap[activeTitle.value],
      vehicleTypeList: vehicleTypeListRes.value?.length
        ? vehicleTypeListRes.value
        : null,
      vehicleLabelList: vehicleLabelListRes.value?.length
        ? vehicleLabelListRes.value
        : null,
      deviceTypeId: form.value.deviceTypeId || null,
      alertLevelNo: form.value.alertLevelNo || null,
      channelCode: form.value.channelCode || null,
      structureId: form.value.structureId || null
    }

  })

  startList()
}
// 添加处理函数
const handleSectionTypeChange = (value: string[]) => {
  // if (value.length > 1) {
  //   form.value.sectionType = [value[value.length - 1]];
  // }
  resetPageParams();
};
// 重置 分页请求
const resetPageParams = () => {
  queryParams.value.currPage = 1;
  queryParams.value.pageSize = 10;
  // getPageList();
  stopList()
  updateParamsList({
    currPage: queryParams.value.currPage,
    pageSize: queryParams.value.pageSize,
    params: {
      alertType: form.value.alertType || null,
      sectionType: form.value.sectionType.join(','),
      startMileage: form.value.startMileage || null,
      endMileage: form.value.endMileage || null,
      sourceType: sourceTypeListMap[activeTitle.value],
      vehicleTypeList: vehicleTypeListRes.value?.length
        ? vehicleTypeListRes.value
        : null,
      vehicleLabelList: vehicleLabelListRes.value?.length
        ? vehicleLabelListRes.value
        : null,
      deviceTypeId: form.value.deviceTypeId || null,
      alertLevelNo: form.value.alertLevelNo || null,
      channelCode: form.value.channelCode || null,
      structureId: form.value.structureId || null
    }
  })
  startList()
};
// 重置
const handleRefresh = async () => {
  state.form.alertType = '';
  state.form.sectionType = ['normal_road', 'bridge', 'tunnel'];
  state.form.startMileage = '';
  state.form.endMileage = '';
  state.form.road = '';
  state.form.alertLevelNo = '';
  state.form.channelCode = '';
  form.value.deviceTypeId = ''//清空设备类型
  stopList()
  updateParamsList({
    currPage: queryParams.value.currPage,
    pageSize: queryParams.value.pageSize,
    params: {
      alertType: form.value.alertType || null,
      sectionType: form.value.sectionType.join(','),
      startMileage: form.value.startMileage || null,
      endMileage: form.value.endMileage || null,
      sourceType: sourceTypeListMap[activeTitle.value],
      vehicleTypeList: vehicleTypeListRes.value?.length
        ? vehicleTypeListRes.value
        : null,
      vehicleLabelList: vehicleLabelListRes.value?.length
        ? vehicleLabelListRes.value
        : null,
      deviceTypeId: form.value.deviceTypeId || null,
      alertLevelNo: form.value.alertLevelNo || null,
      channelCode: form.value.channelCode || null,
      structureId: form.value.structureId || null
    }
  })
  startList()
};
// 查询
const handleSearch = async () => {
  stopList()
  updateParamsList({
    currPage: queryParams.value.currPage,
    pageSize: queryParams.value.pageSize,
    params: {
      alertType: form.value.alertType || null,
      sectionType: form.value.sectionType.join(','),
      startMileage: form.value.startMileage || null,
      endMileage: form.value.endMileage || null,
      sourceType: sourceTypeListMap[activeTitle.value],
      vehicleTypeList: vehicleTypeListRes.value?.length
        ? vehicleTypeListRes.value
        : null,
      vehicleLabelList: vehicleLabelListRes.value?.length
        ? vehicleLabelListRes.value
        : null,
      deviceTypeId: form.value.deviceTypeId || null,
      alertLevelNo: form.value.alertLevelNo || null,
      channelCode: form.value.channelCode || null,
      structureId: form.value.structureId || null
    }
  })
  startList()
};
// 显示弹窗详情
const handleShowDialog = async (item: any) => {
  const dialogInfo = await getOpAlert(item.id);
  dialogInfo.title = activeTitle.value;
  dialogInfo.echartData = await getEchartsData();
  dialogInfo.lat = dialogInfo.startLatitude;
  dialogInfo.lng = dialogInfo.startLongitude;
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_DIALOG,
    key: '雷达瞄准弹框',
  });
  nextTick(() => {
    notifyBDMap({
      source: 'OperationAlarmDialog',
      operationType: MapOperationTypeEnum.ADD_DIALOG,
      data: dialogInfo,
      key: '雷达瞄准弹框',
      dialogWidth: 500
    });
  })
  // notifyBDMap({
  //   operationType:MapOperationTypeEnum.ADD_AIM,
  //   data:dialogInfo,
  //   // key: 'OperationAlarm'
  //   key: '雷达瞄准',
  // });
  if (activeTitle.value != '交通态势') {
    setActiveIcon(true, dialogInfo);//雷达瞄准选中
  }
};
// 隐藏弹窗详情
const handleHideDialog = (source: string) => {
  notifyBDMap({
    source,
    data: {},
    operationType: MapOperationTypeEnum.REMOVE_DIALOG,
    // key: 'OperationAlarmDialog',
    key: '雷达瞄准弹框'
  });
  setActiveIcon(false)//清除雷达瞄准
};

watch(mapDialogCloseData, (newVal) => {
  console.log('地图弹窗关闭数据', newVal);
  getMapDialogCloseData(newVal);
});
const getMapDialogCloseData = (newVal) => {
  console.log('地图弹窗关闭数据', newVal);
  // 弹窗关闭时，清空上一个标记的id
  preMarkerClickId = null;
  setActiveIcon(false)
}
// 显示悬停提示框
const handleShowTip = async (row: any) => {
  notifyHoverBDMap({
    visible: true,
    info: {
      lat: row.lat,
      lng: row.lng,
      name: row.item.deviceName || row.item.vehiclePlate
    },
    style: {
      width: 200
    }
  });
  // const info = await getOpAlert(item.id);
  // notifyHoverBDMap({
  //   visible: true,
  //   info:{
  //     lat:info.startLatitude,
  //     lng:info.startLongitude,
  //     name:info.deviceName||info.vehiclePlate
  //   },
  //   style:{
  //     width: 200
  //   }
  // });

};
const handleHideTip = () => {
  notifyHoverBDMap({
    visible: false,
  });
};
// item 点击
const handleItemDetail = async (item: any) => {
  preMarkerClickId = item.id;
  const currentItem = tempMapData.find(i => i.id === item.id);
  if (currentItem) {
    handleShowDialog(currentItem);
  } else {
    ElMessage.warning('报警位置暂无经纬度数据。')
  }
};

async function getOpAlert(id) {
  const queryParams = { id };
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.get.request(queryParams);
  if (res && res.success) {
    return res.result;
  }
  return null;
}
async function getEchartsData() {
  const api = await proxy.$api();
  const queryParams = {
    array: true,
    method: 'post',
    params: {
      structureIds: '174,231',
      date: "2025-01-24"
    },
    path: '/trafficDirectionSection/avgSpeed'
  }
  const res = await api.api.dataWayDorisRest.transfer.request(queryParams);
  console.log('获取图表数据', res)
  if (res && res.success) {
    return res.result;
  }
  return null;
}

const handleVehicleTypeChange = (values: (string | number)[]) => {
  console.log('选中的车辆类型:', values);
  resetPageParams();
};
const handleVehicleLabelChange = (values: (string | number)[]) => {
  console.log('选中的车辆标签:', values);
  resetPageParams();
};

</script>
<style lang="scss" scoped>
.real-time-events {
  width: 100%;
  height: 100%;

  .traffic-event-content {
    padding: 0px 20px;
  }

  .traffic-event-form-item {
    margin-top: 0px;

    ::v-deep .el-form-item__label-wrap {
      .el-form-item__label {
        font-weight: 400;
      }
    }

    .traffic-event-checkbox-group-custom {
      ::v-deep .el-checkbox {
        margin-right: 8px;
      }
    }
  }

  .pile-column-wrapper {
    display: flex;
    align-items: center;
    width: 100%;

    ::v-deep .el-select {
      width: auto;
      flex: 1;
    }
  }

  .el-form-item-custom {
    margin-top: 8px;

    ::v-deep .el-form-item__label-wrap {
      .el-form-item__label {
        font-weight: 400;
      }
    }
  }

  .infinite-list {
    // height: calc(100vh - 320px);
    // height:calc(100vh - 370px);
    overflow: auto;
    padding-right: 5px;

    // 自定义滚动条样式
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
  }

  .operation-alarm-type-wrap {
    padding: 12px 20px;

    :deep(.el-row) {
      .el-col:nth-child(n + 5) {
        margin-top: 5px;
      }
    }

    .operation-alarm-type-item {
      height: 62px;
      background: linear-gradient(133deg, #f3f3f3 6%, #f1f6ff 2%, #e0ecfc 96%);
      border-radius: 6px;
      padding: 8px 12px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;

      .operation-alarm-type-item-title {
        font-size: 12px;
        font-weight: 700;
        text-align: left;
        color: #262626;
        line-height: 24px;
        text-align: center;
      }

      .operation-alarm-type-item-content {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .operation-alarm-type-item-content-status {
          font-size: 12px;
          font-weight: 400;
          text-align: left;
          color: #262626;
          line-height: 24px;
        }

        .operation-alarm-type-item-content-num {
          font-size: 14px;
          font-family: Microsoft YaHei, Microsoft YaHei-Bold;
          font-weight: 700;
          text-align: left;
          color: #ff0000;
          line-height: 24px;
        }
      }

      &.active {
        background: linear-gradient(133deg,
            #4f7aff 6%,
            #4f7aff 30%,
            #4f7aff 96%);

        .operation-alarm-type-item-title {
          color: #fff;
        }

        .operation-alarm-type-item-content-status {
          color: #fff;
        }

        .operation-alarm-type-item-content-num {
          color: #fff;
        }
      }
    }
  }

  .electromechanical-equipment-form-item {
    :deep(.el-form-item) {
      margin-top: 0px;

      .el-form-item__label {
        font-weight: 400;
        font-size: 12px;
      }
    }
  }

  .search-button {
    background: #4f7aff;
    color: #fff;
    width: 48px;
    padding: 0;
    border-top-left-radius: 0px;
    border-bottom-left-radius: 0px;

    :deep(.el-icon) {
      font-size: 14px;
    }
  }

  .other-button {
    background: #4f7aff;
    color: #fff;
    width: 24px;
    height: 22px;
    border-radius: 4px;
    margin-left: 8px;
    outline: none;
    border: none;
  }

  .list-content {
    padding: 0px 20px;
  }

  .empty-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 50%;

    div {
      margin-top: 5px;
      font-size: 12px;
      font-weight: 400;
      color: #262626;
      line-height: 17px;
    }

    img {
      width: 56px;
    }
  }
}
</style>
