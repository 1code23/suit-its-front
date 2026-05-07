<template>
  <div class="common-layout" v-show='showMapMode'>
    <el-container class="el-container-custom">
      <el-aside :class="{ 'left-collapsed': sidebarState.left }" v-if="leftLayers.length > 0">
        <TransitionPanel position="left" :is-visible="sidebarState.left" @transition-end="handleTransition('left')" @transition-start="handleTransition('left')">
          <slot name="left-panel">
            <!-- 左侧折叠按钮 -->
            <HamburgerButton position="left" :sidebarState="sidebarState.left" @toggle-click="toggleSidebar('left')"/>
            <!-- 左侧悬浮一级菜单 -->
            <HoverTabs position="left" :data-source="leftLayers" />
            <!-- 左侧展示面板 -->
            <ContentPanel :activeLayer="leftActiveLayer"></ContentPanel>
          </slot>
        </TransitionPanel>
      </el-aside>
      <el-main>
        <div class="main-content">
          <NavPanel class="nav-buttons-center" :isScreenHome="true" :class="{ collapsed: isNavPanelCollapsed }" @deCheckAllLayers="deCheckAllLayers" @layerClick="layerClick"/>
          <!-- <BDMap ref="bdMap" :center="bdMapCenter"></BDMap> -->
          <div id="bdMap"></div>
           <!--  跟随地图移动的弹窗  -->
    <component :is="activeMapDialogComponent" :dialogStyle="mapDialogStyle" :dialogInfo="mapDialogInfo" @closeDialog="mapDialogCloseCallback"></component>
        </div>
      </el-main>
      <el-aside :class="{ 'right-collapsed': sidebarState.right }" v-if="rightLayers.length > 0">
        <TransitionPanel position="left" :is-visible="sidebarState.right" @transition-end="handleTransition('right')" @transition-start="handleTransition('right')">
          <slot name="left-panel">
            <!-- 右侧折叠按钮 -->
            <HamburgerButton position="right" :sidebarState="sidebarState.right" @toggle-click="toggleSidebar('right')"/>
            <!-- 右侧悬浮一级菜单 -->
            <HoverTabs position="right" :data-source="rightLayers" @layerPageInteract="layerPageInteract"/>
            <!-- 右侧展示面板 -->
            <ContentPanel :activeLayer="rightActiveLayer"></ContentPanel>
          </slot>
        </TransitionPanel>
      </el-aside>
    </el-container>
    <!--  跟随地图移动的弹窗  -->
    <!-- <component :is="activeMapDialogComponent" :dialogStyle="mapDialogStyle" :dialogInfo="mapDialogInfo" @closeDialog="mapDialogCloseCallback"></component> -->
    <!-- 普通弹窗 -->
    <component :is="activeDialogComponent" :info="activeDialogInfo" @closeDialog="ordinaryDialogCloseCallback" @handleRefresh='handleRefreshActiveDialog'></component>
    <!-- 悬停窗口 -->
    <MapHoverTip :visible="mapHoverVisible" :info="mapHoverInfo" :style="mapHoverStyle"></MapHoverTip>
    <!--  图像视频  -->
    <ImageVideo v-if="imageVideoVisible" :info="imageVideoInfo" @close-dialog="imageVideoVisible = false"></ImageVideo>
    <!--  预案处置  -->
    <PlanHandling v-if="planHandlingVisible" :info="planHandlingInfo" @close-dialog="planHandlingVisible = false"></PlanHandling>
    <!--  车辆工作日历  -->
    <VehicleCalendarDling v-if="VehicleCalendarDlingVisible" :info="VehicleCalendarDlingInfo" @close-dialog="VehicleCalendarDlingVisible = false"></VehicleCalendarDling>
     <!--  人员工作日历  -->
    <StaffCalendarDling v-if="StaffCalendarDlingVisible" :info="StaffCalendarDlingInfo" @close-dialog="StaffCalendarDlingVisible = false"></StaffCalendarDling>
    <!-- 视频监控弹框 等第二个弹框 -->
    <!-- @closeDialog="" -->
    <component v-if='activeDialogTwoComponents' :is='activeDialogTwoComponents' :info="activeDialogInfoTwo" @close-dialog='handleCloseDialogTwo'/>
  </div>
  <div v-show='!showMapMode'>
   <!-- <span @click="showMapMode=true">1212</span> -->
   <MapMode :detailInfo="detailInfo" @back="showMapMode=true" :showMapMode="showMapMode"></MapMode>
  </div>
</template>
<script lang="ts">
import { coordTransform } from '@/views/project/visualizedOperationScreen/hook/coordtransform';
const { wgs84tobd09 } = coordTransform();
import { defineAsyncComponent } from 'vue';
import NavPanel from '@/views/project/visualizedOperationScreen/home/navPanel.vue';
import HamburgerButton from '@/views/project/visualizedOperationScreen/home/HamburgerButton/index.vue';
import TransitionPanel from '@/views/project/visualizedOperationScreen/home/TransitionPanel.vue';
import HoverTabs from '@/views/project/visualizedOperationScreen/home/hoverTabs.vue';
import ContentPanel from '@/views/project/visualizedOperationScreen/home/contentPanel.vue';
import MapHoverTip from '@/views/project/visualizedOperationScreen/components/MapHoverTip.vue';
// import VideoMonitoring from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/components/videoMonitoring.vue'//视频监控
import linePopCon from '@/views/project/visualizedOperationScreen/businessModules/components/LinePopCon/index.vue'
// const linePopCon = defineAsyncComponent(() =>
//   import('@/views/project/visualizedOperationScreen/businessModules/components/LinePopCon/index.vue')
// );
const VideoMonitoring = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationAlarm/components/videoMonitoring.vue')
);
const RealVideo = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/realVideo.vue')
);
const trajectoryMonitoring = defineAsyncComponent(() =>// 轨迹追踪
  import('@/components/PopComWrap/TrajectoryTracking/DrivingTrajectory.vue')
);
// 使用异步组件加载工单相关组件
const emitEditEvents = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EventReporting.vue')
);
const EmergencyRescue = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyRescueWorkOrder.vue')
);
const EmergencyPatrol = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyPatrolWorkOrder.vue')
);
const EmergencyMaintain = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyMaintainWorkOrder.vue')
);
const EmergencyOutsourcing = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EmergencyOutsourcingWorkOrder.vue')
);
const FacilityDiseases = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/FacilityDiseasesWorkOrder.vue')
);
const EquipmentFailure = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EquipmentFailureContactForm.vue')
);

// 懒加载弹窗组件
const ImageVideo = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/ImageVideo.vue')
);
const PlanHandling = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/workerOrder/EventProcess.vue')
);
const VehicleCalendarDling = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/resourceVehicle/components/VehicleCalendarDling.vue')
);
const StaffCalendarDling = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/resourceStaff/components/StaffCalendarDling.vue')
);

// 懒加载预警相关组件
const CongestionWarningDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationAlert/CongestionWarningComponent.vue')
);
const riskWarningSectionDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationAlert/riskWarningSectionComponent.vue')
);
const weatherWarningDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationAlert/weatherWarningComponent.vue')
);

// 懒加载报警和详情组件
import OperationAlarmDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/DetailDialog.vue'
// const OperationAlarmDialog = defineAsyncComponent(() =>
//   import('@/views/project/visualizedOperationScreen/businessModules/operationAlarm/DetailDialog.vue')
// );
const TrafficDetailsDialog = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/monitorTraffic/components/trafficDetailDialog.vue')
);
const RiskWaringDetaliDialog = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationAlert/components/riskWaringDetaliDialog.vue')
);

// 懒加载监测设备相关组件
const monitorMeteorologyDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/monitorMeteorology/components/realTimeDetail.vue')
);
const MonitorCameraDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/monitorCamera/components/cameraDetail.vue')
);
const VehicleOperationDetails = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/monitorVehicle/components/VehicleOperationDetails.vue')
);
const EquipmentDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/monitorEquipment/components/equipmentDetail.vue')
);

// 懒加载结构物组件
const StructureTunnelDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/structureTunnel/components/structureTunnelDetail.vue')
);
const StructureBridgeDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/structureBridge/components/structureBridgeDetail.vue')
);
const StructureSlopeDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/structureSlope/components/structureSlopeDetail.vue')
);
const StructureRoadDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/structureRoad/components/structureRoadDetail.vue')
);

// 懒加载人员和车辆详情组件
const emergencyDefectsDialogDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationAlarm/emergencyDefectsDialogDetail.vue')
);
const peopleDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationEvent/peopleDetail.vue')
);
const StaffDeatils = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/resourceStaff/components/staffDeatils.vue')
);
const VehicleDetails = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/resourceVehicle/components/vehicleDetails.vue')
);
const OperatingVehiclesDetailDialog = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/resourceVehicle/components/OperatingVehiclesDetailDialog.vue')
);
const CammerDeviceEventDetailDialog = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/resourceVehicle/components/CammerDeviceEventDetailDialog.vue')
);

// 懒加载工单详情组件
const WorkOrderDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationOrder/detail.vue')
);
const WorkOrderDiseaseDetail = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/businessModules/operationOrder/diseaseDetail.vue')
);
const MapMode = defineAsyncComponent(() =>
  import('@/views/project/visualizedOperationScreen/home/mapMode.vue')
);

// 示例：为重要组件添加加载和错误处理
// const BDMap = defineAsyncComponent({
//   loader: () => import('@/views/project/visualizedOperationScreen/components/BDMap.vue'),
//   delay: 200,  // 显示加载组件前的延迟
//   timeout: 3000,  // 超时时间
//   // errorComponent: ErrorComponent,  // 加载失败时显示的组件
//   // loadingComponent: LoadingComponent  // 加载过程中显示的组件
// });

export default {
  name: 'VisualScreen',
  components: {
    linePopCon,
    // 核心布局组件（保持即时加载）
    NavPanel,
    HamburgerButton,
    TransitionPanel,
    HoverTabs,
    // BDMap,
    ContentPanel,

    // 懒加载的组件
    emitEditEvents,
    EmergencyRescue,
    EmergencyPatrol,
    EmergencyMaintain,
    EmergencyOutsourcing,
    FacilityDiseases,
    EquipmentFailure,
    ImageVideo,
    VehicleCalendarDling,
    StaffCalendarDling,
    PlanHandling,
    CongestionWarningDetail,
    riskWarningSectionDetail,
    weatherWarningDetail,
    OperationAlarmDialog,
    emergencyDefectsDialogDetail,
    peopleDetail,
    TrafficDetailsDialog,
    RiskWaringDetaliDialog,
    MapHoverTip,
    monitorMeteorologyDetail,
    MonitorCameraDetail,
    VehicleOperationDetails,
    EquipmentDetail,
    StructureTunnelDetail,
    StructureBridgeDetail,
    StructureSlopeDetail,
    StructureRoadDetail,
    StaffDeatils,
    VehicleDetails,
    OperatingVehiclesDetailDialog,
    CammerDeviceEventDetailDialog,
    VideoMonitoring,//视频监控
    RealVideo, //视频设备本身的监控
    trajectoryMonitoring,//轨迹追踪
    WorkOrderDetail,
    WorkOrderDiseaseDetail,
    MapMode
  }
};
declare const BMapGL: any;
</script>
<script setup lang="ts">
import useBaiduMap from '@/views/project/visualizedOperationScreen/components/useBaiduMap'
import useStore from '@/store';
import { onMounted,onBeforeUnmount } from 'vue';
import {
  LayerEnum,
  MapOperationTypeEnum,
  MapTypeEnum
} from '@/views/project/visualizedOperationScreen/components/layerEnum';
import markerImg from '@/assets/bdMap/type2.png'; // 引入本地图片
import aim from '@/assets/bdMap/aim.png';
import {
  DialogLocationOptions,
  HoverInteractionOptions,
  InteractionOptions
} from '@/types/api/map/baidu';
import {Layer} from "@/types";
import { ElMessage } from 'element-plus';
import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineData';
import { processDataToCoordinates } from '@/views/project/visualizedOperationScreen/hook/processDataToCoordinates';
import { getIcon,generalAlert,hubRoad,tunnelImg,generalRoad} from '@/views/project/visualizedOperationScreen/components/iconConfig';
import { getProjectMileagePath } from '@/views/project/visualizedOperationScreen/hook/cacheApiData';
const { visualScreen,app } = useStore();
const { proxy }: any = getCurrentInstance();

const mapBaiduMethods = useBaiduMap('bdMap',{
  center: { lng: 111.388205, lat: 22.248484 },
  autoInit:true
})

const showMapMode=ref(true)//是否显示地图模式
const detailInfo=ref({})
// 第二个可拖动弹框
const activeDialogTwoComponents = ref('')
const activeDialogInfoTwo = ref()

// region 导航面板相关
// 导航面板是否折叠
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
const isCheckNanxing = ref(false)// 是否选中南星枢纽
const isCheckTunnel = ref(false)// 是否选中智慧隧道
const isCheckSection = ref(false)// 是否选中特殊路段
const codeRefMap = {
  'focus_nanxing': { checkRef: isCheckNanxing, key: 'nanxing' },
  'focus_tunnel': { checkRef: isCheckTunnel, key: 'tunnel' },
  'focus_section': { checkRef: isCheckSection, key: 'section' },
};
// 图层面板中的点击事件
const layerControllers = new Map();// 为每个图层类型维护独立的控制器
const layerClick = (position: string, isCollapsed: boolean, layer: Layer) => {
  if(layer.code === LayerEnum.FOCUS_NANXING || layer.code === LayerEnum.FOCUS_TUNNEL || layer.code === LayerEnum.FOCUS_SECTION ) {
    if(layer.checked){
      addLine(layer.code);
    } else {
      cancelLayerRequest(layer.code);// 取消勾选时，取消该图层的当前请求
      // clearLine(layer.code);//清除线路
      handleMapInteraction({
        operationType: MapOperationTypeEnum.REMOVE_MARKERS,
        key: layer.code,
      });//清除撒点
    }
  }

  position === 'right' && (isNavPanelCollapsed.value = isCollapsed);
};
// 添加路段
const addLine = async (code: string) => {
  // 取消当前图层的之前请求（同一图层重复请求时）
  cancelLayerRequest(code);
  // 创建新控制器并存储
  const controller = new AbortController();
  layerControllers.set(code, controller);
  const { signal } = controller;
  try {
    // 构建请求参数
    let specialCode = app.dictMap['special_road_type']?.map((item: any) => item.code).join(',') || '';
    let features = [
      { code: LayerEnum.FOCUS_NANXING, value: 'important_hub' },
      { code: LayerEnum.FOCUS_TUNNEL, value: 'tunnel' },
      { code: LayerEnum.FOCUS_SECTION, value: specialCode }
    ];
    let feature = features.find(item => item.code === code)?.value || '';
    const geojsonData = { type: "FeatureCollection", features: [] };
    let obj = {
      currPage: 1,
      pageSize: 1000,
      params: {
        features: (code === LayerEnum.FOCUS_NANXING || code === LayerEnum.FOCUS_TUNNEL) ? '' : feature,
        trafficSegmentIds: [code === LayerEnum.FOCUS_NANXING ? 1 : (code === LayerEnum.FOCUS_TUNNEL ? 2 : '')],
        projectId: 1
      }
    };
    // 非特殊路段不需要segmentId参数
    if (code !== LayerEnum.FOCUS_NANXING && code !== LayerEnum.FOCUS_TUNNEL) {
      delete obj.params.trafficSegmentIds;
    }
    // 获取API实例
    const api = await proxy.$api();
    // 第一步：获取路段列表
    const resRoad = await api.api.trafficSegmentRest.list.request(obj, { signal });
    if (!resRoad.success) {
      throw new Error(resRoad.message || '获取路段列表失败');
    }
    // 处理路段数据
    let roadList;
    let filterRoadList;
    if (resRoad.result?.list?.length > 0) {
      // 过滤特殊路段
      if (code !== LayerEnum.FOCUS_NANXING && code !== LayerEnum.FOCUS_TUNNEL) {
        filterRoadList = resRoad.result.list.filter((item: any) => item.id !== 1 && item.id !== 2);
      } else {
        filterRoadList = resRoad.result.list;
      }
      // 展平嵌套结构
      roadList = (filterRoadList || []).flatMap(item =>
        (item.trafficSegmentStructureList || []).map(structureItem => ({
          ...structureItem
        }))
      );
    }

    if (!roadList || roadList.length === 0) {
      ElMessage.error('路段暂无经纬度数据')
      throw new Error('路段暂无经纬度数据');
    }
    // 第二步：获取路段经纬度
    const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(
      roadList.map(item => item.structureId),
      { signal }
    );
    if (!res.success) {
      ElMessage.error(res.message || '获取经纬度数据失败')
      throw new Error(res.message || '获取经纬度数据失败');
    }
    // 处理撒点逻辑
    let iconConfig = [
      { code: 'focus_nanxing', iconSrc: hubRoad },
      { code: 'focus_tunnel', iconSrc: tunnelImg },
      { code: 'focus_section', iconSrc: generalRoad }
    ];
    let iconSrc = iconConfig.find(item => item.code === code)?.iconSrc;
    handleMapInteraction({
      operationType: MapOperationTypeEnum.ADD_MARKERS,
      data: processDataToCoordinates(res.result, roadList, iconSrc),
      key: code,
      handleEvent: handleMarkerEvent
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      console.log('路段请求被取消:', error.message);
    } else {
      // ElMessage.error(error.message || '获取数据失败，请重试');
      console.error('获取路段数据出错:', error);
    }
  }
};
// 取消指定图层的请求
const cancelLayerRequest = (layerCode: string) => {
  const controller = layerControllers.get(layerCode);
  if (controller) {
    controller.abort();
    layerControllers.delete(layerCode);
    console.log(`已取消图层${layerCode}的请求`);
  }
};
// 添加路段
// const addLine = async (code:string) => {
//   let specialCode=app.dictMap['special_road_type'].map((item: any) => item.code).join(',')||''
//   let features=[{code:LayerEnum.FOCUS_NANXING,value:'important_hub'},{code:LayerEnum.FOCUS_TUNNEL,value:'tunnel'},{code:LayerEnum.FOCUS_SECTION,value:specialCode}]
//   let feature=features.find(item=>item.code===code)?.value||''
//   const geojsonData = { type: "FeatureCollection",features: []};
//   let obj={
//   currPage: 1,pageSize: 1000,
//   params: {
//     features:(code==LayerEnum.FOCUS_NANXING||code==LayerEnum.FOCUS_TUNNEL)?'':feature,
//     trafficSegmentIds:[code==LayerEnum.FOCUS_NANXING?1:(code==LayerEnum.FOCUS_TUNNEL?2:'')],
//     projectId: 1}
//   }
//   if(code!=LayerEnum.FOCUS_NANXING&&code!=LayerEnum.FOCUS_TUNNEL){
//     delete obj.params.trafficSegmentIds
//   }
//   const api = await proxy.$api();
//   const resRoad = await api.api.trafficSegmentRest.list.request(obj);
//   if(!resRoad.success){
//     ElMessage.error(resRoad.message)
//     return
//   }
//   if(!resRoad.result||!resRoad.result.list||resRoad.result.list.length==0){
//     ElMessage.error('路段暂无经纬度数据')
//     return
//   }
//   let roadList
//   let filterRoadList
//   if(resRoad.result.list.length>0){
//     if(code!=LayerEnum.FOCUS_NANXING&&code!=LayerEnum.FOCUS_TUNNEL){
//       filterRoadList=resRoad.result.list.filter((item: any) => item.id !== 1 && item.id !== 2)
//     }else{
//       filterRoadList=resRoad.result.list
//     }
//   roadList = (filterRoadList || []).flatMap(item =>
//   // roadList = (resRoad.result.list || []).flatMap(item =>
//       (item.trafficSegmentStructureList || []).map(structureItem => ({
//         ...structureItem,
//       }))
//     );
//   }
//   if(!roadList||roadList.length==0){
//     ElMessage.error('路段暂无经纬度数据')
//     return
//   }
//   const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(roadList.map(item=>item.structureId),signal);
//   let arr=[]
//   if(!res.success){
//     ElMessage.error(res.message)
//     return
//   }
//   // handleMapInteraction(handleBDLineData(res.result,code,'KeyAreas'))//绘制线路
//   //处理撒点 无需绘制线路start
//   let iconSrc=[{code:'focus_nanxing',iconSrc:hubRoad},{code:'focus_tunnel',iconSrc:tunnelImg},{code:'focus_section',iconSrc:generalRoad}].find(item=> item.code==code)?.iconSrc
//   handleMapInteraction({
//     operationType: MapOperationTypeEnum.ADD_MARKERS,
//     data: processDataToCoordinates(res.result,roadList,iconSrc),
//     // data: processDataToCoordinates(res.result,iconSrc),
//     key: code,
//     handleEvent: handleMarkerEvent,
//   });
//  //处理撒点 无需绘制线路end
// }
// 清除路段
const clearLine = (code:string) => {
  let options = {
    operationType: MapOperationTypeEnum.REMOVE_LINE_LAYER,
    addLineType:'KeyAreas',
    key:code
  }
  handleMapInteraction(options)
}
// 右两侧菜单左移或关闭时触发的事件
const layerPageInteract = (position: string, isCollapsed: boolean) => {
  position === 'right' && (isNavPanelCollapsed.value = isCollapsed);
};
// endregion

// region普通弹窗相关
let activeDialogComponent = ref('');
let activeDialogInfo = ref({});
let activeDialogisSubmit = ref(false)//是否编辑成功而关闭
// 弹框提交成功
const handleRefreshActiveDialog =()=>{
  activeDialogisSubmit.value = true
}
// 定义notifyVisualizedScreen事件, 可打开普通弹窗及弹窗内容展示
const notifyVisualizedScreen = (source: any, content?: any) => {
  activeDialogComponent.value = source;
  activeDialogInfo.value = content;
};
provide('notifyVisualizedScreen', notifyVisualizedScreen);
provide('notifyVisualizedScreenSubmit', activeDialogisSubmit);

// endregion

// region 地图操作及跟随地图移动弹窗相关
const bdMapCenter = { lng: 111.388205, lat: 22.248484 };
const bdMap = ref<any>(null);
// 地图弹窗
const mapDialogInfo = ref({}); // 地图弹窗需要展示的信息
let activeMapDialogComponent = ref('');
const mapDialogStyle = ref<any>({});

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
      mapBaiduMethods.recenterMap(bdMapCenter.lng, bdMapCenter.lat, 11);
      break
  }
}

const handleMapInteraction = (options: InteractionOptions) => {
  // console.log('home/index', 'handleMapInteraction', options)
  const { operationType, key, data, source, dialogWidth, handleEvent,isShowMapMode } = options;
  if (!operationType) return;
  switch (operationType) {
    case 'SECONDARYPAGE':
      showMapMode.value=isShowMapMode;
      detailInfo.value=data
      break
    case MapOperationTypeEnum.ADD_DIALOG:
      hideBDMapDialog();
      showBDMapDialog({ data, source, dialogWidth });
      break;
    case MapOperationTypeEnum.REMOVE_DIALOG:
      hideBDMapDialog();
      mapBaiduMethods.removeMarkers(key);
      break;
    case MapOperationTypeEnum.ADD_POLYLINES:
      mapBaiduMethods.addPolyline(data, key, MapTypeEnum.LINE, options.lineColor);
      break;
    case MapOperationTypeEnum.REMOVE_POLYLINES:
      mapBaiduMethods.removePolyline(key);
      break;
    case MapOperationTypeEnum.ADD_MARKERS:
      mapBaiduMethods?.addMarkers(data, key, handleEvent||undefined);
      break;
    case MapOperationTypeEnum.REMOVE_MARKERS:
      mapBaiduMethods.removeMarkers(key);
      // mapBaiduMethods.recenterMap(bdMapCenter.lng, bdMapCenter.lat, 11);
      break;
    case MapOperationTypeEnum.ADD_WAVES:
      mapBaiduMethods.addWaves([data]);
      break;
    case MapOperationTypeEnum.REMOVE_WAVES:
      mapBaiduMethods.removeWaves([data]);
      break;
    case MapOperationTypeEnum.ADD_CIRCLES:
      // mapBaiduMethods.addCircles(iconData.value);
      break;
    case MapOperationTypeEnum.REMOVE_CIRCLES:
      // mapBaiduMethods.removeCircles(iconData.value);
      break;
    case MapOperationTypeEnum.ADD_WAVE_AND_CIRCLE:
      mapBaiduMethods.addMarkerAndWave(data, key, handleEvent);
      mapBaiduMethods.addCircles([data], key);
      mapBaiduMethods.recenterMap(data.mapPosition.split(',')[0], data.mapPosition.split(',')[1], 15);
      break;
    case MapOperationTypeEnum.REMOVE_WAVE_AND_CIRCLE:
      mapBaiduMethods.removeMarkers(key);
      mapBaiduMethods.removeCircles(key);
      break;
    case MapOperationTypeEnum.ADD_AIM:
      mapBaiduMethods.removeMarkers(key);
      data.iconSrc = aim;
      setTimeout(() => {
        mapBaiduMethods.addMarkers([data], key, handleEvent||undefined, 50,55);
      },300)
      break;
    case MapOperationTypeEnum.REMOVE_AIM:
      mapBaiduMethods.removeMarkers(key);
      break;
    case MapOperationTypeEnum.ADD_LINE_LAYER:// 添加线层
      // mapBaiduMethods.addLineLayer(data,key,options.lineStyle); // 传入线段数据
      if(key){
        // 不用绘制渐变线路start
        // mapBaiduMethods.addLineLayer(data,key,options); // 传入线段数据
        // 不用绘制渐变线路end
        // 绘制渐变线路start
        let obj=JSON.parse(JSON.stringify(options))
        obj.lineStyle.gradientColors=['#ff0000', '#ffff00', '#00ff00']
        mapBaiduMethods.addLineLayer(data,key,obj); // 传入线段数据
        // mapBaiduMethods.addLineLayer(convertToTestData(data),key,obj); // 传入线段数据
        // mapBaiduMethods.addLineLayer(data,key,{
        //   lineStyle: {
        //     gradientColors: ['#ff0000', '#ffff00', '#00ff00'] // 红->黄->绿
        //   }
        // }); // 传入线段数据
        // 绘制渐变线路end
      }
      break;
    case MapOperationTypeEnum.REMOVE_LINE_LAYER:// 移除线层
      // mapBaiduMethods.removeLineLayer(key);
      mapBaiduMethods?.removeLineLayer(key,options.addLineType?true:false);
      break;
    case MapOperationTypeEnum.REMOVE_ALLLINE_LAYERS:// 移除s所有线层
      mapBaiduMethods.removeAllLineLayers();
      break;
    case MapOperationTypeEnum.ADD_LINE_LAYER_GRADIENT://添加渐变线段
      mapBaiduMethods.addLineLayerGradient(data,key,options)
      break;
    case MapOperationTypeEnum.ADD_LINE_LAYER_MAPVGL://添加渐变线段
      mapBaiduMethods.addLineLayerMapvgl(data,key,options)
      break;
    case MapOperationTypeEnum.FLY_TO://视角切换
      mapBaiduMethods.flyTo(data)
      break;
    case MapOperationTypeEnum.RECENTER_MAP://视角切换
      mapBaiduMethods.recenterMap(data.lng, data.lat, data.zoomLevel)
      break;
  }
}
// 处理数据格式 绘制渐变线路用到
// const convertToTestData = (inputData:any) => {
//   // 统一渐变颜色为红->黄->绿
//   const unifiedColorArray = ['#ff0000', '#ffff00', '#00ff00'];

//   // 过滤无效要素并转换格式
//   const features = inputData.features
//     .filter(feature =>
//       feature.type === 'Feature' &&
//       feature.geometry?.type === 'LineString' &&
//       Array.isArray(feature.geometry.coordinates) &&
//       feature.geometry.coordinates.length >= 2
//     )
//     .map(feature => ({
//       type: 'Feature',
//       geometry: {
//         type: 'LineString',
//         coordinates: feature.geometry.coordinates // 直接使用原坐标数据
//       },
//       properties: {
//         colorArray: unifiedColorArray // 强制覆盖为统一渐变色
//       }
//     }));

//   // 构建符合testData格式的FeatureCollection
//   return {
//     type: 'FeatureCollection',
//     features: features.length > 0 ? features : [] // 若无效数据则返回空数组
//   };
// };
const getMapDialogStyle = (options: DialogLocationOptions) => {
  const { lng, lat, width } = options;
  const tempWidth = width || 500
  const offsetY = 40; // 偏移量，可根据需要调整，以确保信息框显示在标记旁边
  const point = new BMapGL.Point(lng, lat);
  const pixel = mapBaiduMethods.map.value.pointToPixel(point);
  const baMapClientHeight = mapBaiduMethods.map.value.getSize().height;

  return {
    position: 'absolute',
    left: `${pixel.x - tempWidth / 2}px`, // 信息窗的宽度/2, 居中显示
    top: `${pixel.y + offsetY}px`,
    border: '1px solid #ccc',
    padding: '0px',
    boxShadow: '0 2px 12px 0 rgba(0, 0, 0, 0.1)',
    zIndex: 1001
  };
};

const updateMapDialogStyle = (options: DialogLocationOptions) => {
  mapDialogStyle.value = getMapDialogStyle(options);
};

// 打开地图弹窗
const showBDMapDialog = (options: any) => {
  const { data, source, dialogWidth } = options; // key的数据用于后面使用
// 处理可能为字符串类型的经纬度，转换为数字并验证
let lat = typeof data?.lat === 'string' ? Number(data.lat) : data?.lat;
let lng = typeof data?.lng === 'string' ? Number(data.lng) : data?.lng;

// 验证经纬度是否为有效的数字
if (isNaN(lat) || isNaN(lng)) {
  ElMessage.error('请检查经纬度数据是否有效')
  return;
}

// 坐标转换
const [bdLng, bdLat] = wgs84tobd09(lng, lat);
lat = bdLat;
lng = bdLng;
// 确保所有必要参数都存在且有效
if (!data || !lat || !lng || !source || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
  ElMessage.error('请检查经纬度数据是否有效')
  return;
}

activeMapDialogComponent.value = source; // 弹窗组件
mapDialogInfo.value = data; // 传递到弹窗的信息
const width = dialogWidth || 200;
const locationOptions = { lat, lng, width };
mapBaiduMethods.recenterMap(lng, lat);
mapBaiduMethods.addCenterChangedEvent(updateMapDialogStyle, lng, lat, width); // 负责弹窗位置更新
updateMapDialogStyle(locationOptions);
  // const { data, source, dialogWidth } = options; // key的数据用于后面使用
  // let { lat, lng } = data as { lat: number; lng: number };
  // const [bdLng, bdLat] = wgs84tobd09(lng, lat);
  // lat = bdLat;
  // lng = bdLng;
  // console.log(data, lat, lng, source,'信息展示');
  // if (!data || !lat || !lng || !source) return;
  // activeMapDialogComponent.value = source; // 弹窗组件
  // mapDialogInfo.value = data; // 传递到弹窗的信息
  // const width = dialogWidth || 200;
  // const locationOptions = { lat, lng, width };
  // mapBaiduMethods.recenterMap(lng, lat);
  // mapBaiduMethods.addCenterChangedEvent(updateMapDialogStyle, lng, lat, width); // 负责弹窗位置更新
  // updateMapDialogStyle(locationOptions);
};

// 关闭地图弹窗
const hideBDMapDialog = () => {
  activeMapDialogComponent.value = '';
  mapDialogStyle.value = {};
  mapDialogInfo.value = {};
};

provide('notifyBDMap', notifyBDMap);
// endregion

// region地图悬停信息相关
const mapHoverStyle = ref<any>({});
let mapHoverVisible = ref(false);
let mapHoverInfo = ref<any>({});
const notifyHoverBDMap = (options: HoverInteractionOptions) => {
  const { visible, info, style } = options;
  if (visible) {
    mapHoverInfo.value = info;
    const { width } = style;
    const { lat, lng } = info;
    const locationOptions = { lat, lng, width };
    lat &&
      lng &&
      width &&
      (mapHoverStyle.value = getMapDialogStyle(locationOptions));
  }
  mapHoverVisible.value = visible;
};
provide('notifyHoverBDMap', notifyHoverBDMap);
// endregion

// region几种特殊弹窗：实时事件中的图片视频、预案处置；运营人员和运营车辆的查看日历
const imageVideoVisible = ref(false);
const imageVideoInfo = ref<any>({});
const planHandlingVisible = ref(false);
const planHandlingInfo = ref<any>({});
const VehicleCalendarDlingVisible = ref(false);
const VehicleCalendarDlingInfo = ref<any>({});
const StaffCalendarDlingVisible = ref(false);
const StaffCalendarDlingInfo = ref<any>({});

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
      VehicleCalendarDlingVisible.value = false;
      StaffCalendarDlingVisible.value = false;
      break;
    case 'VehicleCalendarLook':
      VehicleCalendarDlingVisible.value = true;
      VehicleCalendarDlingInfo.value = info;
      break;
    case 'StaffCalendarLook':
      StaffCalendarDlingVisible.value = true;
      StaffCalendarDlingInfo.value = info;
      break;
  }
};
provide('notifyVisualizedScreenSP', notifyVisualizedScreenSP);
// endregion

// todo临时测试数据
const iconData = ref([
  {
    lng: 111.677114,
    lat: 22.285251,
    iconSrc: markerImg,
    color: 'red'
  }
]);
// 地图弹窗关闭数据
const mapDialogCloseData = ref({});
const mapDialogCloseCallback = (callbackData: any) => {
  if(callbackData.trajectory){//车辆运行模块弹窗中追踪按钮
    showMapMode.value=false;
    detailInfo.value=callbackData.detailInfo
    return
  }
  activeMapDialogComponent.value = '';
  mapDialogStyle.value = {};
  mapDialogInfo.value = {};
  mapDialogCloseData.value = { ...callbackData };
  console.log('地图弹窗关闭');
};
provide('mapDialogCloseData', mapDialogCloseData);
// 普通弹窗关闭事件
const ordinaryDialogCloseData = ref({});
const ordinaryDialogCloseCallback=(callbackData: any) => {
  activeDialogisSubmit.value = false
  activeDialogComponent.value = '';
  ordinaryDialogCloseData.value={ ...callbackData };
};
provide('ordinaryDialogCloseData',ordinaryDialogCloseData);

// 绘制整体项目线路
const addProjectLineLayer = async () => {
  handleMapInteraction(handleBDLineData(await getProjectMileagePath(app.projectId), '整个阳信高速线路绘制'))
}

// 关闭第二个地图弹框
const handleCloseDialogTwo = (info:any)=>{
  activeDialogTwoComponents.value = ''
  activeDialogInfoTwo.value = ''
}
// 打开清空第二个地图弹框
const mapDialogTwo = (obj:any)=>{
  const {source,data} = obj
  activeDialogTwoComponents.value = source
  activeDialogInfoTwo.value = data
}
provide('mapDialogTwo',mapDialogTwo);

onMounted(() => {
  console.log('组件加载了')
  // 初始化时先清空左右两侧图层数据
  if (leftLayers.length > 0 || rightLayers.length > 0) {
    visualScreen.clearLayers();
  }
  // 然后添加实时事件和实时报警到左右两侧面板
  visualScreen.addLayersByPosition([LayerEnum.OPERATION_EVENT], 'left');
  visualScreen.addLayersByPosition([LayerEnum.OPERATION_ALARM], 'right'); // 为了演示先设置为未来预警
  // 绘制整个阳信高速线路
  addProjectLineLayer()
});
// 在组件卸载前执行清理
onBeforeUnmount(() => {
  console.log('组件卸载了')
  if (leftLayers.length > 0 || rightLayers.length > 0) {
    visualScreen.clearLayers();
  }
  // 清除绘制的线路
  mapBaiduMethods.removeLineLayer("整个阳信高速线路绘制");
});
// 重点区域三个撒点鼠标悬浮显示提示框start
// 当前悬停窗的 Id
let markerHoverId: any = null;
const handleMarkerEvent = async (
  item: any,
  eventType: 'click' | 'mouseover' | 'mouseout'
) => {
  switch (eventType) {
    case 'mouseover':
      handleShowTip(item);
      markerHoverId = item.id;
      // console.log('鼠标移入标记：', item);
      break;
    case 'mouseout':
      if (markerHoverId) {
        // console.log('鼠标移出标记00000');
        handleHideTip();
      }
      markerHoverId = null;
      // console.log('鼠标移出标记：', item);
      break;
  }
}
// 显示悬停提示框
const handleShowTip = async (row: any) => {
  notifyHoverBDMap({
    visible: true,
    info:{
      lat:row.lat,
      lng:row.lng,
      name:row.name
    },
    style:{
      width: 200
    }
  });
};
const handleHideTip = () => {
  notifyHoverBDMap({
    visible: false,
  });
};
// 重点区域三个撒点鼠标悬浮显示提示框end
</script>

<style scoped lang="scss">
.common-layout {
  width: 100%;
  height: calc(100vh - 50px);
  #bdMap {
    width: 100%;
    height: 100%;
    overflow: hidden;
    margin: 0 auto;
    padding: 0;
    z-index: 0;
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
  .lookImgBox {
    :deep .el-dialog {
      width: 600px !important;
      overflow-x: auto;
      top: -150px !important;
      left: -420px !important;
    }
    .my-header {
      display: flex !important;
      justify-content: space-between !important;
      align-items: center !important;
      color: #fff !important;
      width: 100%;
      background: #4f7aff;
    }
    :deep .el-dialog__header {
      background: #4f7aff;
      padding: 10px !important;
      display: flex !important;
      justify-content: space-between !important;
      align-items: center !important;
      color: #fff !important;
    }
    :deep .el-dialog .el-dialog__header .my-header i {
      color: #fff !important;
    }
  }
}
// 添加过渡动画样式
.v-enter-active,
.v-leave-active {
  transition: opacity 0.3s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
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
.map-layer-custom {
  transition: transform 0.3s ease-in-out;
  &.collapsed {
    transform: translateX(calc(100% - 20px));
  }
}
// 跟随地图弹窗样式
.my-header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  .dialog-title {
    font-size: 16px;
    margin-left: 8px;
  }

  // gap: 16px;
  .my-header-content {
    width: 400px;
    display: flex;
    height: 40px;
    display: flex;
    align-content: center;
  }
  .my-header-content-title {
    margin-left: 10px;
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
    padding: 3px 10px;
    background: #4f7aff;
    color: #ffffff;
    // width: 100px;
  }
}
.dialog-footer {
  align-content: center;
  margin-top: 20px;
  width: 100%;
  display: flex;
  justify-content: center;
}



</style>
<style lang='scss'>
.dot {
  display: block;
  width: 22px;
  height: 22px;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  top: 0;
  z-index: 50;
}
.dot > .before {
  width: 100%;
  height: 30px;
  border-radius: 50%;
  position: absolute;
  top: 0px;
  left: 0px;
}
.dot > .before::after {
  content: '';
  display: block;
  width: 100%;
  height: 30px;
  border-radius: 50%;
  opacity: 0.7;
  animation: scale 1.5s infinite cubic-bezier(0, 0, 0.49, 1.02);
}
.dot > .after {
  width: 100%;
  height: 30px;
  opacity: 0.4;
  border-radius: 50%;
  position: absolute;
  top: 0px;
  left: 0px;
  animation: scales 1.5s infinite cubic-bezier(0, 0, 0.49, 1.02);
}
.dot:hover {
  z-index: 100;
}
.dot > div {
  z-index: 3;
  top: 0;
  left: 0;
}
.orange > .before::after {
  background-color: orange;
}
.orange > .after {
  background-color: orange;
}
.red > .before::after {
  background-color: red;
}
.red > .after {
  background-color: red;
}
.gray > .before::after {
  background-color: gray;
}
.gray > .after {
  background-color: gray;
}
@keyframes scale {
  0% {
    transform: scale(0.75);
  }
  50%,
  75% {
    transform: scale(1.5);
  }
  78%,
  100% {
    opacity: 0;
  }
}
@keyframes scales {
  0% {
    transform: scale(1);
  }
  50%,
  75% {
    transform: scale(2);
  }
  78%,
  100% {
    opacity: 0;
  }
}
.page {
  width: 100vw;
  height: 100vh;
  position: relative;
}
.page .box1 {
  position: absolute;
  left: 0;
  top: 0;
  background-color: skyblue;
  z-index: 999;
  padding: 10px;
}
</style>
