<template>
  <div>
    <!-- <div class="titleBox">
      {{
        detailInfo.curSourceType == 'now'
          ? '在途车轨迹追踪场景'
          : '历史轨迹场景'
      }}
    </div> -->
  
    <div class="map-container">
      <el-button type="primary" class="backBtn" @click="backBtn"
        >返回</el-button
      >
      <!-- 百度地图容器 -->
      <!-- <div id="baidu-map" class="map-content"></div> -->
      <div id="baidu-map" class="map-content"></div>
      <!-- 右侧空白区域 -->
      <div class="hoverMenu">
        {{ detailInfo.curSourceType == 'now' ? '轨迹追踪' : '历史轨迹' }}
      </div>
      <div class="sidebar">
        <div class="monitor-meteorology">
          <div class="monitor-meteorology-content">
            <el-tabs v-model="activeMenuName" class="demo-tabs">
              <el-tab-pane
                :label="
                  detailInfo.curSourceType == 'now' ? '轨迹追踪' : '历史轨迹'
                "
                name="first"
              >
                <div class="vehicle-info-card">
                  <div class="top-buttons">
                    <div style="display: flex; align-items: center">
                      <span class="titlePlane">{{detailInfo.plateNo}} </span>
                      <div
                        class="alarm-status"
                        :class="{
                          'alarm-Alert': detailInfo.alertCount,
                        }"
                      >
                        {{!detailInfo.alertCount?'正常':'报警'}}
                      </div>
                    </div>
                    <div>
                      <el-button class="handleBtn" @click="btnDetail(detailInfo,'history')">轨迹详情</el-button>
                      <el-button class="handleBtn" @click="btnDetail(detailInfo,'video')">视频追踪</el-button>
                    </div>
                  </div>
                  <div class='infoDetailBox'>
                    <div class="info-items-container">
                  <div class="info-item">
                    <div class="label">车辆标签：</div>
                    <!-- <div v-for="(item, index) in detailInfo.vehLabel?.split(',')" :key="index" class="tagvehicle">{{item}}</div> -->
                    <div v-for="(item, index) in detailInfo.vehLabel?.split(',')" :key="index" class="tagvehicle">{{typeFilterChange(app.dictMap['traffic_car_tag'],item)}}</div>
                  </div>
                  <div class="info-item">
                    <div class="label">驶入入口：</div>
                    <span>{{detailInfo.startStructureName}}</span>
                  </div>
                  <div class="info-item">
                    <div class="label">最新位置：</div>
                    <span>{{detailInfo.endStructureName}}</span>
                  </div>
                  <div class="info-item">
                    <div class="label">速度：</div>
                    <span>{{detailInfo.currentSpeed}}Km/h</span>
                  </div>
                  <div class="info-item">
                    <div class="label">历史违规统计：</div>
                    <span>{{alertTypeString}}</span>
                  </div>
                  </div>
                  </div>
                  <div class="echartBox">
                    <div class="echartTitle">驾驶行为趋势</div>
                      <TabsEcharts
                        :tabsList="tabsList"
                        :activeName="activeName"
                        :chartData="chartData"
                        width="400px"
                        echartId="echartId"
                        @tabsEchartsChange="tabsEchartsChange"
                      />
                  </div>
                  <div class="echartBox">
                    <div class="echartTitle">本次驾驶报警</div>
                      <!-- v-infinite-scroll="load"  -->
                    <div 
                      class="infinite-scroll-box"
                      style="overflow-y: auto; height: 275px;" 
                    >
                      <!-- 表格展示区域 -->
                      <table class="alarm-table">
                       <colgroup>
          <col style="width: 80px;">
          <col style="width: 120px;">
          <col style="width: 140px;">
          <col style="width: 80px;">
          <!-- <col style="width: 80px;"> -->
        </colgroup>
        <thead>
          <tr>
            <th>报警类型</th>
            <th>所在位置</th>
            <th>报警开始时间</th>
            <th>处置状态</th>
            <!-- <th>操作</th> -->
          </tr>
        </thead>
                        <tbody v-if="alarmTableData.length > 0">
                          <tr 
                            v-for="(item, index) in alarmTableData" 
                            :key="index"
                          >
                            <td>{{ dictTypeChange(app.dictMap['vehicle_alert_type'],item.alertType) }}</td>
                            <td>{{ item.structureName }}({{ item?.startMileage||'--' }}~{{item?.endMileage||'--'}})</td>
                            <td>{{item.startDate?moment(item.startDate).format('YYYY-MM-DD HH:mm:ss'):'--'}}</td>
                            <td>
                              <el-tag 
                                :type="item.dealStatus === 'unprocessed' ? 'danger' : 'success'"
                              >
                                {{ dictTypeChange(app.dictMap['processing_state'],item.dealStatus) }}
                              </el-tag>
                            </td>
                            <!-- <td>
                              <el-icon style="cursor: pointer" @click="handleAlarm(item,'look')"><View /></el-icon>
                              <el-icon v-if="item.dealStatus === 'unprocessed'" style="margin-left:4px;cursor: pointer" @click="handleAlarm(item,'edit')"><edit /></el-icon>
                            </td> -->
                          </tr>
                        </tbody>
                        <tbody v-else>
                          <tr>
                            <td colspan="5" style="text-align: center; padding: 35px;">
                              <div style="display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;">
                              <img src="@/assets/img/transfer0.png" alt="" style="margin-bottom:5px">
                              暂无报警信息
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </el-tab-pane>
            </el-tabs>
          </div>
        </div>
      </div>
    </div>
   <!-- <div class="detailBox">
      <AlarmDetailDialog
      ref="alarmDetailDialog"
      :dialog-info="currentAlarmInfo"
      :dialog-style="{ width: '500px' }"
      @close="handleDialogClose"
    />
   </div> -->
    <!-- 悬停窗口 -->
    <!-- <MapHoverTip :visible="mapHoverVisible" :info="mapHoverInfo" :style="mapHoverStyle"></MapHoverTip> -->
    <MapHoverTip :visible="mapHoverVisible" :info="mapDialogInfo" :style="mapDialogStyle"></MapHoverTip>
    <HandleDrawer v-if='drawerVisible'
      v-model:drawerVisible="drawerVisible"
      :info="state.info"
      :type="state.type"
      :id="channelId"
      @refreshData="getAleramList"
      @closeDialog="closeDialog">
    </HandleDrawer>
     <TrajectoryDetail ref="TrajectoryDetailRef" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import TabsEcharts from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/TabsEcharts.vue';
import TrajectoryDetail from '@/views/project/visualizedOperationScreen/businessModules/monitorVehicle/components/trajectoryDetail.vue';
// import AlarmDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/handleDetail.vue';
import HandleDrawer from '@/views/project/visualizedOperationScreen/businessModules/monitorVehicle/components/HandleDrawer.vue';
// import MapHoverTip from '@/views/project/visualizedOperationScreen/components/MapHoverTip.vue';
import MapHoverTip from '@/views/project/visualizedOperationScreen/businessModules/monitorVehicle/components/MapHoverTip.vue';
import {
  DialogLocationOptions,
  HoverInteractionOptions,
  InteractionOptions
} from '@/types/api/map/baidu';
declare const BMapGL: any;
import { coordTransform } from '@/views/project/visualizedOperationScreen/hook/coordtransform';
const { wgs84tobd09 } = coordTransform();
import { get } from 'http';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
import { dictTypeChange,typeFilterChange } from '@/utils/filter.ts';
import useStore from '@/store';
const { app } = useStore();
import moment from 'moment';
const notifyVisualizedScreenWrap:any = inject('notifyVisualizedScreenWrap');


import { guardagainst,out,enter,trajectory} from '@/views/project/visualizedOperationScreen/components/iconConfig';
import { handleTrackData } from '@/views/project/visualizedOperationScreen/hook/mapDataHelper';
import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineDataImg';
import useBaiduMap from '@/views/project/visualizedOperationScreen/components/useBaiduMap'
const mapBaiduMethods = useBaiduMap('baidu-map',{
  // center: { lng: 111.388205, lat: 22.248484 },
  center: { lng: 110.600914, lat:22.623112 },
  autoInit:true
})
// region 地图操作及跟随地图移动弹窗相关
// const bdMapCenter = { lng: 111.388205, lat: 22.248484 };
// const bdMap = ref<any>(null);
// 地图弹窗
const mapDialogInfo = ref({}); // 地图弹窗需要展示的信息
// let activeMapDialogComponent = ref(''); // 当前激活的弹窗组件(跟随地图移动弹窗)
const mapDialogStyle = ref<any>({});//悬浮窗样式

const props = defineProps({
  detailInfo: {
    type: Object,
    required: false, // 设为可选，根据实际需求调整
    default: () => ({
      curSourceType: 'now'
    })
  },
  showMapMode:{
    type: Boolean,
    required: false, // 设为可选，根据实际需求调整
    default: true
  }
});
const activeName = ref('速度');
const chartData = ref([]);
const tabsList = ref(<Array<any>>[]);
// const tabsList = ref([
  // {
  //   name: '速度',
  //   id: 'speed'
  // },
  // {
  //   name: '压线',
  //   id: 'pressureLine'
  // },
  // {
  //   name: '急加速',
  //   id: 'rapidAcceleration'
  // },
  // {
  //   name: '急减速',
  //   id: 'rapidDeceleration'
  // },
  // {
  //   name: '急转弯',
  //   id: 'sharpTurn'
  // },
  // {
  //   name: '超速',
  //   id: 'overspeed'
  // },
  // {
  //   name: '急变道',
  //   id: 'sharpChangeLane'
  // }
// ]);

// 定义触发的事件
const emits = defineEmits(['back']);
const activeMenuName = ref('first');
// const mapContainer = ref<HTMLElement | null>(null);
// let map: BMap.Map | null = null;
const backBtn = () => {
  emits('back');
};
const alertTypeString = ref('');
const alarmTableData = ref([]); // 本次驾驶报警列表数据
const currentPage = ref(1); 
const pageSize = ref(10); 
const hasMore = ref(true); // 是否还有更多数据
onMounted(() => {
  let tabArr=app.dictMap['vehicle_alert_type']||[]
  tabsList.value=[{
    name: '速度',
    id: 'speed'
  }]
  tabArr.forEach(item => {
    tabsList.value.push({
      name: item.name,
      id: item.code
    })
  })
  // chartData.value = generateChartData();
  // chartData.value = generateChartData();
  // // 确保百度地图API已加载
  // if (!window.BMap) {
  //   console.error('百度地图API未加载');
  //   return;
  // }

  // // 创建地图实例
  // map = new window.BMap.Map('baidu-map');

  // // 设置中心点坐标和地图级别
  // const point = new window.BMap.Point(111.388205, 22.248484); // 北京中心点
  // map.centerAndZoom(point, 12);

  // // 启用地图缩放和平移等常规操作
  // map.enableScrollWheelZoom(); // 启用滚轮缩放
  // map.enableDragging(); // 启用拖拽
  // map.enableDoubleClickZoom(); // 启用双击放大

  // 其他地图配置...
});

onUnmounted(() => {
  // 组件卸载时销毁地图实例
  // if (map) {
  //   map.clearOverlays(); // 清除地图上的覆盖物
  //   map = null;
  // }
});
// 生成随机数据的工具函数
const generateRandomData = () => {
  return Array.from({ length: 24 }, (_, index) => ({
    name: `${String(index).padStart(2, '0')}:00`,
    value: Math.floor(Math.random() * 100)
  }));
};
// 生成完整的图表数据
const generateChartData = () => {
  return [
    {
      name: '线段1',
      dataSource: generateRandomData(),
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
          yAxis: Math.floor(Math.random() * 100) // 随机生成标记线位置
        }
      ]
    },
    {
      name: '线段2',
      dataSource: generateRandomData()
    }
  ];
};
// 修改 tabsEchartsChange 函数

function tabsEchartsChange(val) {
  console.log('tabsEchartsChange', val);
  activeName.value = val;
    if(val=='速度'){
    getSpeedData(val)
  }else{
    getChartData(tabsList.value.find(item => item.name == val))
  }
  // // 根据不同的 tab 生成不同范围的数据
  // const rangeMap = {
  //   速度: [0, 120],
  //   压线: [0, 50],
  //   急加速: [0, 80],
  //   急减速: [0, 80],
  //   急转弯: [0, 60],
  //   超速: [20, 150],
  //   急变道: [0, 40]
  // };
  // const range = rangeMap[val] || [0, 100];
  // const generateRangedData = () => {
  //   return Array.from({ length: 24 }, (_, index) => ({
  //     name: `${String(index).padStart(2, '0')}:00`,
  //     value: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
  //   }));
  // };
  // chartData.value = [
  //   {
  //     name: `${val}`,
  //     dataSource: generateRangedData(),
  //     areaStyleArray: [
  //       ['rgba(38,168,255,1)', 'rgba(38,168,255,0)'],
  //       ['rgba(38,168,255,1)', 'rgba(38,168,255,0)']
  //     ],
  //     xAxisMarkLine: {
  //       index: '12:00',
  //       name: '事件发生'
  //     },
  //     lineStyleArray: [
  //       {
  //         type: 'solid',
  //         color: '#4f7aff'
  //       },
  //       {
  //         type: 'dashed',
  //         color: '#1890ff'
  //       }
  //     ],
  //     yAxisMarkLine: [
  //       {
  //         lineName: '事件发生',
  //         yAxis: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
  //       }
  //     ]
  //   },
  //   {
  //     name: `${val}2`,
  //     dataSource: generateRangedData()
  //   }
  // ];
}
const load = async () => {
  if (!hasMore.value) return;
  currentPage.value++;
  // 这里模拟请求接口获取下一页数据，实际替换成你的真实接口请求
  const mockNewData = [
    {
      alarmType: '超速',
      position: `上行K411+00-44+200 第${currentPage.value}页`,
      alarmTime: `2023-03-01 00:${(currentPage.value * 10).toString().padStart(2, '0')}:00`,
      dealStatus: currentPage.value % 2 === 0 ? '已处置' : '未处置'
    }
  ];
  if (mockNewData.length < pageSize.value) {
    hasMore.value = false;
  }
  // alarmTableData.value.push(...mockNewData);
};
const TrajectoryDetailRef = ref(null);
const alarmDetailDialog = ref<any>(null)
const currentAlarmInfo = ref<any>({});
const state = reactive({
  drawerVisible: false,
  info: {},
  type: 'look', // look: 查看, handle: 处置
  loading: false,
  channelId: null,
})
const {
  info,
  drawerVisible,
  loading,
  channelId,
  type
} = toRefs(state)
const handleAlarm = (item, type) => {
  if (type == 'look') {
    state.type = 'look';
    // currentAlarmInfo.value = item
    // alarmDetailDialog.value.open();
  }else if (type == 'edit') {
    state.type = 'handle';
  }
  state.info = item;
  state.drawerVisible = true;
  state.channelId = item.channelId;
};
const handleDialogClose = (data: any) => {
  if (data?.isRefresh) {
    // 如需刷新列表，在此处理
  }
};
const btnDetail = (item, type) => {
  if (type == 'history') {
    TrajectoryDetailRef.value.openDialog(item);
  }else if (type == 'video') {
    notifyVisualizedScreenWrap('RoadSectionMonitoring', item);
  }
};
watch(
  () => props.showMapMode,
  (newVal, oldVal) => {
    if (!newVal) {
      addProjectLineLayer()
      getAleramList();
      tabsEchartsChange('速度');
      // mapBaiduMethods.recenterMap(111.388205, 22.248484,11.4);
    }
  },
  // { immediate: true }
);
// 绘制轨迹  
const addProjectLineLayer = async () => {
  let obj={
    currPage: 1,
    pageSize:10000,
    params: {
      // startTime: 1711442232758,
      // endTime: 1761442232758,
      // sourceType: "V2X",
      uuid: props.detailInfo.uuid,     
      plateNo: props.detailInfo.plateNo,
    }
  }
  const api = await proxy.$api();
  const res = await api.api.trafficVehicleRes.vehicleTrackingRecordList.request(obj);
  if(res&&res.success){
    let logLatData = res.result.list||[]
    // const coordinateArray = logLatData.map(item => wgs84tobd09(item.longitude, item.latitude));
    // let tempData={ 
    //   type: 'FeatureCollection', 
    //   features: [{
    //     type: "Feature",
    //     // colorArray: ['#00ff00', '#ff0000'],
    //     // linearTexture:[[0, '#ff0000'], [0.5, '#ffd654'], [1, '#00ff00']],
    //     geometry:{
    //       type: "LineString",
    //       // coordinates: [[111.81843947802346, 22.279813574902292],[111.81842525272823, 22.279816328863085],[111.4273528709505, 22.123826586909676]]
    //       coordinates: coordinateArray
    //     },
    //     properties: {
    //       // name: '拥堵等级名称',
    //       // alertLevel:1,//目前根据该字段区分线段颜色
    //       // alertValue: 1,
    //       // style: {
    //       //   borderColor: 'blue'
    //       // } 
    //     }
    //   }]
    // };
    if(logLatData.length>0){
      mapBaiduMethods.removeAllMarkers();
      mapBaiduMethods.removeAllLineLayers();
      const newArray = logLatData.filter(item=>item.hasAlert).map(item => ({
        ...item, 
        iconSrc: guardagainst,
        lat: item.latitude,  
        lng: item.longitude,
        eventTypeList: ['click', 'mouseover', 'mouseout']
      }));
      mapBaiduMethods?.addMarkers(newArray, '轨迹报警点', handleMarkerEvent,34,30);
      const tempData = handleTrackData(logLatData);
      mapBaiduMethods.addLineLayerImg(tempData,'绘制车辆轨迹线路',{
        style: {
          strokeWeight: 10,
          strokeTextureUrl: 'https://mapopen-pub-jsapigl.bj.bcebos.com/svgmodel/Icon_road_green_arrow.png', // 线路上的图片
          strokeTextureWidth: 24,
          strokeTextureHeight: 48
        }
      }); 
      let StartData=[{...logLatData[0],lat:logLatData[0].latitude,lng:logLatData[0].longitude,iconSrc:enter,eventTypeList: ['click', 'mouseover', 'mouseout']}]
      mapBaiduMethods?.addMarkers(StartData, '轨迹入口点', handleMarkerEvent,34,30);
      if(props.detailInfo.curSourceType == 'history'&&logLatData.length>1){
       let EndData=[{...logLatData[logLatData.length-1],lat:logLatData[logLatData.length-1].latitude,lng:logLatData[logLatData.length-1].longitude, iconSrc:out,eventTypeList: ['click', 'mouseover', 'mouseout']}]
       mapBaiduMethods?.addMarkers(EndData, '轨迹出口点', handleMarkerEvent,34,30); 
      }
      if(logLatData.length>1){
        let newArray=logLatData.slice(1);
        if(props.detailInfo.curSourceType == 'history'){
          newArray = logLatData.slice(0, -1);
        }
        let markArray = newArray.filter(item=>!item.hasAlert).map(item => ({
          ...item, 
          iconSrc: trajectory,
          lat: item.latitude,  
          lng: item.longitude,
          eventTypeList: ['click', 'mouseover', 'mouseout']
        }));
        mapBaiduMethods?.addMarkers(markArray, '轨迹报点', handleMarkerEvent,34,30);
      }
      const [bdLng, bdLat] = wgs84tobd09(logLatData[0].longitude, logLatData[0].latitude);
      let latRe = bdLat;
      let lngRe = bdLng;
      mapBaiduMethods.recenterMap(lngRe,latRe );
    }
}
// 绘制整个阳信高速线路start
  // const api = await proxy.$api();
  // api.api.trafficStructureRest.getProjectMileagePath.request({projectId: 1}).then((res: any) => {
  //   // 处理数据
  //   if(res.success && res.result[0]) {
  //     let projectData = res.result[0]
  //     let roadObj=handleBDLineData([projectData], '绘制车辆轨迹线路')
  //     console.log(roadObj.data.features,'222222222');
  //     // mapBaiduMethods.addLineLayer(roadObj.data,roadObj.key,roadObj); // 传入线段数据
  //     // mapBaiduMethods.addLineLayerImg(roadObj.data,roadObj.key,{
  //     // style: {
  //     //   strokeWeight: 10,
  //     //   // 线路上的图片
  //     //   strokeTextureUrl: 'https://mapopen-pub-jsapigl.bj.bcebos.com/svgmodel/Icon_road_green_arrow.png',
  //     //   strokeTextureWidth: 24,
  //     //   strokeTextureHeight: 48
  //     // }
  //     // }); // 传入线段数据
  //   }
  // })
  // 绘制整个阳信高速线路end
  // 根据线路属性显示不同图片start
      // {
      // style: {
      //   strokeWeight: 8,
      //   // 根据线路属性显示不同图片
      //   strokeTextureUrl: [
      //     'match', 
      //     ['get', 'type'],  // 从数据中获取type属性
      //     'highway', '//mapopen-pub-jsapigl.bj.bcebos.com/svgmodel/Icon_road_red_arrow.png',
      //     'express', '//mapopen-pub-jsapigl.bj.bcebos.com/svgmodel/Icon_road_blue_arrow.png',
      //     'normal', '//mapopen-pub-jsapigl.bj.bcebos.com/svgmodel/Icon_road_green_arrow.png'
      //   ],
      //   strokeTextureWidth: 16,
      //   strokeTextureHeight: 64
      // }
      // }
      // 根据线路属性显示不同图片end
}
const getAleramList = async() => {
  const api = await proxy.$api();
  const res = await api.api.trafficVehicleRes.vehicleAlertList.request({uuid:props.detailInfo.uuid,projectId:app.projectId});
  if(res&&res.success){
    // mapBaiduMethods.removeMarkers('轨迹报警点');
    // mapBaiduMethods.removeAllMarkers();
    // mapBaiduMethods.removeAllLineLayers();
    // addProjectLineLayer()
    // const newArray = res.result.map(item => ({
    //   ...item, 
    //   iconSrc: guardagainst,
    //   lat: item.startLatitude,  
    //   lng: item.startLongitude,
    //   eventTypeList: ['click', 'mouseover', 'mouseout']
    // }));
    // if(newArray.length>0){
    //   mapBaiduMethods?.addMarkers(newArray, '轨迹报警点', handleMarkerEvent);
    // }
    // alarmTableData.value = newArray;
    alarmTableData.value =  res.result||[]
    alertTypeString.value = getAlertTypeStats(alarmTableData.value, app.dictMap['vehicle_alert_type']);
  }else{
    if(res){ElMessage.error(res.message);}
  }
}

const mapHoverStyle = ref<any>({});
let mapHoverVisible = ref(false);
let mapHoverInfo = ref<any>({});
// 显示悬停提示框
const handleShowTip = async (item: any) => {
  mapHoverInfo.value={...item}
  mapHoverStyle.value = getMapDialogStyle({...item, lat: item.startLatitude, lng: item.startLongitude,width: 360});
  mapHoverVisible.value = true;
};
// 隐藏悬停提示框
const handleHideTip = () => {
  mapHoverVisible.value = false;
};
const getMapDialogStyle = (options: DialogLocationOptions) => {
  // const { lng, lat, width } = options;
  // const tempWidth = width || 500
  // const offsetY = 0; // 偏移量，可根据需要调整，以确保信息框显示在标记旁边
  // const offsetX = 0; // 偏移量，可根据需要调整，以确保信息框显示在标记旁边
  // // const offsetY = 19745; // 偏移量，可根据需要调整，以确保信息框显示在标记旁边
  // // const offsetX = 96660; // 偏移量，可根据需要调整，以确保信息框显示在标记旁边
  // const point = new BMapGL.Point(lng, lat);
  // const pixel = mapBaiduMethods.map.value.pointToPixel(point);
  // const baMapClientHeight = mapBaiduMethods.map.value.getSize().height;
  // return {
  //   position: 'absolute',
  //   left: `${pixel.x + tempWidth/2 + offsetX }px`, // 信息窗的宽度/2, 居中显示
  //   bottom: `${baMapClientHeight - pixel.y + offsetY}px`,
  //   // border: '1px solid #ccc',
  //   padding: '0px',
  //   boxShadow: '0 2px 12px 0 rgba(0, 0, 0, 0.1)',
  //   zIndex: 1001
  // };
  const { lng, lat, width } = options;
  const tempWidth = width || 500
  const offsetY = 40; // 偏移量，可根据需要调整，以确保信息框显示在标记旁边
  const point = new BMapGL.Point(lng, lat);
  const pixel = mapBaiduMethods.map.value.pointToPixel(point);
  const baMapClientHeight = mapBaiduMethods.map.value.getSize().height;

  return {
    position: 'absolute',
    left: `${pixel.x - tempWidth / 2}px`, // 信息窗的宽度/2, 居中显示
    bottom: `${baMapClientHeight - pixel.y + offsetY}px`,
    border: '1px solid #ccc',
    padding: '0px',
    boxShadow: '0 2px 12px 0 rgba(0, 0, 0, 0.1)',
    zIndex: 1001
  };
};

const updateMapDialogStyle = (options: DialogLocationOptions) => {
  mapDialogStyle.value = getMapDialogStyle(options);
};
// 统一的事件处理函数
const handleMarkerEvent = async (
  item: any,
  eventType: 'click' | 'mouseover' | 'mouseout'
) => {
  switch (eventType) {
    case 'click':
      // console.log('鼠标点击', item);
      break;
    case 'mouseover':
      // console.log('鼠标悬浮',item);
      hideBDMapDialog();
      showBDMapDialog({ data:item, dialogWidth:360 });
      // handleShowTip(item);
      // markerHoverId = item.id;
      break;
    case 'mouseout':
      // console.log('鼠标离开', item);
      hideBDMapDialog();
      // handleHideTip();
      break;
  }
};
// 地图弹窗关闭数据
const mapDialogCloseData = ref({});
const mapDialogCloseCallback = (callbackData: any) => {
  mapDialogStyle.value = {};
  mapDialogInfo.value = {};
  mapDialogCloseData.value = { ...callbackData };
  console.log('地图弹窗关闭');
};
// 打开地图弹窗
const showBDMapDialog = (options: any) => {
  const { data, dialogWidth } = options; // key的数据用于后面使用
  let { lat, lng } = data as { lat: number; lng: number };
  const [bdLng, bdLat] = wgs84tobd09(lng, lat);
  lat = bdLat;
  lng = bdLng;
  if (!data || !lat || !lng) return;
  mapDialogInfo.value = data; // 传递到弹窗的信息
  const width = dialogWidth || 200;
  const locationOptions = { lat, lng, width };
  // mapBaiduMethods.recenterMap(lng, lat);
  mapHoverVisible.value = true; // 显示提示框
  mapBaiduMethods.addCenterChangedEvent(updateMapDialogStyle, lng, lat, width); // 负责弹窗位置更新
  updateMapDialogStyle(locationOptions);
};

// 关闭地图弹窗
const hideBDMapDialog = () => {
  // mapDialogStyle.value = {};
  // mapDialogInfo.value = {};
  mapHoverVisible.value = false; // 隐藏提示框
};
const closeDialog = (data: any) => {
  if(data.isRefresh){
    getAleramList()
  }
  state.drawerVisible = false;
}
/**
 * 统计报警类型次数并返回格式化字符串（0次不显示）
 * @param alertList 报警数据数组
 * @param typeConfig 报警类型配置（code与name映射）
 * @returns 格式化后的统计字符串（如："超速1次"）
 */
const getAlertTypeStats = (
  alertList: Array<{ alertType: string }>,
  typeConfig: Array<{ code: string; name: string }>
): string => {
  // 1. 初始化统计对象，默认次数为0
  const stats = typeConfig.reduce((acc, item) => {
    acc[item.code] = 0;
    return acc;
  }, {} as Record<string, number>);

  // 2. 遍历报警列表，统计各类型次数
  alertList.forEach(alert => {
    const targetCode = typeConfig.find(item => item.code === alert.alertType)?.code;
    if (targetCode) {
      stats[targetCode]++;
    }
  });

  // 3. 筛选出次数>0的项，按配置顺序拼接字符串
  return typeConfig
    .filter(item => stats[item.code] > 0) // 只保留次数大于0的类型
    .map(item => `${item.name}${stats[item.code]}次`)
    .join(' '); // 用空格分隔多个结果
};
const getSpeedData = async(val) => {
      console.log(props.detailInfo,'参数111')

  let obj=   {
    array: true,
    method: "post",
    params:{
      plateNo: props.detailInfo.plateNo,
      startDate:props.detailInfo.entryTime,
      endDate:props.detailInfo.exitTime ? props.detailInfo.exitTime:props.detailInfo.currentLocationTime
      // plateNo: "浙AS2KLT",
      // startDate: 1753266707501,
      // endDate: 1753266729402
    },
    path: "/trafficAnalysis/countSpeed"
  }
  const api = await proxy.$api();
  const res = await api.api.dataWayDorisRest.transfer.request(obj);
  if (res && res.success) {
      let XYData = res.result.length>0?res.result.map(item => {
        return {
          name: moment(item.captureTime).format('YYYY-MM-DD HH:mm:ss'),
          value: item.speed
        }
      }):[]
      chartData.value = [
        {
          name: `${val}`,
          // dataSource: [{name: '00:00', value: 100},{name: '01:00', value: 50},{name: '02:00', value: 70}],
          dataSource: XYData,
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
            {
              type: 'dashed',
              color: '#1890ff'
            }
          ],
          // yAxisMarkLine: [
          //   {
          //     lineName: '事件发生',
          //     yAxis: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
          //   }
          // ]
        }
        // {
        //   name: `${val}2`,
        //   dataSource: generateRangedData()
        // }
      ];
  }else {
    if (res) ElMessage.error(res.message);
  }
}
const getChartData = async(val) => {
  let obj=   {
    array: true,
    method: "post",
    params:{
      alertType: val.id,
      // plateNo: "冀AF47608",
      // startDate: '2021-01-20 13:00:00',
      // endDate: '2026-01-23 12:28:47'
      plateNo: props.detailInfo.plateNo,
      startDate: moment(props.detailInfo.entryTime).format('YYYY-MM-DD HH:mm:ss'),
      endDate:props.detailInfo.exitTime?moment(props.detailInfo.exitTime).format('YYYY-MM-DD HH:mm:ss'):moment(props.detailInfo.currentLocationTime).format('YYYY-MM-DD HH:mm:ss')
    },
    path: "/trafficAnalysis/countAlert"
  }
  const api = await proxy.$api();
  const res = await api.api.datawayRest.transfer.request(obj);
  if (res && res.success) {
      let XYData = res.result.length>0?res.result.map(item => {
        return {
          name: item.date,
          value: item.count
        }
      }):[]
      chartData.value = [
        {
          name: `${val.name}`,
          // dataSource: [{name: '00:00', value: 100},{name: '01:00', value: 50},{name: '02:00', value: 70}],
          dataSource: XYData,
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
            {
              type: 'dashed',
              color: '#1890ff'
            }
          ],
          // yAxisMarkLine: [
          //   {
          //     lineName: '事件发生',
          //     yAxis: Math.floor(Math.random() * (range[1] - range[0])) + range[0]
          //   }
          // ]
        }
        // {
        //   name: `${val}2`,
        //   dataSource: generateRangedData()
        // }
      ];
  }else {
    if (res) ElMessage.error(res.message);
  }
}
</script>

<style scoped lang="scss">
.titleBox {
  height: 40px;
  background: #fff;
  line-height: 40px;
  padding-left: 10px;
  font-weight: 800;
  font-size: 16px;
}

.map-container {
  display: flex;
  width: 100%;
  height: calc(100vh - 50px);
  overflow: hidden;
  position: relative;
  .backBtn {
    position: absolute;
    left: 10px;
    top: 0px;
    z-index: 6;
  }
  .map-content {
    flex: 1; // 占据剩余空间
    height: 100%;
  }
  .hoverMenu {
    background: #4f7aff;
    color: #fff;
    font-size: 12px;
    padding: 13px 8px;
    height: 86px;
    width: 28px;
    border-radius: 4px;
    position: absolute;
    top: 55px;
    right: 444px;
    z-index: 2;
    display: flex;
   
  }
  .sidebar {
    width: 444px;
    height: 100%;
    background-color: #fff; // 白色背景
    /* 可根据需要添加其他样式，如内边距、阴影等 */
  }
}
.monitor-meteorology {
  width: 100%;
  height: 100%;
  .monitor-meteorology-content {
    padding: 0px 20px;
    padding-top: 4px;
    .tab-radio-top {
      margin-bottom: 10px;
      display: flex;
      justify-content: start;
    }
  }
  :deep(.el-radio-button__inner) {
    padding: 5px 10px;
    font-size: 12px;
  }
  :deep(.el-tabs__item.is-active) {
    color: #4f7aff;
  }
  /* 修改选中选项卡下方的下划线颜色和样式  */
  :deep(.el-tabs__active-bar) {
    background-color: #4f7aff;
    height: 4px;
    margin-bottom: 3px;
  }
}
:deep(.el-tabs__nav-wrap::after) {
  background-color: #bfbfbf;
  height: 2px;
}
.vehicle-info-card {
  background-color: #fff;
  border-radius: 8px;
  // box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  // padding: 16px;
  // margin: 16px;

  .top-buttons {
    display: flex;
    justify-content: space-between;
    align-items: center;
    .titlePlane {
      font-size: 14px;
      font-family: Microsoft YaHei, Microsoft YaHei-Bold;
      font-weight: 700;
      text-align: left;
      color: #262626;
    }
  }
  .alarm-status {
    width: 44px;
    height: 16px;
    border-radius: 4px;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    margin-left: 7px;
    background: #4f7aff;

  }
  .alarm-Alert {
    background: #ff4a4a;
  }
  .handleBtn {
    width: 60px;
    height: 24px;
    background: #4f7aff;
    color: #fff;
    font-size: 12px !important;
  }
  .infoDetailBox{
    width: 403px;
    // height: 149px;
    height: 175px;
    // overflow-y: auto;
    background: linear-gradient( 180deg, #FCFDFF 0%, #F3F6FF 100%);
    border-radius: 10px 10px 10px 10px;
    margin-top:13px;
    // padding-top: 13px;
    box-sizing: border-box;
    padding: 0 10px;
  }
  .info-items-container {
    display: flex;
    flex-direction: column; /* 垂直排列 */
    height: 100%; /* 占满父容器高度 */
  }
  .echartBox{
    margin-top: 10px;
    font-size: 12px;
    .echartTitle{
      font-weight: 800;
      color: #262626; 
      font-family: Microsoft YaHei, Microsoft YaHei;
      margin-bottom: 10px;
    }
    :deep(.el-tabs__active-bar) {
      background-color: #4f7aff;
      height: 3px;
      margin-bottom: 1px;
    }
    .alarm-table {
  width: 100%;
  border-collapse: collapse;
  text-align: center;
  font-size: 12px;
  color: #262626;
  thead {
     position: sticky;
        top: 0; 
        z-index: 1;
    background-color: #f3f6ff;
    th {
      padding: 8px 0;
      border: 1px solid #ccc;
    }
  }
  tbody {
    tr {
      td {
        padding: 8px 0;
        border: 1px solid #ccc;
      }
    }
  }
}
.infinite-scroll-box {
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
  }
 
  .info-item {
    // margin-bottom: 8px;
    // display: flex;
    // align-items: center;
    // font-size: 12px;
    // color: #262626;
    // margin-bottom: 10px;
    flex: 1; /* 每个item平均分配高度 */
    display: flex;
    align-items: center; /* 垂直居中内容 */
    font-size: 12px;
    color: #262626;
    margin: 0; /* 移除原有的margin，避免高度偏差 */
    .label {
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      width: 90px;
      display: flex;
      justify-content: flex-end;
    }
    .tagvehicle{
      width: 56px;
      height: 16px;
      background: #E59F44;
      border-radius: 4px 4px 4px 4px;
      color: #fff;
      line-height: 16px;
      text-align: center;
      margin-right: 6px;
    }
  }
}
.detailBox{
 :deep .el-dialog{
  background: #fff !important;
  .el-dialog__header{
    padding: 0 !important;
    background: #4f7aff !important;
    height: 40px;
    color: #fff !important;
  }
}

}
</style>