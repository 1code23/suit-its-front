/*
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-29 16:40:26
 * @Description:
 * @FilePath: \suit-its-front\src\views\intelHighway\utilsMap\useBaiduMap.ts
 * @LastEditTime: 2025-06-09 10:12:03
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
 */
// import styleJson from '../styleJson.json';
import {styleJson} from './mapStyle.js';
import { points} from '../poinits';
import { Pointer, Circle } from '@/types/api/map/baidu';
import { MapTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { ElMessage } from 'element-plus';
import { zIndex } from 'html2canvas/dist/types/css/property-descriptors/z-index.js';
import { coordTransform } from '@/views/project/visualizedOperationScreen/hook/coordtransform';
const { wgs84tobd09 } = coordTransform();
// 声明全局BMapGL类型
declare const BMapGL: any;
declare const mapvgl: any;
declare const MarkerClusterer: any;
declare const Cluster: any;

interface ClusterPoint {
  lng: number;          // 经度（必填）
  lat: number;          // 纬度（必填）
  iconUrl: string;      // 图标URL（必填）
  [key: string]: any;   // 其他可选字段
}

// 数据聚合方法二start
interface GeoJSONPoint {
  type: 'Feature'; // 固定为 Feature
  geometry: {
    type: 'Point'; // 固定为 Point
    coordinates: [number, number]; // 经纬度数组 [lng, lat]
  };
  properties: { [key: string]: any }; // 自定义属性（键值对）
}

interface renderSingleStylew {
  style: {
    width: number;
    height: number;
    icon: string;
    [key: string]: any; // 允许 style 对象包含任意额外参数
  };
}
// 数据聚合方法二end
export default class MyMap {

  static map:any // 地图实例
  static mapvGLView
  overlaysData = new Map(); // 地图上所有覆盖物数据
  lineLayers = new Map(); // 用于存储多个线路
  lineLayersKeyAreas = new Map(); // 用于存储重点区域的多个线路
  clusterMap = new Map(); // 用于存储不同类型的聚合实例
  clusterInstances = new Map<string, Cluster.View>(); // 存储不同类型的聚合实例 方法二中用到

  constructor(div) {
    if (div === undefined||typeof BMapGL === 'undefined') return
    MyMap.map = new BMapGL.Map(div)
    MyMap.map.centerAndZoom(new BMapGL.Point(111.388205, 22.248484),11)
    MyMap.map.setTilt(50);
    MyMap.map.enableScrollWheelZoom()
    MyMap.map.setMapStyleV2({ styleJson: styleJson })
    MyMap.map.setDisplayOptions({
      indoor: false,
      building: false // 是否显示3D建筑物（仅支持WebGL方式渲染的地图）
    })
    MyMap.map.addEventListener('click', (e)=>{
      console.log(e,'77777777777776')
    })
    MyMap.mapvGLView = new mapvgl.View({ map: MyMap.map })
    const allPoints = points.map((point:any) => new BMapGL.Point(parseFloat(point.lng), parseFloat(point.lat)))
    this.createCombinedPrism(allPoints)
  }

  /**
   * @description: 获取地图实例
   */
  getInstance() {
    return MyMap.map
  }
  // 创建合并后的3D棱柱
  createCombinedPrism(points: any[]) {
    const prism = new BMapGL.Prism(points, 5000, {
      topFillColor: '#5679ea',
      topFillOpacity: 0.1,
      sideFillColor: '#5EAABE',
      sideFillOpacity: 1,
    });
    MyMap.map.addOverlay(prism);

    const prism1 = new BMapGL.Prism(points, 4500, {
      topFillColor: '#5679ea',
      topFillOpacity: 0.5,
      sideFillColor: '#046AB1',
      sideFillOpacity: 0.8,
    });
    MyMap.map.addOverlay(prism1);

    // 区域掩膜
    const mask = new BMapGL.MapMask(points, {
      showRegion: 'inside', // 显示区域范围以内部分
      isBuildingMask: true, // 楼块是否参与掩膜
      isPoiMask: true, // poi标注是否参与掩膜
      isMapMask: true // 底图是否参与掩膜
    });
    MyMap.map.addOverlay(mask);
  }

  // 添加多个marker
  addMarkers = (
    pointers: Pointer[],
    key: string,
    handleEvent?: (
      pointer: Pointer,
      eventType: 'click' | 'mouseover' | 'mouseout'
    ) => void, iconWidth?: number,iconHeight?:number
  ) => {
    const markers: any[] = [];
    if(!pointers.length){
      ElMessage.warning('暂无经纬度数据')
      return
    }
    pointers.forEach((item: any) => markers.push(this.addMarker(item, handleEvent, iconWidth,iconHeight)));
    this.setMarkOverlays(markers, key, 'point');
  };

  // 修改 addMarker 方法，确保标签被正确保存为标记点的属性
  addMarker = (
    pointer: any,
    handleEvent?: (pointer: Pointer, eventType: 'click' | 'mouseover' | 'mouseout') => void,
    iconWidth = 30,
    iconHeight = 40
  ) => {

    if (!pointer.lng || !pointer.lat || isNaN(Number(pointer.lng)) || isNaN(Number(pointer.lat))) {
      console.warn('经纬度缺失或无效，跳过标记添加');
      return null; // 无有效经纬度时返回null，避免后续操作
    }

    // 坐标转换
    const arr = wgs84tobd09(Number(pointer.lng), Number(pointer.lat));
    const pt = new BMapGL.Point(arr[0], arr[1]);
    const myIcon = new BMapGL.Icon(pointer.iconSrc, new BMapGL.Size(iconWidth, iconHeight));
    const marker = new BMapGL.Marker(pt, {
      icon: myIcon,
    });

    (pointer.eventTypeList || []).forEach(eventType => {
      marker.addEventListener(eventType, () => {
        handleEvent?.(pointer, eventType as 'click' | 'mouseover' | 'mouseout');
      });
    });

    pointer.marker = marker;
    MyMap.map?.addOverlay(marker);

    if(pointer?.labelText){//存在label 添加label
      const label = this.setLabel(pointer,iconWidth,iconHeight);//撒点标题
      marker.label = label; // 将标签保存为标记点的属性，以便后续移除
    }

    return marker;
  };

  // 修改 setLabel 方法，返回创建的标签对象
  setLabel = (
    pointer:any,
    iconWidth:number,
    iconHeight:number
  ) => {
    const point = new BMapGL.Point(pointer.lng, pointer.lat);
    const content = pointer?.labelText;
    const label = new BMapGL.Label(content, {
      position: point,
      offset: new BMapGL.Size(0, -iconHeight-8)
    });

    MyMap.map.addOverlay(label);
    const style = {
      marginLeft:'-50%',
      transform:'translateX(-50%)',
      color: '#F4EA2A',
      fontSize: '14px',
      border: '2px solid #99921A',
      background: 'linear-gradient( 180deg, #606C40 0%, #383206 53%, #6E763C 97%)',
      borderRadius: '4px 4px 4px 4px',
      padding:'0 10px',
      height:'26px',
      textAlign:'center',
    };

    if(pointer.labelColor=='yellow'){
      Object.assign(style,{
        color: ' #F4EA2A',
        border: '2px solid #99921A',
        background: 'linear-gradient( 180deg, #606C40 0%, #383206 53%, #6E763C 97%)',
      });
    } else if(pointer.labelColor=='green'){
      Object.assign(style,{
        color: ' #6DF42A',
        border: '2px solid #44991A',
        background: 'linear-gradient( 180deg, #1F6526 0%, #0C360A 53%, #1F6526 97%)',
      });
    } else if(pointer.labelColor=='darkRed'){
      Object.assign(style,{
        color: ' #f3e6e6',
        border: '2px solid #814644',
        background: 'linear-gradient( 180deg, #ec734e 0%, #e0642a 53%, #f15f1b 97%)',
      });
    } else if(pointer.labelColor=='red'){
      Object.assign(style,{
        color: '#D42625',
        border: '2px solid #791C19',
        background: 'linear-gradient( 180deg, #653b1f 0%, #36280a 53%, #65471f 97%)',
      });
    } else if(pointer.labelColor=='blue'){
      Object.assign(style,{
        color: ' #05DEFF',
        border: '2px solid #004794',
        background: 'linear-gradient( 180deg, #1f4965 0%, #0a0e36 53%, #1f2665 97%)',
      });
    } else if(pointer.labelColor=='babyBlue'){
      Object.assign(style,{
        color: ' #00FFF2',
        border: '2px solid #95ecfb',
        background: 'linear-gradient( 180deg, #95ecfb 0%, #068F9B 53%, #05DEFF 97%)',
      });
    }
    label.setStyle(style);
    return label; // 返回创建的标签对象
  };

  // 添加单个点位或线段
  setMarkOverlays = (instance: any, key: string, type: MapTypeEnum | string) => {
    this.overlaysData.set(`${key}-${type}`, instance);
  };

  // 绘制路段 // 不支持颜色渐变的划线
  addLineLayer = (lineData:Array<any>, key:string, options = {} as any) => {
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
    MyMap.map?.addNormalLayer(lineLayer);

    const targetMap = options.addLineType === 'KeyAreas' ? this.lineLayersKeyAreas : this.lineLayers;
    targetMap.set(key, lineLayer);
  };
  // 渐变线段
  addLineLayerGradient = (lineData:Array<any>,key:any, props:any) => {
    const convertLineData = lineData.map(item => ({
      ...item,
      geometry: {
        ...item.geometry,
        coordinates: item.geometry.coordinates.map(coord => {
          const [lng, lat] = coord;
          return wgs84tobd09(lng, lat);
        })
      }
    }));
    const lineLayerLine = new mapvgl.LineRainbowLayer({
        style: 'normal', // road, arrow, normal
        width: 5,
        color:['#ff0', '#0f0', '#00f', '#f00'],
        ...props,
        // data:lineData,
        data:convertLineData,//经纬度转换后的数据
    })
    MyMap.mapvGLView?.addLayer(lineLayerLine)
    this.lineLayers.set(key, lineLayerLine)
  };
  // 移除线段
  removeLineLayer = (key:string,isKeyAreas = false as boolean) => {
    const lineLayer = isKeyAreas ? this.lineLayersKeyAreas.get(key) : this.lineLayers.get(key);
    if (lineLayer) {
      if (Array.isArray(lineLayer)) {
        lineLayer.forEach(polyline => {
          MyMap.map?.removeOverlay(polyline);
          MyMap.mapvGLView?.removeAllLayers();
        });
      } else {
        MyMap.map?.removeNormalLayer(lineLayer);
        MyMap.mapvGLView?.removeLayer(lineLayer);
        // MyMap.mapvGLView?.removeAllLayers();
      }

      const targetMap = isKeyAreas ? this.lineLayersKeyAreas : this.lineLayers;
      targetMap.delete(key);
      // console.log(`成功移除键为 ${key} 的线层。`);
    } else {
      console.error(`未找到对应的key: ${key}`);
    }
  };

  // 移除撒点
  removeMarkers = (key: string) => {
    const overlayKey = `${key}-point`;
    const overlays = this.overlaysData.get(overlayKey);

    if (overlays) {
      overlays.forEach((overlay: any) => {
        if(overlay) {
          MyMap.map?.removeOverlay(overlay);

          if (overlay.label) {
            MyMap.map?.removeOverlay(overlay.label);
          }
        }
      });

      this.overlaysData.delete(overlayKey);
      console.log(`已移除标记点组: ${key}`);
    } else {
      console.log(`未找到标记点组: ${key}`);
    }
  };

  // 移除所有撒点
  removeAllMarkers = () => {
    this.overlaysData.forEach((overlays, key) => {
      if (key.endsWith('-point')) {
        overlays.forEach((overlay: any) => {
          if(overlay) {
            MyMap.map?.removeOverlay(overlay);

            if (overlay.label) {
              MyMap.map?.removeOverlay(overlay.label);
            }
          }
        });

        this.overlaysData.delete(key);
      }
    });
  };

// // 数据聚合方法一end(数据点根据地图放大层级显示隐藏)
//   // 添加聚合数据（方法一）
//   addClusterData = (bdData:ClusterPoint[],type: string) => {
//     if (this.clusterMap.has(type)) {
//       this.removeCluster(type);
//     }

//     const markers: any[] = [];

//     bdData.forEach(point => {
//       const marker = new BMapGL.Marker(new BMapGL.Point(point.lng, point.lat), {
//         icon: new BMapGL.Icon(
//           point.iconUrl,
//           new BMapGL.Size(46, 46)
//         ),
//         enableMassClear: false,
//         enableDragging: false,
//         enableClicking: true,
//         enableAnimation: false
//       });

//       marker.addEventListener('click', () => {
//         // 处理点击事件
//       });

//       marker.addEventListener('mouseover', () => {
//         console.log('聚合数据00', point);
//       });

//       marker.addEventListener('mouseout', () => {
//         // 处理鼠标移出事件
//       });

//       markers.push(marker);
//       MyMap.map.addOverlay(marker);
//     });

//     this.clusterMap.set(type, markers);

//     // 添加缩放事件监听
//     const zoomHandler = () => {
//       const zoom = MyMap.map.getZoom();
//       const bounds = MyMap.map.getBounds();

//       if (zoom >= 18) {
//         markers.forEach(marker => {
//           const point = marker.getPosition();
//           if (bounds.containsPoint(point)) {
//             marker.show();
//             const icon = marker.getIcon();
//             icon.setSize(new BMapGL.Size(46, 46));
//             marker.setIcon(icon);
//           } else {
//             marker.hide();
//           }
//         });
//       } else {
//         const gridSize = Math.pow(2, 18 - zoom);
//         const grid = new Map();

//         markers.forEach(marker => {
//           const point = marker.getPosition();
//           if (!bounds.containsPoint(point)) {
//             marker.hide();
//             return;
//           }

//           const pixel = MyMap.map.pointToPixel(point);
//           const gridX = Math.floor(pixel.x / gridSize);
//           const gridY = Math.floor(pixel.y / gridSize);
//           const gridKey = `${gridX},${gridY}`;

//           if (!grid.has(gridKey)) {
//             grid.set(gridKey, []);
//           }
//           grid.get(gridKey).push(marker);
//         });

//         grid.forEach((markersInGrid, gridKey) => {
//           if (markersInGrid.length === 1) {
//             const marker = markersInGrid[0];
//             marker.show();
//             const icon = marker.getIcon();
//             icon.setSize(new BMapGL.Size(46, 46));
//             marker.setIcon(icon);
//           } else {
//             markersInGrid.forEach((marker, index) => {
//               if (index === 0) {
//                 marker.show();
//                 const icon = marker.getIcon();
//                 const size = Math.min(46, 34 + Math.min(12, markersInGrid.length * 2));
//                 icon.setSize(new BMapGL.Size(size, size));
//                 marker.setIcon(icon);
//               } else {
//                 marker.hide();
//               }
//             });
//           }
//         });
//       }
//     };

//     // 添加移动事件监听
//     const moveHandler = () => {
//       // zoomHandler();
//     };

//     // 绑定事件
//     MyMap.map.addEventListener('zoomend', zoomHandler);
//     MyMap.map.addEventListener('moveend', moveHandler);

//     // 初始执行一次
//     zoomHandler();
//   };

//   // 移除指定类型的聚合数据（方法一）
//   removeCluster = (type: string) => {
//     const markers = this.clusterMap.get(type);
//     if (markers) {
//       markers.forEach(marker => {
//         MyMap.map.removeOverlay(marker);
//       });
//       this.clusterMap.delete(type);
//     }
//   };

//   // 移除所有聚合数据（方法一）
//   removeAllClusters = () => {
//     this.clusterMap.forEach((markers, type) => {
//       markers.forEach(marker => {
//         MyMap.map.removeOverlay(marker);
//       });
//     });
//     this.clusterMap.clear();
//   };
// // 数据聚合方法一end(数据点根据地图放大层级显示隐藏)

  // 添加聚合数据（方法二 - 支持多类型）
  addClusterData = (dataType: string, bdData: GeoJSONPoint[], renderSingleStylew = {
    style: {
      width: 26,
      height: 26,
      icon: 'https://fuss10.elemecdn.com/1/34/19aa98b1fcb2781c4fba33d850549jpeg.jpeg'
    }
  }) => {
    // 先移除同类型的旧聚合数据
    this.removeCluster(dataType);
    if (!bdData.length) {
      ElMessage.warning(`暂无${dataType}数据`);
      return;
    }

    // 创建新的聚合实例并存储
    const cluster = new Cluster.View(MyMap.map, {
      clusterMinPoints: 3,
      clusterRadius: 60,
      clusterListChildren: 10,
      renderClusterStyle: {
        type: Cluster.ClusterRender.DOM,
        inject: (props) => {
          const div = document.createElement('div');
          div.style.cssText = `
            width: 40px;
            height: 40px;
            line-height: 40px;
            font-size: 12px;
            color: #fff;
            text-align: center;
            border: 1px solid rgba(8,60,156,1);
            border-radius: 50px;
            background: rgba(8,60,156,0.8);
            box-shadow: 0 0 5px rgba(0,0,0,0.8);
            cursor: pointer;
          `;
          div.innerHTML = props.pointCount || '';
          return div;
        }
      },
      renderSingleStyle: {
        type: Cluster.ClusterRender.WEBGL,
        ...renderSingleStylew
      }
    });

    cluster.setData(bdData);
    this.clusterInstances.set(dataType, cluster); // 存储实例
    console.log(`已添加${dataType}聚合数据，共${bdData.length}个点`);
  };

  // 移除指定类型的聚合数据（方法二）
  removeCluster = (dataType: string) => {
    const cluster = this.clusterInstances.get(dataType);
    if (cluster) {
      cluster.destroy(); // 销毁实例
      this.clusterInstances.delete(dataType); // 从存储中移除
      console.log(`已移除${dataType}聚合数据`);
    }
  };

  // 移除所有聚合数据（方法二）
  removeAllClusters = () => {
    this.clusterInstances.forEach((cluster, dataType) => {
      cluster.destroy();
      console.log(`已移除${dataType}聚合数据`);
    });
    this.clusterInstances.clear();
  };
}
