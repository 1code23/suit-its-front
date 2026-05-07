<template>
  <div class="Bmap-container">
    <div :id="mapId" style="width: 100%;height: 100%;"></div>
    <div class="legend">
      <div class="left">
        <div>{{ name }}</div>
        <div>({{ unit }})</div>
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
  name: {
    type: String,
    default: '平均持续时长'
  },
  unit: {
    type: String,
    default: '小时'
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
  }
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

  let map = null as any;
  let view = null as any
  function initMap() {
    const BMapGL = (window as any).BMapGL;
    map = new BMapGL.Map(mapId.value);
    // map.enableScrollWheelZoom(true);
    map.centerAndZoom(new BMapGL.Point(113.90125045846, 22.534623275211), 16);
    // map.centerAndZoom(new BMapGL.Point(106.51239697428015, 29.617650121451547), 14);
    map.enableScrollWheelZoom(true);
    map.setTilt(55);
    view = new mapvgl.View({
      map: map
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
        map.addEventListener("click", event => {
            emits('handleClick', event)
        });
    }
  }

  // 84坐标
  const qhPoints = [
    // [ 113.897453691368824, 22.547451636484848 ],
    // [ 113.896360046038339, 22.54649034313703 ],
    // [ 113.895141014619, 22.545522083895392 ],
    // [ 113.892507906753252, 22.543265134296171 ],
    // [ 113.890794296872357, 22.541969478044766 ],
    // [ 113.890041980339291, 22.541049980059899 ],
    // [ 113.889860867099856, 22.54017924333181 ],
    // [ 113.889993219082484, 22.536793818932971 ],
    // [ 113.889993219082484, 22.533241213082349 ],
    // [ 113.889937491931889, 22.531430080687912 ],
    // [ 113.889867832993644, 22.530580241641292 ],
    // [ 113.889519538302409, 22.529967242984714 ],
    // [ 113.889129448248212, 22.529117403938095 ],
    // [ 113.888279609201589, 22.527536146039875 ],
    // [ 113.886997884737823, 22.52569715007014 ],
    // [ 113.885883341725872, 22.524436323287862 ],
    // [ 113.884664310306533, 22.523412336895621 ],
    // [ 113.883744812321666, 22.522827201814341 ]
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
        // [ 113.9038279774, 22.546424106129 ],
        // [ 113.9064674749, 22.548641463915 ],
        [ 113.90768961915, 22.549590530952 ],
        [ 113.90878672871, 22.550533993584 ]
      ]
    }
  }]

  // 添加彩虹渐变线
  function addLineRainbow() {
    const lineLayer = new mapvgl.LineRainbowLayer({
        style: 'normal', // road, arrow, normal
        width: 11,
        color: ['#63A103', '#ABCC78', '#FFFF00', '#F59A23', '#FF0000', '#FF0000'],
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
    // const BMapGL = (window as any).BMapGL;
    // // 创建小车图标
    // const myIcon = new BMapGL.Icon(props.constructructionIcon, new BMapGL.Size(40, 42));
    // // 创建Marker标注，使用小车图标
    // var pt = new BMapGL.Point(113.90125045846, 22.534623275211);
    // // var marker = new BMapGL.Marker(pt, {
    // //     icon: myIcon,
    // // });
    // var marker = new BMapGL.Marker3D(pt, 300, {
    //     icon: myIcon,
    // });
    // // marker.setTop()
    // console.log(marker)
    // // 将标注添加到地图
    // map.addOverlay(marker);
    // marker.setZIndex(999)
    // map.centerAndZoom(pt, 16);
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

  const legendList = ['#63A103', '#ABCC78', '#FFFF00', '#F59A23', '#FF0000', '#FF0000']
  const valueList = [0, 20, 40, 60, 80, 90, 100]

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
</style>
