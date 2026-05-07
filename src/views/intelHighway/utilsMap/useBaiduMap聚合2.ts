/*
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-29 16:40:26
 * @Description: 
 * @FilePath: \suit-its-front\src\views\intelHighway\utilsMap\useBaiduMap.ts
 * @LastEditTime: 2025-06-03 11:21:48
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
// 声明全局BMapGL类型
declare const BMapGL: any;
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
  cluster: any = null; // 聚合实例
  
  constructor(div) {
    if (div === undefined||typeof BMapGL === 'undefined') return
    // this.map = new BMapGL.Map(div)
    MyMap.map = new BMapGL.Map(div)
    MyMap.map.centerAndZoom(new BMapGL.Point(111.388205, 22.248484),11)
    MyMap.map.setTilt(50);
    MyMap.map.enableScrollWheelZoom()
    MyMap.map.setMapStyleV2({ styleJson: styleJson })
    MyMap.map.setDisplayOptions({
      indoor: false,
      building: false // 是否显示3D建筑物（仅支持WebGL方式渲染的地图）
    })
    const allPoints = points.map((point:any) => new BMapGL.Point(parseFloat(point.lng), parseFloat(point.lat)))
    this.createCombinedPrism(allPoints)
  }
  // 创建合并后的3D棱柱
  createCombinedPrism(points: any[]) {
        // topFillColor: '#5679ea',
      // topFillOpacity: 0.5,
      // sideFillColor: '#5679ea',
      // sideFillOpacity: 0.9,
      // // 保留边界
      // topStrokeColor: '#3a5ac5',
      // sideStrokeColor: '#3a5ac5',
      // topStrokeOpacity: 0.7,
      // sideStrokeOpacity: 0.7
    // 创建单一的3D棱柱，包含所有区域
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

    // const Polygon = new BMapGL.Polygon(points,{
    //   // strokeColor: '#5DA6BF', // 边框颜色
    //   strokeColor: '#1777B0', // 边框颜色

    //   strokeWeight: 5,        // 边框宽度
    //   strokeOpacity: 0.7,
    //   fillOpacity: 0          // 填充透明
    // });
    // MyMap.map.addOverlay(Polygon);
    // 区域掩膜
    const mask = new BMapGL.MapMask(points, {
      showRegion: 'inside', // 显示区域范围以内部分
      isBuildingMask: true, // 楼块是否参与掩膜
      isPoiMask: true, // poi标注是否参与掩膜
      isMapMask: true // 底图是否参与掩膜
    });
    MyMap.map.addOverlay(mask);
  }









  // addMarker = (
  //   pointer: any,
  //   handleEvent?: (pointer: Pointer, eventType: 'click' | 'mouseover' | 'mouseout') => void,
  //   iconWidth = 30,
  //   iconHeight = 40
  // ) => {
  //   const pt = new BMapGL.Point(pointer.lng, pointer.lat);
  //   const myIcon = new BMapGL.Icon(pointer.iconSrc, new BMapGL.Size(iconWidth, iconHeight));
  //   // myIcon.setImageClass('floating-marker'); // 应用 CSS 类
  //   const marker = new BMapGL.Marker(pt, {
  //     icon: myIcon,
  //     // offset: new BMapGL.Size(Math.random() * 20 - 10, Math.random() * 20 - 10) // 随机偏移
  //   });
    
  //   // marker.domElement.className = marker.domElement.className + ' floating-marker';


  //   (pointer.eventTypeList || []).forEach(eventType => {
  //     marker.addEventListener(eventType, () => {
  //       handleEvent?.(pointer, eventType as 'click' | 'mouseover' | 'mouseout');
  //     });
  //   });

  //   pointer.marker = marker;
  //   MyMap.map?.addOverlay(marker);
  //   console.log(marker,'marker');


  //   if(pointer?.labelText){//存在label 添加label
  //     this.setLabel(pointer,iconWidth,iconHeight)//撒点标题
  //   }
    
  //   return marker;
  // };
  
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
  const pt = new BMapGL.Point(pointer.lng, pointer.lat);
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
      color: '#F4EA2A',
      border: '2px solid #99921A',
      background: 'linear-gradient( 180deg, #606C40 0%, #383206 53%, #6E763C 97%)',
    });
  } else if(pointer.labelColor=='green'){
    Object.assign(style,{
      color: '#6DF42A',
      border: '2px solid #44991A',
      background: 'linear-gradient( 180deg, #1F6526 0%, #0C360A 53%, #1F6526 97%)',
    });
  } else if(pointer.labelColor=='darkRed'){
    Object.assign(style,{
      color: '#de4b4f',
      border: '2px solid #de4b4f',
      background: 'linear-gradient( 180deg, #de4b4f 0%, red 53%, #1F6526 97%)',
    });
  } else if(pointer.labelColor=='red'){
    Object.assign(style,{
      color: 'red',
      border: '2px solid red',
      background: 'linear-gradient( 180deg, red 0%, #de4b4f 53%, #1F6526 97%)',
    });
  } else if(pointer.labelColor=='blue'){
    Object.assign(style,{
      color: '#0057ac',
      border: '2px solid #0057ac',
      background: 'linear-gradient( 180deg, #0057ac 0%, #95ecfb 53%, #1F6526 97%)',
    });
  } else if(pointer.labelColor=='babyBlue'){
    Object.assign(style,{
      color: '#95ecfb',
      border: '2px solid #95ecfb',
      background: 'linear-gradient( 180deg, #95ecfb 0%, #95ecfb 53%, #1F6526 97%)',
    });
  }
  label.setStyle(style);
  return label; // 返回创建的标签对象
};
     // 添加单个点位或线段
  setMarkOverlays = (instance: any, key: string, type: MapTypeEnum | string) => {
    this.overlaysData.set(`${key}-${type}`, instance);
  };
   // 添加label
  // setLabel = (
  //   pointer:any,
  //   iconWidth:number,
  //   iconHeight:number
  // ) => {
  //   const point = new BMapGL.Point(pointer.lng, pointer.lat);
  //   const content = pointer?.labelText;
  //   const label = new BMapGL.Label(content, {       // 创建文本标注
  //       position: point,                          // 设置标注的地理位置
  //       offset: new BMapGL.Size(0, -iconHeight-8) // 设置标注的偏移量
  //   })
  //   MyMap.map.addOverlay(label);   
  //   const style = {      
  //     marginLeft:'-50%',
  //     transform:'translateX(-50%)',
  //     color: '#F4EA2A',
  //     fontSize: '14px',
  //     border: '2px solid #99921A',
  //     background: 'linear-gradient( 180deg, #606C40 0%, #383206 53%, #6E763C 97%)',
  //     borderRadius: '4px 4px 4px 4px',
  //     padding:'0 10px',
  //     height:'26px',
  //     textAlign:'center',
  //   }
  //   if(pointer.labelColor=='yellow'){
  //     Object.assign(style,{
  //       color: '#F4EA2A',
  //       border: '2px solid #99921A',
  //       background: 'linear-gradient( 180deg, #606C40 0%, #383206 53%, #6E763C 97%)',
  //     })
  //   }else if(pointer.labelColor=='green'){
  //     Object.assign(style,{
  //       color: '#6DF42A',
  //       border: '2px solid #44991A',
  //       background: 'linear-gradient( 180deg, #1F6526 0%, #0C360A 53%, #1F6526 97%)',
  //     })
  //   }
  //   label.setStyle(style) // 将标注添加到地图中
  // };
  // 绘制路段 // 不支持颜色渐变的划线
  addLineLayer = (lineData:Array<any>, key:string, options = {} as any) => {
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
    MyMap.map?.addNormalLayer(lineLayer);
    
    const targetMap = options.addLineType === 'KeyAreas' ? this.lineLayersKeyAreas : this.lineLayers;
    targetMap.set(key, lineLayer);
  };
  // 移除线段
  removeLineLayer = (key:string,isKeyAreas = false as boolean) => {
    const lineLayer = isKeyAreas ? this.lineLayersKeyAreas.get(key) : this.lineLayers.get(key); // 根据 key 获取特定的线路
    if (lineLayer) {
      if (Array.isArray(lineLayer)) {
        // 如果是数组，说明是多个 polyline 对象
        lineLayer.forEach(polyline => {
          MyMap.map?.removeOverlay(polyline);
        });
      } else {
        // 如果是单个对象，可能是 LineLayer
        MyMap.map?.removeNormalLayer(lineLayer);
      }
      // 从存储中删除该线路
      const targetMap = isKeyAreas ? this.lineLayersKeyAreas : this.lineLayers;
      targetMap.delete(key);
      console.log(`成功移除键为 ${key} 的线层。`);
    } else {
      console.error(`未找到对应的key: ${key}`);
    }
  };

    // 移除撒点
removeMarkers = (key: string) => {
  const overlayKey = `${key}-point`;
  const overlays = this.overlaysData.get(overlayKey);
  
  if (overlays) {
    // 移除所有标记点
    overlays.forEach((overlay: any) => {
      MyMap.map?.removeOverlay(overlay);
      
      // 如果标记点有相关的label，也需要移除
      if (overlay.label) {
        MyMap.map?.removeOverlay(overlay.label);
      }
    });
    
    // 从存储中删除
    this.overlaysData.delete(overlayKey);
    console.log(`已移除标记点组: ${key}`);
  } else {
    console.log(`未找到标记点组: ${key}`);
  }
};

// 移除所有撒点
removeAllMarkers = () => {
  // 遍历所有存储的覆盖物
  this.overlaysData.forEach((overlays, key) => {
    // 只处理类型为'point'的覆盖物
    if (key.endsWith('-point')) {
      overlays.forEach((overlay: any) => {
        MyMap.map?.removeOverlay(overlay);
        
        // 如果标记点有相关的label，也需要移除
        if (overlay.label) {
          MyMap.map?.removeOverlay(overlay.label);
        }
      });
      
      // 从存储中删除
      this.overlaysData.delete(key);
    }
  });
  // console.log('已移除所有标记点');
};

// 添加聚合数据 方法（一) start
addClusterData1 = (bdData:ClusterPoint[],type: string) => {
  // console.log('存的聚合数据key',type);
  // 如果该类型的聚合实例已存在，先移除
  if (this.clusterMap.has(type)) {
    this.removeCluster(type);
  }
  // 存储所有标记点
  const markers: any[] = [];
  
  // 创建标记点
  bdData.forEach(point => {
    const marker = new BMapGL.Marker(new BMapGL.Point(point.lng, point.lat), {
      icon: new BMapGL.Icon(
        point.iconUrl,
        new BMapGL.Size(46, 46)
      ),
      enableMassClear: false, // 防止被清除
      enableDragging: false,  // 禁止拖动
      enableClicking: true,   // 允许点击
      enableAnimation: false  // 禁用动画
    });

    // 添加点击事件
    marker.addEventListener('click', () => {
      // 处理点击事件
    });

    // 添加鼠标悬停事件
    marker.addEventListener('mouseover', () => {
      console.log('聚合数据00', point);
    });

    // 添加鼠标移出事件
    marker.addEventListener('mouseout', () => {
      // 处理鼠标移出事件
    });

    markers.push(marker);
    MyMap.map.addOverlay(marker);
  });

  // 将标记点数组存储到 Map 中
  this.clusterMap.set(type, markers);

  // 添加缩放事件监听
  const zoomHandler = () => {
    const zoom = MyMap.map.getZoom();
    const bounds = MyMap.map.getBounds();
    // 根据缩放级别处理聚合
    if (zoom >= 18) {
      // 放大时显示所有点
      markers.forEach(marker => {
        const point = marker.getPosition();
        if (bounds.containsPoint(point)) {
          marker.show();
          const icon = marker.getIcon();
          icon.setSize(new BMapGL.Size(46, 46));
          marker.setIcon(icon);
        } else {
          marker.hide();
        }
      });
    } else {
      // 缩小时进行聚合
      const gridSize = Math.pow(2, 18 - zoom); // 根据缩放级别调整网格大小
      const grid = new Map(); // 用于存储网格中的点

      // 将点分配到网格中
      markers.forEach(marker => {
        const point = marker.getPosition();
        if (!bounds.containsPoint(point)) {
          marker.hide();
          return;
        }

        const pixel = MyMap.map.pointToPixel(point);
        const gridX = Math.floor(pixel.x / gridSize);
        const gridY = Math.floor(pixel.y / gridSize);
        const gridKey = `${gridX},${gridY}`;

        if (!grid.has(gridKey)) {
          grid.set(gridKey, []);
        }
        grid.get(gridKey).push(marker);
      });

      // 处理每个网格中的点
      grid.forEach((markersInGrid, gridKey) => {
        if (markersInGrid.length === 1) {
          // 如果网格中只有一个点，直接显示
          const marker = markersInGrid[0];
          marker.show();
          const icon = marker.getIcon();
          icon.setSize(new BMapGL.Size(46, 46));
          marker.setIcon(icon);
        } else {
          // 如果网格中有多个点，只显示第一个点，并调整大小
          markersInGrid.forEach((marker, index) => {
            if (index === 0) {
              marker.show();
              const icon = marker.getIcon();
              // 根据网格中的点数调整图标大小
              const size = Math.min(46, 34 + Math.min(12, markersInGrid.length * 2));
              icon.setSize(new BMapGL.Size(size, size));
              marker.setIcon(icon);
            } else {
              marker.hide();
            }
          });
        }
      });
    }
  };

  // 添加移动事件监听
  const moveHandler = () => {
    // zoomHandler();
  };

  // 绑定事件
  MyMap.map.addEventListener('zoomend', zoomHandler);
  MyMap.map.addEventListener('moveend', moveHandler);

  // 初始执行一次
  zoomHandler();
};
// 方法（一) end
// 移除指定类型的聚合数据
removeCluster = (type: string) => {
  const markers = this.clusterMap.get(type);
  if (markers) {
    markers.forEach(marker => {
      MyMap.map.removeOverlay(marker);
    });
    this.clusterMap.delete(type);
  }
};

// 移除所有聚合数据
removeAllClusters = () => {
  this.clusterMap.forEach((markers, type) => {
    markers.forEach(marker => {
      MyMap.map.removeOverlay(marker);
    });
  });
  this.clusterMap.clear();
};

// 添加聚合数据 方法（二) start
addClusterData = (bdData:GeoJSONPoint[],renderSingleStylew = {
  style: {
    width: 26,
    height: 26,
    icon: 'https://fuss10.elemecdn.com/1/34/19aa98b1fcb2781c4fba33d850549jpeg.jpeg'
  }
}) => {
  if (this.cluster) {
    return;
  }
  console.log('bdData11111', bdData);
  // 聚合点样式配置说明：
  // -----------------------
  // 每个样式对象包含以下属性：
  // - url: 图标图片地址（支持本地路径或网络URL）
  // - size: 图标尺寸（BMapGL.Size对象，宽x高像素值）
  // - opt_offset: 图标偏移量（相对于标注点位置的偏移，通常用于调整图标中心点）
  // - textColor: 聚合数字文本颜色（当聚合点数>1时显示）
  // - textSize: 聚合数字文本字号
  // -----------------------

  // 聚合点样式配置
  this.cluster = new Cluster.View(MyMap.map, {
    clusterMinPoints: 3,
    clusterRadius: 60, // 聚合算法的可聚合距离，即距离小于该值的点会聚合至一起，默认为60，以像素为单位
    clusterListChildren: 10, // 是否显示聚合点内的子点，默认为false
    renderClusterStyle:{
      type: Cluster.ClusterRender.DOM,
      inject:(props)=>{
        let reduces = props.pointCount;
        // let reduces = props.reduces;
        let reduce_text=''
        console.log(props,1212);
        if(reduces){
          // for(var key in reduces){
          //   reduce_text +=reduces[key]
          // }
          reduce_text=reduces
        }
        let div = document.createElement('div');
        div.style.width = '40px';
        div.style.height = '40px';
        div.style.lineHeight = '40px';
        div.style.fontSize = '12px';
        div.innerHTML = reduce_text;
        div.style.color = '#ffffff';
        div.style.textAlign = 'center';
        div.style.border = 'solid 1px rgba(8,60,156,1)';
        div.style.borderRadius = 50 + 'px';
        div.style.backgroundColor = 'rgba(8,60,156,.8)';
        div.style.boxShadow = '0px 0px 5px rgba(0,0,0,0.8)';
        div.style.cursor = 'pointer';
        return div;
      }
    },//聚合点样式个性化设置
    renderSingleStyle:{
      type: Cluster.ClusterRender.WEBGL,
      ...renderSingleStylew
    }//非聚合点样式个性化设置
    // renderSingleStyle:{ 
    //   type: Cluster.ClusterRender.WEBGL,
    //   style:{
    //       width: 26,
    //       height: 26,
    //       icon: ['match',['get','type1'],
    //         // 'https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg',
    //         'Feature1','https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg',
    //         'Feature2','https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    //         'https://fuss10.elemecdn.com/1/34/19aa98b1fcb2781c4fba33d850549jpeg.jpeg'
    //       ]
    //   }
    // }//非聚合点样式个性化设置
});
  this.cluster.on(Cluster.ClusterEvent.CLICK, e => {
    // console.log('ClusterEvent.CLICK', e.target.getMarkers());
  });
  this.cluster.on(Cluster.ClusterEvent.MOUSE_OVER, (e) => {
    console.log('聚合数据00', e);
  });
  this.cluster.on(Cluster.ClusterEvent.MOUSE_OUT, e => {
    // console.log('ClusterEvent.MOUSEOUT', e);
  });
  this.cluster.setData(bdData);
};
// 移除聚合数据（方法二专用）
removeClusterData() {
  if (this.cluster) {
    // 销毁聚合实例
    this.cluster.destroy();
    this.cluster = null;
    console.log('已移除所有聚合点');
  }
}
// 数据聚合方法二end
}


// inject:(props)=>{
//   var reduces = props.reduces;
//   var size = Math.round(25 + Math.pow(props.pointCount / props.allCount, 1 / 8) * 80);
//   var reduce_text = '';
//   if(reduces){
//       for(var key in reduces){
//           reduce_text +=
//           '<img' + " src="+icons[key] + " class=" + (key === "其他"?"icon2":"icon") + ' />'
//           + reduces[key];
//       }
//       if(reduce_text.length > 0){
//           size = 12 * Math.max((reduce_text).length , 2) + 20;
//       }
//   }
//   var content = '<span class="clusterCount">'+ reduce_text +'</span>';
//   var text =  props.belongValue ? '<span class="clusterTitle">' + props.belongValue + '</span>' : '';
//   text += content;
  
//   var div = document.createElement('div');
//   div.className = 'cluster-item';
//   div.innerHTML = text;
//   div.style.color = '#ffffff';
//   div.style.textAlign = 'center';
//   div.style.border = 'solid 1px rgba(8,60,156,1)';
//   div.style.borderRadius = size + 'px';
//   div.style.backgroundColor = 'rgba(8,60,156,.8)';
//   div.style.boxShadow = '0px 0px 5px rgba(0,0,0,0.8)';
//   div.style.cursor = 'pointer';
//   return div;
// }
