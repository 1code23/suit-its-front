<template>
  <div style="height:100%;width:100%;position: relative;">
    <div :id="mapId" class="DrawCircuitComponents"></div>
    <div class="accidentBox" v-if="isShowAccident">
      <div :style="{ background: accidentBgColor }" class="accidentNum">{{accidentCount}}</div
      ><span>事故数</span>
    </div>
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
import useBaiduMap from '@/views/project/visualizedOperationScreen/components/useBaiduMap'
const bdMapCenter = { lng: 111.388205, lat: 22.248484 };
const bdMap = ref<any>(null);
const props = defineProps({
  name: {
    type: String,
    default: ''
  },
  unit: {
    type: String,
    default: ''
  },
  mapId: {
    type: String,
    default: 'bdMap'
  },
  accidentCount: {
    type: Number,
    default: 0
  },
  isShowAccident: {
    type: Boolean,
    default: false
  },
  accidentBgColor: {
    type: String,
    default: '#D9001B'
  }
});
const legendList = ['#63A103','#ABCC78','#FFFF00','#F59A23','#FF0000','#D9001B']
const valueList = [0, 20, 40, 60, 80, 90, 100]
const mapBaiduMethods = useBaiduMap(props.mapId,{
  center: bdMapCenter,
  zoom: 10,
  tilt:56,
  autoInit:true
})
interface LineGeometry {
  type: 'LineString'; // 固定为线字符串类型
  coordinates: number[][]; // 坐标点数组，每个点为 [经度, 纬度]
}

interface LineFeature {
  geometry: LineGeometry; // 线要素的几何信息
  id?: string | number;
  name?: string;
}

// data 的类型为 LineFeature 数组
type DrawLineData = LineFeature[];

interface LineStyleProps {
  width?: string | number; // 线宽（支持字符串如 '8' 或数字如 8）
  color?: string[]; // 渐变色数组（如 ['#63A103', '#FF0000']）
  style?: string, // road, arrow, normal
}

// 定义styleObj的类型：包含props字段，值为线样式配置
// interface LineStyleObj {
//   props: LineStyleProps;
// }

const DrawLine=(data:DrawLineData,key:string,styleObj:LineStyleProps)=>{
    mapBaiduMethods.addLineLayerGradient(
       data,
       key,
       {props:styleObj}
    )
}
const removeLine=(key:string)=>{
    // mapBaiduMethods.clearOverlays()
    mapBaiduMethods.removeLineLayer(key)
}

// 定义数字标记点数据类型
interface NumberMarker {
  lng: number;
  lat: number;
  value: number;
  text: string;
  [key: string]: any; // 其他可选属性
}

// 定义颜色规则类型
interface ColorRule {
  max: number;    // 最大值
  color: string;  // 对应的颜色
}

// 定义大小规则类型
interface SizeRule {
  max: number;    // 最大值
  size: number;   // 对应的尺寸
  fontSize: number;   // 对应的文字大小
  [key: string]: string | number; 
}

/**
 * 添加数字标记点到地图
 * @param data 标记点数据数组
 * @param key 图层唯一标识
 * @param colorRule 颜色规则数组
 * @param sizeRule 尺寸规则数组
 */
const addCountMarkers = (
  data: NumberMarker[],
  key: string,
  colorRule: ColorRule[],
  sizeRule: SizeRule[]
) => {
  // 调用百度地图方法
  mapBaiduMethods.addNumberMarkers(
    data,
    key,
    colorRule,
    sizeRule,
    onMarkerClick
  );
};
const onMarkerClick = (data: any) => {
  console.log(data, '标注点被点击了');
};
// 添加数字标记点到地图
const removeCountMarkers = (key: string) => {
  mapBaiduMethods.removeNumberMarkers(key);
};
// 清除所有渐变线段
const removeAllGradientLines = () => {
  mapBaiduMethods.clearAllGradientLines();
};
defineExpose({
  removeAllGradientLines,//清除所有渐变线段
  addCountMarkers,//添加数字标记点
  removeCountMarkers,//清除z指定数字标记点
  DrawLine,//绘制渐变线段
  removeLine//清除指定的渐变线路
});
</script>

<style scoped lang="scss">
// #bdMap {
//   width: 100%;
//   height: 100%;
//   overflow: hidden;
//   margin: 0 auto;
//   padding: 0;
//   z-index: 0;
// }
.DrawCircuitComponents{
  width: 100%;
  height: 100%;
  overflow: hidden;
  margin: 0 auto;
  padding: 0;
  z-index: 0;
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
  .accidentBox{
    position: absolute;
    bottom: 13px;
    left: 8px;
    z-index: 10;
    color: #262626;
    display: flex;
    align-items: center;
    font-weight: 400;
    font-size: 12px;
    .accidentNum{
      // box-shadow: 3px 3px 8px 1px rgba(75,23,23,0.5);
      // border: 1px solid #FF0000;
      color: #fff;
      margin-right: 8px;
      border-radius: 50%;
      padding: 5px;
      width: 20px;
      height: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
</style>