import { ref, onMounted, onUnmounted, Ref } from 'vue';
import { createBMapInstance, destroyBMapInstance } from '@/utils/mapUtils';
import { Pointer, Circle } from '@/types/api/map/baidu';
import { MapTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { coordTransform } from '@/views/project/visualizedOperationScreen/hook/coordtransform';
const { wgs84tobd09 } = coordTransform();
/**
 * 百度地图组合式函数
 * 封装地图的创建、使用和销毁逻辑
 * @param containerId 地图容器ID
 * @param options 初始化选项
 */
export default function useBaiduMap(
  containerId = 'bdMap',
  options?: {
    center?: { lng: number; lat: number };
    zoom?: number;
    tilt?: number;
    autoInit?: boolean;
  }
) {
  const map: Ref<any> = ref(null);
  const isMapLoaded = ref(false);
  const markersRef = ref<any[]>([]);
  const overlaysRef = ref<Map<string, any[]>>(new Map());
  const overlaysData = ref<any>(new Map()); // 地图上所有覆盖物数据
  const lineLayers = new Map(); // 用于存储多个线路
  const lineLayersKeyAreas = new Map(); // 用于存储重点区域的多个线路

  const mapvGLView:any = ref(null)
  //绘制轨迹路段图片
  const addLineLayerImg = (
    lineData: Array<any>, 
    key: string, 
    options: any = {}
  ) => {
    // 默认配置
    const defaultOptions = {
      enablePicked: true,          // 是否启用选中功能
      autoSelect: true,            // 是否自动选择线段
      pickWidth: 30,               // 选中区域宽度
      pickHeight: 30,              // 选中区域高度
      selectedColor: 'blue',       // 选中项颜色
      opacity: 1,                  // 图层透明度
      style: {
        sequence: false,           // 是否采用间隔填充纹理
        marginLength: 8,           // 间隔距离(像素)
        borderColor: '#999',       // 边框颜色
        borderMask: true,          // 是否受内部填充区域掩膜
        borderWeight: 0,           // 描边宽度
        strokeWeight: 8,           // 描边线宽度
        strokeLineJoin: 'miter',   // 描边线连接处类型
        strokeLineCap: 'square',   // 描边线端头类型
        strokeTextureUrl: '',      // 填充纹理图片地址
        strokeTextureWidth: 16,    // 纹理图片宽度
        strokeTextureHeight: 64    // 纹理图片高度
      }
    };
  
    // 合并配置
    const finalOptions = {
      ...defaultOptions,
      ...options,
      style: { ...defaultOptions.style, ...options.style }
    };
    // 创建或获取已存在的线图层
    let lineLayer = lineLayers.get(key);
    const targetMap = options.addLineType === 'KeyAreas' ? lineLayersKeyAreas : lineLayers;
    if (!lineLayer) {
      lineLayer = new BMapGL.LineLayer(finalOptions);
      // 添加点击事件
      lineLayer.addEventListener('click', (e: any) => {
        if (e.value.dataIndex !== -1 && e.value.dataItem) {
          lineLayer.updateState(e.value.dataIndex, { picked: true });
        }
      });
      // 存储图层
      targetMap.set(key, lineLayer);
      // 添加到地图
      map.value.addNormalLayer(lineLayer);
    } else {
      // 如果图层已存在，更新配置
      Object.assign(lineLayer, finalOptions);
    }
    // 更新数据
    lineLayer.setData(lineData);
    return lineLayer;
  };
  // 绘制路段 // 不支持颜色渐变的划线
  const addLineLayer = (lineData:Array<any>, key:string, options = {} as any) => {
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
            1, '#b71414',//red
            2, '#f4c383',//orange
            3, '#e9e320',//yellow
            4, '#4f7aff',//blue
            'green'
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
                      1, '#b71414',//red
                      2, '#f4c383',//orange
                      3, '#e9e320',//yellow
                      4, '#4f7aff',//blue
                      'green'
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
    map.value?.addNormalLayer(lineLayer);

    const targetMap = options.addLineType === 'KeyAreas' ? lineLayersKeyAreas : lineLayers;
    targetMap.set(key, lineLayer);
  };


  // #region 渐变线段
  // colorList:Array<any>, 
  const addLineLayerGradient = (lineData:Array<any>,key:string, options:any) => {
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
    const lineLayerLine = ref(new mapvgl.LineRainbowLayer({
        style: 'normal', // road, arrow, normal
        width: 5,
        color:['#ff0', '#0f0', '#00f', '#f00'],
        ...options.props,
        // data:lineData,
        data:convertLineData,//经纬度转换后的数据
    }))
    mapvGLView.value?.addLayer(lineLayerLine.value)
    lineLayers.set(key, lineLayerLine.value)
  };
  /**
 * 清除所有通过addLineLayerGradient绘制的渐变线路
 */
  const clearAllGradientLines = () => {
    // 遍历lineLayers中所有通过addLineLayerGradient添加的渐变线路
    lineLayers.forEach((layer, key) => {
      // 判断是否为mapvgl的LineRainbowLayer实例（渐变线路图层）
      if (layer instanceof mapvgl.LineRainbowLayer) {
        // 直接从mapvGLView中移除图层（mapvgl.View的removeLayer方法不需要先判断是否存在）
        mapvGLView.value?.removeLayer(layer);
        
        // 清空图层数据
        layer.setData([]);
        
        // 从存储中删除
        lineLayers.delete(key);
      }
    });
    console.log("所有渐变线路已清除");
  };
  // mapvgl 添加线段
  const addLineLayerMapvgl = (lineData:Array<any>,key:string, options:any)=>{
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
    const lineLayerLineMapvgl = ref(new mapvgl.LineLayer({
      width: 10,
      color: 'rgba(50, 50, 200, 0.1)',
      ...options.props,
      data:convertLineData,
    }));
    mapvGLView.value?.addLayer(lineLayerLineMapvgl.value)
    lineLayers.set(key, lineLayerLineMapvgl.value)
  }
  // const removeLineLayerGradient = (key:string) => {
  //   const lineLayer = lineLayers.get(key); // 根据 key 获取特定的线路
  //   if (lineLayer) {
  //     if (Array.isArray(lineLayer)) {
  //       // 如果是数组，说明是多个 polyline 对象
  //       lineLayer.forEach(polyline => {
  //         map.value?.removeOverlay(polyline);
  //       });
  //     } else {
  //       // 如果是单个对象，可能是 LineLayer
  //       map.value?.removeNormalLayer(lineLayer);
  //     }
  //     // 从存储中删除该线路
  //     const targetMap = lineLayers;
  //     targetMap.delete(key);
  //     console.log(`成功移除键为 ${key} 的线层。`);
  //   } else {
  //     console.error(`未找到对应的key: ${key}`);
  //   }
  // };
  // #endregion 渐变线段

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

      map.value?.addOverlay(polyline);
      
      // 存储创建的 polyline
      const existingPolylines = lineLayers.get(key) || [];
      existingPolylines.push(polyline);
      lineLayers.set(key, existingPolylines);
    }
  });
};
// 动态的颜色数据 方法1
 // 绘制路段 // 支持颜色渐变且支持removePolyline清除的划线
// const addLineLayer = (lineData:Array<any>, key:string, options = {} as any) => {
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
//     gradientColors: ['#ff0000', '#00ff00', '#0000ff'] // 默认渐变色数组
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
//         gradientColors: ['#ff0000', '#00ff00', '#0000ff']
//       }
//     } = options.lineStyle;

//     enablePicked = newEnablePicked;
//     autoSelect = newAutoSelect;
//     pickWidth = newPickWidth;
//     pickHeight = newPickHeight;
//     selectedColor = newSelectedColor;
//     style = { ...style, ...newStyle };
//   }
//   // 创建三组测试数据 测试数据
//   // const testData = {
//   //   type: 'FeatureCollection',
//   //   features: [
//   //     // 第一组：红->黄->绿
//   //     {
//   //       type: 'Feature',
//   //       geometry: {
//   //         type: 'LineString',
//   //         coordinates: [
//   //           [116.404, 39.915],  // 起点
//   //           [116.405, 39.916],
//   //           [116.406, 39.917],
//   //           [116.407, 39.918],
//   //           [116.408, 39.919],
//   //           [116.409, 39.920],
//   //           [116.410, 39.921],
//   //           [116.411, 39.922],
//   //           [116.412, 39.923],
//   //           [116.413, 39.924]   // 终点
//   //         ]
//   //       },
//   //       properties: {
//   //         colorArray: ['#ff0000', '#ffff00', '#00ff00'] // 红->黄->绿
//   //       }
//   //     },
//   //     // 第二组：蓝->紫->红
//   //     {
//   //       type: 'Feature',
//   //       geometry: {
//   //         type: 'LineString',
//   //         coordinates: [
//   //           [116.414, 39.915],  // 起点
//   //           [116.415, 39.916],
//   //           [116.416, 39.917],
//   //           [116.417, 39.918],
//   //           [116.418, 39.919],
//   //           [116.419, 39.920],
//   //           [116.420, 39.921],
//   //           [116.421, 39.922],
//   //           [116.422, 39.923],
//   //           [116.423, 39.924]   // 终点
//   //         ]
//   //       },
//   //       properties: {
//   //         colorArray: ['#0000ff', '#800080', '#ff0000'] // 蓝->紫->红
//   //       }
//   //     },
//   //     // 第三组：绿->青->蓝
//   //     {
//   //       type: 'Feature',
//   //       geometry: {
//   //         type: 'LineString',
//   //         coordinates: [
//   //           [116.424, 39.915],  // 起点
//   //           [116.425, 39.916],
//   //           [116.426, 39.917],
//   //           [116.427, 39.918],
//   //           [116.428, 39.919],
//   //           [116.429, 39.920],
//   //           [116.430, 39.921],
//   //           [116.431, 39.922],
//   //           [116.432, 39.923],
//   //           [116.433, 39.924]   // 终点
//   //         ]
//   //       },
//   //       properties: {
//   //         colorArray: ['#00ffff', '#0000ff'] // 绿->青->蓝
//   //       }
//   //     }
//   //   ]
//   // };
// let testData=convertToTestData(lineData)//处理数据格式 绘制渐变线路用到
//   // 创建一个数组来存储所有的 polyline
//   const polylines: any[] = [];

//   // 处理每条路线
//   testData.features.forEach((feature: any) => {
//     const colorArray = feature.properties.colorArray || style.gradientColors;
//     const coordinates = feature.geometry.coordinates;
//     const segments = coordinates.length - 1;
    
//     // 为每段路线创建一个 Polyline
//     for (let i = 0; i < segments; i++) {
//       const ratio = (i / segments)*1; //设置比例
//       const colorIndex = Math.floor(ratio * (colorArray.length - 1));
//       const nextColorIndex = Math.min(colorIndex + 1, colorArray.length - 1);
//       const segmentRatio = (ratio * (colorArray.length - 1)) % 1;
      
//       // 计算当前段的颜色
//       const currentColor = colorArray[colorIndex];
//       const nextColor = colorArray[nextColorIndex];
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

//       map.value?.addOverlay(polyline);
//       polylines.push(polyline);
//     }
//   });

//   // 将所有的 polyline 存储到 lineLayers 中
//   const targetMap = options.addLineType === 'KeyAreas' ? lineLayersKeyAreas : lineLayers;
//   targetMap.set(key, polylines);
// };
// 处理数据格式 绘制渐变线路用到
const convertToTestData = (inputData:any) => {
  // 统一渐变颜色为红->黄->绿
  const unifiedColorArray = ['#ff0000', '#ffff00', '#00ff00'];

  // 过滤无效要素并转换格式
  const features = inputData.features
    .filter(feature => 
      feature.type === 'Feature' && 
      feature.geometry?.type === 'LineString' && 
      Array.isArray(feature.geometry.coordinates) && 
      feature.geometry.coordinates.length >= 2
    )
    .map(feature => ({
      type: 'Feature',
      geometry: {
        type: 'LineString',
        coordinates: feature.geometry.coordinates // 直接使用原坐标数据
      },
      properties: {
        colorArray: unifiedColorArray // 强制覆盖为统一渐变色
      }
    }));

  // 构建符合testData格式的FeatureCollection
  return {
    type: 'FeatureCollection',
    features: features.length > 0 ? features : [] // 若无效数据则返回空数组
  };
};
// 写死的颜色数据
const addLineLayer1 = (lineData: any, key: string, options: { lineStyle?: any } = {}) => {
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

      map.value?.addOverlay(polyline);
      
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
  const removeLineLayer = (key:string,isKeyAreas = false as boolean) => {
    const lineLayer = isKeyAreas ? lineLayersKeyAreas.get(key) : lineLayers.get(key); // 根据 key 获取特定的线路
    if (lineLayer) {
      if (Array.isArray(lineLayer)) {
        // 如果是数组，说明是多个 polyline 对象
        lineLayer.forEach(polyline => {
          map.value?.removeOverlay(polyline);
          mapvGLView.value?.removeLayer(polyline)
        });
      } else {
        // 如果是单个对象，可能是 LineLayer
        map.value?.removeNormalLayer(lineLayer);

        if(mapvGLView.value.getAllLayers().includes(lineLayer)){
          mapvGLView.value?.removeLayer(lineLayer)
          // mapvGLView.value?.removeAllLayers()//清除mapvgl 所有图层
        }
      }
      // 从存储中删除该线路
      const targetMap = isKeyAreas ? lineLayersKeyAreas : lineLayers;
      targetMap.delete(key);
      // console.log(`成功移除键为 ${key} 的线层。`);
    } else {
      console.error(`未找到对应的key: ${key}`);
    }
  };
  // const removeLineLayer = (key:string,isKeyAreas = false as boolean) => {
  //   const lineLayer = isKeyAreas ? lineLayersKeyAreas.get(key) : lineLayers.get(key);
  //   if (lineLayer) {
  //     if (Array.isArray(lineLayer)) {
  //       // 处理普通线段数组
  //       lineLayer.forEach(polyline => {
  //         map.value?.removeOverlay(polyline);
  //         mapvGLView.value?.removeLayer(polyline);
  //       });
  //     } else {
  //       // 处理mapvgl图层（去掉getLayers()判断）
  //       if (lineLayer instanceof mapvgl.Layer) {
  //         // 对于mapvgl图层，直接调用removeLayer
  //         mapvGLView.value?.removeLayer(lineLayer);
  //       } else {
  //         // 处理普通LineLayer
  //         map.value?.removeNormalLayer(lineLayer);
  //       }
  //       // 清空图层数据
  //       lineLayer.setData?.([]);
  //     }
  //     // 从存储中删除
  //     const targetMap = isKeyAreas ? lineLayersKeyAreas : lineLayers;
  //     targetMap.delete(key);
  //   } else {
  //     console.error(`未找到对应的key: ${key}`);
  //   }
  // };
  // 不支持渐变时的方法start
  const removeLineLayerOld = (key:string,isKeyAreas = false as boolean) => {
    const lineLayer = isKeyAreas?lineLayersKeyAreas.get(key):lineLayers.get(key); // 根据 key 获取特定的线路
    // const lineLayer = lineLayers.get(key); // 根据 key 获取特定的线路
    if (lineLayer) {
      map.value.removeNormalLayer(lineLayer);
      lineLayers.delete(key); // 从存储中删除该线路
      // console.log(`成功移除键为 ${key} 的线层。`);
    } else {
      console.error(`未找到对应的key: ${key}`);
    }
  };
  // 不支持渐变时的方法end
  // 清空存储的线路 注意这里不包括重点区域线路
  const removeAllLineLayers = () => {
    // 移除所有线路start
    // lineLayers.forEach(lineLayer => map.value?.removeNormalLayer(lineLayer));
    // lineLayers.clear();
    // 移除所有线路end
    // 不移除“整个阳信高速线路绘制”线路 strat
    const EXCLUDED_KEY = '整个阳信高速线路绘制';
    Array.from(lineLayers.entries()).filter(([key]) => key !== EXCLUDED_KEY).forEach(([key, layer]) => {
      map.value?.removeNormalLayer(layer);
      lineLayers.delete(key);
    });
    // 不移除“整个阳信高速线路绘制”线路 end
  };

  // 重新初始化地图但保留标记点和轨迹线
  const recenterMap = (lng: number, lat: number, zoomLevel = 15) => {
    map.value?.centerAndZoom(new BMapGL.Point(lng, lat), zoomLevel);
  };

  // 添加地图中心变化事件
  const addCenterChangedEvent = (callback: any, lng: number, lat: number, width: number) => {
    const eventCallback = () => callback({ lng, lat, width });
    ['dragging', 'zoomend', 'center_changed'].forEach(event => {
      map.value?.addEventListener(event, eventCallback);
    });
    return eventCallback;
  };
  // 移除地图中心变化事件
  const removeCenterChangedEvent = (callback: any) => {
    ['dragging', 'zoomend', 'center_changed'].forEach(event => {
      map.value?.removeEventListener(event, callback);
    });
  };

  // 清除所有覆盖物
  const clearOverlays = () => {
    map.value?.clearOverlays();
    overlaysData.value.clear();
  };
 // 添加单个点位或线段
  const setMarkOverlays = (instance: any, key: string, type: MapTypeEnum | string) => {
    overlaysData.value.set(`${key}-${type}`, instance);
  };

  // 添加轨迹线
  const addPolyline = (
    pointers: Pointer[],
    key: string,
    type: MapTypeEnum,
    lineColor?: string
  ) => {
    const points = pointers.map(pointer => new BMapGL.Point(pointer.lng, pointer.lat));
    const styles = {
      strokeColor: lineColor || '#ff0000', // 没有默认为红色
      strokeWeight: 10,
      strokeOpacity: 0.8
    };
    const drawPolyline = new BMapGL.Polyline(points, styles);
    map.value?.addOverlay(drawPolyline);
    setMarkOverlays(drawPolyline, key, type);
  };
  // 移除轨迹线
  const removePolyline = (key: string) => {
    const overlay = overlaysData.value.get(`${key}-${MapTypeEnum.LINE}`);
    if (overlay) {
      map.value?.removeOverlay(overlay);
      overlaysData.value.delete(`${key}-${MapTypeEnum.LINE}`);
    }
  };
  // 清除所有轨迹线
  const removeAllLines = () => {
    map.value?.getOverlays().forEach((overlay: any) => {
      if (overlay instanceof BMapGL.Polyline) {
        map.value?.removeOverlay(overlay);
        overlaysData.value.delete(`-${MapTypeEnum.LINE}`);
      }
    });
  };

  // 添加多个marker
  const addMarkers = (
    pointers: Pointer[],
    key: string,
    handleEvent?: (
      pointer: Pointer,
      eventType: 'click' | 'mouseover' | 'mouseout'
    ) => void, iconWidth?: number,iconHeight?:number
  ) => {
    const markers: any[] = [];
    pointers.forEach((item: any) => markers.push(addMarker(item, handleEvent, iconWidth,iconHeight)));
    setMarkOverlays(markers, key, 'point');
  };
  // 地图上添加marker
  const addMarker = (
    pointer: Pointer,
    handleEvent?: (pointer: Pointer, eventType: 'click' | 'mouseover' | 'mouseout') => void,
    iconWidth = 30,
    iconHeight = 40
  ) => {
    if (!pointer.lng || !pointer.lat || isNaN(Number(pointer.lng)) || isNaN(Number(pointer.lat))) {
      console.warn('经纬度缺失或无效，跳过标记添加');
      return null; // 无有效经纬度时返回null，避免后续操作
    }
     // 坐标转换后start
    const arr=wgs84tobd09(Number(pointer.lng), Number(pointer.lat))
    const pt = new BMapGL.Point(arr[0], arr[1]);
    // 坐标转换后end
    // 坐标转换前start
    // const pt = new BMapGL.Point(pointer.lng, pointer.lat);
     // 坐标转换前end
    const myIcon = new BMapGL.Icon(pointer.iconSrc, new BMapGL.Size(iconWidth, iconHeight));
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
    map.value?.addOverlay(marker);
    return marker;
  };
  // 移除markers
  const removeMarkers = (key: string) => {
    const overlays = overlaysData.value.get(`${key}-${MapTypeEnum.POINT}`);
    if (overlays) {
      overlays.forEach((overlay: any) => map.value?.removeOverlay(overlay));
      overlaysData.value.delete(`${key}-${MapTypeEnum.POINT}`);
    }
  };
  // 清除所有marker
  const removeAllMarkers = () => {
    map.value?.getOverlays().forEach((overlay: any) => {
      if (overlay instanceof BMapGL.Marker) {
        map.value?.removeOverlay(overlay);
        overlaysData.value.delete(`-${MapTypeEnum.POINT}`);
      }
    });
  };

  const hideMarks = (key:string)=>{
    const overlays = overlaysData.value.get(`${key}-${MapTypeEnum.POINT}`);
    if (overlays) {
      overlays.forEach((overlay: any) =>overlay?.hide());
    }
  }
  const showMarks = (key:string)=>{
    const overlays = overlaysData.value.get(`${key}-${MapTypeEnum.POINT}`);
    if (overlays) {
      overlays.forEach((overlay: any) => overlay?.show());
    }
  }
  // 添加标点波纹效果
  const addWaves = (pointers: Pointer[]) => {
    setTimeout(() => {
      pointers.forEach((pointer: Pointer) => {
        pointer.color = pointer.color || 'red';
        const divElement = document.createElement('div');
        divElement.className = 'before';
        const divElement2 = document.createElement('div');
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

  // 地图上添加circle
  const addCircle = (circleParams: Circle, stylesParams?: any) => {
    const styles = {
      strokeColor: stylesParams?.strokeColor || '#4f7aff', // 圆形边线颜色
      strokeWeight: stylesParams?.strokeWeight || 2, // 圆形边线的宽度，以像素为单位
      strokeOpacity: stylesParams?.strokeOpacity || 1, // 圆形边线透明度，取值范围0 - 1
      fillColor: stylesParams?.fillColor || '#4f7aff', // 圆形填充颜色
      fillOpacity: stylesParams?.fillOpacity || 0.05 // 圆形填充透明度，取值范围0 - 1
    };
    const circle = new BMapGL.Circle(
      new BMapGL.Point(circleParams.lng, circleParams.lat),
      circleParams.radius || 5000,
      styles
    );
    
    map.value?.addOverlay(circle);
    return circle;
  };
  // 添加多个circle
  const addCircles = (circles: Circle[], key: string, stylesParams?: any) => {
    const circlesInstance = circles.map(item => addCircle(item, stylesParams));
    setMarkOverlays(circlesInstance, key, 'circle');
  };
  // 移除circle
  const removeCircles = (key: string) => {
    const overlays = overlaysData.value.get(`${key}-${MapTypeEnum.CIRCLE}`);
    if (overlays) {
      overlays.forEach((overlay: any) => map.value?.removeOverlay(overlay));
      overlaysData.value.delete(`${key}-${MapTypeEnum.CIRCLE}`);
    }
  };
  // 清除所有circle
  const removeAllCircles = () => {
    map.value?.getOverlays().forEach((overlay: any) => {
      if (overlay instanceof BMapGL.Circle) {
        map.value?.removeOverlay(overlay);
        overlaysData.value.delete(`-${MapTypeEnum.CIRCLE}`);
      }
    });
  };

  // 添加波纹效果的marker
  const addMarkerAndWave = (
    pointer: Pointer,
    key: string,
    handleEvent?: (pointer: Pointer, eventType: 'click' | 'mouseover' | 'mouseout') => void
  ) => {
    addMarkers([pointer], key, handleEvent);
    addWaves([pointer]);
  };

  
  //轨迹 
  const trackLine = (path:Array<any>)=>{
    if(!path.length) return
    const makerPoints: any[] = [];
    let newLinePoints: any[] = [];
    makerPoints.push(path[0]);
    let i = 1;
    const timer = setInterval(() => {
      if (i >= path.length) {
        clearInterval(timer);
        return;
      }
      makerPoints.push(path[i]);
      // newLinePoints.push(path[i]);
      newLinePoints = makerPoints.slice(makerPoints.length-2,makerPoints.length)
      i++;
      addLine(newLinePoints,{strokeColor:'green'});//增加轨迹线
    }, 1000);
  }
  //添加轨迹线
  function addLine(points:Array<any>,options?:any) {
    const linePoints:any = [];
    const pointsLen = points.length;
    let polyline:any = null
    if (pointsLen === 0) {
      return;
    }
    // 创建标注对象并添加到地图   
    for (let i = 0; i < pointsLen; i++) {
      linePoints.push(new BMapGL.Point(points[i]?.lng, points[i]?.lat));
    }

    polyline = new BMapGL.Polyline(linePoints, {strokeColor: 'red', strokeWeight: 5, strokeOpacity: 1,...options});   //创建折线
    map.value.addOverlay(polyline);   //增加折线
  }
  
  // const cartrackLine = () => {
  //     function startLushu() {
  //         console.log(BMapGLLib,'9999999')
  //         const fly = 'data:image/png;base64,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';
  //         const lushu = new BMapGLLib.LuShu(map.value, polyline.getPath(), {
  //             geodesic: true,
  //             autoCenter: true,
  //             icon: new BMapGL.Icon(fly, new BMapGL.Size(24, 24), { anchor: new BMapGL.Size(12, 12) }),
  //             speed: 1000,
  //             enableRotation: true
  //         });
  //         lushu.start()
  //     }
  //     const list:any = [
  //     {lng:111.0834997711161,lat:22.181029893261098},
  //     {lng:111.10189706795437,lat:22.152110957039053},
  //     {lng:111.14099132373569,lat:22.14246997516666},
  //     {lng:111.18123541056941,lat:22.134970971973726},
  //     {lng:111.1984828763553,lat:22.126400188042947},
  //     {lng:111.20998118687922,lat:22.122114598298214},
  //     {lng:111.2835703742323,lat:22.112471539413775},
  //     {lng:111.32381446106602,lat:22.11032854683197},
  //   ]
  //   const path = list.map((item:any)=>{
  //     return new BMapGL.Point(item.lng,item.lat)
  //   })
  //   const polyline = new BMapGL.Polyline(path, {
  //       clip: false,
  //       geodesic: true,
  //       strokeWeight: 3
  //   });
  //   map.value.addOverlay(polyline);
  //   startLushu();
  // }

  
  // 初始化地图
  const initMap = () => {
    if (typeof BMapGL === 'undefined') {
      console.error('BMapGL is not defined. Make sure the Baidu Map script is loaded.');
      return false;
    }

    // 检查容器元素是否存在
    const container = document.getElementById(containerId);
    if (!container) {
      console.error(`Map container with id '${containerId}' not found.`);
      return false;
    }

    try {
      // 确保容器可见且有尺寸
      if (container.offsetWidth === 0 || container.offsetHeight === 0) {
        console.warn(`Map container '${containerId}' has no dimensions, waiting for next tick...`);
        return false;
      }

      map.value = createBMapInstance(containerId, options);
      
      if (!map.value) {
        console.error('Failed to create map instance.');
        return false;
      }

      if(options?.tilt!== undefined){
      //  map.value.setTilt(options.tilt);
      }
      isMapLoaded.value = true;
      map.value.addEventListener('click', (event) => { 
        
      });
      // // 去除高速公路路线start
      // map.value.setMapStyleV2({
      //   styleJson: [
      //     {
      //       featureType: "highway", // 匹配高速公路highway  arterial主干道 local次干道 residential居民区道路 water水域 park公园
      //       elementType: "all",//指定影响的元素类型 all所有元素 geometry几何形状 labels文字标签
      //       stylers: {
      //         visibility: "off", // 隐藏高速公路 可见性(on/off/simplified）
      //         // color: "#f5f5f5" // 淡化高速公路颜色
      //         // weight:10,//线条宽度
      //         // saturation:10,//饱和度
      //         // lightness:10,//亮度
      //       }
      //     }
      //   ]
      // });
      // // 去除高速公路路线end
      
      // 检查mapvgl是否可用
      if (typeof mapvgl !== 'undefined') {
        mapvGLView.value = new mapvgl.View({ map: map.value })
        // , effects: [new mapvgl.BloomEffect()]
      }
      
      return true;
    } catch (error) {
      console.error('Failed to initialize Baidu Map:', error);
      return false;
    }
  };
  // // 添加标记点
  // const addMarker = (point: any, eventHandlers?: Record<string, Function>, iconSize?: number) => {
  //   if (!map.value) return null;

  //   const pt = new BMapGL.Point(point.lng, point.lat);
  //   const size = iconSize || 30;
  //   const myIcon = new BMapGL.Icon(point.iconSrc, new BMapGL.Size(size, size));
    
  //   const marker = new BMapGL.Marker(pt, { icon: myIcon });
    
  //   // 添加事件处理
  //   if (eventHandlers) {
  //     Object.entries(eventHandlers).forEach(([event, handler]) => {
  //       marker.addEventListener(event, () => handler(point, event));
  //     });
  //   }
    
  //   map.value.addOverlay(marker);
  //   point.marker = marker;
  //   markersRef.value.push(marker);
    
  //   return marker;
  // };

  // // 清除所有标记点
  // const clearMarkers = () => {
  //   if (!map.value) return;
    
  //   markersRef.value.forEach(marker => {
  //     if (marker) {
  //       map.value.removeOverlay(marker);
  //     }
  //   });
    
  //   markersRef.value = [];
  // };

  // // 添加覆盖物并按类型分组存储
  // const addOverlay = (overlay: any, type: string, key = 'default') => {
  //   if (!map.value) return;
    
  //   map.value.addOverlay(overlay);
    
  //   const typeKey = `${key}-${type}`;
  //   if (!overlaysRef.value.has(typeKey)) {
  //     overlaysRef.value.set(typeKey, []);
  //   }
    
  //   overlaysRef.value.get(typeKey)?.push(overlay);
  //   return overlay;
  // };

  // // 移除特定类型和键的覆盖物
  // const removeOverlays = (type: string, key = 'default') => {
  //   if (!map.value) return;
    
  //   const typeKey = `${key}-${type}`;
  //   const overlays = overlaysRef.value.get(typeKey);
    
  //   if (overlays && overlays.length > 0) {
  //     overlays.forEach(overlay => {
  //       map.value.removeOverlay(overlay);
  //     });
      
  //     overlaysRef.value.delete(typeKey);
  //   }
  // };

  // // 清除所有覆盖物
  // const clearAllOverlays = () => {
  //   if (!map.value) return;
    
  //   map.value.clearOverlays();
  //   markersRef.value = [];
  //   overlaysRef.value.clear();
  // };

  // // 设置地图中心和缩放级别
  // const setCenter = (lng: number, lat: number, zoom?: number) => {
  //   if (!map.value) return;
    
  //   const point = new BMapGL.Point(lng, lat);
  //   if (zoom !== undefined) {
  //     map.value.centerAndZoom(point, zoom);
  //   } else {
  //     map.value.setCenter(point);
  //   }
  // };

  // 销毁地图
  const destroyMap = () => {
    if (!map.value) return;
    
    try {
      // 使用工具类销毁
      destroyBMapInstance(map.value);
    } catch (error) {
      console.warn('销毁地图时出现错误:', error);
    } finally {
      // 重置状态
      map.value = null;
      isMapLoaded.value = false;
      markersRef.value = [];
      overlaysRef.value.clear();
      
      // 清理mapvgl视图
      if (mapvGLView.value) {
        try {
          mapvGLView.value.destroy && mapvGLView.value.destroy();
        } catch (error) {
          console.warn('销毁mapvgl视图时出现错误:', error);
        }
        mapvGLView.value = null;
      }
    }
  };
  // 地图拉近
  const flyTo = (point)=>{
    console.log(point,'point')
    map.value.setViewport({
      center: new BMapGL.Point(point.lng, point.lat),
      zoom: 18,
      tilt: 60,
      heading: -50, // 旋转角度
      duration: 3000 // 动画时长(ms)
    });
  }
  // 数字标注图层start
  const numberMarkerLayers = new Map(); // 单独存储数字标注图层，避免与线路图层混淆
  const addNumberMarkers = (
    data: Array<{
      lng: number;
      lat: number;
      value: number;
      text?: string;
    }>,
    key: string,
    colorRanges: Array<{ max: number; color: string }>,
    sizeRanges?: Array<{ max: number; size: number; fontSize: number }>,
    onMarkerClick?: (data: any) => void  // 点击回调
  ) => {
    // 先移除已存在的同key图层，避免重复添加
    if (numberMarkerLayers.has(key)) {
      removeNumberMarkers(key);
    }

    // 坐标转换和数据处理逻辑保持不变
    const markerData = data.map(item => {
      const [bdLng, bdLat] = wgs84tobd09(item.lng, item.lat);
      return {
        geometry: {
          type: 'Point',
          coordinates: [bdLng, bdLat]
        },
        properties: {
          text: item.text || item.value.toString(),
          value: item.value
        }
      };
    });

    // 创建图层逻辑保持不变
    const numberLayer = new mapvgl.MarkerListLayer({
      enablePicked: true,// 关闭拾取交互（包括点击和悬浮）
      autoSelect: false,// 禁用自动选中状态
      selectedColor: '#00f',
      shadowBorderWidth: 0,
      shadowBorderColor: '#fff',
      shadowSize: 0,
      shadowColor: '#fff',
      fillBorderWidth: 0,
      fillBorderColor: '#fff',
      fontColor: '#fff',
      fontSize: 18,
      onClick: (e) => {
        // console.log('点击标注:', e);
        if (onMarkerClick) {  // 调用外部传入的回调
          onMarkerClick(e);
        }
      },
      fillColor: (item) => {
        const value = item.properties.value;
        for (const range of colorRanges) {
          if (value <= range.max) {
            return range.color;
          }
        }
        return colorRanges[colorRanges.length - 1].color;
      },
      fillSize: sizeRanges 
        ? (item) => {
            const value = item.properties.value;
            for (const range of sizeRanges) {
              if (value <= range.max) {
                return range.size;
              }
            }
            return sizeRanges[sizeRanges.length - 1].size;
          }
        : 25
    });

    // 添加到地图并存储到专门的Map中
    mapvGLView.value.addLayer(numberLayer);
    numberLayer.setData(markerData);
    numberMarkerLayers.set(key, numberLayer); // 使用专用存储，不再使用lineLayers
  };
  const removeNumberMarkers = (key: string) => {
    // 直接从专用存储中获取
    if (!numberMarkerLayers.has(key)) {
      console.warn(`不存在key为${key}的数字标注图层`);
      return false;
    }

    try {
      const layer = numberMarkerLayers.get(key);
      
      // 确保从mapvGLView中移除
      // if (mapvGLView.value && mapvGLView.value.getLayers().includes(layer)) {
      //   mapvGLView.value.removeLayer(layer);
      // }
      mapvGLView.value.removeLayer(layer);
  // 某些版本可能需要刷新视图才能看到变化
  // if (typeof mapvGLView.value.refresh === 'function') {
  //   mapvGLView.value.refresh();
  // }
      // 清除图层数据
      layer.setData([]);
      
      // 从专用存储中删除
      numberMarkerLayers.delete(key);
      
      console.log(`成功移除key为${key}的数字标注图层`);
      return true;
    } catch (error) {
      console.error(`移除数字标注图层失败:`, error);
      return false;
    }
  };
  // 数字标注图层end

  // 组件挂载时自动初始化（如果配置了autoInit）
  onMounted(() => {
    // trackLine()
    if (options?.autoInit !== false) {
      // 延迟初始化，确保DOM已完全渲染
      nextTick(() => {
        // 如果初始化失败，尝试重试
        if (!initMap()) {
          setTimeout(() => {
            initMap();
          }, 100);
        }
      });
    }
  });

  // 组件卸载时自动销毁
  onUnmounted(() => {
    destroyMap();
  });

  // 返回对外暴露的方法和属性
  return {
    map,
    isMapLoaded,
    markersRef,
    overlaysRef,
    initMap,
    // addMarker,
    // clearMarkers,
    // addOverlay,
    // removeOverlays,
    // clearAllOverlays,
    // setCenter,
    destroyMap,


    addLineLayer,//绘制路段
    addLineLayerImg,//绘制轨迹路段图片
    removeLineLayer,//清除指定的线路
    removeAllLineLayers,// 清空存储的线路 注意这里不包括重点区域线路

    recenterMap,// 重新初始化地图但保留标记点和轨迹线

    addCenterChangedEvent,//添加地图中心变化事件
    removeCenterChangedEvent,//移除地图中心变化事件

    clearOverlays,// 清除所有覆盖物

    addPolyline,// 添加轨迹线
    removePolyline,// 删除轨迹线
    removeAllLines,// 删除所有轨迹线

    addMarkers,//添加多个marker
    addMarker,//添加单个marker
    removeMarkers,//移除marker
    removeAllMarkers,//移除所有marker

    addWaves,//添加marker的波纹效果
    removeWaves,//移除marker的波纹效果

    addCircles,//添加多个圆圈
    removeCircles,//移除圆圈
    removeAllCircles,//移除所有圆圈

    addMarkerAndWave,//添加波纹效果的marker

    trackLine,//轨迹
    addLineLayerGradient,//渐变线段
    clearAllGradientLines,//清除所有渐变线段
    addLineLayerMapvgl,
    flyTo,//视角

    hideMarks,
    showMarks,
    // 文字标注图层
    addNumberMarkers,
    removeNumberMarkers
  };
}

// 声明全局BMapGL类型
declare const BMapGL: any; 
declare const mapvgl: any; 
declare const BMapGLLib: any; 
