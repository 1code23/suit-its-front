<template>
  <div id="bdMap"></div>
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
// import InfoPopup from './InfoPopup.vue';
declare const BMapGL: any;

const props = defineProps({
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
    default: 400,
  },
});

const emit = defineEmits(['markerClick', 'polylineClick']);

const centerLngCur = ref(props.centerLng);
const centerLatCur = ref(props.centerLat);
const map = ref(null);
const infoBoxVisible = ref(false); // 控制信息框显示
const infoBoxStyle = ref({}); // 信息框样式
// 使用 watch 来监听 infoLng 和 infoLat 的变化
watch(() => [props.infoLng, props.infoLat], ([lng, lat]) => {
  if (lng !== null && lat !== null) {
    showInfoBox(lng, lat);
  } else {
    hideInfoBox();
  }
});
// 显示信息框
const showInfoBox = (lng: number, lat: number) => {
  const point = new BMapGL.Point(lng, lat);
  const pixel = map.value.pointToPixel(point);
  updateInfoBoxPosition(pixel);
  infoBoxVisible.value = true;
  recenterMap(lng, lat);
};
// 更新信息框位置
const updateInfoBoxPosition = (pixel: BMapGL.Pixel) => {
  infoBoxStyle.value = {
    position: 'absolute',
    left: `${pixel.x + 10}px`, // 适当偏移以确保信息框显示在标记旁边
    top: `${pixel.y + props.top}px`,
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

// 初始化地图
const initMap = () => {
  map.value = new BMapGL.Map("bdMap");
  map.value.disableContinuousZoom(); // 禁止双击平滑缩放
  map.value.disableDoubleClickZoom(); // 禁止双击缩放
  map.value.enableAutoResize(); // 自动适应容器尺寸
  const point = new BMapGL.Point(props.centerLng, props.centerLat);
  map.value.centerAndZoom(point, 12); // 缩放比例
  map.value.enableScrollWheelZoom(true);
  map.value.getPanes().floatShadow.style.display = 'none'; // 去掉相关阴影效果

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
};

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
const recenterMap = (lng: number, lat: number, zoomLevel: number = 15) => {
  map.value.centerAndZoom(new BMapGL.Point(lng, lat), zoomLevel);
};

// 只缩放到指定位置，不重新初始化地图
const zoomToLocation = (lng: number, lat: number) => {
  recenterMap(lng, lat);
  // 重新添加标记点和轨迹线
  initPointers(props.cameraPoints);
  addPolyline(props.historicalPoints);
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
