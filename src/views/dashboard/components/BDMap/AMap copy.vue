<template>
  <div class="a-map-content">
    <div :id="mapId" class="map" style="width: 100%;height: 100%;"></div>
    <div class="legend">
      <div class="left">
        <div>{{ name }}</div>
        <div><span v-if="unit">({{ unit }})</span><span style="opacity:0" v-else>无单位</span></div>
      </div>
      <div class="right">
        <div class="colors">
          <div class="color" v-for="(item, index) in legendList" :key="index" :style="{background: item}"></div>
        </div>
        <div class="values">
          <div class="value" v-for="(value, index) in valueList" :key="index">
            {{ value }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';

const emits = defineEmits(['handleClick', 'clickHandle'])
const props = defineProps({
  name: {
    type: String,
    default: '平均持续时长'
  },
  unit: {
    type: String,
    default: '小时'
  },
  mapId: {
    type: String,
    default: 'map'
  },
  center: {
    type: Array,
    default: () => [113.89481843787257, 22.528382402518854]
  },
  zoom: {
    type: Number,
    default: 16
  },
  viewMode: {
    type: String,
    default: '3D'
  },
  constructructionIcon: {
    type: String,
    default: ''
  }
})
const AMap = (window as any).AMap;
let map = null as any
let markerList = [] as Array<any>
let polylineArr = [] as Array<any>
const legendList = ['#63A103', '#ABCC78', '#FFFF00', '#F59A23', '#FF0000', '#FF0000']
const valueList = [0, 20, 40, 60, 80, 90, 100]
// 临时假数据
const tempLineList = [
  { start: [113.88863363157456,22.51978349800509], end: [113.88955186935148,22.520367756232996] },
  { start: [113.88955186935148,22.520367756232996], end: [113.89076930958784,22.521390913801103] },
  { start: [113.89076930958784,22.521390913801103], end: [113.89188257831434,22.52265089897182] },
  { start: [113.89188257831434,22.52265089897182], end: [113.89316239715293,22.52448922662851] },
  { start: [113.89316239715293,22.52448922662851], end: [113.89401117409422,22.526070143980686] },
  { start: [113.89401117409422,22.526070143980686], end: [113.89440097516629,22.526919741736926] },
  { start: [113.89440097516629,22.526919741736926], end: [113.894748732737,22.52753279753012] },
  { start: [113.894748732737,22.52753279753012], end: [113.89481843787257,22.528382402518854] },
  { start: [113.89481843787257,22.528382402518854], end: [113.89487429595438,22.530193648359027] },
  { start: [113.89487429595438,22.530193648359027], end: [113.89487452093118,22.533746432606463] },
  { start: [113.89487452093118,22.533746432606463], end: [113.89474236857251,22.53713212608681] },
  { start: [113.89474236857251,22.53713212608681], end: [113.89492329409022,22.5380028943133] },
  { start: [113.89492329409022,22.5380028943133], end: [113.90001686468285,22.54247317320703] },
  { start: [113.90001686468285,22.54247317320703], end: [113.90123458114758,22.543441371907267] },
  { start: [113.90123458114758,22.543441371907267], end: [113.90232751437142,22.544402522932522] },
]
const tempColors = [
  ['rgb(99, 161, 3)', 'rgb(99, 161, 3)'],
  ['rgb(106, 165, 14)', 'rgb(123, 175, 42)'],
  ['rgb(121,173,40)', 'rgb(163, 199, 107)'],
  ['rgb(171, 204, 120)', 'rgb(194, 218, 88)'],
  ['rgb(194, 218, 88)', 'rgb(225, 237, 43)'],
  ['rgb(225, 237, 43)', 'rgb(250,250,68)'],
  ['rgb(250,250,68)', 'rgb(255, 255, 0)'],
  ['rgb(255, 255, 0)', 'rgb(249, 194, 21)'],
  ['rgb(249, 194, 21)', 'rgb(245, 154, 35)'],
  ['rgb(245, 154, 35)', 'rgb(245, 154, 35)'],
  ['rgb(245, 154, 35)', 'rgb(245, 154, 35)'],
  ['rgb(247, 122, 28)', 'rgb(252, 45, 10)'],
  ['rgb(255, 1, 0)', 'rgb(255, 0, 0)'],
  ['rgb(255, 1, 0)', 'rgb(255, 0, 0)'],
  ['rgb(255, 1, 0)', 'rgb(255, 0, 0)'],
]

onMounted(() => {
  initMap()
})

onUnmounted(() => {
  map.off("click", handleClick)
  for (const item of polylineArr) {
    item.off("click", clickHandle)
  }
})

const initMap = () => {
  markerList = []
  map = new AMap.Map(props.mapId, {
    resizeEnable: true,
    center: props.center,
    zoom: props.zoom,
    viewMode: props.viewMode,
    buildingAnimation: true,
    rotateEnable: true,
    pitchEnable: true,
    pitch: 55
  })
  addColoursLine()
  map.off("click", handleClick)
  map.on("click", handleClick)
  if(props.constructructionIcon) {
    setTimeout(() => {
      addIcon()
    },300)
  }
}

const handleClick = event => {
  emits('handleClick', event)
}

const clickHandle = event => {
  emits('clickHandle', event)
}

const addColoursLine = (data?: Array<any>, colors?: Array<any>) => {
  const dataList = data || tempLineList
  const colorList = colors || tempColors
  const lineDataList = [] as Array<any>
  for (let i = 0; i < dataList.length; i++) {
    const distance = AMap.GeometryUtil.distance(dataList[i].start, dataList[i].end)
    const granularity = Math.round(distance / 10)

    const x_cz = dataList[i].end[0] - dataList[i].start[0]
    const y_cz = dataList[i].end[1] - dataList[i].start[1]
    const x1 = x_cz / granularity
    const y1 = y_cz / granularity

    const colorArray = [] as Array<any>;
    colorList[i].forEach(item => {
      colorArray.push(item.substring(4, item.length - 1).split(',').map(item1 => Number(item1)));
    })
    const polygonArr_detail = [] as Array<any>;
    const colorList_detail = [] as Array<any>;

    colorList_detail.push(...interpolateColors(colorArray[0], colorArray[1], granularity))
    for(let j = 0; j < (granularity + 1); j++) {
      polygonArr_detail.push([
        dataList[i].start[0] + (x1 * j),
        dataList[i].start[1] + (y1 * j)
      ])
    }
    const strokeColors = colorList_detail.map(item => {
      return 'rgb(' + item.join(",") + ')';
    })
    lineDataList.push({ polygonArr_detail, strokeColors })
  }
  polylineArr = lineDataList.map(item => item.polygonArr_detail.map((item1, index1) => new AMap.Polyline({
    path: [item1, item.polygonArr_detail[index1 + 1] ? item.polygonArr_detail[index1 + 1]: item1],//线条path
    strokeColor: item.strokeColors[index1], //线颜色
    strokeOpacity: 1, //线透明度
    strokeWeight: 11,    //线宽
    isOutLine: true,
    borderWeight: 4,
    outlineColor: '#000000',
    lineCap: 'round'
  }))).flat()
  const mapOverLayer = new AMap.OverlayGroup();
  map.add(mapOverLayer)
  mapOverLayer.addOverlay(polylineArr);
  for (const item of polylineArr) {
    item.off("click", clickHandle)
    item.on("click", clickHandle)
  }
}

const addMarkerByImage = (image, x, y, width, height, imageOffsetX = 0, imageOffsetY = 0) => {
  const marker = new AMap.Marker({
    position: new AMap.LngLat(x, y),
    icon: new AMap.Icon({
      size: new AMap.Size(width, height),
      image,
      imageSize: new AMap.Size(width, height)
    }),
    offset: new AMap.Pixel(imageOffsetX, imageOffsetY)
  });
  map.add(marker)
  markerList.push(marker)
  return marker
}

const clearAllMarker = () => {
  map.remove(markerList);
  markerList = []
}

function addIcon() {
  addMarkerByImage(props.constructructionIcon, 113.90125045846, 22.534623275211, 40, 42, 0, 0)
}

defineExpose({
  addMarkerByImage,
  clearAllMarker
})

function interpolateColors(color1, color2, count) {
  // 确保颜色以数组形式输入，每个颜色由三个整数表示（0-255）
  if (!Array.isArray(color1) || !Array.isArray(color2)) {
    throw new Error("颜色应为数组形式，并包含三个整数值（0-255）");
  }

  if (color1.length !== 3 || color2.length !== 3) {
    throw new Error("每个颜色数组必须包含三个整数（红、绿、蓝分量）");
  }

  if (!color1.every(c => c >= 0 && c <= 255) || !color2.every(c => c >= 0 && c <= 255)) {
    throw new Error("颜色分量应在0到255之间");
  }

  // 如果 count 小于 1，直接返回空数组
  if (count < 1) {
    return [];
  }

  // 如果 count 为 1，返回中间颜色
  if (count === 1) {
    const midColor = [
      Math.round((color1[0] + color2[0]) / 2),
      Math.round((color1[1] + color2[1]) / 2),
      Math.round((color1[2] + color2[2]) / 2)
    ];
    return [midColor];
  }

  // 解包颜色值
  const [r1, g1, b1] = color1;
  const [r2, g2, b2] = color2;

  // 计算步长
  const step_r = (r2 - r1) / (count - 1);
  const step_g = (g2 - g1) / (count - 1);
  const step_b = (b2 - b1) / (count - 1);

  // 初始化结果数组
  const result = [] as Array<any>;

  // 生成中间颜色
  for (let i = 0; i < count; i++) {
    const r = Math.round(r1 + i * step_r);
    const g = Math.round(g1 + i * step_g);
    const b = Math.round(b1 + i * step_b);
    result.push([r, g, b]);
  }

  return result;
}
</script>

<style scoped lang="scss">
.a-map-content {
  width: 100%;
  height: 100%;
  position: relative;

  .map {
    width: 100%;
    height: 100%;
  }
  .legend {
    width: 242px;
    height: 56px;
    background: rgba(255, 255, 255, 0.8);
    border-radius: 7px;
    position: absolute;
    bottom: 13px;
    right: 8px;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    padding-left: 6px;

    .left {
      text-align: center;
      font-size: 12px;
      color: #262626;
      margin-right: 5px;
    }

    .colors {
      display: flex;
      padding-left: 3px;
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
:deep(.amap-logo) {
  display: none !important;
}
:deep(.amap-copyright) {
  display: none !important;
}
</style>
