<!-- 轨迹追踪 -->
<template>
  <div class="TrajectoryTracking">
    <div class="left-panel">
      <div class="searchBox">
        <div class="backBox">
          <img src="@/assets/icons/icon-back.svg" alt="" class="backImg" @click="goBack">
          <span class="backText">车辆列表</span> </div>
        <el-date-picker
          v-model="dateRange"
          type="datetimerange"
          start-placeholder="驶入开始时间"
          end-placeholder="驶入结束时间"
          format="YYYY-MM-DD HH:mm:ss"
          :disabled-date="disabledDate"
          @change="getTableList"
          style="width: 420px"
        />
        <el-input
          v-model="plateNo"
          style="width: 420px; margin: 10px 0"
          placeholder="请输入车牌号"
          @blur="getTableList"
          @keyup.enter="getTableList"
          clearable
        />
        <div>
          共&nbsp;<span class="totalNum">{{totalNum }}</span
          >&nbsp;次
        </div>
      </div>
      <div
        v-infinite-scroll="load"
        :infinite-scroll-distance="8"
        :infinite-scroll-immediate="false"
        :infinite-scroll-delay="200"
        class="infinite-list"
      >
        <!-- <div class="device-list"> -->
        <div
          class="device-list-content"
          v-for="(item, indexs) in deviceList"
          :key="item.id"
          :class="{ selected: selectedIndex == indexs }"
          @click="handleItemDetail(item, indexs)"
        >
          <div
            class="device-list-content-left"
          >
            <div class="device-list-cont">
              <img
                src="@/assets/images/project/visualizedOperationScreen/one-car.png"
                alt=""
              />
              <div class="long-text">{{ item.plateNo }}</div>
            </div>
            <div>
              <span class="font-info">时间:{{ moment(item.entryTime).format('YYYY-MM-DD HH:mm:ss') }}{{item.exitTime?'—'+ moment(item.exitTime).format('YYYY-MM-DD HH:mm:ss'):'' }}</span>
            </div>
            <div style="margin-top: 3px">
              <span class="font-info">入出：{{ item.startStructureName }}{{ item.exitTime?'—'+item.endStructureName:'' }}</span>
            </div>
          </div>
          <div>
            <div class="device-list-content-right">
              <img
                v-if="false"
                src="@/assets/images/project/visualizedOperationScreen/accident-2.png"
                style="height: 80px; width: 120px"
                alt=""
              />
              <div
                v-if="true"
                class="noimg"
                style="
                  font-size: 16px;
                  color: #828282;
                  height: 80px;
                  width: 120px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                "
              >
                暂无图片
              </div>
            </div>
          </div>
        </div>
         <div v-if="loading" class="loading">
          <el-loading-spinner size="16"></el-loading-spinner>
          <span>加载中...</span>
        </div>
        <div v-if="noMore && deviceList.length > 0" class="no-more">
          已加载全部数据
        </div>
      </div>
      <!-- </div> -->
    </div>
    <div class="map-panel" id="mapPanel"></div>
     <MapHoverTip :visible="mapHoverVisible" :info="mapDialogInfo" :style="mapDialogStyle"></MapHoverTip>
  </div>
</template>

<script lang='ts' setup>
import {
  defineProps,
  ref,
  getCurrentInstance,
  defineEmits,
  onMounted
} from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import useBaiduMap from '@/views/project/visualizedOperationScreen/components/useBaiduMap';
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
import moment from 'moment';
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
  const { wgs84tobd09 } = coordTransform();
import { to } from 'mathjs';
const emits = defineEmits(['backBoard']);
const props = defineProps({
  info: {
    type: Object,
    required: true
  }
});
const dateRange = ref([]);
const plateNo = ref('');
const selectedIndex = ref(0);
const totalNum = ref(0);
const currPage = ref(1);
const pageSize = ref(10);
const totalPages = ref(0); // 总页数
const loading = ref(false); // 加载中状态
const noMore = ref(false); // 是否没有更多数据
const disabledDate = (time: Date) => {
  return time.getTime() > Date.now();
};
const mapBaiduMethods = useBaiduMap('mapPanel', {
  center: { lng: 111.63011, lat: 22.214669 },
  autoInit: true
});
const deviceList = ref([]);
// 关闭
const goBack = () => {
  emits('backBoard', false);
};
const load =async () => {
 if (loading.value || noMore.value) return;
  if (currPage.value >= totalPages.value && totalPages.value !== 0) {
    noMore.value = true;
    return;
  }

  loading.value = true;
  currPage.value++;
  
  // 调用封装的请求函数（不重置数据）
  const success = await fetchVehicleList(currPage.value);
  
  if (!success) {
    currPage.value--; // 失败回退页码
  } else {
    noMore.value = currPage.value >= totalPages.value;
  }
  
  loading.value = false;
};
const handleItemDetail = async (item: any, index: number) => {
    mapBaiduMethods.removeAllMarkers();
    mapBaiduMethods.removeAllLineLayers();
    selectedIndex.value = index;
    let obj={
        currPage: 1,
        pageSize:10000,
        params: {
        uuid:item.uuid,     
        plateNo: item.plateNo,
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
      if(logLatData.length>1&&item.exitTime){
        let EndData=[{...logLatData[logLatData.length-1],lat:logLatData[logLatData.length-1].latitude,lng:logLatData[logLatData.length-1].longitude,iconSrc:out,eventTypeList: ['click', 'mouseover', 'mouseout']}]
        mapBaiduMethods?.addMarkers(EndData, '轨迹出口点', handleMarkerEvent,34,30);
      }
      if(logLatData.length>1){
        let newArray=logLatData.slice(1);
        if(props.info?.exitTime){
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
};
// 定义定时器变量，用于后续清除
let refreshTimer: NodeJS.Timeout | null = null;
onMounted(() => {
  getTableList();
  refreshTimer = setInterval(() => {
    currPage.value = 1;
    getTableList();
  }, 1000*60);
});
onUnmounted(() => {
  if (refreshTimer) {
    clearInterval(refreshTimer);
    refreshTimer = null;
  }
});
async function getTableList() {
  currPage.value = 1;
  loading.value = true;
  noMore.value = false;
  // 调用封装的请求函数（重置数据）
  await fetchVehicleList(currPage.value, true);
  loading.value = false;
}
const fetchVehicleList = async (page: number, reset = false) => {
  // 构建请求参数
  const params = {
    currPage: page,
    pageSize: pageSize.value,
    params: {
      plateNo: plateNo.value,
      entryStartTime: dateRange.value && dateRange.value.length > 0 
        ? moment(dateRange.value[0]).valueOf() 
        : '',
      entryEndTime: dateRange.value && dateRange.value.length > 0 
        ? moment(dateRange.value[1]).valueOf() 
        : ''
    }
  };

  try {
    // 只获取一次api实例（缓存起来）
    const api = await proxy.$api();
    const res = await api.api.trafficVehicleRes.vehicleTrackingList.request(params);
    
    if (res && res.success) {
      totalNum.value = res.result.total;
      totalPages.value = Math.ceil(res.result.total / pageSize.value);
      
      // 根据是否重置决定是替换还是合并数据
      if (reset) {
        deviceList.value = res.result.list;
      } else {
        deviceList.value = [...deviceList.value, ...res.result.list];
      }
      if(page === 1){
        handleItemDetail(deviceList.value[0],0);
      }
      return true; // 请求成功
    } else {
      if (res) ElMessage.error(res.message);
      return false; // 请求失败
    }
  } catch (error) {
    ElMessage.error('获取数据失败，请重试');
    return false; // 请求异常
  }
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
.TrajectoryTracking {
  //   padding-bottom: 20px;
  .left-panel {
    position: absolute;
    z-index: 99;
    width: 444px;
    height: calc(100vh - 80px);
    background: #fff;
    // border: 1px solid #ccc;
    .searchBox {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      padding: 10px 0;

      .totalNum {
        color: #2a6ffe;
        font-weight: 600;
      }
      .backBox{
        display: flex;
        justify-self: start !important;
        width: 100%;
        padding-left: 20px;
        margin-bottom: 10px;
        .backImg{
          margin-right: 8px;
          width: 20px;
          height: 20px;
          cursor: pointer;
        }
        .backText{
          font-size: 14px;
          color: #000;
        }
      }
    }
    .infinite-list {
      height: calc(100% - 160px);
      overflow: auto;
      //   .device-list {
      //   display: flex;
      //   justify-content: space-between;
      //   flex-wrap: wrap;
      //   gap: 12px;
      .device-list-content {
        width: 100%;
        background: linear-gradient(114deg, #f2f7ff 8%, #e0ecfc 91%);
        // border-radius: 6px;
        box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 10px;
        cursor: pointer;
        margin-bottom: 8px;
        font-size: 12px;
        .device-list-content-left {
          //   padding: 12px 0 12px 10px;
        }
        .device-list-cont {
          display: flex;
          justify-content: start;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          margin-bottom: 5px;
        }
      }
      .selected {
        background: #acc4f1;
        .long-text,
        .font-info,
        .noimg {
          color: #fff !important;
        }
      }
      // }
    }
  }
  .map-panel {
    width: 100%;
    height: calc(100vh - 80px);
  }
}
// 新增加载状态样式
.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 15px 0;
  color: #606266;
  font-size: 12px;
  
  .el-loading-spinner {
    margin-right: 6px;
  }
}

// 没有更多数据样式
.no-more {
  text-align: center;
  padding: 15px 0;
  color: #909399;
  font-size: 12px;
}

// 优化滚动条样式
.infinite-list {
  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-track {
    background: #fff;
    border-radius: 3px;
  }
  &::-webkit-scrollbar-thumb {
    background: #dcdfe6;
    border-radius: 3px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: #c0c4cc;
  }
}
</style>