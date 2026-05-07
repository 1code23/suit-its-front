<template>
  <div class="app-container">
    <NavPanel class="nav-buttons-center" :isScreenHome="false"/>
    <MyCard title="" class="">
      <HeadTop title='特殊路段' :topData="projectTopData" style="margin:16px 30px 0"/>
       <div class="checkBox">
        <CustomCheckbox label="特殊路段类型：" :defaultChecked="roadCheck" :options="checkData" @updateChecked="updateChecked"/>
        <CanvasPage ref='refCanvasPage' :mileage-interval-list="mileageIntervalList"></CanvasPage>
       </div>
    </MyCard>

    <div class="intelligence-board">
      <!-- <div class="bdmapBox">
      <BDMap ref="bdMap" :center="bdMapCenter"></BDMap>
     </div> -->
      <div class="map-center">
      <el-container class="el-container-custom">
        <el-aside :class="{ 'left-collapsed': sidebarState.left }" v-if="leftLayers.length > 0">
          <TransitionPanel position="left" :is-visible="sidebarState.left" @transition-end="handleTransition('left')" @transition-start="handleTransition('left')">
            <slot name="left-panel">
              <!-- 左侧折叠按钮 -->
              <HamburgerButton position="left" :sidebarState="sidebarState.left" @toggle-click="toggleSidebar('left')"/>
              <!-- 左侧悬浮一级菜单 -->
              <HoverTabs position="left" :data-source="leftLayers" />
              <!-- 左侧展示面板 -->
              <!-- @backBtnClick="backBtnClick" :itemData="contentPanelData" -->
              <ContentPanel :activeLayer="leftActiveLayer" :activeDialogDetailInfo='activeDialogDetailInfo'></ContentPanel>
            </slot>
          </TransitionPanel>
        </el-aside>
        <el-main>
          <div class="main-content">
            <BDMap ref="bdMap" :center="bdMapCenter"></BDMap>
            <!--  跟随地图移动的弹窗  -->
            <component :is="activeMapDialogComponent" :dialogStyle="mapDialogStyle" :dialogInfo="mapDialogInfo" @closeDialog="mapDialogCloseCallback" @videoBtn='videoBtn'></component>
          </div>
        </el-main>
        <el-aside :class="{ 'right-collapsed': sidebarState.right }" v-if="rightLayers.length > 0">
          <TransitionPanel position="left" :is-visible="sidebarState.right" @transition-end="handleTransition('right')" @transition-start="handleTransition('right')">
            <slot name="left-panel">
              <!-- 右侧折叠按钮 -->
              <HamburgerButton position="right" :sidebarState="sidebarState.right" @toggle-click="toggleSidebar('right')"/>
              <!-- 右侧悬浮一级菜单 -->
              <HoverTabs position="right" :data-source="rightLayers" @layerPageInteract="layerPageInteract" />
              <!-- 右侧展示面板 -->
              <!-- @backBtnClick="backBtnClick" :itemData="contentPanelData" -->
              <ContentPanel :activeLayer="rightActiveLayer" :activeDialogDetailInfo='activeDialogDetailInfo'></ContentPanel>
            </slot>
          </TransitionPanel>
        </el-aside>
      </el-container>
    </div>
     <div class="rightBox" style="background-color: #f2f2f2;">
       <div class="policeBox">
        <TitleHeaderText title="事件" />
        <div v-infinite-scroll="trafficload" :infinite-scroll-distance="10"
        :infinite-scroll-immediate="false"
        :infinite-scroll-delay="200" class="list-content infinite-list">
        <div v-for="item in listData" :key="item.id" class="list-item" style="display: flex;justify-content: space-between;cursor: pointer;" @click="handleDetail(item)">
         <div>
           <div class="list-item-title">
            <img
              src="@/assets/images/project/visualizedOperationScreen/two-cars-collide.png"
              alt=""
            />
            <span class="list-item-title-text">{{item.eventCategoryName}}</span>
            <div class="list-item-time" v-if="item.emergencyStartTime">{{ formatEmergencyStartTime(item.emergencyStartTime) }}</div>
          </div>
          <div class="list-item-content">
            <span class="list-item-content-item-text">现场情况：</span>
            <span class="list-item-content-item-value">{{ item.sceneSituation }}</span>
          </div>
          <div class="list-item-content">
            <span class="list-item-content-item-text">事件位置：</span>
            <span class="list-item-content-item-value">{{ item.structureName }} <span v-if="item.direction">{{dictTypeChange(directionArray,item.direction)}}</span> {{item.mileage}}</span>
          </div>
         </div>
          <div><el-tag :type="item.status==='event_end'?'success':'warning'">{{dictTypeChange(statusArray,item.status)}}</el-tag></div>
        </div>
        <div v-if="listData.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
        </div>
      </div>
      </div>
      <div class="eventBox policeBox">
        <TitleHeaderText title="视频报警" />
           <div v-infinite-scroll="load" :infinite-scroll-distance="10"
        :infinite-scroll-immediate="false"
        :infinite-scroll-delay="200" class="list-content infinite-list">
        <div v-for="item in alarmListData" :key="item.id" class="list-item" style="cursor: pointer;" @click="policeDetail(item)">
          <div class="list-item-title">
            <img
              src="@/assets/images/project/visualizedOperationScreen/two-cars-collide.png"
              alt=""
            />
            <span class="list-item-title-text">{{item.deviceName}}</span>
          </div>
          <div class="list-item-content">
            <span class="list-item-content-item-text">所在位置：</span>
            <span class="list-item-content-item-value">{{ item.structureName }} <span v-if="item.direction">{{dictTypeChange(directionArray,item.direction)}}</span> {{item.startMileage}}--{{item.endMileage}}</span>
          </div>
          <div class="list-item-content">
            <span class="list-item-content-item-text">报警时间：</span>
            <span class="list-item-content-item-value" v-if="item.startDate">{{ formatEmergencyStartTime(item.startDate) }}</span>
            <span style="margin-left: 20px;" v-if="item.startDate">{{formatTimeWithDiff(item.startDate)}}</span>
          </div>
        </div>
        <div v-if="alarmListData.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
        </div>
      </div>
     </div>
    </div>
<!--    <div style="display: flex; align-items: center;margin-top: 20px;">-->
<!--      <span style="margin-right: 5px">路段态势：</span>-->
<!--      <el-select v-model="roadSituation" @change="selectRoadChange" placeholder="请选择" style="width: 150px;">-->
<!--        <el-option-->
<!--          v-for="(option, index) in situationList"-->
<!--          :key="index"-->
<!--          :label="option.label"-->
<!--          :value="option.value"-->
<!--        />-->
<!--      </el-select>-->
<!--    </div>-->
<!--    <div style="display: flex; align-items: center;justify-content: space-between; width: 100%;">-->
<!--     <div class="parent-container">-->
<!--             <CustomECharts-->
<!--       title="总体态势"-->
<!--      :radioOptions="tabs"-->
<!--      :containerStyle="{ width: '100%', height: '400px' }"-->
<!--      :chartStyle="{ width: '100%', height: '100%' }"-->
<!--      :chartData="chartData"-->
<!--      :legendNames="['今天', '昨天']"-->
<!--      :showSelect="false"-->
<!--      @fetchData="handleFetchData($event, 1)"-->
<!--      @update:selectedRadio="handleUpdateSelectedRadio"-->
<!--      @update:selectedSelect="handleUpdateSelectedSelect"-->
<!--    />-->
<!--     </div>-->
<!--     <div class="parent-container">-->
<!--       <CustomECharts-->
<!--       title="断面交通态势"-->
<!--      :radioOptions="tabs2"-->
<!--      :selectOptions="structureOptions"-->
<!--      :checkedRadio="structureOptions[0]?.value"-->
<!--      selectLabel="监测断面"-->
<!--      :containerStyle="{ width: '100%', height: '400px' }"-->
<!--      :chartStyle="{ width: '100%', height: '100%' }"-->
<!--      :chartData="chartTrafficData"-->
<!--      :legendNames="['今天', '昨天']"-->
<!--      :showSelect="true"-->
<!--      @fetchData="handleFetchData($event, 2)"-->
<!--      @update:selectedRadio="handleUpdateSelectedRadio"-->
<!--      @update:selectedSelect="handleUpdateSelectedSelect"-->
<!--    />-->
<!--     </div>-->
<!--     <div class="parent-container">-->
<!--       <CustomECharts-->
<!--       title="气象环境"-->
<!--      :radioOptions="tabs3"-->
<!--      :selectOptions="psnList"-->
<!--      :checkedRadio="psnList[0]?.value"-->
<!--      selectLabel="监测设备"-->
<!--      :containerStyle="{ width: '100%', height: '400px' }"-->
<!--      :chartStyle="{ width: '100%', height: '100%' }"-->
<!--      :chartData="chartWeatherData"-->
<!--      :legendNames="['今天', '昨天']"-->
<!--      :showSelect="true"-->
<!--      @fetchData="handleFetchData($event, 3)"-->
<!--      @update:selectedRadio="handleUpdateSelectedRadio"-->
<!--      @update:selectedSelect="handleUpdateSelectedSelect"-->
<!--    />-->
<!--     </div>-->
<!--     </div>-->
      <!--  跟随地图移动的弹窗  -->
    <!-- <component :is="activeMapDialogComponent" :dialogStyle="mapDialogStyle" :dialogInfo="mapDialogInfo" @closeDialog="mapDialogCloseCallback" @videoBtn='videoBtn'></component> -->
    <!-- 普通弹窗 -->
    <component :is="activeDialogComponent" :info="activeDialogInfo" @closeDialog="ordinaryDialogCloseCallback"></component>
     <!--  图像视频  -->
    <ImageVideo
      v-if="imageVideoVisible&&(leftLayers.length>0||rightLayers.length>0)"
      :info="imageVideoInfo"
      marginLeft='520px'
      top='100px'
      @close-dialog="imageVideoVisible = false"
    ></ImageVideo>
    <!--  监控视频  -->
    <LookVideo
      v-if="lookVideoVisible"
      :info="lookVideoInfo"
      :isShowPictureRecording='false'
      :isShowImage='false'
      marginLeft='20px'
      top='150px'
      defaultTyle='live'
      @close-dialog="lookVideoVisible = false"
    ></LookVideo>
    <!--  预案处置  -->
    <PlanHandling
      v-if="planHandlingVisible"
      :info="planHandlingInfo"
      marginRight='520px'
      top='220px'
      @close-dialog="planHandlingVisible = false"
    ></PlanHandling>
    <!-- 报警事件弹框 -->
    <ConfigCommand
      :dialogTableVisible="showDialog"
      title="报警"
      rightBtnText="视频视频"
      :showConfirm="true"
      :data="exampleData"
      @closeDialog="closeDialog"
      @confirmDisposal="confirmDisposal"
    />
  </div>
</template>

<script lang="ts">
import EmergencyRescue from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyRescueWorkOrder.vue'; //应急救援
import EmergencyPatrol from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyPatrolWorkOrder.vue'; // 应急巡视
import EmergencyMaintain from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyMaintainWorkOrder.vue'; // 应急养护
import EmergencyOutsourcing from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyOutsourcingWorkOrder.vue'; // 应急外协
import FacilityDiseases from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/FacilityDiseasesWorkOrder.vue'; // 设施病害
import EquipmentFailure from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EquipmentFailureContactForm.vue'; // 设备故障
import emergencyDefectsDialogDetail from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/emergencyDefectsDialogDetail.vue'; // 实时报警详情弹窗

import emitEditEvents from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EventReporting.vue'; // 事件上报
import OperationAlarmDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/DetailDialog.vue'; // 实时报警详情弹窗
// import TunnelDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/DetailDialog.vue'; // 特殊路段点详情弹窗
import peopleDetail from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/peopleDetail.vue'; //运营人员详情
import TunnelDialog from './components/TunnelDialog.vue'; //标记点弹窗
// import VehicleDetails from '@/views/project/visualizedOperationScreen/businessModules/resourceVehicle/components/vehicleDetails.vue'; //运营车辆详情
import OperatingVehiclesDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/resourceVehicle/components/OperatingVehiclesDetailDialog.vue'; //实时事件中运营车辆详情
import CammerDeviceEventDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/resourceVehicle/components/CammerDeviceEventDetailDialog.vue'; //实时事件中摄像头机电设备事件工单详情
export default {
  components: {
    emitEditEvents,
    EmergencyRescue,
    EmergencyPatrol,
    EmergencyMaintain,
    EmergencyOutsourcing,
    FacilityDiseases,
    EquipmentFailure,
    emergencyDefectsDialogDetail,
    OperationAlarmDialog,
    TunnelDialog,
    peopleDetail,
    // VehicleDetails,
    OperatingVehiclesDetailDialog,
    CammerDeviceEventDetailDialog
  }
}
</script>
<script setup lang="ts">
import router from "@/router";
import { Pointer } from '@/types/api/map/baidu';
import {
  getCurrentInstance,
  onMounted,
  onBeforeUnmount,
  provide,
  ref,
  toRefs,
  nextTick,
  reactive
} from 'vue';
import {
  LayerEnum, MapOperationTypeEnum
} from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { ElMessage } from 'element-plus';
import * as echarts from 'echarts'; // 导入echarts
import useStore from '@/store';
import CustomCheckbox from './components/CustomCheckbox.vue';
import ConfigCommand from '@/views/project/visualizedOperationScreen/specialManagement/nanxingHub/components/ConfigCommand.vue';
// import HeadTop from '@/views/project/visualizedOperationScreen/specialManagement/nanxingHub/components/HeadTop.vue';
// import HeadTopPage from '@/views/project/visualizedOperationScreen/specialManagement/nanxingHub/components/HeadTopPage.vue';
import HeadTop from '@/views/project/visualizedOperationScreen/specialManagement/slopeSafety/components/HeadTop.vue';
import TrafficDialog from '@/views/project/visualizedOperationScreen/specialManagement/nanxingHub/components/trafficDialog.vue';
import PoliceDialog from '@/views/project/visualizedOperationScreen/specialManagement/nanxingHub/components/policeDialog.vue';
import BDMap from '@/views/project/visualizedOperationScreen/components/BDMap.vue';
import CustomECharts from '@/views/project/visualizedOperationScreen/specialManagement/specialSection/components/curEchart.vue'
import TitleHeaderText from '@/views/project/visualizedOperationScreen/specialManagement/slopeSafety/components/TitleHeaderText.vue';
import CanvasPage from '../../components/canvasPanel/index.vue'
import startEndmileageIntervalList from '../../components/canvasPanel/mileageIntervalList.json';
import { processData,processRainfallData } from '@/views/project/visualizedOperationScreen/specialManagement/intelligentTunnel/components/index';
import { dictTypeChange } from '@/utils/filter.ts';
import { formatEmergencyStartTime,formatTimeWithDiff,calculateTimeRange } from '@/utils/date'
declare const BMapGL: any;
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const directionArray = app.dictMap['space_direction']
const statusArray = app.dictMap['emergency_status']
import TransitionPanel from "@/views/project/visualizedOperationScreen/home/TransitionPanel.vue";
import HamburgerButton from "@/views/project/visualizedOperationScreen/home/HamburgerButton/index.vue";
import ContentPanel from "@/views/project/visualizedOperationScreen/home/contentPanel.vue";
import HoverTabs from "@/views/project/visualizedOperationScreen/home/hoverTabs.vue";
import {Layer} from "@/types";
import aim from '@/assets/bdMap/aim.png';
import roamImg from '@/assets/img/cesium/roam.png';
import {
  generalRoad,
  bridgeImg,
  slopeImg,
  generalEvent,
  getIcon,
  tabs,
  tabs2
} from '@/views/project/visualizedOperationScreen/components/iconConfig';
import ImageVideo from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/ImageVideo.vue'; // 图像视频
import LookVideo from './components/ImageVideo.vue'; // 图像视频
import PlanHandling from '@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EventProcess.vue'; // 预案处置
import { coordTransform } from '@/views/project/visualizedOperationScreen/hook/coordtransform';
const { wgs84tobd09 } = coordTransform();
// region几种特殊弹窗：实时事件中的图片视频、预案处置；运营人员和运营车辆的查看日历
const imageVideoVisible = ref(false);
const imageVideoInfo = ref<any>({});
const lookVideoVisible = ref(false);
const lookVideoInfo = ref<any>({});
const planHandlingVisible = ref(false);
const planHandlingInfo = ref<any>({});
const notifyVisualizedScreenSP = (source: any, info?: any) => {
  switch (source) {
    case 'ImageVideo':
      imageVideoVisible.value = true;
      imageVideoInfo.value = info;
      break;
    case 'PlanHandling':
      planHandlingVisible.value = true;
      planHandlingInfo.value = info;
      break;
    case 'BackBtn':
      imageVideoVisible.value = false;
      planHandlingVisible.value = false;
      break;
  }
};
provide('notifyVisualizedScreenSP', notifyVisualizedScreenSP);
// endregion
// region 导航面板相关start
// 导航面板是否折叠
const { visualScreen } = useStore();
const isNavPanelCollapsed = ref(false);
const sidebarState = reactive({ left: false, right: false });
// 左右两侧面板图层容器
const leftLayers = reactive(visualScreen.leftLayers);
const rightLayers = reactive(visualScreen.rightLayers);
// 左右两侧激活图层变量
let leftActiveLayer = computed(() => visualScreen.leftActiveLayer);
let rightActiveLayer = computed(() => visualScreen.rightActiveLayer);
const handleTransition = (side: 'left' | 'right') => {
  sidebarState[side] = false;
};

// 折叠按钮事件
const toggleSidebar = (side: 'left' | 'right') => {
  sidebarState[side] = !sidebarState[side];
  if (side === 'right') isNavPanelCollapsed.value = sidebarState[side];
};
// 图层面板中的全部取消事件
const deCheckAllLayers = () => {
  isNavPanelCollapsed.value = true;
};
// 图层面板中的点击事件
const layerClick = (position: string, isCollapsed: boolean) => {
  position === 'right' && (isNavPanelCollapsed.value = isCollapsed);
};

// 右两侧菜单左移或关闭时触发的事件
const layerPageInteract = (position: string, isCollapsed: boolean) => {
  position === 'right' && (isNavPanelCollapsed.value = isCollapsed);
}

// endregion导航面板相关end
// 地图相关start
const bdMapCenter = { lng: 111.63011, lat:22.214669 };

import {DialogInteractionOptions, DialogLocationOptions, HoverInteractionOptions, InteractionOptions} from "@/types/api/map/baidu";
const bdMap = ref<any>(null);
// 地图弹窗
const mapDialogInfo = ref({});// 地图弹窗需要展示的信息
let activeMapDialogComponent = ref('');
const mapDialogStyle = ref<any>({});

const getMapDialogStyle = (options:DialogLocationOptions) => {
  const { lng, lat,width = 400 } = options;
  const offsetY = 20; // 偏移量，可根据需要调整，以确保信息框显示在标记旁边
  const point = new BMapGL.Point(lng, lat);
  const pixel = bdMap.value.getMap().pointToPixel(point);
  const baMapClientHeight = bdMap.value.getMap().getSize().height;

  return {
    position: 'absolute',
    left: `${pixel.x - (width/2)}px`, // 信息窗的宽度/2, 居中显示
    top: `${pixel.y + offsetY}px`,
    border: '1px solid #ccc',
    padding: '0px',
    boxShadow: '0 2px 12px 0 rgba(0, 0, 0, 0.1)',
    zIndex: 1001
  }
};
// 地图相关end
const mileageList = ref<Array<any>>([]);
const pointers = ref<Array<any>>([]);
const roadSituation = ref('');//选择的路段态势
const structureList = ref([]);//子空间列表
const structureSingleList = ref([]);//子空间首个结构列表
const formattedDate = new Date().toISOString().split('T')[0];//当前日期 yyyy-mm-dd
provide('getBdMapRef', () => proxy.$refs.bdMap);
provide('getMileageList', () => mileageList.value);
provide('getPointers', () => pointers.value);
import func from 'vue-temp/vue-editor-bridge';
import NavPanel from "@/views/project/visualizedOperationScreen/home/navPanel.vue";

const excludeRoadTypes = ['important_hub', 'tunnel', 'bridge']
const checkData = ref(app.dictMap['special_road_type'].filter((item: any) => !excludeRoadTypes.includes(item.code)).map((item: any) => ({
    value: item.code,
    label: item.name,
    image: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
  }))
)
const roadCheck = ref(app.dictMap['special_road_type'].filter((item: any) => !excludeRoadTypes.includes(item.code)).map((item: any) => item.code))
// const checkData = ref(app.dictMap['special_road_type']
//   .filter((item: any) => item.code !== 'important_hub' && item.code !== 'tunnel')
//   .map((item: any) => ({
//     value: item.code,
//     label: item.name,
//     image: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
//   }))
// )
// const roadCheck = ref(['bridge','continuous_steep_slope','small_radius_curve','curved_slope_combination','special_climate_zone'])
const updateChecked = async (data:any) => {
  roadCheck.value = data
  clearMapMarkers()
  await fetchMileageIntervalList();//获取里程分段数据(起止里程)
  await getCountAlertByStructure()//路段报警总数数据
  // await getPsnList();//获取监测设备列表
  await getTrafficIncidentList(1)//交通事件列表
  await getAlarmIncidentList(1)//报警事件列表
}
// 地图相关start
// 地图弹窗关闭数据
const mapDialogCloseData = ref({});
const mapDialogCloseCallback = (callbackData:any) => {
  activeMapDialogComponent.value = '';
  lookVideoVisible.value=false
  mapDialogStyle.value = {};
  mapDialogInfo.value = {};
  if(callbackData.isRefresh){
    getAlarmIncidentList(1);
  }
  mapDialogCloseData.value = {...callbackData};
  handleMapInteraction({operationType:'removeAim',key:'雷达瞄准'})
}
provide('mapDialogCloseData', mapDialogCloseData);
// 查看视频
const videoBtn=(data)=>{
  lookVideoVisible.value = true;
  lookVideoInfo.value = data;
}
// 路段信息弹框
const projectData = ref([
  {
    topLeftImg: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    value: '200',
    unit: 'm',
    textColor:'#86a3ff',
    backgroundColor:'#f6f8ff',
    borderCorder: '5px solid #86a3ff',
    bottomLeftText: '拥堵长度'
  },
  {
    topLeftImg: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    value: '2',
    unit: '起',
    textColor:'#ffd645',
    backgroundColor:'#fffcf0',
    borderCorder: '5px solid #ffd645',
    bottomLeftText: '事件总数'
  },
  {
    topLeftImg: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    value: '2',
    unit: '起',
    textColor:'#fd92a7',
    backgroundColor:'#fff6f5',
    borderCorder: '5px solid #fd92a7',
    bottomLeftText: '视频报警'
  },
  {
    topLeftImg: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    value: '14',
    unit: '辆',
    textColor:'#fd92a7',
    backgroundColor:'#fff6f5',
    borderCorder: '5px solid #fd92a7',
    bottomLeftText: '在途流量'
  },
  {
    topLeftImg: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    value: '正常',
    unit: '',
    textColor:'#1fc7c5',
    backgroundColor:'#f1fcfc',
    borderCorder: '5px solid #1fc7c5',
    bottomLeftText: '气象环境'
  },
]);
const infoData = ref({
  "路段类型": '连续长坡路段',
  "路段位置": 'K12+200-K15+200',
  "路段长度": '200m'
});
// 地图相关end

// 撒点相关start
// 操作地图相关的逻辑（列表撒点，详情展示）
const updateMapDialogStyle = (options: DialogLocationOptions) => {
  mapDialogStyle.value = getMapDialogStyle(options);
};
// 打开地图弹窗
const showBDMapDialog = (options: any) => {
  const { data, source, dialogWidth } = options; // key的数据用于后面使用
  handleMapInteraction({operationType:'removeAim',key:'雷达瞄准'})
  handleMapInteraction({operationType:'addAim',data:data,key:'雷达瞄准'})
  let { lat, lng } = data as { lat: number; lng: number };
  const [bdLng, bdLat] = wgs84tobd09(lng, lat);
  lat = bdLat;
  lng = bdLng;
  if (!data || !lat || !lng || !source) return;
  activeMapDialogComponent.value = source; // 弹窗组件
  mapDialogInfo.value = data; // 传递到弹窗的信息
  const width = dialogWidth || 200;
  const locationOptions = { lat, lng, width };
  bdMap.value.recenterMap(lng, lat);
  bdMap.value.addCenterChangedEvent(updateMapDialogStyle, lng, lat, width); // 负责弹窗位置更新
  updateMapDialogStyle(locationOptions);
};
// 关闭地图弹窗
const hideBDMapDialog = () => {
  handleMapInteraction({operationType:'removeAim',key:'雷达瞄准'})
  activeMapDialogComponent.value = '';
  mapDialogStyle.value ={};
  mapDialogInfo.value = {};
};
// 普通弹窗关闭事件
const ordinaryDialogCloseData = ref({});
const ordinaryDialogCloseCallback=(callbackData: any) => {
  activeDialogComponent.value = '';
  ordinaryDialogCloseData.value={ ...callbackData };
};
provide('ordinaryDialogCloseData',ordinaryDialogCloseData);
// 撒点相关end
onMounted(async() => {
  await clearMapMarkers()
  await fetchMileageIntervalList();//获取里程分段数据(起止里程)
  await getCountAlertByStructure()//路段报警总数数据
  // await getPsnList();//获取监测设备列表
  await getTrafficIncidentList(1)//交通事件列表
  await getAlarmIncidentList(1)//报警事件列表
});
// 在组件卸载前执行清理
onBeforeUnmount(() => {
  if (leftLayers.length > 0 || rightLayers.length > 0) {
    visualScreen.clearLayers();
  }
});
const clearMapMarkers = () => {
  bdMap.value.removeMarkers('交通事件');
  bdMap.value.removeMarkers('视频报警');
  bdMap.value.removeMarkers('特殊路段数据点');
}
// 报警组件
// 示例数据
const exampleData = ref([
  {
    category: '基本信息',
    type: 'info',
    info: [
      {
        type: 'string',
        key: '报警类型',
        value: '车辆违停'
      },
      {
        type: 'string',
        key: '报警时间',
        value: '2024-12-20'
      },
      {
        type: 'string',
        key: '报警位置',
        value: '1'
      },
      {
        type: 'string',
        key: '摄像头',
        value: '摄像头1'
      },
      {
        type: 'string',
        key: '摄像头位置',
        value: '摄像头位置1'
      },
      {
        type: 'img',
        key: '报警图片',
        value: [
          'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
          'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
        ]
      },
      {
        type: 'video',
        key: '报警视频',
        value: ['https://example.com/video1.mp4']
      }
    ]
  },
  {
    category: '报警处置',
    type: 'select',
    key: '处置结果',
    options: [
      { label: '误报', value: '1' },
      { label: '属实', value: '2' },
      { label: '类型判断错误', value: '3' }
    ]
  }
]);
const showDialog = ref(false);
const closeDialog = () => {
  showDialog.value = false;
  console.log('对话框已关闭');
};

// 确认处置的处理函数
const confirmDisposal = (result: string) => {
  console.log('处置结果:', result);
  showDialog.value = false;
};
// 顶部横向位置信息
const projectTopData = ref([
   {
    image: roamImg,
    title: '异常路段',
    backgroundColor: '#fff1f2',
    textColor: '#ff3338',
    additionalInfo: '0条',
  },
  {
    image: roamImg,
    title: '正常路段',
    backgroundColor: '#f1fff1',
    textColor: '#15af15',
    additionalInfo: '0条',
  },
  {
    image: roamImg,
    title: '视频报警总数',
    backgroundColor: '#edf1ff',
    textColor: '#4F7AFF',
    additionalInfo: '0个',
  },
  {
    image: roamImg,
    title: '事件总数',
    backgroundColor: '#fff5e4',
    textColor: '#FFA100',
    additionalInfo: '0起',
  },
]);
// 交通事件弹窗
const trafficDialog = ref(true);
// 报警事件弹窗
const policeDialog = ref(true);
const polcePopup = () => {
  if (policeDialog.value) {
    policeDialog.value.show();
  }
};
// 面积图
// 父组件的状态
// const tabs3=app.dictMap['weather_station_alarm_index']?.map(item=>({value:item.code,label:item.name}))||[]
const tabs3=app.dictMap['weather_station_index']?.map(item=>({value:item.code,label:item.name}))||[]
const situationList=ref([])//路段态势列表
const structureOptions=ref([])//监测断面列表
const psnList=ref([])//监测设备列表
const selectedRadio = ref('');
const selectedSelect = ref('');
const chartData = ref([]);//路段态势图表数据
const chartTrafficData = ref([]);//断面交通图表数据
const chartWeatherData = ref([]);//气象环境图表数据

// 处理Radio选项变化
const handleUpdateSelectedRadio = (value) => {
  selectedRadio.value = value;
};
// 处理Select选项变化
const handleUpdateSelectedSelect = (value) => {
  selectedSelect.value = value;
};
// 处理数据获取事件
const handleFetchData = (query, type) => {
  if(type==1){
    getSituationferList(query) //console.log('总体态势数据获取');
  }else if(type==2){
    getTransferList(query) //console.log('断面交通数据获取');
  }else if(type==3){
    getWeatherList(query) //console.log('气象数据获取');
  }
};
// 事件报警固定弹窗
let page=1;
const alarmListData = ref([])//报警事件列表
const listData = ref([])//事件报警列表
const activeDialogDetailInfo = ref({})
const handleDetail = (item: any) => {
  // activeDialogDetailInfo.value=item
  // hideBDMapDialog()
  // showBDMapDialog({data:{...item,isSourceSpecial:true,structureIds: structureList.value ? structureList.value.map(item => item.structureId) : [],lat:item.mapPosition.split(',')[1],lng:item.mapPosition.split(',')[0]},source:'policeDialog',dialogWidth:200})
  // handleEvent({...item,isSourceSpecial:true,structureIds: structureList.value ? structureList.value.map(item => item.structureId) : []})
  item = {
    ...item,
    isSourceSpecial:true,
    structureIds: structureList.value ? structureList.value.map(item => item.structureId) : [],
    lat:item.mapPosition.split(',')[1],
    lng:item.mapPosition.split(',')[0]
  },
  activeDialogDetailInfo.value=item
  hideBDMapDialog()
  showBDMapDialog({data:item,source:'policeDialog',dialogWidth:200})
  // handleEvent(item)
  notifyBDMap({
    source: 'operation_event',
    operationType: MapOperationTypeEnum.ADD_WAVE_AND_CIRCLE,
    data: item,
    key: '事件详情',
    isDialog: false
  });
  lookVideoVisible.value=false
};
const handleEvent = (item: any) => {
  visualScreen.setLayerInteractionData(item)
  const layer: Layer|undefined = visualScreen.findLayer(LayerEnum.OPERATION_EVENT)
  if(layer && layer.children) {
    visualScreen.resetDynamicLayers()
    visualScreen.addLayersByPosition(layer.children.slice(0,1), 'left')
    visualScreen.addLayersByPosition(layer.children.slice(1), 'right')
  }
}
const contentPanelDataFunction = (source: any, content?: any) => {
  if(source==='eventItemClickDetailData'){
    activeDialogDetailInfo.value = content
    return
  }
};
provide('contentPanelDataFunction', contentPanelDataFunction);
// 视频报警弹窗
const policeDetail = async (row) => {
  const { api } = await proxy.$api();
  const res = await api.opAlertRest.get.request({id:row.id});
  if (res && res.success) {
  showBDMapDialog({
    data:{...res.result,lat:res.result.startLatitude,lng:res.result.startLongitude,title:'视频报警'},
    source:'OperationAlarmDialog',
    operationType:MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth:500
  })
  }else{
    ElMessage.error(res.message);
  }
};
let refCanvasPage=ref(null)
// 里程分段点击事件
// 提供一个方法给孙组件，用于接收数据
const markClickItem = (data) => {
  // console.log(data,'点击了mark');
 tunnelDetailDataShowDialog(data)
};
// 使用provide将方法提供给所有后代组件
provide('markClickItem', markClickItem);
const tunnelDetailDataShowDialog = async (data) => {
  let obj={
    array: true,method: "post",
    params: {structureIds:data.structureId,date:new Date().toISOString().split('T')[0],hour:new Date().getHours()},path: "/trafficSegment/list"
  }
  const { api } = await proxy.$api();
  const res = await api.dataWayDorisRest.transfer.request(obj);
  if(res&&res.success){
    let alertSegmentList=data.alertSegmentList.find(segment=>segment.trafficSegmentId==data.fatherId)
    projectData.value[0].value=res.result.congestion_length||0
    projectData.value[1].value=alertSegmentList?alertSegmentList.emergencyNumber:0
    projectData.value[2].value=alertSegmentList?alertSegmentList.alertNumber:0
    projectData.value[3].value=res.result.totalVehNum||0
    projectData.value[4].value=alertSegmentList?(alertSegmentList.alertWeatherNumber>0?'正常':'异常'):'正常'
    // infoData.value.路段位置=data.startMileage+'-'+data.endMileage
    // infoData.value.路段长度=data.length+'米'
    infoData.value.路段位置=data.segmentStartMileage+'-'+data.segmentEndMileage
    infoData.value.路段长度=data.segmentLength+'米'
    showBDMapDialog({
      data:{...data,lng:data.lng||111.63011,lat:data.lat||22.214669,title:'特殊路段详情',NoShowDispose:true, infoData:infoData.value,chunkedData:projectData.value},
      source:'TunnelDialog',
      operationType:MapOperationTypeEnum.ADD_DIALOG,
      dialogWidth:400
    })
  }else{ElMessage.error(res.message)}
}
// 里程起止信息
import { re } from 'mathjs';
import { json } from "stream/consumers";
const mileageIntervalList = ref([]);
//获取里程分段数据(起止里程)
const fetchMileageIntervalList = async () => {
  mileageIntervalList.value = startEndmileageIntervalList;
  let obj={
  currPage: 1,
  pageSize: 1000,
  params: {
    features:  roadCheck.value.join(','),
  }
 }
 if(obj.params.features==''){obj.params.features='null'}
  const { api } = await proxy.$api();
  const res = await api.trafficSegmentRest.list.request(obj);
  if (res && res.success) {
    let arr=res.result.list||[]
    // 里程点显示首个数据点start
    structureSingleList.value = arr.map(item => {
      // 解构原始item，单独提取 trafficSegmentStructureList
      const { trafficSegmentStructureList, ...rest } = item;
      // 处理逻辑：若数组存在且长度>1，取第一个元素；否则保留原数组
      const processedStructureList = trafficSegmentStructureList
        ? (trafficSegmentStructureList.length > 1
            ? [{ 
                ...trafficSegmentStructureList[1], 
                segmentLength: item.segmentLength, 
                segmentStartMileage: item.segmentStartMileage, 
                segmentEndMileage: item.segmentEndMileage 
              }]  // 长度>1时只保留第二个元素（索引1）
            : trafficSegmentStructureList.map(structItem => ({
                ...structItem,
                segmentLength: item.segmentLength,
                segmentStartMileage: item.segmentStartMileage,
                segmentEndMileage: item.segmentEndMileage
              }))       // 长度<=1时保留原数组并添加字段
          )
        : [];  // 若字段不存在，默认空数组（避免报错）

      let totalLength = 0;
      let totalStructureIds = []
      trafficSegmentStructureList.forEach((item, index) => {
        const roadLength = Math.abs(Number(item.endMileageValue) - Number(item.startMileageValue))
        totalLength = totalLength + roadLength
        totalStructureIds.push(item.structureId);
      })
      rest['totalLength'] = totalLength
      rest['totalStructureIds'] = totalStructureIds

      // 重组新对象并返回
      return {
        ...rest,
        trafficSegmentStructureList: processedStructureList
      };
    });
    // 里程点显示首个数据点end
    let arrList=arr.filter((item: any) => item.id !== 1 && item.id !== 2)
    structureList.value = (arrList || []).flatMap(item =>
      (item.trafficSegmentStructureList || []).map(structureItem => ({
        ...structureItem,
        fatherId: item.id,
        segmentLength: item.segmentLength,
        segmentStartMileage: item.segmentStartMileage,
        segmentEndMileage: item.segmentEndMileage
      }))
    );
    situationList.value=arrList.filter(item => !excludeRoadTypes.includes(item.features)).map(item => ({ label: item.name, value: item.id,trafficSegmentStructureList:item.trafficSegmentStructureList })) || [];
    if(situationList.value.length>0){
      structureOptions.value=situationList.value[0].trafficSegmentStructureList.map(item => ({ label: item.structureName, value: item.structureId })) || [];
      // await getPsnList()
      roadSituation.value=situationList.value[0].value
    }else{
      structureOptions.value=[]
      roadSituation.value=''
      psnList.value=[]
    }
    await getPsnList()
    // console.log( '所有特殊路段标记点为',structureList.value,'路段态势为',situationList.value);
    handleFetchData({ radio: 'congestion', select: situationList.value.length>0?situationList.value[0].value:'' }, 1);//总体态势图表数据
    handleFetchData({ radio: 'internetTraffic', select: structureList.value.length>0?structureList.value[0].structureId:'' }, 2);//断面交通态势图表数据
  }else{
    ElMessage.error(res.message);
  }
};
// 获取总体态势图表数据列表
const getSituationferList = async (params) => {
  if (params.radio == 'congestion'||params.radio=='inTransitTraffic') {//拥堵长度、在途流量
    let obj={
      array: true,
      method: "post",
      params: {
        structureIds: situationList.value.length>0?situationList.value.find(item=>item.value==roadSituation.value).trafficSegmentStructureList.map(item => item.structureId).join(','):'',
        date: formattedDate//formattedDate 2025-01-24
      },
      path: params.radio=='congestion'?"/trafficSegment/congestionLength":"/trafficSegment/vehNum"
    }
    // if(obj.params.structureIds==''){
    //   return
    // }
    const { api } = await proxy.$api();
    const res = await api.dataWayDorisRest.transfer.request(obj);
    if (res && res.success) {
    chartData.value=processData(res.result,formattedDate,params.radio=='congestion'?'congestion_length':'totalVehNum')
    }else{
      ElMessage.error(res.message);
    }
  }else if(params.radio=='trafficEvents'||params.radio=='alarmEvents'){//交通事件
    const endpoint = params.radio === 'trafficEvents' ? 'opEmergencyRest' : 'opAlertRest';
    const apiMethod = params.radio === 'trafficEvents' ? 'countSectionOpEmergency' : 'countSectionOpAlert';
    let obj = {
      date: "2024-12-20 00:00:00",
      projectId: app.projectId,
      structureIds: [params.select]
    };
    const { api } = await proxy.$api();
    const res = await api[endpoint][apiMethod].request(obj);
    if (res && res.success) {
      chartData.value=processData(res.result,formattedDate,'countNum')
    } else {
      ElMessage.error(res.message);
    }
  }
}
// 获取监测断面图表数据列表
const getTransferList = async (params) => {
  let obj={
  array: true,
    method: "post",
    params: {
      structureId: params.select,//params.select,
      date: formattedDate//formattedDate
    },
    path: params.radio=='averageSpeed'?"/trafficSegment/avgSpeed":"/trafficSegment/pcu"
 }
  const { api } = await proxy.$api();
  const res = await api.dataWayDorisRest.transfer.request(obj);
  if (res && res.success) {
   chartTrafficData.value=processData(res.result,formattedDate,params.radio=='averageSpeed'?'avgSpeed':'totalPcu')
  }else{
    ElMessage.error(res.message);
  }
}
// 获取气象环境图表数据列表
const getWeatherList = async (params) => {
  let obj={
    ...calculateTimeRange(),
    period: "1H",
    statisticMethod: "MEAN",
    projectId: app.projectId,
    psnList: [params.select],//params.select,
    codeList:[params.radio]//params.radio
  }
  if((obj.psnList.length==1&&obj.psnList[0]=='')||obj.psnList.length==0){
    obj.psnList=[]
  }
  const { api } = await proxy.$api();
  const res = await api.trafficWeatherRest.countWeatherData.request(obj);
  if (res && res.success) {
    chartWeatherData.value=processData(processRainfallData(res.result,params.radio),formattedDate,params.radio)
  }else{
    ElMessage.error(res.message);
  }
}
// 获取监测设备列表
const getPsnList = async () => {
  let obj={
  projectId: app.projectId,
  structureIds: structureOptions.value.map(item => item.value),
  queryStructureType:"section"
 }
//  if(obj.structureIds.length==0){
//   ElMessage.warning('请先配置路段');
  getWeatherList({radio: tabs3[0].value, select: ''})
//   return
//  }
  const { api } = await proxy.$api();
  const res = await api.trafficWeatherRest.psnList.request(obj);
  if (res && res.success) {
    psnList.value = res.result?.map(item => ({ label: item.name, value: item.strPsn })) || [];
    if(psnList.value.length>0){
      handleFetchData({ radio: tabs3[0].value, select: psnList.value[0].value }, 3);//气象环境图表数据
    }
  }else{
    ElMessage.error(res.message);
  }
}
const selectRoadChange = async(value) => {
  let obj=situationList.value.find(item=>item.value==value)
  structureOptions.value=obj.trafficSegmentStructureList.map(item => ({ label: item.structureName, value: item.structureId })) || [];
  await getPsnList()
  getSituationferList({radio: 'congestion', select: value}) //console.log('总体态势数据获取');
  getTransferList({radio: 'averageSpeed', select: structureOptions.value[0].value}) //console.log('断面交通数据获取');
  getWeatherList({radio: tabs3[0].value, select: psnList.value[0].value}) //console.log('气象数据获取');
}
// 交通事件列表相关
const trafficCurrentPage = ref(1);//当前页数
const trafficTotalPage = ref(1);//总页数
const trafficload = () => {
   if(trafficCurrentPage.value < trafficTotalPage.value){
    trafficCurrentPage.value += 1;
    getTrafficIncidentList(trafficCurrentPage.value);
  }
};
//交通事件列表
const getTrafficIncidentList = async(page = 1) => {
  let obj={
   params:{
    projectId:app.projectId,
    tunnelStructureIds:structureList.value.map(item => item.structureId),
    },
    currPage:page,
    pageSize:10
  }
  if(obj.params.tunnelStructureIds.length==0){
    obj.params.tunnelStructureIds=[-1]
  }
  const { api } = await proxy.$api();
  const res = await api.opEmergencyRest.statisticsList.request(obj);
  if (res && res.success) {
    if(res.result.list.length==0||page==1){
      listData.value=[]
    }
    if(res.result.list&&res.result.list.length>0){
      listData.value = listData.value.concat(res.result.list)
    }
    let trafficList=JSON.parse(JSON.stringify(listData.value)).map(item=>({...item,
    isShowFlagAim:true,//不显示瞄准标记点
    eventTypeList:["click"],
    iconSrc:generalEvent,
    lat:item.mapPosition.split(',')[1],
    lng:item.mapPosition.split(',')[0]
    }))
    listData.value=trafficList
    bdMap.value.addMarkers(trafficList, '交通事件', SprinkleClick);//撒点数据
   trafficTotalPage.value = res.result?.totalPage;
  }else{
    ElMessage.error(res.message);
  }
}
// 获取报警事件列表
const currentPage = ref(1);//当前页数
const totalPage = ref(1);//总页数
const load = () => {
  if(currentPage.value < totalPage.value){
    currentPage.value += 1;
    getAlarmIncidentList(currentPage.value);
  }
}
//报警事件列表
const getAlarmIncidentList = async(page = 1) => {
 let obj={
   params:{
    projectId:app.projectId,
    structureIdList:structureList.value.map(item => item.structureId),
    dealStatus: "unprocessed",
    sourceType:"op_alert_camera"
    },
    currPage:page,
    pageSize:10
  }
  if(obj.params.structureIdList.length==0){
    alarmListData.value=[]
    totalPage.value =1
    bdMap.value.addMarkers([], '视频报警', SprinkleClick);//撒点数据
    return
  }
  const { api } = await proxy.$api();
  const res = await api.opAlertRest.list.request(obj);
  if (res && res.success) {
    if(res.result.list.length==0||page==1){
      alarmListData.value=[]
    }
    if(res.result.list&&res.result.list.length>0){
      alarmListData.value = alarmListData.value.concat(res.result.list)
    }
    let alarmList=JSON.parse(JSON.stringify(alarmListData.value)).map(item=>({...item,
    eventTypeList:["click"],
    iconSrc:getIcon(item,'视频报警'),
    lat:item.startLatitude,
    lng:item.startLongitude,
    showDialogType:'OperationAlarmDialog'
    }))
    bdMap.value.addMarkers(alarmList, '视频报警', SprinkleClick);//撒点数据
   totalPage.value = res.result?.totalPage;
  }else{
    ElMessage.error(res.message);
  }
}

const locations = [
  {longitude: 111.559668,latitude: 22.252225},
  {longitude: 111.732633,latitude: 22.304156},
  {longitude: 111.218829,latitude: 22.117825},
  {longitude: 111.245007,latitude: 22.115214},
  {longitude: 111.273175,latitude: 22.111517},
  {longitude: 111.107775,latitude: 22.153540},
  {longitude: 111.082673,latitude: 22.181826},
]
//路段报警总数数据
const getCountAlertByStructure = async() => {
 let obj={
    projectId:app.projectId,
    trafficSegmentIds:situationList.value.map(item=>item.value)||[],
  }
  // if(obj.trafficSegmentIds.length==0){
  //   if(refCanvasPage.value){
  //     refCanvasPage.value.getMarkPosition([],[])
  //   }
  //   return
  // }
  const { api } = await proxy.$api();
  const res = await api.trafficOpAlertRest.countAlertByStructure.request(obj);
  if (res && res.success) {
   projectTopData.value[0].additionalInfo=res.result.abnormalSegmentNumber+'条'
   projectTopData.value[1].additionalInfo=res.result.normalSegmentNumber+'条'
   projectTopData.value[2].additionalInfo=res.result.alertNumber+'个'
   projectTopData.value[3].additionalInfo=res.result.emergencyNumber+'起'
  //  渲染里程条上的特殊路段点 start
    let result: {list: any[]} = {list:[]};
    let alertSegmentList=res.result.alertSegmentList?res.result.alertSegmentList:[]
    // 里程点显示首个数据点start
    // structureSingleList.value为首个数据点 structureList.value为全部数据点
    let handleList:any[]=[]
    if(structureSingleList.value.length>0){
      structureSingleList.value.forEach((item: any)=>{
        if(item.trafficSegmentStructureList.length>0){
          handleList.push({...item.trafficSegmentStructureList[0], name: item.name, lat:item.segmentStartLatitude,lng:item.segmentStartLongitude})
        }
      })
    }
    // 里程点显示首个数据点end
    result.list = handleList.map((item,index) => ({
    // result.list = structureList.value.map(item => ({
      ...item,
      alertSegmentList:alertSegmentList,
      id:item.structureId,
      subComponentName:item.name,
      startNumber:item.startMileage,
      endNumber:item.endMileage,
      subComponentCode: "ZSQ",
      curAddType:res.result.alertSegmentList.find(segment=>segment.trafficSegmentId==item.fatherId)?2:1,
      eventTypeList:["click"],
      iconSrc:generalRoad,
      lat:item.lat||'',
      lng:item.lng||'',
      showDialogType:'TunnelDialog'
    }));
    if(refCanvasPage.value){
      if(structureList.value.length==0){
        result.list=[]
      }
      refCanvasPage.value.getMarkPosition([],result)
    }
    //  渲染里程条上的特殊路段点 end
    let tunnelList=JSON.parse(JSON.stringify(result.list.filter(item => item.lat)))
    bdMap.value.addMarkers(tunnelList, '特殊路段数据点', SprinkleClick);//撒点数据
  }else{
    ElMessage.error(res.message);
  }
}
const SprinkleClick = (data) => {//特殊路段点击事件
  if(data.showDialogType=='TunnelDialog'){
  tunnelDetailDataShowDialog(data)
  }else if(data.showDialogType=='OperationAlarmDialog'){
    showBDMapDialog({
      data:{...data,title:'视频报警'},
      source:'OperationAlarmDialog',
      operationType:MapOperationTypeEnum.ADD_DIALOG,
      dialogWidth:500
    })
  }else{
   showBDMapDialog({data:{...data,isSourceSpecial:true,structureIds: structureList.value ? structureList.value.map(item => item.structureId) : []},source:'policeDialog'})
   handleEvent({...data,isSourceSpecial:true,structureIds: structureList.value ? structureList.value.map(item => item.structureId) : []})
  }
}
// region普通弹窗相关
let activeDialogComponent = ref('');
let activeDialogInfo = ref({})
// 定义notifyVisualizedScreen事件, 可打开普通弹窗及弹窗内容展示
const notifyVisualizedScreen = (source: any, content?: any) => {
  if(source==='eventItemClickDetailData'){
    activeDialogInfo.value = content
    return
  }
  activeDialogComponent.value = source;
  activeDialogInfo.value = content
};
provide('notifyVisualizedScreen', notifyVisualizedScreen);
// 定义notifyVisualizedScreen事件, 可打开普通弹窗及弹窗内容展示
// 操作地图相关的逻辑（列表撒点，详情展示）
const notifyBDMap = (options: InteractionOptions): void => {
  // 地图交互逻辑
  handleMapInteraction(options)
  // 图层数据交互
  handleLayerInteraction(options)
};
const handleLayerInteraction = (options: InteractionOptions) => {
  const { data, source } = options;
  if(!source) return

  const layer: Layer|undefined = visualScreen.findLayer(source)
  switch (source) {
    case LayerEnum.OPERATION_EVENT:

      if(layer && layer.children) {
        visualScreen.stageLayers()// 暂存第一级图层的数据
        visualScreen.resetDynamicLayers()// 复位动态量中的图层
        visualScreen.setLayerInteractionData(data)
        visualScreen.addLayersByPosition(layer.children.slice(0,1), 'left')
        visualScreen.addLayersByPosition(layer.children.slice(1), 'right')
      }
      break;
    case LayerEnum.EVENT_HANDLE:
      visualScreen.clearLayerInteractionData() // 清除图层向子图层传递的数据
      visualScreen.resetDynamicLayers()
      visualScreen.restoreLayers()
      bdMap.value.recenterMap(bdMapCenter.lng, bdMapCenter.lat, 11);
      break
  }
}

const handleMapInteraction = (options: InteractionOptions) => {
  const { operationType, key, data, source, dialogWidth, handleEvent } = options;
  if (!operationType) return;
  switch (operationType) {
    case MapOperationTypeEnum.ADD_DIALOG:
      hideBDMapDialog();
      showBDMapDialog({ data, source, dialogWidth });
      break;
    case MapOperationTypeEnum.REMOVE_DIALOG:
      hideBDMapDialog();
      bdMap?.value?.removeMarkers(key);
      break;
    case MapOperationTypeEnum.ADD_POLYLINES:
      // bdMap.value.addPolyline(data, key, MapTypeEnum.LINE);
      break;
    case MapOperationTypeEnum.REMOVE_POLYLINES:
      // bdMap.value.removePolyline(key);
      break;
    case MapOperationTypeEnum.ADD_MARKERS:
      bdMap.value.addMarkers(data, key, handleEvent);
      break;
    case MapOperationTypeEnum.REMOVE_MARKERS:
      bdMap?.value?.removeMarkers(key);
      break;
    case MapOperationTypeEnum.ADD_WAVES:
      bdMap.value.addWaves([data]);
      break;
    case MapOperationTypeEnum.REMOVE_WAVES:
      bdMap.value.removeWaves([data]);
      break;
    case MapOperationTypeEnum.ADD_CIRCLES:
      // bdMap.value.addCircles(iconData.value);
      break;
    case MapOperationTypeEnum.REMOVE_CIRCLES:
      // bdMap.value.removeCircles(iconData.value);
      break;
    case MapOperationTypeEnum.ADD_WAVE_AND_CIRCLE:
      bdMap.value.addMarkerAndWave(data, key, handleEvent);
      bdMap.value.addCircles([data], key);
      bdMap.value.recenterMap(data.mapPosition.split(',')[0], data.mapPosition.split(',')[1], 15);
      break;
    case MapOperationTypeEnum.REMOVE_WAVE_AND_CIRCLE:
      bdMap.value.removeMarkers(key);
      bdMap.value.removeCircles(key);
      break;
    case MapOperationTypeEnum.ADD_AIM:
      bdMap?.value?.removeMarkers(key);
      if(!data.isShowFlagAim){
        data.iconSrc = aim;
        bdMap.value.addMarkers([data], key, null, 50);
      }
      break;
    case MapOperationTypeEnum.REMOVE_AIM:
      bdMap?.value?.removeMarkers(key);
      break;
  }
}
provide('notifyBDMap', notifyBDMap);
// endregion
</script>

<style scoped lang="scss">
.app-container {
  position: relative;
  margin-top: 10px !important;
  box-sizing: border-box;
  //  height: 100%;
  height: 92vh;

  .nav-buttons-center{
    position: absolute;
    right:20px;
  }

  :deep(.el-card__body) {
    // padding: 8px 10px 0px 10px !important;
    padding: 0px!important;
  }
  :deep(.mxCard) {
    height: 370px !important;
  }
  .intelligence-board {
    width: 100%;
    // height: calc(100% - 48px - 140px);
    margin-top: 15px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
     padding: 10px 0 10px 20px;
    display: flex;
    justify-content: space-between;
    .map-center{
    width: 100%;
    height: 840px;
    }
    .rightBox{
      display: flex;
      flex-direction: column;
      align-items: center;
      position: absolute;
      right: 20px;
      top: 395px;
      height: 840px;
    }

    .eventBox{
      margin-top: 20px;
    }
    .policeBox{
      background: #fff;
      padding: 15px 0;
      width: 444px;
      height: 49%;
      // overflow-y: auto;
    }
    :deep(.BMap_bubble_pop) {
      width: 75px !important;
      height: 58px !important;
      background-size: 100% 100% !important;
      border-radius: 0 !important;
      border: none !important;
      padding: 0 !important;
      background-color: transparent !important;

      .BMap_bubble_center {
        width: 100% !important;
        height: 100% !important;
      }

      .BMap_bottom {
        display: none !important;
      }
      .BMap_bubble_bottom {
        display: none !important;
      }

      .BMap_bubble_top {
        display: none !important;
      }

      .BMap_bubble_content {
        width: 100% !important;
        height: 100% !important;
        color: #ffffff !important;
        font-size: 12px;
        top: 0 !important;
      }

      .infoBox {
        font-size: 12px;
        height: 100% !important;
        div {
          height: 50% !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          cursor: pointer;
        }
        .commandPreview {
          background-color: #0d3b86 !important;
          height: 29px !important;
        }
        .commandControl {
          background-color: #ffffff !important;
          color: #262626 !important;
          height: 29px !important;
        }
        .relevanceQueue {
          background-color: #ffffff !important;
          color: #262626 !important;
          height: 29px !important;
        }
        .updateCommand {
          background-color: #ffffff !important;
          color: #262626 !important;
          height: 29px !important;
        }
      }

      img {
        display: none;
      }
    }
  }
}
.chartBox {
  background: #ffffff;
  box-shadow: 0px 3px 6px 0px rgba(0, 0, 0, 0.16);
  padding: 20px 20px 0px 20px;
  margin-right: 10px;
  box-sizing: border-box;
}
.checkBox{
  margin: 30px 30px;
}
.parent-container {
  width: 32.7%;
  height: 420px;
}
 .list-content {
  height: calc(100vh - 350px);
    .list-item {
      width: 100%;
      padding: 10px 20px;
      background: linear-gradient(114deg, #f2f7ff 8%, #e0ecfc 91%);
      border-radius: 6px;
      box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
      margin-bottom: 8px;
      .list-item-title {
        display: flex;
        align-items: center;
        margin-bottom: 12px;
        .list-item-title-text {
          font-size: 14px;
          font-family: Microsoft YaHei, Microsoft YaHei-Bold;
          font-weight: 700;
          text-align: left;
          color: #262626;
          margin:0 10px;
        }
        .list-item-time {
          font-size: 12px;
          font-family: Microsoft YaHei, Microsoft YaHei-Regular;
          font-weight: 400;
          text-align: left;
          color: #979797;
        }
      }
      .list-item-content{
        display: flex;
        align-items: center;
        font-size: 12px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        font-weight: 400;
        text-align: left;
        margin-bottom: 3px;
        .list-item-content-item-text{
          color: #979797;
          white-space: nowrap; // 防止文本换行
          flex-shrink: 0; // 确保元素不会缩小
        }
        .list-item-content-item-value{
          color: #262626;
          flex-grow: 1; // 允许文本值部分扩展以适应剩余空间
        }
        &:last-child{
          margin-bottom: 0;
        }
      }
    }
  }
  .infinite-list {
    // height: calc(100vh - 320px);
    margin: 10px 15px;
    // height: 450px;
    // height: calc(100vh - 565px);
    height: calc(100vh - 600px);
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
  .empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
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
.color97{
  color: #979797;
}
 .el-container {
    height: 100%;
    .el-main {
      overflow: hidden;
    }
    // 侧边栏样式
    .el-aside {
      position: relative;
      background-color: #fff;
      overflow: hidden;
      width: 444px;
      transition: transform 0.3s ease-in-out;
      transform: translateX(0);
      // 左侧面板
      &.left-collapsed {
        transform: translateX(-100%);
      }
      // 右侧面板
      &.right-collapsed {
        transform: translateX(100%);
      }
    }

    // 主内容区样式
    .el-main {
      position: relative;
      padding: 0;

      .main-content {
        height: 100%;
        .nav-buttons-center {
          position: absolute;
          top: 13px;
          right: 494px;
          transition: transform 0.3s ease-in-out;
          &.collapsed {
            transform: translateX(calc(100% - 20px));
          }
        }
      }
      .main-map {
        height: 100%;
        background-color: #ccc;
      }
    }

    // 侧边栏内容样式
    .sidebar-content {
      height: 100%;
      // width: v-bind('SIDEBAR_CONFIG.width');
      width: 444px;
      transition: transform 0.3s ease-in-out;
      position: relative;

      &.left {
        &.collapsed {
          transform: translateX(-100%);
        }

        &.transitioning {
          overflow: hidden;
        }
      }
    }
  }

  .el-container-custom {
    position: relative;
    .el-aside {
      position: absolute !important;
      top: 0;
      z-index: 2;
      height: 100%;
      overflow: visible !important;
      &:first-child {
        left: 0;
      }
      &:last-child {
        right: 0;
      }
    }
  }
</style>
