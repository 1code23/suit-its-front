<template>
  <div id="bdMap"></div>
   <div class="legend">
      <div class="colors">
        <div  v-for="(item, index) in legendList" :key="index"><div>{{ item.label }}</div><div class="color" :style="{background: item.color}"></div></div>
      </div>
  </div>
  <div
    v-if="infoBoxVisible"
    id="infoBox"
    :style="infoBoxStyle"
  >
    <!-- <InfoPopup @closeBtn="hideInfoBox" :info='infoData' :data="projectData" rightBtnText='附近摄像头' title="XX路段" ></InfoPopup> -->
    <!-- <InfoPopup @closeBtn="hideInfoBox" :info='infoContent.detailObj' :data="infoContent.detailType" rightBtnText='附近摄像头' title="XX路段" ></InfoPopup> -->
    <slot name="infoPopup" :close="hideInfoBox" :info="infoContent.detailObj" :data="infoContent.detailType"></slot>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { Pointer } from '@/types/api/map/baidu';
import heatMapVue from '../../../businessModules/earlyWarning/components/heatMap.vue';
// import InfoPopup from './InfoPopup.vue';
declare const BMapGL: any;
import * as mapvgl from 'mapvgl';

const props = defineProps({
    id: {
    type: String,
    default: 'map'
  },
  constructructionIcon: {
    type: String,
    default: ''
  },
  isShowRightPanel: {
    type: Boolean,
    default: true
  },
  isAddClickEvent: {
    type: Boolean,
    default: false
  },
  isAddLineRainbow: {//彩虹线是否显示
    type: Boolean,
    default: true
  },
   markerIcon: {
    type: String,
    default: ''
  },
  markerLongitude: {//用于添加瞄准点图片 后续可以优化为不接受传参 可在本组件中写个方法供父调用 在方法中传入经纬度
    type: Number,
    default: 0
  },
  markerLatitude: {//用于添加瞄准点图片 后续可以优化为不接受传参 可在本组件中写个方法供父调用 在方法中传入经纬度
    type: Number,
    default: 0
  },

  centerLng: {
    type: Number,
    default: null,
  },
  centerLat: {
    type: Number,
    default: null,
  },
  cameraPoints: {
    type: Array as PropType<Pointer[]>,
    default: () => [],
  },
  historicalPoints: {
    type: Array as PropType<Pointer[]>,
    default: () => [],
  },
  infoLng: { // 新增 prop 接收信息框的经度
    type: Number,
    default: null,
  },
  infoLat: { // 新增 prop 接收信息框的纬度
    type: Number,
    default: null,
  },
  infoContent: { // 新增 prop 接收信息框的内容
    type: Object,
    default: {},
  },
  top: {
    type: Number,
    default: 15,
  },
});

const emit = defineEmits(['markerClick', 'polylineClick','routeClick']);

const centerLngCur = ref(props.centerLng);
const centerLatCur = ref(props.centerLat);
const map = ref(null);
const infoBoxVisible = ref(false); // 控制信息框显示
const infoBoxStyle = ref({}); // 信息框样式
const routeMarkers = ref([]); // 路线标记点
// 使用 watch 来监听 infoLng 和 infoLat 的变化
watch(() => [props.infoLng, props.infoLat], ([lng, lat]) => {
  if (lng !== null && lat !== null) {
    showInfoBox(lng, lat);
  } else {
    hideInfoBox();
  }
});
const markerFlag = ref([]);
// 清除上一次的标记瞄准点图片
function clearPreviousMarker() {
   if (markerFlag.value.length > 0) {
    markerFlag.value.forEach(marker => {
      map.value.removeOverlay(marker);
    });
    markerFlag.value = [];
  }
}
watch(() => [props.markerLongitude, props.markerLatitude], ([lng, lat]) => {
  // 清除上一次的标记点
  clearPreviousMarker();
  if (lng !== null && lat !== null) {
    addMarkerByImage(props.markerIcon, props.markerLongitude, props.markerLatitude, 40, 42);
  }
});
// 显示信息框
const showInfoBox = (lng: number, lat: number) => {
  recenterMap(lng, lat);
  const point = new BMapGL.Point(lng, lat);
  const pixel = map.value.pointToPixel(point);
  updateInfoBoxPosition(pixel);
  infoBoxVisible.value = true;
};
// 更新信息框位置
const updateInfoBoxPosition = (pixel: BMapGL.Pixel) => {
  infoBoxStyle.value = {
    position: 'absolute',
    left: `${pixel.x - 240}px`, // 适当偏移以确保信息框显示在标记旁边
    top: `${pixel.y - 540}px`,
    // left: `${pixel.x + 80}px`, // 适当偏移以确保信息框显示在标记旁边
    // top: `${pixel.y + props.top}px`,
    backgroundColor: 'white',
    border: '1px solid #ccc',
    padding: '0px',
    boxShadow: '0 2px 12px 0 rgba(0, 0, 0, 0.1)',
    zIndex: 1000,
  };
};
// 隐藏信息框
const hideInfoBox = () => {
  emit('inforDialogClose');
  infoBoxVisible.value = false;
};
// 路段信息弹框
const projectData = [
  {
    topLeftImg: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    value: '200',
    unit: 'm',
    textColor:'#ff0000',
    bottomLeftText: '拥堵长度'
  },
  {
    topLeftImg: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    value: '2',
    unit: '起',
    textColor:'#ff730c',
    bottomLeftText: '交通事件'
  },
  {
    topLeftImg: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    value: '2',
    unit: '起',
    textColor:'#ff4444',
    bottomLeftText: '报警事件'
  },
  {
    topLeftImg: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    value: '14',
    unit: '辆',
    textColor:'#0076ff',
    bottomLeftText: '在途流量'
  },
  {
    topLeftImg: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    value: '正常',
    unit: '',
    textColor:'#16c300',
    bottomLeftText: '气象环境'
  },
];
const infoData = {
  "路段类型": '连续长坡路段',
  "路段位置": 'K12+200-K15+200',
  "路段长度": '200m'
};

// 添加标点波纹效果
const addWaves = (pointers: Pointer[]) => {
  setTimeout(() => {
    pointers.forEach((pointer: Pointer) => {
      let divElement = document.createElement('div');
      divElement.className = 'before';
      let divElement2 = document.createElement('div');
      divElement2.className = 'after';
      if (pointer.marker.domElement) {
        pointer.marker.domElement.innerHTML = pointer.marker.domElement?.childNodes[0] || '';
        pointer.marker.domElement.appendChild(divElement);
        pointer.marker.domElement.appendChild(divElement2);
        pointer.marker.domElement.className = '';
        pointer.marker.domElement.className = `dot ${pointer.info?.color || ""}`;
        pointer.marker.domElement.style.overflow = '';
        pointer.marker.domElement.firstChild.style.position = 'relative';
        pointer.marker.domElement.firstChild.style.zIndex = '5';
      }
    });
  }, 1000);
};

// 移除标点波纹效果
const removeWaves = (pointers: Pointer[]) => {
  pointers.forEach((pointer: Pointer) => {
    const childNodes = pointer.marker.domElement.childNodes;
    if (childNodes) pointer.marker.domElement.innerHTML = '';
  });
};

// 初始化标点
const initPointers = (pointers: Pointer[]) => {
  pointers.forEach((item) => addMarker(item));
};

// 地图上添加marker
const addMarker = (pointer: Pointer) => {
  const pt = new BMapGL.Point(pointer.lng, pointer.lat);
  const myIcon = new BMapGL.Icon(pointer.iconSrc, new BMapGL.Size(40, 40));
  const marker = new BMapGL.Marker(pt, { icon: myIcon });

  // 添加点击事件监听器
  marker.addEventListener('click', () => {
    emit('markerClick', pointer);
  });

  pointer.marker = marker;
  map.value.addOverlay(marker);
};

// 清除所有的点
const clearPointers = () => {
  const allOverlay = map.value.getOverlays();
  for (let i = 0; i < allOverlay.length; i++) {
    map.value.removeOverlay(allOverlay[i]);
  }
};
  let view = null as any
// 初始化地图
const initMap = () => {
  map.value = new BMapGL.Map("bdMap");
  map.value.disableContinuousZoom(); // 禁止双击平滑缩放
  map.value.disableDoubleClickZoom(); // 禁止双击缩放
  map.value.enableAutoResize(); // 自动适应容器尺寸
  const point = new BMapGL.Point(props.centerLng, props.centerLat);
  map.value.centerAndZoom(point, 11); // 缩放比例
  map.value.enableScrollWheelZoom(true);
  map.value.getPanes().floatShadow.style.display = 'none'; // 去掉相关阴影效果

    view = new mapvgl.View({
      map: map.value
    });
    if (props.isAddLineRainbow) {
        addLineRainbow();
    }
    if(props.constructructionIcon) {
      setTimeout(() => {
        addIcon()
      },300)
    }
    if (props.isAddClickEvent) {
        map.value.addEventListener("click", event => {
            emits('handleClick', event)
        });
    }

  // 初始化标记点和轨迹线
  initPointers(props.cameraPoints);
  addPolyline(props.historicalPoints);

  // 监听地图中心变化事件
  map.value.addEventListener('center_changed', () => {
    if (props.infoLng !== null && props.infoLat !== null) {
      const point = new BMapGL.Point(props.infoLng, props.infoLat);
      const pixel = map.value.pointToPixel(point);
      updateInfoBoxPosition(pixel);
    }
  });

   // 父组件传递了图片和经纬度时，添加图片标记
    if (props.markerIcon && props.markerLongitude && props.markerLatitude) {
      addMarkerByImage(props.markerIcon, props.markerLongitude, props.markerLatitude, 40, 42);
    }

};
// 添加图片标记
  const addMarkerByImage = (image, x, y, width, height, imageOffsetX = 20, imageOffsetY = 0) => {
      const BMapGL = (window as any).BMapGL;
      const icon = new BMapGL.Icon(image, new BMapGL.Size(width, height), { anchor: new BMapGL.Size(imageOffsetX, imageOffsetY) });
      const point = new BMapGL.Point(x, y);
      const marker = new BMapGL.Marker(point, { icon });
      markerFlag.value.push(marker);
      map.value.addOverlay(marker);
  }

// 添加轨迹线
const addPolyline = (points: Pointer[]) => {
  if (points.length < 2) return; // 至少需要两个点才能绘制轨迹线
  const path = points.map(point => new BMapGL.Point(point.lng, point.lat));
  const styles = points.map((point, index) => ({
    strokeColor: point.color || "blue", // 使用每个点的颜色信息，如果没有则默认为蓝色
    strokeWeight: 4,
    strokeOpacity: 0.5
  }));
  // 创建多个 Polyline 段
  for (let i = 0; i < path.length - 1; i++) {
    const segmentPath = [path[i], path[i + 1]];
    const segmentStyle = styles[i];
    const segmentPolyline = new BMapGL.Polyline(segmentPath, segmentStyle);
    // 添加点击事件监听器
    segmentPolyline.addEventListener('click', () => {
      emit('polylineClick', { start: points[i], end: points[i + 1] });
    });
    map.value.addOverlay(segmentPolyline);
  }
};

// 重新初始化地图但保留标记点和轨迹线
const recenterMap = (lng: number, lat: number, zoomLevel = 15) => {
  map.value.centerAndZoom(new BMapGL.Point(lng, lat), zoomLevel);
};

// 只缩放到指定位置，不重新初始化地图
const zoomToLocation = (lng: number, lat: number) => {
  recenterMap(lng, lat);
  // 重新添加标记点和轨迹线
  initPointers(props.cameraPoints);
  addPolyline(props.historicalPoints);
};

  const legendList = [{label:"蓝色预警",color:'#02a7f0'},{label:"橙色预警",color:'#f4c383'}, {label:'黄色预警',color:'#ffff00'}, {label:'红色预警',color:'#d9021d'}]
  // 84坐标
  const qhPoints = [
  ]
  const data = [{
    geometry: {
      type: 'LineString',
      coordinates: [
        [ 113.8950557016, 22.526088081455 ],
        [ 113.89597513056, 22.526664807055 ],
        [ 113.89719427712, 22.527676889024 ],
        [ 113.898309231, 22.528925695668 ],
        [ 113.89959120272, 22.530749996972 ],
        [ 113.90044155825, 22.532320952859 ],
        [ 113.90083214231, 22.533165809518 ],
        [ 113.9011806652, 22.533774556122 ],
        [ 113.90125045846, 22.534623275211 ],
        [ 113.90130640519, 22.536433812298 ],
        [ 113.90130704509, 22.539986671206 ],
        [ 113.90117557948, 22.543374205816 ],
        [ 113.90135730717, 22.544242773834 ],
        [ 113.9064674749, 22.548641463915 ],
        [ 113.90768961915, 22.549590530952 ],
        [ 113.90878672871, 22.550533993584 ]
      ]
    }
  }]

// heatMap部分
 const clearOverlays = () => {
      map.value.clearOverlays()
  }
  // 添加彩虹渐变线
  function addLineRainbow() {
    const lineLayer = new mapvgl.LineRainbowLayer({
        style: 'normal', // road, arrow, normal
        width: 11,
        //对应预警颜色
        color: ['#02a7f0', '#f4c383', '#FFFF00', '#ffff00', '#d9021d'],
        enablePicked: true,  // 是否可以拾取
        selectedIndex: -1, // 选中项
        onClick: (e) => { // 点击事件
          if(props.isShowRightPanel && e.dataIndex === 0) {
            // console.log("e: ", e)
            emits('clickHandle')
          }
        },
    });
    lineLayer.setData(data);
    view.addLayer(lineLayer);
  }

  function addIcon() {
    var layer = new mapvgl.IconLayer({
      width: 40,
      height: 42,
      offset: [0, 0],
      icon: props.constructructionIcon,
      enablePicked: true, // 是否可以拾取
      selectedIndex: -1, // 选中项
      selectedColor: '#ff0000', // 选中项颜色
      autoSelect: true, // 根据鼠标位置来自动设置选中项
      onClick: (e) => { // 点击事件
          console.log(e)
      },
  });
  const data = [{
    geometry: {
        type: 'Point',
        coordinates: [113.90125045846, 22.534623275211]
    }
  }]
    layer.setData(data);
    view.addLayer(layer);

  }
const valueList = [0, 20, 40, 60, 80, 90, 100]
// 清除上一次的路线标记
const clearRoute = () => {
  if (!map.value) return;
  routeMarkers.value.forEach(marker => {
    map.value.removeOverlay(marker);
  });
  routeMarkers.value = [];
};

// 在地图上标记新的路程
const drawRoute = (points: { lng: number, lat: number, color: string }[]) => {
    clearRoute();
    if (points.length < 2) {
        console.log('drawRoute: Not enough points to draw a route.');
        return;
    }
    // // 构建数据格式以适应 mapvgl.LineRainbowLayer
 for (let i = 0; i < points.length - 1; i++) {
    const segmentPath = [
      new BMapGL.Point(points[i].lng, points[i].lat),
      new BMapGL.Point(points[i + 1].lng, points[i + 1].lat),
    ];
    const segmentStyle = {
      strokeColor: points[i].color || points[i + 1].color || "blue",
      strokeWeight: 11,
      strokeOpacity: 0.9
    };
    const segmentPolyline = new BMapGL.Polyline(segmentPath, segmentStyle);

    segmentPolyline.addEventListener('click', () => {
      emit('routeClick', { start: points[i], end: points[i + 1] });
    });

    routeMarkers.value.push(segmentPolyline);
    map.value.addOverlay(segmentPolyline);
  }
};



// 页面加载初始
onMounted(() => {
  initMap();
});

// 页面销毁
onUnmounted(() => {
  clearPointers();
});

// 导出全局方法
defineExpose({
  addWaves,
  removeWaves,
  initPointers,
  addMarker,
  clearPointers,
  zoomToLocation,
  addPolyline,
  addMarkerByImage,
  clearOverlays,
  drawRoute,
  clearRoute
});
</script>

<style scoped lang="scss">
#bdMap {
  width: 100%;
  height: 100%;
  overflow: hidden;
  margin: 0 auto;
  padding: 0;
}

/* 信息框样式 */
#infoBox {
  pointer-events: auto; /* 允许信息框接收点击事件 */
  cursor: pointer; /* 鼠标悬停时显示为手型 */
}
</style>

<style lang="scss">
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
  height: 100%;
  border-radius: 50%;
  position: absolute;
  top: 0px;
  left: 0px;
}
.dot > .before::after {
  content: '';
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  opacity: 0.7;
  animation: scale 1.5s infinite cubic-bezier(0, 0, 0.49, 1.02);
}
.dot > .after {
  width: 100%;
  height: 100%;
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
