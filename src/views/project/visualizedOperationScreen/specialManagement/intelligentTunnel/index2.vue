<template>
  <div class="app-container">
    <NavPanel class="nav-buttons-center" :isScreenHome="false"/>
    <MyCard title="" class="">
      <HeadTopPage title="智慧隧道" :topData="projectTopData" />
      <div class="checkBox">
        <CanvasPage ref='refCanvasPage' :mileage-interval-list="mileageIntervalList"></CanvasPage>
      </div>
    </MyCard>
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
              <ContentPanel  :activeLayer="leftActiveLayer" :activeDialogDetailInfo='activeDialogDetailInfo'></ContentPanel>
            </slot>
          </TransitionPanel>
        </el-aside>
        <el-main>
          <div class="main-content">
            <BDMap ref="bdMap" :center="bdMapCenter"></BDMap>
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
        <TitleHeaderText title="交通事件" />
        <div v-infinite-scroll="trafficload" class="list-content infinite-list">
          <div v-for="item in listData" :key="item.id" class="list-item" style="display: flex;justify-content: space-between;" @click="handleDetail(item)">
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
        <TitleHeaderText title="报警事件" />
        <div v-infinite-scroll="load" class="list-content infinite-list">
          <div v-for="item in alarmListData" :key="item.id" class="list-item" @click="policeDetail(item)">
            <div class="list-item-title">
              <img
                src="@/assets/images/project/visualizedOperationScreen/two-cars-collide.png"
                alt=""
              />
              <span class="list-item-title-text">{{item.deviceName}}</span>
              <!-- <div class="list-item-time">{{ item.time }}</div> -->
            </div>
            <div class="list-item-content">
              <span class="list-item-content-item-text">所在位置：</span>
              <span class="list-item-content-item-value">{{ item.structureName }} <span v-if="item.direction">{{dictTypeChange(directionArray,item.direction)}}</span> {{item.mileage}}</span>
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
</template>

<script lang="ts">
declare const BMapGL: any;
</script>

<script setup lang="ts">
import NavPanel from "@/views/project/visualizedOperationScreen/home/navPanel.vue";
import CanvasPage from "@/views/project/visualizedOperationScreen/components/canvasPanel/index.vue";
import HeadTopPage
  from "@/views/project/visualizedOperationScreen/specialManagement/nanxingHub/components/HeadTopPage.vue";
import {getCurrentInstance, reactive, ref} from "vue";
import startEndmileageIntervalList
  from "@/views/project/visualizedOperationScreen/components/canvasPanel/mileageIntervalList.json";
import TransitionPanel from "@/views/project/visualizedOperationScreen/home/TransitionPanel.vue";
import HamburgerButton from "@/views/project/visualizedOperationScreen/home/HamburgerButton/index.vue";
import ContentPanel from "@/views/project/visualizedOperationScreen/home/contentPanel.vue";
import BDMap from "@/views/project/visualizedOperationScreen/components/BDMap.vue";
import HoverTabs from "@/views/project/visualizedOperationScreen/home/hoverTabs.vue";
import useStore from "@/store";
import {LayerEnum, MapOperationTypeEnum} from "@/views/project/visualizedOperationScreen/components/layerEnum";
import {DialogInteractionOptions, DialogLocationOptions, InteractionOptions} from "@/types/api/map/baidu";
import {Layer} from "@/types";
import {formatEmergencyStartTime, formatTimeWithDiff} from "@/utils/date";
import {dictTypeChange} from "@/utils/filter";
import TitleHeaderText
  from "@/views/project/visualizedOperationScreen/specialManagement/slopeSafety/components/TitleHeaderText.vue";
import {ElMessage} from "element-plus";
const { proxy }: any = getCurrentInstance();
const { app } = useStore();

const projectTopData = ref([
  {
    image: 'src/assets/img/police/jam.png',
    title: '异常路段',
    info: '0',
    info2: '个',
    info3: 'd'
  },
  {
    image: 'src/assets/img/police/jam.png',
    title: '正常路段',
    info: '0',
    info2: '个',
    info3: 'desfrc'
  },
  {
    image: 'src/assets/img/police/jam.png',
    title: '报警总数',
    info: '0',
    info2: '起',
    info3: 'dfrfresc'
  },
  {
    image: 'src/assets/img/police/jam.png',
    title: '事件总数',
    info: '0',
    info2: '起',
    info3: 'dfrfresc'
  }
]);
const mileageIntervalList = ref<any[]>(startEndmileageIntervalList.list);
const structureList = ref([]);//子空间列表
const situationList=ref([])//路段态势列表
const structureOptions=ref([])//监测断面列表
const psnList=ref([])//监测设备列表
const trafficTotalPage = ref(1);//总页数
const totalPage = ref(1);//总页数
const directionArray = app.dictMap['space_direction']
const statusArray = app.dictMap['emergency_status']

// region
const alarmListData = ref([])//报警事件列表
const listData = ref([])//事件报警列表
const twoCarsCollideDetailVisible = ref(false);
const getTrafficIncidentList = async(page: number = 1) => {
  let obj={
    params:{
      projectId:app.projectId,
      // tunnelStructureIds:[13650],
    },
    currPage:page,
    pageSize:10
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
    //  listData.value = res.result?.map(item => ({
    trafficTotalPage.value = res.result?.totalPage;
  }else{
    ElMessage.error(res.message);
  }
}
const getAlarmIncidentList = async(page: number = 1) => {
  let obj={
    params:{
      projectId:app.projectId,
      structureIdList:[129,130],
      dealStatus: "unprocessed",
      // sourceType:''
    },
    currPage:page,
    pageSize:10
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
    totalPage.value = res.result?.totalPage;
  }else{
    ElMessage.error(res.message);
  }
}
const trafficCurrentPage = ref(1);//当前页数
const trafficload = () => {
  if(trafficCurrentPage.value < trafficTotalPage.value){
    trafficCurrentPage.value += 1;
    getTrafficIncidentList(trafficCurrentPage.value);
  }
};
const handleDetail = (item: any) => {
  console.log(item, 'item');
  twoCarsCollideDetailVisible.value = true;
  handleEvent(item)
};
const state = reactive({
  drawerVisible: false,
  info: {},
  channelId: 1,
  type: 'handle', // look: 查看, handle: 处置
})
const policeDetail = (row) => {
  // channelId.value = row.id;
  state.info={
    alertType:'debris',
    vehiclePlate:'沪A12345',
    vehicleType:'车辆类型',
    deviceName:'设备',
    structureName:'位置',
    structureStartMileage:'K95+994',
    structureEndMileage:'K96+680',
    startDate:'2024-12-20 18:22:04.000',
    endDate:'2024-12-23 16:31:56.580K96+680',
    imageUrl:'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    videoUrl:'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.mp4',
  }
  state.drawerVisible = true;
};

// endregion


// region 导航面板相关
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

// endregion

// region 地图操作及跟随地图移动弹窗相关
const bdMapCenter = { lng: 111.388205, lat: 22.248484 };
const bdMap = ref<any>(null);
// 地图弹窗
const mapDialogInfo = ref({});// 地图弹窗需要展示的信息
let activeMapDialogComponent = ref('');
const mapDialogStyle = ref<any>({});

const getMapDialogStyle = (options:DialogLocationOptions) => {
  const { lng, lat,width = 500 } = options;
  const offsetY = 30; // 偏移量，可根据需要调整，以确保信息框显示在标记旁边
  const point = new BMapGL.Point(lng, lat);
  const pixel = bdMap.value.getMap().pointToPixel(point);
  const baMapClientHeight = bdMap.value.getMap().getSize().height;

  return {
    position: 'absolute',
    left: `${pixel.x - (width/2)}px`, // 信息窗的宽度/2, 居中显示
    bottom: `${baMapClientHeight- pixel.y + offsetY}px`,
    border: '1px solid #ccc',
    padding: '0px',
    boxShadow: '0 2px 12px 0 rgba(0, 0, 0, 0.1)',
    zIndex: 1001
  }
};

const updateMapDialogStyle = (options: DialogLocationOptions) => {
  mapDialogStyle.value = getMapDialogStyle(options);
};

// 打开地图弹窗
const showBDMapDialog = (options: DialogInteractionOptions) => {
  const {data,source,dialogWidth } = options; // key的数据用于后面使用
  const {lat, lng} = data as { lat: number; lng: number };
  if(!data || !lat || !lng || !source) return
  activeMapDialogComponent.value = source; // 弹窗组件
  mapDialogInfo.value = data; // 传递到弹窗的信息
  const width = 200
  const locationOptions = {lat, lng, width}

  bdMap.value.addCenterChangedEvent(updateMapDialogStyle, lng, lat); // 负责弹窗位置更新
  updateMapDialogStyle(locationOptions)

  bdMap.value.recenterMap(lng, lat);
};

// 关闭地图弹窗
const hideBDMapDialog = () => {
  activeMapDialogComponent.value = '';
  mapDialogStyle.value ={};
  mapDialogInfo.value = {};
};

// 操作地图相关的逻辑（列表撒点，详情展示）
const notifyBDMap = (options: InteractionOptions): void => {
  const {operationType,key,data,source,dialogWidth,handleEvent} = options;
  if (!operationType || !data) return;
  switch (operationType) {
    case MapOperationTypeEnum.ADD_DIALOG:
      hideBDMapDialog();
      showBDMapDialog({data,source,dialogWidth});
      break;
    case MapOperationTypeEnum.REMOVE_DIALOG:
      hideBDMapDialog();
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
      bdMap.value.removeMarkers(key);
      break;
    case MapOperationTypeEnum.ADD_WAVES:
      // bdMap.value.addWaves(iconData.value);
      break;
    case MapOperationTypeEnum.REMOVE_WAVES:
      // bdMap.value.removeWaves(iconData.value);
      break;
    case MapOperationTypeEnum.ADD_CIRCLES:
      // bdMap.value.addCircles(iconData.value);
      break;
    case MapOperationTypeEnum.REMOVE_CIRCLES:
      // bdMap.value.removeCircles(iconData.value);
      break;
    case MapOperationTypeEnum.ADD_WAVE_AND_CIRCLE:
      // bdMap.value.addWaves(iconData.value);
      // bdMap.value.addCircles(iconData.value);
      // bdMap.value.recenterMap(iconData.value);
      break;
    case MapOperationTypeEnum.REMOVE_WAVE_AND_CIRCLE:
      // bdMap.value.removeWaves(iconData.value);
      // bdMap.value.removeCircles(iconData.value);
      break;
  }
};
provide('notifyBDMap', notifyBDMap);
// endregion

const handleEvent = (item: any) => {
  visualScreen.setLayerInteractionData(item)

  const layer: Layer|undefined = visualScreen.findLayer(LayerEnum.OPERATION_EVENT)
  if(layer && layer.children) {
    visualScreen.resetDynamicLayers()
    visualScreen.addLayersByPosition(layer.children.slice(0,1), 'left')
    visualScreen.addLayersByPosition(layer.children.slice(1), 'right')
  }
}


onMounted(() => {
  // 初始化时先清空左右两侧图层数据
  if (leftLayers.length > 0 || rightLayers.length > 0) {
    visualScreen.clearLayers();
  }
  getTrafficIncidentList(1)//交通事件列表
  getAlarmIncidentList(1)//报警事件列表
})
onUnmounted(() => {
})
</script>

<style scoped lang="scss">
.app-container {
  position: relative;
  margin-top: 10px !important;
  height: 92vh;

  .nav-buttons-center {
    position: absolute;
    right: 20px;
  }

  :deep(.mxCard) {
    height: 370px !important;
  }

  .map-center{
    width: 100%;
    height: 836px;
  }
  .rightBox{
    display: flex;
    flex-direction: column;
    align-items: center;
    position: absolute;
    right: 20px;
    top: 380px;
  }
  .bdmapBox{
    width: calc(100% - 444px);
    height: calc(100%);
  }
  .eventBox{
    margin-top: 20px;
  }
  .policeBox{
    background: #fff;
    padding: 15px 0;
    width: 444px;
    height: 48%;
    // overflow-y: auto;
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
        }
        .list-item-content-item-value{
          color: #262626;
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
    height: calc(100vh - 785px);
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
}
</style>
