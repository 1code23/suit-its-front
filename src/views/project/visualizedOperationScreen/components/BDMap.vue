<!--
1、初始中心点
2、撒点
3、撒点特效
4、路线着色
5、弹窗
-->
<template>
  <div id="bdMap"></div>
</template>

<script setup lang="ts">
import { PropType, ref, defineProps, defineExpose } from 'vue';
import { Pointer, Circle } from '@/types/api/map/baidu';
import { MapTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import bdData from './baidu.json';
import { coordTransform } from '@/views/project/visualizedOperationScreen/hook/coordtransform';
declare const BMapGL: any;
declare const Cluster: any;
let map: any;
const POIS = ref<any[]>([]);
const { wgs84tobd09 } = coordTransform();

let props = defineProps({
  center: {
    type: Object as PropType<{ lng: number; lat: number }>,
    default: null
  },
  zoomLevel: {
    type: Number,
    default: 11
  }
});

// 初始化地图
const initMap = () => {
  map = new BMapGL.Map('bdMap');
  map.disableContinuousZoom(); //禁止双击平滑缩放
  map.disableDoubleClickZoom(); //禁止双击缩放
  map.enableAutoResize(); //自动适应容器尺寸
  if (props.center) {
    const point = new BMapGL.Point(props.center.lng, props.center.lat);
    map.centerAndZoom(point, props.zoomLevel);
  }
  map.enableScrollWheelZoom(true);
  map.getPanes().floatShadow.style.display = 'none'; //去掉相关阴影效果
  // addClusterData();
};
// 地图上添加marker
const addMarker = (
  pointer: Pointer,
  handleEvent?: (
    pointer: Pointer,
    eventType: 'click' | 'mouseover' | 'mouseout'
  ) => void, iconWidth?: number
) => {
  iconWidth = iconWidth ? iconWidth : 30;
  const arr = wgs84tobd09(Number(pointer.lng), Number(pointer.lat));
  const pt = new BMapGL.Point(arr[0], arr[1]);
  // console.log('pt', pt)
  const myIcon = new BMapGL.Icon(pointer.iconSrc, new BMapGL.Size(iconWidth, iconWidth));
  const marker = new BMapGL.Marker(pt, {
    icon: myIcon,
    // offset: new BMapGL.Size(Math.random() * 20 - 10, Math.random() * 20 - 10) // 随机偏移
  });
  (pointer.eventTypeList || []).forEach(eventType => {
    marker.addEventListener(eventType, () => {
      handleEvent?.(pointer, eventType as 'click' | 'mouseover' | 'mouseout');
    });
  });
  pointer.marker = marker;
  map.addOverlay(marker);
  return marker;
};
// 添加多个marker
const addMarkers = (
  pointers: Pointer[],
  key: string,
  handleEvent?: (
    pointer: Pointer,
    eventType: 'click' | 'mouseover' | 'mouseout'
  ) => void, iconWidth?: number
) => {
  const markers: any[] = [];
  pointers.forEach((item: any) => markers.push(addMarker(item, handleEvent, iconWidth)));
  setMarkOverlays(markers, key, 'point');
};

// 清除所有marker
const removeAllMarkers = () => {
  const allOverlays = map.getOverlays();
  allOverlays.forEach((overlay: any) => {
    if (overlay instanceof BMapGL.Marker) {
      map.removeOverlay(overlay);
      overlaysData.value.delete(`-${MapTypeEnum.POINT}`);
    }
  });
};

// 移除markers
const removeMarkers = (key: string) => {
  const overlays = overlaysData.value.get(`${key}-${MapTypeEnum.POINT}`);
  if (overlays) {
    overlays.forEach((overlay: any) => {
      map.removeOverlay(overlay);
    });
    // console.log('移除markers成功！');
    overlaysData.value.delete(`${key}-${MapTypeEnum.POINT}`);
  }
};

// 地图上添加circle
const addCircle = (circleParams: Circle, stylesParams?: any) => {
  const styles = {
    strokeColor: stylesParams?.strokeColor || '#4f7aff', // 圆形边线颜色
    strokeWeight: stylesParams?.strokeWeight || 2, // 圆形边线的宽度，以像素为单位
    strokeOpacity: stylesParams?.strokeOpacity || 1, // 圆形边线透明度，取值范围0 - 1
    fillColor: stylesParams?.fillColor || '#4f7aff', // 圆形填充颜色
    fillOpacity: stylesParams?.fillOpacity || 0.05 // 圆形填充透明度，取值范围0 - 1
  };
  const arr = wgs84tobd09(Number(circleParams.lng), Number(circleParams.lat));
  const pt = new BMapGL.Point(arr[0], arr[1]);
  const circle = new BMapGL.Circle(
    pt,
    circleParams.radius || 5000,
    styles
  );
  map.addOverlay(circle);
  return circle;
};
// 添加多个circle
const addCircles = (circles: Circle[], key: string, stylesParams?: any) => {
  const circlesInstance: any[] = [];
  circles.forEach((item: any) =>
    circlesInstance.push(addCircle(item, stylesParams))
  );
  setMarkOverlays(circlesInstance, key, 'circle');
};
// 移除circle
const removeCircles = (key: string) => {
  const overlays = overlaysData.value.get(`${key}-${MapTypeEnum.CIRCLE}`);
  if (overlays) {
    overlays.forEach((overlay: any) => {
      map.removeOverlay(overlay);
    });
    overlaysData.value.delete(`${key}-${MapTypeEnum.CIRCLE}`);
  }
};
// 清除所有circle
const removeAllCircles = () => {
  const allOverlays = map.getOverlays();
  allOverlays.forEach((overlay: any) => {
    if (overlay instanceof BMapGL.Circle) {
      map.removeOverlay(overlay);
      overlaysData.value.delete(`-${MapTypeEnum.CIRCLE}`);
    }
  });
};

const addMarkerAndWave = (
  pointer: Pointer,
  key: string,
  handleEvent?: (
    pointer: Pointer,
    eventType: 'click' | 'mouseover' | 'mouseout'
  ) => void
) => {
  addMarkers([pointer], key, handleEvent);
  addWaves([pointer]);
};

// 添加标点波纹效果
const addWaves = (pointers: Pointer[]) => {
  setTimeout(() => {
    pointers.forEach((pointer: Pointer) => {
      pointer.color = pointer.color || 'red';
      let divElement = document.createElement('div');
      divElement.className = 'before';
      let divElement2 = document.createElement('div');
      divElement2.className = 'after';
      if (pointer.marker.domElement) {
        pointer.marker.domElement.innerHtml =
          pointer.marker.domElement?.childNodes[0] || '';
        pointer.marker.domElement.appendChild(divElement);
        pointer.marker.domElement.appendChild(divElement2);
        pointer.marker.domElement.className = '';
        pointer.marker.domElement.className = `dot ${pointer.color || ''}`;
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
    if (pointer.marker) {
      const childNodes = pointer.marker.domElement.childNodes;
      if (childNodes) pointer.marker.domElement.innerHTML = '';
    }
  });
};
// 添加轨迹线
const addPolyline = (
  pointers: Pointer[],
  key: string,
  type: MapTypeEnum,
  lineColor?: string
) => {
  const points = pointers.map(
    pointer => {const arr = wgs84tobd09(Number(pointer.lng), Number(pointer.lat));
      return new BMapGL.Point(arr[0], arr[1]);}
  );
  const styles = {
    strokeColor: lineColor || '#ff0000', // 没有默认为红色
    strokeWeight: 10,
    strokeOpacity: 0.8
  };
  const drawPolyline = new BMapGL.Polyline(points, styles);
  map.addOverlay(drawPolyline);
  setMarkOverlays(drawPolyline, key, type);
  console.log('drawPolyline', map.getOverlays());
};
// 移除轨迹线
const removePolyline = (key: string) => {
  const overlay = overlaysData.value.get(`${key}-${MapTypeEnum.LINE}`);
  if (overlay) {
    map.removeOverlay(overlay);
    overlaysData.value.delete(`${key}-${MapTypeEnum.LINE}`);
  }
};
// 清除所有轨迹线
const removeAllLines = () => {
  const allOverlays = map.getOverlays();
  allOverlays.forEach((overlay: any) => {
    if (overlay instanceof BMapGL.Polyline) {
      map.removeOverlay(overlay);
      overlaysData.value.delete(`-${MapTypeEnum.LINE}`);
    }
  });
};
// 清除所有覆盖物
const clearOverlays = () => {
  map.clearOverlays();
  overlaysData.value.clear();
  console.log('overlaysData', overlaysData.value);
};
// 重新初始化地图但保留标记点和轨迹线
const recenterMap = (lng: number, lat: number, zoomLevel = 15) => {
  const arr = wgs84tobd09(Number(lng), Number(lat))
  const pt = new BMapGL.Point(arr[0], arr[1])
  map.centerAndZoom(pt, zoomLevel);
};

// 添加地图中心变化事件
const addCenterChangedEvent = (callback: any, lng: number, lat: number, width: number) => {
  // 监听地图拖拽
  map.addEventListener('dragging', () => callback({ lng, lat, width }));
  // 监听地图缩放
  map.addEventListener('zoomend', () => callback({ lng, lat, width }));
  // 监听地图中心点变化
  map.addEventListener('center_changed', () => callback({ lng, lat, width }));
  return callback;
};
// 移除地图中心变化事件
const removeCenterChangedEvent = (callback: any) => {
  map.removeEventListener('dragging', callback);
  map.removeEventListener('zoomend', callback);
  map.removeEventListener('center_changed', callback);
};
const overlaysData = ref<any>(new Map()); // 地图上所有覆盖物数据
// 添加单个点位或线段
const setMarkOverlays = (
  instance: any,
  key: string,
  type: MapTypeEnum | string
) => {
  overlaysData.value.set(`${key}-${type}`, instance);
};

// 返回地图对象
const getMap = () => {
  return map;
};
const cluster = ref<any>(null); // 聚合点对象
// 添加聚合数据
const addClusterData = () => {
  if (cluster.value) {
    return;
  }
  console.log('bdData', bdData);
  cluster.value = new Cluster.View(map,{
    clusterMinPoints:3,
    clusterRadius:60, // 聚合算法的可聚合距离，即距离小于该值的点会聚合至一起，默认为60，以像素为单位
    clusterListChildren: 10, // 是否显示聚合点内的子点，默认为false
  });
  cluster.value.on(Cluster.ClusterEvent.CLICK, e => {
    // console.log('ClusterEvent.CLICK', e.target.getMarkers());
  });
  cluster.value.on(Cluster.ClusterEvent.MOUSE_OVER, (e) => {
    console.log('聚合数据00', e);
  });
  cluster.value.on(Cluster.ClusterEvent.MOUSE_OUT, e => {
    // console.log('ClusterEvent.MOUSEOUT', e);
  });
  // const points = Cluster.pointTransformer(POIS, function (data) {
  //   return {
  //     point: [data.location.lng, data.location.lat],
  //     properties: {
  //       name: data.name,
  //       address: data.address,
  //       province: data.province,
  //       city: data.city,
  //       area: data.area
  //     }
  //   };
  // });
  cluster.value.setData(bdData);
};
// 移除聚合数据
const removeCluster = () => {
  cluster.value && cluster.value.destroy();
  cluster.value = null;
};
// 绘制线路
let lineLayers = new Map(); // 用于存储多个线路
let lineLayersKeyAreas = new Map(); // 用于存储重点区域的多个线路
// 不支持颜色渐变的划线
const addLineLayerOld = (lineData, key, options = {}) => {
  let enablePicked = true;// 是否启用选中功能，允许用户点击选中线段，默认为 true
  let autoSelect = true;// 是否自动选择线段，选中后会高亮显示，默认为 true
  let pickWidth = 30;// 选中区域的宽度，以像素为单位，默认为 30
  let pickHeight = 30;// 选中区域的高度，以像素为单位，默认为 30
  let selectedColor = 'yellow';// 选中项的颜色，用于高亮显示被选中的线段，默认为 'yellow'
  let style = {// 线段的样式配置
    borderColor: 'red',// 线段的边框颜色，默认为 'red'
    borderWeight: 0,// 边框的宽度，以像素为单位，默认为 0
    strokeWeight: 2,// 中间部分的宽度，通常用于设置线段的粗细，默认为 2
    strokeStyle: 'solid',// 线段的样式，可以是实线solid、虚线dashed等，默认为 'dashed'
    strokeColor: [// 线段的颜色配置
        'case',// 使用条件语句
        ['boolean', ['feature-state', 'picked'], false],// 检查是否被选中
        '#6704ff',// 默认颜色
        ['match', ['get', 'alertLevel'],// 根据alertLevel字段匹配颜色
            1, 'red',
            2, 'orange',
            3, 'green',
            'blue'
        ]
    ]
  };
  if (options.lineStyle) {
      const {
          enablePicked: newEnablePicked = true,
          autoSelect: newAutoSelect = true,
          pickWidth: newPickWidth = 30,
          pickHeight: newPickHeight = 30,
          selectedColor: newSelectedColor = 'yellow',
          style: newStyle = {
              borderColor: 'red',
              borderWeight: 0,
              strokeWeight: 2,
              strokeStyle: 'solid',
              strokeColor: [
                  'case',
                  ['boolean', ['feature-state', 'picked'], false],
                  '#6704ff',
                  ['match', ['get', 'alertLevel'],
                      1, 'red',
                      2, 'orange',
                      3, 'green',
                      'blue'
                  ]
              ]
          }
      } = options.lineStyle;

      enablePicked = newEnablePicked;
      autoSelect = newAutoSelect;
      pickWidth = newPickWidth;
      pickHeight = newPickHeight;
      selectedColor = newSelectedColor;
      style = newStyle;
  }
  const lineLayer = new BMapGL.LineLayer({
    enablePicked,
    autoSelect,
    pickWidth,
    pickHeight,
    selectedColor,
    style
  });

  lineLayer.setData(lineData);
  map.addNormalLayer(lineLayer);
  if(options.addLineType&&options.addLineType === 'KeyAreas'){
    lineLayersKeyAreas.set(key, lineLayer);
  }else{
    // 存储线路
    lineLayers.set(key, lineLayer);
  }
};
// 支持颜色渐变 start
type LineStyleOptions = {// 定义 lineStyle 类型
  enablePicked?: boolean;
  autoSelect?: boolean;
  pickWidth?: number;
  pickHeight?: number;
  selectedColor?: string;
  style?: {
    borderColor?: string;
    borderWeight?: number;
    strokeWeight?: number;
    strokeStyle?: string;
    strokeColor?: string;
  };
};
// 动态的颜色数据  方法2
const addLineLayer2 = (lineData: any, key: string, options: { lineStyle?: LineStyleOptions } = {}) => {
// const addLineLayer = (lineData, key, options = {lineStyle:{}}) => {
console.log(lineData,'lineData');
  let enablePicked = true;
  let autoSelect = true;
  let pickWidth = 30;
  let pickHeight = 30;
  let selectedColor = 'yellow';
  let style = {
    borderColor: 'red',
    borderWeight: 0,
    strokeWeight: 2,
    strokeStyle: 'solid',
    strokeColor: '#ff0000'
  };
  if (options.lineStyle) {
    const {
      enablePicked: newEnablePicked = true,
      autoSelect: newAutoSelect = true,
      pickWidth: newPickWidth = 30,
      pickHeight: newPickHeight = 30,
      selectedColor: newSelectedColor = 'yellow',
      style: newStyle = {
        borderColor: 'red',
        borderWeight: 0,
        strokeWeight: 2,
        strokeStyle: 'solid',
        strokeColor: '#ff0000'
      }
    } = options.lineStyle;

    enablePicked = newEnablePicked;
    autoSelect = newAutoSelect;
    pickWidth = newPickWidth;
    pickHeight = newPickHeight;
    selectedColor = newSelectedColor;
    style = {...style, ...newStyle };
  }

  lineData.features.forEach((feature: any) => {
    const colorArray = feature.colorArray;// 获取当前特征的颜色数组
    const coordinates = feature.geometry.coordinates;// 获取当前特征的坐标数组
    const segments = coordinates.length - 1;// 计算线段的段数

    for (let i = 0; i < segments; i++) {
      const ratio = (i / segments)*1;// 1 2 计算当前线段在总线段中的比例
      const colorIndex = Math.floor(ratio * (colorArray.length - 1));// 计算当前颜色索引
      const nextColorIndex = Math.min(colorIndex + 1, colorArray.length - 1);// 计算下一个颜色索引
      const segmentRatio = (ratio * (colorArray.length - 1)) % 2;// 计算当前线段在颜色过渡中的比例
      // 计算当前段的颜色
      const currentColor = colorArray[colorIndex];// 获取当前颜色
      const nextColor = colorArray[nextColorIndex];// 获取下一个颜色
      const color = interpolateColor(currentColor, nextColor, segmentRatio);// 插值计算当前线段的颜色

      const polyline = new BMapGL.Polyline([
        new BMapGL.Point(coordinates[i][0], coordinates[i][1]),// 线段的起点
        new BMapGL.Point(coordinates[i + 1][0], coordinates[i + 1][1])// 线段的终点
      ], {
        strokeColor: color,// 线段的颜色
        strokeWeight: style.strokeWeight,// 线段的粗细
        strokeOpacity: 0.8,// 线段的透明度
        strokeStyle: style.strokeStyle// 线段的样式
      });

      map.addOverlay(polyline);

      // 存储创建的 polyline
      const existingPolylines = lineLayers.get(key) || [];
      existingPolylines.push(polyline);
      lineLayers.set(key, existingPolylines);
    }
  });
};
const addLineLayer = (lineData:Array<any>, key:string, options = {} as any) => {
    let enablePicked = true;
    let autoSelect = true;
    let pickWidth = 30;
    let pickHeight = 30;
    let selectedColor = 'yellow';
    let style = {
      borderColor: 'red',
      borderWeight: 0,
      strokeWeight: 2,
      strokeStyle: 'solid',
      strokeColor: [
        'case',
        ['boolean', ['feature-state', 'picked'], false],
        '#6704ff',
        ['match', ['get', 'alertLevel'],
          1, 'red',
          2, 'orange',
          3, 'green',
          'blue'
        ]
      ]
    };

    if (options.lineStyle) {
      const {
        enablePicked: newEnablePicked = true,
        autoSelect: newAutoSelect = true,
        pickWidth: newPickWidth = 30,
        pickHeight: newPickHeight = 30,
        selectedColor: newSelectedColor = 'yellow',
        style: newStyle = {
          borderColor: 'red',
          borderWeight: 0,
          strokeWeight: 2,
          strokeStyle: 'solid',
          strokeColor: [
            'case',
            ['boolean', ['feature-state', 'picked'], false],
            '#6704ff',
            ['match', ['get', 'alertLevel'],
              1, 'red',
              2, 'orange',
              3, 'green',
              'blue'
            ]
          ]
        }
      } = options.lineStyle;

      enablePicked = newEnablePicked;
      autoSelect = newAutoSelect;
      pickWidth = newPickWidth;
      pickHeight = newPickHeight;
      selectedColor = newSelectedColor;
      style = newStyle;
    }

    const lineLayer = new BMapGL.LineLayer({
      enablePicked,
      autoSelect,
      pickWidth,
      pickHeight,
      selectedColor,
      style
    });

    lineLayer.setData(lineData);
    map?.addNormalLayer(lineLayer);

    // const targetMap = options.addLineType === 'KeyAreas' ? this.lineLayersKeyAreas : this.lineLayers;
    const targetMap = options.addLineType === 'KeyAreas' ? lineLayersKeyAreas : lineLayers;
    targetMap.set(key, lineLayer);
  };
// 动态的颜色数据 方法1
// const addLineLayer = (lineData: any, key: string, options: { lineStyle?: LineStyleOptions } = {}) => {
//   console.log(lineData, 'lineData');
//   let enablePicked = true;
//   let autoSelect = true;
//   let pickWidth = 30;
//   let pickHeight = 30;
//   let selectedColor = 'yellow';
//   let style = {
//     borderColor: 'red',
//     borderWeight: 0,
//     strokeWeight: 2,
//     strokeStyle: 'solid',
//     strokeColor: '#ff0000'
//   };
//   if (options.lineStyle) {
//     const {
//       enablePicked: newEnablePicked = true,
//       autoSelect: newAutoSelect = true,
//       pickWidth: newPickWidth = 30,
//       pickHeight: newPickHeight = 30,
//       selectedColor: newSelectedColor = 'yellow',
//       style: newStyle = {
//         borderColor: 'red',
//         borderWeight: 0,
//         strokeWeight: 2,
//         strokeStyle: 'solid',
//         strokeColor: '#ff0000'
//       }
//     } = options.lineStyle;

//     enablePicked = newEnablePicked;
//     autoSelect = newAutoSelect;
//     pickWidth = newPickWidth;
//     pickHeight = newPickHeight;
//     selectedColor = newSelectedColor;
//     style = {...style, ...newStyle };
//   }

//   lineData.features.forEach((feature: any) => {
//     const colorArray = feature.colorArray;
//     const coordinates = feature.geometry.coordinates;
//     const segments = coordinates.length - 1;

//     // 假设从 feature 中获取 linearTexture 和 gradientColor，这里简单模拟案例中的配置
//     const linearTexture = feature.linearTexture || [[0, '#ff0000'], [0.2, '#ffd654'], [1, '#00ff00']];
//     // const gradientColor = feature.gradientColor || [0.9, 0.5, 0.1];

// // [0, '#ff0000']表示在渐变的起始位置（比例为 0）
// // [0.2, '#ffd654'] 以从起始位置（红色）到 0.2 这个位置，颜色逐渐从红色变化为黄色。
// // [1, '#00ff00'] 从 0.2 这个位置到结束位置（比例为 1），颜色逐渐从黄色变化为绿色。

//     for (let i = 0; i < segments; i++) {
//       // 根据案例中的逻辑计算颜色
//       const ratio = (i / segments);
//       const colorIndex = Math.floor(ratio * (linearTexture.length - 1));
//       const nextColorIndex = Math.min(colorIndex + 1, linearTexture.length - 1);
//       const segmentRatio = (ratio * (linearTexture.length - 1)) % linearTexture[nextColorIndex][0];

//       const currentColor = linearTexture[colorIndex][1];
//       const nextColor = linearTexture[nextColorIndex][1];
//       const color = interpolateColor(currentColor, nextColor, segmentRatio);

//       const polyline = new BMapGL.Polyline([
//         new BMapGL.Point(coordinates[i][0], coordinates[i][1]),
//         new BMapGL.Point(coordinates[i + 1][0], coordinates[i + 1][1])
//       ], {
//         strokeColor: color,
//         strokeWeight: style.strokeWeight,
//         strokeOpacity: 0.8,
//         strokeStyle: style.strokeStyle
//       });

//       map.addOverlay(polyline);

//       const existingPolylines = lineLayers.get(key) || [];
//       existingPolylines.push(polyline);
//       lineLayers.set(key, existingPolylines);
//     }
//   });
// };
// 写死的颜色数据
const addLineLayer1 = (lineData, key, options = {}) => {
  let enablePicked = true;// 是否启用选中功能，允许用户点击选中线段，默认为 true
  let autoSelect = true;// 是否自动选择线段，选中后会高亮显示，默认为 true
  let pickWidth = 30;// 选中区域的宽度，以像素为单位，默认为 30
  let pickHeight = 30;// 选中区域的高度，以像素为单位，默认为 30
  let selectedColor = 'yellow';// 选中项的颜色，用于高亮显示被选中的线段，默认为 'yellow'
  let style = {// 线段的样式配置
    borderColor: 'red',// 线段的边框颜色，默认为 'red'
    borderWeight: 0,// 边框的宽度，以像素为单位，默认为 0
    strokeWeight: 2,// 中间部分的宽度，通常用于设置线段的粗细，默认为 2
    strokeStyle: 'solid',// 线段的样式，可以是实线solid、虚线dashed等，默认为 'dashed'
    // strokeColor: [// 线段的颜色配置
    //     'case',// 使用条件语句
    //     ['boolean', ['feature-state', 'picked'], false],// 检查是否被选中
    //     '#6704ff',// 默认颜色
    //     ['match', ['get', 'alertLevel'],// 根据alertLevel字段匹配颜色
    //         1, 'red',
    //         2, 'orange',
    //         3, 'green',
    //         'blue'
    //     ]
    // ]
    strokeColor: '#ff0000'
  };
  if (options.lineStyle) {
      const {
          enablePicked: newEnablePicked = true,
          autoSelect: newAutoSelect = true,
          pickWidth: newPickWidth = 30,
          pickHeight: newPickHeight = 30,
          selectedColor: newSelectedColor = 'yellow',
          style: newStyle = {
              borderColor: 'red',
              borderWeight: 0,
              strokeWeight: 2,
              strokeStyle: 'solid',
              // strokeColor: [
              //     'case',
              //     ['boolean', ['feature-state', 'picked'], false],
              //     '#6704ff',
              //     ['match', ['get', 'alertLevel'],
              //         1, 'red',
              //         2, 'orange',
              //         3, 'green',
              //         'blue'
              //     ]
              // ]
              strokeColor: '#ff0000'//红色
          }
      } = options.lineStyle;

      enablePicked = newEnablePicked;
      autoSelect = newAutoSelect;
      pickWidth = newPickWidth;
      pickHeight = newPickHeight;
      selectedColor = newSelectedColor;
      // style = newStyle;
      style = { ...style, ...newStyle };
  }
  // 创建渐变色数组
  // const gradientColors = ['#00ff00', '#0000ff']; // 可以根据需要修改颜色 //ff0000红色 00ff00绿色 0000ff蓝色
  const gradientColors = ['#ff0000', '#00ff00', '#0000ff']; // 可以根据需要修改颜色
// 处理每条路线
  lineData.features.forEach((feature: any) => {
    const coordinates = feature.geometry.coordinates;
    const segments = coordinates.length - 1;

    // 为每段路线创建一个 Polyline
    for (let i = 0; i < segments; i++) {
      const ratio = i / segments;
      const colorIndex = Math.floor(ratio * (gradientColors.length - 1));
      const nextColorIndex = Math.min(colorIndex + 1, gradientColors.length - 1);
      const segmentRatio = (ratio * (gradientColors.length - 1)) % 1;

      // 计算当前段的颜色
      const currentColor = gradientColors[colorIndex];
      const nextColor = gradientColors[nextColorIndex];
      const color = interpolateColor(currentColor, nextColor, segmentRatio);

      const polyline = new BMapGL.Polyline([
        new BMapGL.Point(coordinates[i][0], coordinates[i][1]),
        new BMapGL.Point(coordinates[i + 1][0], coordinates[i + 1][1])
      ], {
        strokeColor: color,
        strokeWeight: style.strokeWeight,
        strokeOpacity: 0.8,
        strokeStyle: style.strokeStyle
      });

      map.addOverlay(polyline);

      // 存储创建的 polyline
      const existingPolylines = lineLayers.get(key) || [];
      existingPolylines.push(polyline);
      lineLayers.set(key, existingPolylines);
    }
  });
};
// 添加颜色插值函数
const interpolateColor = (color1: string, color2: string, ratio: number) => {
  // 将十六进制颜色转换为RGB
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);

  // 计算插值颜色
  const r = Math.round(rgb1.r + (rgb2.r - rgb1.r) * ratio);
  const g = Math.round(rgb1.g + (rgb2.g - rgb1.g) * ratio);
  const b = Math.round(rgb1.b + (rgb2.b - rgb1.b) * ratio);

  // 转换回十六进制
  return rgbToHex(r, g, b);
};
// 辅助函数：十六进制转RGB
const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
};
// 辅助函数：RGB转十六进制
const rgbToHex = (r: number, g: number, b: number) => {
  return '#' + [r, g, b].map(x => {
    const hex = x.toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
};
// 支持颜色渐变 end
// 清除指定的线路
const removeLineLayer = (key,isKeyAreas = false) => {
  const lineLayer = isKeyAreas?lineLayersKeyAreas.get(key):lineLayers.get(key); // 根据 key 获取特定的线路
  // const lineLayer = lineLayers.get(key); // 根据 key 获取特定的线路
  if (lineLayer) {
    map.removeNormalLayer(lineLayer);
    lineLayers.delete(key); // 从存储中删除该线路
    console.log(`成功移除键为 ${key} 的线层。`);
  } else {
    console.error(`未找到对应的key: ${key}`);
  }
};
// 清空存储的线路 注意这里不包括重点区域线路
const removeAllLineLayers = () => {
  lineLayers.forEach((lineLayer, key) => {
    map.removeNormalLayer(lineLayer);
  });
  lineLayers.clear();
};
// 页面加载初始
onMounted(async () => {
  initMap();

});
// 页面销毁
onUnmounted(() => {});
// 导出全局方法
defineExpose({
  addWaves,
  removeWaves,
  addMarkers,
  addMarker,
  removeMarkers,
  removeAllMarkers,
  addPolyline,
  clearOverlays,
  recenterMap,
  addCenterChangedEvent,
  removeCenterChangedEvent,
  getMap,
  removePolyline,
  removeAllLines,
  addCircles,
  removeCircles,
  removeAllCircles,
  addMarkerAndWave,
  addLineLayer,
  removeLineLayer,
  removeAllLineLayers
});
</script>

<style scoped lang="scss">
#bdMap {
  width: 100%;
  height: 100%;
  overflow: hidden;
  margin: 0 auto;
  padding: 0;
  z-index: 0;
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
