<!-- 轨迹追踪 -->
<template>
    <el-dialog
      v-model="videoVisible"  height="700px"
      title="道路车辆行驶轨迹"
      :before-close="videoLookClose"
    >
    <div class="TrajectoryTracking">
      <div class="left-panel" v-if="false">
        <div class="fc ac">
          <div class="disfr jc ac mt10 mb10">
            <span>驶入时间:</span>
            <el-date-picker
              v-model="dateRange"  
              type="datetimerange" 
              start-placeholder="开始时间"
              end-placeholder="结束时间"
              format="YYYY-MM-DD HH:mm:ss" 
              :disabled-date="disabledDate"  
              style="width:330px"
              />
          </div>
          <div>共&nbsp;<span class="totalNum">{{deviceList.length}}</span>&nbsp;次</div>
        </div>
        <ul class="panel">
          <!-- <li class="panel-row">
            <div class="row-item">
              <span class="name">车牌号码:</span>
              <span class="text">沪AH231</span>
            </div>
            <div class="row-item">
              <span class="name">驶入时间:</span>
              <span class="text">2024-06-30 00:00:00</span>
            </div>
          </li> -->
          <li class="panel-row" v-for="(item,index) in deviceList" :key="index">
            <div class="row-item">
              <span class="name">时间:</span>
              <span class="text">{{item.time}}</span>
            </div>
            <div class="row-item">
              <span class="name">入出:</span>
              <span class="text">{{item.position}}</span>
            </div>
            <!-- <div class="row-item">
              <span class="name">监控设备:</span>
              <span class="text">{{item.device}}</span>
            </div> -->
          </li>
        </ul>
      </div>
      <div class="map-panel" id='mapPanel'></div>
    </div>
    <MapHoverTip :visible="mapHoverVisible" :info="mapDialogInfo" :style="mapDialogStyle"></MapHoverTip>
  </el-dialog>
</template>

<script lang='ts' setup>
  import { defineProps,ref,getCurrentInstance,defineEmits,onMounted } from 'vue';
  import useBaiduMap from '@/views/project/visualizedOperationScreen/components/useBaiduMap'
  import useStore from '@/store';
  const { app } = useStore();
  const { proxy }: any = getCurrentInstance();
  const emits = defineEmits(['closeDialog'])
  import {  guardagainst,out,enter,trajectory} from '@/views/project/visualizedOperationScreen/components/iconConfig';
  import MapHoverTip from '@/views/project/visualizedOperationScreen/businessModules/monitorVehicle/components/MapHoverTip.vue';
  import { handleTrackData } from '@/views/project/visualizedOperationScreen/hook/mapDataHelper';
  import {
    DialogLocationOptions,
    HoverInteractionOptions,
    InteractionOptions
  } from '@/types/api/map/baidu';
  declare const BMapGL: any;
  import { coordTransform } from '@/views/project/visualizedOperationScreen/hook/coordtransform';
import { set } from 'ace-builds-internal/config';
  const { wgs84tobd09 } = coordTransform();
  const videoVisible = ref(true)
  const props = defineProps({
    info: {
      type: Object,
      required: true
    }
  });
  const dateRange = ref([])
  const disabledDate = (time: Date) => {
  return time.getTime() > Date.now();
};
  const mapBaiduMethods = useBaiduMap('mapPanel',{
    center: { lng: 111.63011, lat: 22.214669 },
    autoInit:true
  })
  const deviceList = ref([
    // {
    //   time:'09:00:00',
    //   position:'收费站2（出）',
    //   device:'收费站摄像头1'
    // },{
    //   time:'09:00:00',
    //   position:'收费站2（出）',
    //   device:'收费站摄像头1'
    // },{
    //   time:'09:00:00',
    //   position:'收费站2（出）',
    //   device:'收费站摄像头1'
    // },{
    //   time:'09:00:00',
    //   position:'收费站2（出）',
    //   device:'收费站摄像头1'
    // },{
    //   time:'09:00:00',
    //   position:'收费站2（出）',
    //   device:'收费站摄像头1'
    // }
  ])
  // 关闭
  const videoLookClose = ()=> {
    emits('closeDialog', false);
  }
 const addProjectLineLayer = async () => {
  let obj={
    currPage: 1,
    pageSize:10000,
    params: {
      // startTime: 1711442232758,
      // endTime: 1761442232758,
      // sourceType: "V2X",
      uuid: props.info.uuid,     
      plateNo: props.info.plateNo,
    }
  }
  const api = await proxy.$api();
  const res = await api.api.trafficVehicleRes.vehicleTrackingRecordList.request(obj);
  if(res&&res.success){
    let logLatData = res.result.list||[]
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
      if(logLatData.length>1&&props.info.exitTime){
        let EndData=[{...logLatData[logLatData.length-1],lat:logLatData[logLatData.length-1].latitude,lng:logLatData[logLatData.length-1].longitude,iconSrc:out,eventTypeList: ['click', 'mouseover', 'mouseout']}]
        mapBaiduMethods?.addMarkers(EndData, '轨迹出口点', handleMarkerEvent,34,30);
      }
      if(logLatData.length>1){
        let newArray=logLatData.slice(1);
        if(props.info.exitTime){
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
 }
  watch(props.info.plateNo, (newVal, oldVal) => {
    addProjectLineLayer()
  },{immediate: true})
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
const mapHoverStyle = ref<any>({});
let mapHoverVisible = ref(false);
let mapHoverInfo = ref<any>({});
const mapDialogInfo = ref({}); // 地图弹窗需要展示的信息
const mapDialogStyle = ref<any>({});//悬浮窗样式
// 关闭地图弹窗
const hideBDMapDialog = () => {
  mapHoverVisible.value = false; // 隐藏提示框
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
const updateMapDialogStyle = (options: DialogLocationOptions) => {
  mapDialogStyle.value = getMapDialogStyle(options);
};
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
    bottom: `${baMapClientHeight - pixel.y + offsetY}px`,
    border: '1px solid #ccc',
    padding: '0px',
    boxShadow: '0 2px 12px 0 rgba(0, 0, 0, 0.1)',
    zIndex: 1001
  };
};
</script>

<style lang='scss' scoped>
@import 'src/styles/mods/common';
.TrajectoryTracking{
  padding-bottom: 20px;
  .left-panel{
    position: absolute;
    z-index: 99;
    width: 400px;
    background: #fff;
    border:1px solid #ccc;
    height: 86%;
    // height: 400px;
    // overflow-y:scroll;
    .panel{
      .panel-row{
        border-bottom: 1px solid #ccc;
        font-size: 14px;
        color: #888;
        padding: 10px;
        // &:nth-child(1){
        //   color: #000;
        // }
      }
    }
    .totalNum{
      color: #2a6ffe;
      font-weight: 600;
    }
  }
  .map-panel{
    width: 100%;
    height: 510px;
  }
}
</style>
<style lang='scss'>
.el-dialog{
  width: 50% !important;
}
</style>