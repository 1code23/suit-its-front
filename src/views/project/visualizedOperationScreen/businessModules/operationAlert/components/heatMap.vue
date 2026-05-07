<template>
  <div class="Bmap-container">
    <div :id="mapId" class="map" style="width: 100%;height: 100%;"></div>
      <div class="legend">
          <div class="colors">
            <div  v-for="(item, index) in legendList" :key="index"><div>{{ item.label }}</div><div class="color" :style="{background: item.color}"></div></div>
          </div>
      </div>
      <!-- 跟随点移动的弹窗 -->
    <div
    v-if="infoBoxVisible"
    id="infoBox"
    :style="infoBoxStyle"
    >
    <slot name="infoPopup" :close="hideInfoBox" :info="infoContent.detailObj" :data="infoContent.detailType"></slot>
  </div>
  </div>
</template>
<script lang="ts">
export default {
  name: 'BMapVue'
}
</script>
<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';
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
  isAddLineRainbow: {
    type: Boolean,
    default: true
  },
   markerIcon: {
    type: String,
    default: ''
  },
  markerLongitude: {
    type: Number,
    default: 0
  },
  markerLatitude: {
    type: Number,
    default: 0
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
})
const mapId = computed(() => {
  return props.id
})
const emits = defineEmits(['clickHandle', 'handleClick'])
  onMounted(() => {
    nextTick(() => {
      if(mapId.value) {
        initMap();
      }
    })
  })
  onUnmounted(() => {
      if (props.isAddClickEvent) {
          map.removeEventListener('click')
      }
  })
  const legendList = [{label:"蓝色预警",color:'#02a7f0'},{label:"橙色预警",color:'#f4c383'}, {label:'黄色预警',color:'#ffff00'}, {label:'红色预警',color:'#d9021d'}]


  let map = null as any;
  let view = null as any
  function initMap() {
    const BMapGL = (window as any).BMapGL;
    map = new BMapGL.Map(mapId.value);
    map.enableScrollWheelZoom(true);
    map.centerAndZoom(new BMapGL.Point(111.67715,22.285276), 16);
    map.centerAndZoom(new BMapGL.Point(props.markerLongitude, props.markerLatitude), 16);  // 使用父组件传递的经纬度
    map.enableScrollWheelZoom(true);
    // map.setTilt(55);
    view = new mapvgl.View({
      map: map
    });
    if (props.isAddLineRainbow) {
        addLineRainbow(sectionGisData);
    }
    if(props.constructructionIcon) {
      setTimeout(() => {
        addIcon()
      },300)
    }
    if (props.isAddClickEvent) {
        map.addEventListener("click", event => {
            emits('handleClick', event)
        });
    }
    // 父组件传递了图片和经纬度时，添加图片标记
    if (props.markerIcon && props.markerLongitude && props.markerLatitude) {
      addMarkerByImage(props.markerIcon, props.markerLongitude, props.markerLatitude, 40, 42);
    }
  }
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

  // 某路段百度地图坐标数据
  const sectionGisData = [
    {
      geometry: {
        type: 'LineString',
        coordinates: [
          [ 111.676333,22.284616 ],
          [ 111.676602,22.284833 ],
          [ 111.676602,22.284833 ],
          [ 111.676602,22.284833 ],
          [ 111.677114,22.285251 ],
        ]
      }
    }
  ]

  // 添加彩虹渐变线
  function addLineRainbow(data:any) {
    const lineLayer = new mapvgl.LineRainbowLayer({
        style: 'normal', // road, arrow, normal
        width: 11,
        //对应预警颜色
        color: ['#d9021d'],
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
// 添加图片标记
  const addMarkerByImage = (image, x, y, width, height, imageOffsetX = 0, imageOffsetY = 0) => {
      const BMapGL = (window as any).BMapGL;
      const icon = new BMapGL.Icon(image, new BMapGL.Size(width, height), { anchor: new BMapGL.Size(imageOffsetX, imageOffsetY) });
      const point = new BMapGL.Point(x, y);
      const marker = new BMapGL.Marker(point, { icon });
      map.addOverlay(marker);
  }
  const clearOverlays = () => {
      map.clearOverlays()
  }
// 跟随点移动弹窗start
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
let dilogMap=ref(null)
const showInfoBox = (lng: number, lat: number) => {
  const point = new BMapGL.Point(lng, lat);
  const pixel = map.pointToPixel(point);
  infoBoxVisible.value = true;
  updateInfoBoxPosition(pixel);
  recenterMap(lng, lat);
};
// 重新初始化地图但保留标记点和轨迹线
const recenterMap = (lng: number, lat: number, zoomLevel = 15) => {
  map.centerAndZoom(new BMapGL.Point(lng, lat), zoomLevel);
};

// 更新信息框位置
const updateInfoBoxPosition = (pixel: BMapGL.Pixel) => {
  infoBoxStyle.value = {
    position: 'absolute',
    left: `${pixel.x + 10}px`, // 适当偏移以确保信息框显示在标记旁边
    top: `${pixel.y - 400}px`,
    backgroundColor: 'white',
    border: '1px solid #ccc',
    padding: '0px',
    boxShadow: '0 2px 12px 0 rgba(0, 0, 0, 0.1)',
    zIndex: 1000,
  };
  console.log(infoBoxVisible.value, infoBoxStyle.value);
};
// 隐藏信息框
const hideInfoBox = () => {
  emit('inforDialogClose');
  infoBoxVisible.value = false;
};
// 监听地图中心变化事件
if (map) {
  map.addEventListener('center_changed', () => {
    if (props.infoLng !== null && props.infoLat !== null) {
      const point = new BMapGL.Point(props.infoLng, props.infoLat);
      const pixel = map.value.pointToPixel(point);
      updateInfoBoxPosition(pixel);
    }
  });
}
// 跟随点移动弹窗end
  defineExpose({
      addMarkerByImage,
      clearOverlays
  })
</script>
<style lang="scss" scoped>
/*去除下标*/
:deep(.BMap_cpyCtrl) {
  display: none;
}
:deep(.anchorBL) {
  display: none;
}

.Bmap-container {
  width: 100%;
  height: 100%;
  position: relative;

  #map {
    width: 100%;
    height: 100%;
  }

  .legend {
      width: 135px;
      height:80px;
      background: rgba(255, 255, 255, 0.8);
      border-radius: 7px;
      position: absolute;
      bottom: 13px;
      left: 8px;
      z-index: 10;
      padding-left: 6px;
      .colors {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding:0px 3px;
        flex-wrap: wrap;
        font-size:12px;
        .color {
          width: 22px;
          height: 16px;
        }
      }
    .values {
      display: flex;
      font-size: 12px;
      width: 147px;
      justify-content: space-between;
      margin-top: 5px;
    }
  }
}
</style>
