import { ref, onMounted, onUnmounted, Ref, nextTick } from 'vue';
import { createBMapInstance, destroyBMapInstance } from '@/utils/mapUtils';
import { Pointer, Circle } from '@/types/api/map/baidu';
import { MapTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { coordTransform } from '@/views/project/visualizedOperationScreen/hook/coordtransform';
import { ElMessage } from 'element-plus';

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
  const isUnmounted = ref(false); // 组件是否已卸载

  const mapvGLView: any = ref(null);

  // 绘制轨迹路段图片
  const addLineLayerImg = (
    lineData: Array<any>,
    key: string,
    options: any = {}
  ) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addLineLayerImg 失败：地图实例未初始化');
      return;
    }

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
  const addLineLayer = (lineData: Array<any>, key: string, options = {} as any) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addLineLayer 失败：地图实例未初始化');
      return;
    }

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
  const addLineLayerGradient = (lineData: Array<any>, key: string, options: any) => {
    // 检查地图实例是否存在
    if (!map.value || !mapvGLView.value) {
      console.error('addLineLayerGradient 失败：地图或mapvGLView未初始化');
      return;
    }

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
      color: ['#ff0', '#0f0', '#00f', '#f00'],
      ...options.props,
      data: convertLineData,//经纬度转换后的数据
    }))
    mapvGLView.value?.addLayer(lineLayerLine.value)
    lineLayers.set(key, lineLayerLine.value)
  };

  /**
   * 清除所有通过addLineLayerGradient绘制的渐变线路
   */
  const clearAllGradientLines = () => {
    // 检查地图实例是否存在
    if (!mapvGLView.value) {
      console.error('clearAllGradientLines 失败：mapvGLView未初始化');
      return;
    }

    // 遍历lineLayers中所有通过addLineLayerGradient添加的渐变线路
    lineLayers.forEach((layer, key) => {
      // 判断是否为mapvgl的LineRainbowLayer实例（渐变线路图层）
      if (layer instanceof mapvgl.LineRainbowLayer) {
        // 直接从mapvGLView中移除图层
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
  const addLineLayerMapvgl = (lineData: Array<any>, key: string, options: any) => {
    // 检查地图实例是否存在
    if (!map.value || !mapvGLView.value) {
      console.error('addLineLayerMapvgl 失败：地图或mapvGLView未初始化');
      return;
    }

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
      data: convertLineData,
    }));
    mapvGLView.value?.addLayer(lineLayerLineMapvgl.value)
    lineLayers.set(key, lineLayerLineMapvgl.value)
  }
  // #endregion 渐变线段

  // 支持颜色渐变 start
  type LineStyleOptions = { // 定义 lineStyle 类型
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
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addLineLayer2 失败：地图实例未初始化');
      return;
    }

    console.log(lineData, 'lineData');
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
      style = { ...style, ...newStyle };
    }

    lineData.features.forEach((feature: any) => {
      const colorArray = feature.colorArray;// 获取当前特征的颜色数组
      const coordinates = feature.geometry.coordinates;// 获取当前特征的坐标数组
      const segments = coordinates.length - 1;// 计算线段的段数

      for (let i = 0; i < segments; i++) {
        const ratio = (i / segments) * 1;// 计算当前线段在总线段中的比例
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

  // 处理数据格式 绘制渐变线路用到
  const convertToTestData = (inputData: any) => {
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
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addLineLayer1 失败：地图实例未初始化');
      return;
    }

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
          strokeColor: '#ff0000'//红色
        }
      } = options.lineStyle;

      enablePicked = newEnablePicked;
      autoSelect = newAutoSelect;
      pickWidth = newPickWidth;
      pickHeight = newPickHeight;
      selectedColor = newSelectedColor;
      style = { ...style, ...newStyle };
    }

    // 创建渐变色数组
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
  const removeLineLayer = (key: string, isKeyAreas = false as boolean) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('removeLineLayer 失败：地图实例未初始化');
      return;
    }

    const lineLayer = isKeyAreas ? lineLayersKeyAreas.get(key) : lineLayers.get(key);
    if (lineLayer) {
      if (Array.isArray(lineLayer)) {
        // 如果是数组，说明是多个 polyline 对象
        lineLayer.forEach(polyline => {
          map.value?.removeOverlay(polyline);
          mapvGLView.value?.removeLayer(polyline);
        });
      } else {
        // 如果是单个对象，可能是 LineLayer
        map.value?.removeNormalLayer(lineLayer);

        if (mapvGLView.value && mapvGLView.value.getAllLayers().includes(lineLayer)) {
          mapvGLView.value?.removeLayer(lineLayer);
        }
      }
      // 从存储中删除该线路
      const targetMap = isKeyAreas ? lineLayersKeyAreas : lineLayers;
      targetMap.delete(key);
    } else {
      console.error(`未找到对应的key: ${key}`);
    }
  };

  // 不支持渐变时的方法
  const removeLineLayerOld = (key: string, isKeyAreas = false as boolean) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('removeLineLayerOld 失败：地图实例未初始化');
      return;
    }

    const lineLayer = isKeyAreas ? lineLayersKeyAreas.get(key) : lineLayers.get(key);
    if (lineLayer) {
      map.value.removeNormalLayer(lineLayer);
      lineLayers.delete(key);
    } else {
      console.error(`未找到对应的key: ${key}`);
    }
  };

  // 清空存储的线路 注意这里不包括重点区域线路
  const removeAllLineLayers = () => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('removeAllLineLayers 失败：地图实例未初始化');
      return;
    }

    // 不移除“整个阳信高速线路绘制”线路
    const EXCLUDED_KEY = '整个阳信高速线路绘制';
    Array.from(lineLayers.entries()).filter(([key]) => key !== EXCLUDED_KEY).forEach(([key, layer]) => {
      map.value?.removeNormalLayer(layer);
      lineLayers.delete(key);
    });
  };

  // 重新初始化地图但保留标记点和轨迹线
  const recenterMap = (lng: number, lat: number, zoomLevel = 15) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('recenterMap 失败：地图实例未初始化');
      return;
    }

    map.value?.centerAndZoom(new BMapGL.Point(lng, lat), zoomLevel);
  };

  // 添加地图中心变化事件
  const addCenterChangedEvent = (callback: any, lng: number, lat: number, width: number) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addCenterChangedEvent 失败：地图实例未初始化');
      return () => {};
    }

    const eventCallback = () => callback({ lng, lat, width });
    ['dragging', 'zoomend', 'center_changed'].forEach(event => {
      map.value?.addEventListener(event, eventCallback);
    });
    return eventCallback;
  };

  // 移除地图中心变化事件
  const removeCenterChangedEvent = (callback: any) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('removeCenterChangedEvent 失败：地图实例未初始化');
      return;
    }

    ['dragging', 'zoomend', 'center_changed'].forEach(event => {
      map.value?.removeEventListener(event, callback);
    });
  };

  // 清除所有覆盖物
  const clearOverlays = () => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('clearOverlays 失败：地图实例未初始化');
      return;
    }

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
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addPolyline 失败：地图实例未初始化');
      return;
    }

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
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('removePolyline 失败：地图实例未初始化');
      return;
    }

    const overlay = overlaysData.value.get(`${key}-${MapTypeEnum.LINE}`);
    if (overlay) {
      map.value?.removeOverlay(overlay);
      overlaysData.value.delete(`${key}-${MapTypeEnum.LINE}`);
    }
  };

  // 清除所有轨迹线
  const removeAllLines = () => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('removeAllLines 失败：地图实例未初始化');
      return;
    }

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
    ) => void, iconWidth?: number, iconHeight?: number
  ) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addMarkers 失败：地图实例未初始化');
      return;
    }

    const markers: any[] = [];
    pointers.forEach((item: any) => {
      const marker = addMarker(item, handleEvent, iconWidth, iconHeight);
      if (marker) markers.push(marker);
    });
    setMarkOverlays(markers, key, 'point');
  };

  // 地图上添加marker
  const addMarker = (
    pointer: Pointer,
    handleEvent?: (pointer: Pointer, eventType: 'click' | 'mouseover' | 'mouseout') => void,
    iconWidth = 30,
    iconHeight = 40
  ) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addMarker 失败：地图实例未初始化');
      return null;
    }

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
    map.value?.addOverlay(marker);
    return marker;
  };

  // 移除markers
  const removeMarkers = (key: string) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('removeMarkers 失败：地图实例未初始化');
      return;
    }

    const overlays = overlaysData.value.get(`${key}-${MapTypeEnum.POINT}`);
    if (overlays) {
      overlays.forEach((overlay: any) => map.value?.removeOverlay(overlay));
      overlaysData.value.delete(`${key}-${MapTypeEnum.POINT}`);
    }
  };

  // 清除所有marker
  const removeAllMarkers = () => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('removeAllMarkers 失败：地图实例未初始化');
      return;
    }

    map.value?.getOverlays().forEach((overlay: any) => {
      if (overlay instanceof BMapGL.Marker) {
        map.value?.removeOverlay(overlay);
        overlaysData.value.delete(`-${MapTypeEnum.POINT}`);
      }
    });
  };

  const hideMarks = (key: string) => {
    const overlays = overlaysData.value.get(`${key}-${MapTypeEnum.POINT}`);
    if (overlays) {
      overlays.forEach((overlay: any) => overlay?.hide());
    }
  };

  const showMarks = (key: string) => {
    const overlays = overlaysData.value.get(`${key}-${MapTypeEnum.POINT}`);
    if (overlays) {
      overlays.forEach((overlay: any) => overlay?.show());
    }
  };

  // 添加标点波纹效果
  const addWaves = (pointers: Pointer[]) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addWaves 失败：地图实例未初始化');
      return;
    }

    setTimeout(() => {
      // 检查组件是否已卸载
      if (isUnmounted.value) return;

      pointers.forEach((pointer: Pointer) => {
        pointer.color = pointer.color || 'red';
        const divElement = document.createElement('div');
        divElement.className = 'before';
        const divElement2 = document.createElement('div');
        divElement2.className = 'after';
        if (pointer.marker?.domElement) {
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
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('removeWaves 失败：地图实例未初始化');
      return;
    }

    pointers.forEach((pointer: Pointer) => {
      if (pointer.marker) {
        const childNodes = pointer.marker.domElement.childNodes;
        if (childNodes) pointer.marker.domElement.innerHTML = '';
      }
    });
  };

  // 地图上添加circle
  const addCircle = (circleParams: Circle, stylesParams?: any) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addCircle 失败：地图实例未初始化');
      return null;
    }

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

    map.value?.addOverlay(circle);
    return circle;
  };

  // 添加多个circle
  const addCircles = (circles: Circle[], key: string, stylesParams?: any) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addCircles 失败：地图实例未初始化');
      return;
    }

    const circlesInstance = circles.map(item => addCircle(item, stylesParams));
    setMarkOverlays(circlesInstance, key, 'circle');
  };

  // 移除circle
  const removeCircles = (key: string) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('removeCircles 失败：地图实例未初始化');
      return;
    }

    const overlays = overlaysData.value.get(`${key}-${MapTypeEnum.CIRCLE}`);
    if (overlays) {
      overlays.forEach((overlay: any) => map.value?.removeOverlay(overlay));
      overlaysData.value.delete(`${key}-${MapTypeEnum.CIRCLE}`);
    }
  };

  // 清除所有circle
  const removeAllCircles = () => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('removeAllCircles 失败：地图实例未初始化');
      return;
    }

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
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('addMarkerAndWave 失败：地图实例未初始化');
      return;
    }

    addMarkers([pointer], key, handleEvent);
    addWaves([pointer]);
  };

  // 轨迹
  const trackLine = (path: Array<any>) => {
    // 检查地图实例是否存在
    if (!map.value || !path.length) {
      console.error('trackLine 失败：地图实例未初始化或路径为空');
      return;
    }

    const makerPoints: any[] = [];
    let newLinePoints: any[] = [];
    makerPoints.push(path[0]);
    let i = 1;
    const timer = setInterval(() => {
      // 检查组件是否已卸载
      if (isUnmounted.value) {
        clearInterval(timer);
        return;
      }

      if (i >= path.length) {
        clearInterval(timer);
        return;
      }
      makerPoints.push(path[i]);
      newLinePoints = makerPoints.slice(makerPoints.length - 2, makerPoints.length);
      i++;
      addLine(newLinePoints, { strokeColor: 'green' });//增加轨迹线
    }, 1000);
  };

  // 添加轨迹线
  function addLine(points: Array<any>, options?: any) {
    // 检查地图实例是否存在
    if (!map.value || !points.length) {
      console.error('addLine 失败：地图实例未初始化或点集为空');
      return;
    }

    const linePoints: any = [];
    const pointsLen = points.length;
    let polyline: any = null;

    if (pointsLen === 0) {
      return;
    }

    // 创建标注对象并添加到地图
    for (let i = 0; i < pointsLen; i++) {
      linePoints.push(new BMapGL.Point(points[i]?.lng, points[i]?.lat));
    }

    polyline = new BMapGL.Polyline(linePoints, { strokeColor: 'red', strokeWeight: 5, strokeOpacity: 1, ...options });   //创建折线
    map.value.addOverlay(polyline);   //增加折线
  }

  // 初始化地图（返回Promise）
  const initMap = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (typeof BMapGL === 'undefined') {
        console.error('BMapGL is not defined. Make sure the Baidu Map script is loaded.');
        resolve(false);
        return;
      }

      // 检查容器元素是否存在
      const container = document.getElementById(containerId);
      if (!container) {
        console.error(`Map container with id '${containerId}' not found.`);
        resolve(false);
        return;
      }

      try {
        // 确保容器可见且有尺寸
        if (container.offsetWidth === 0 || container.offsetHeight === 0) {
          // console.warn(`Map container '${containerId}' has no dimensions, waiting for next tick...`);
          // 100ms后重试
          setTimeout(() => initMap().then(resolve), 500);
          return;
        }

        map.value = createBMapInstance(containerId, options);

        if (!map.value) {
          console.error('Failed to create map instance.');
          resolve(false);
          return;
        }

        if (options?.tilt !== undefined) {
          // map.value.setTilt(options.tilt);
        }

        isMapLoaded.value = true;
        map.value.addEventListener('click', (event: any) => { });

        // 检查mapvgl是否可用
        if (typeof mapvgl !== 'undefined') {
          mapvGLView.value = new mapvgl.View({ map: map.value });
        }

        resolve(true);
      } catch (error) {
        console.error('Failed to initialize Baidu Map:', error);
        resolve(false);
      }
    });
  };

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
  const flyTo = (point: any) => {
    // 检查地图实例是否存在
    if (!map.value) {
      console.error('flyTo 失败：地图实例未初始化');
      return;
    }

    console.log(point, 'point');
    map.value.setViewport({
      center: new BMapGL.Point(point.lng, point.lat),
      zoom: 18,
      tilt: 60,
      heading: -50, // 旋转角度
      duration: 3000 // 动画时长(ms)
    });
  };

  // 数字标注图层
  const numberMarkerLayers = new Map(); // 单独存储数字标注图层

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
    // 检查地图实例是否存在
    if (!map.value || !mapvGLView.value) {
      console.error('addNumberMarkers 失败：地图或mapvGLView未初始化');
      return;
    }

    // 先移除已存在的同key图层，避免重复添加
    if (numberMarkerLayers.has(key)) {
      removeNumberMarkers(key);
    }

    // 坐标转换和数据处理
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

    // 创建图层
    const numberLayer = new mapvgl.MarkerListLayer({
      enablePicked: true,
      autoSelect: false,
      selectedColor: '#00f',
      shadowBorderWidth: 0,
      shadowBorderColor: '#fff',
      shadowSize: 0,
      shadowColor: '#fff',
      fillBorderWidth: 0,
      fillBorderColor: '#fff',
      fontColor: '#fff',
      fontSize: 18,
      onClick: (e: any) => {
        if (onMarkerClick) {
          onMarkerClick(e);
        }
      },
      fillColor: (item: any) => {
        const value = item.properties.value;
        for (const range of colorRanges) {
          if (value <= range.max) {
            return range.color;
          }
        }
        return colorRanges[colorRanges.length - 1].color;
      },
      fillSize: sizeRanges
        ? (item: any) => {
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

    // 添加到地图并存储
    mapvGLView.value.addLayer(numberLayer);
    numberLayer.setData(markerData);
    numberMarkerLayers.set(key, numberLayer);
  };

  const removeNumberMarkers = (key: string) => {
    // 检查地图实例是否存在
    if (!mapvGLView.value) {
      console.error('removeNumberMarkers 失败：mapvGLView未初始化');
      return false;
    }

    if (!numberMarkerLayers.has(key)) {
      console.warn(`不存在key为${key}的数字标注图层`);
      return false;
    }

    try {
      const layer = numberMarkerLayers.get(key);
      mapvGLView.value.removeLayer(layer);
      layer.setData([]);
      numberMarkerLayers.delete(key);
      console.log(`成功移除key为${key}的数字标注图层`);
      return true;
    } catch (error) {
      console.error(`移除数字标注图层失败:`, error);
      return false;
    }
  };

  // 组件挂载时自动初始化（如果配置了autoInit）
  onMounted(async () => {
    if (options?.autoInit !== false) {
      // 延迟初始化，确保DOM已完全渲染
      await nextTick();
      // 初始化地图并处理结果
      const isInitSuccess = await initMap();
      if (!isInitSuccess) {
        // ElMessage.error('地图初始化失败，请刷新页面重试');
      }
    }
  });

  // 组件卸载时自动销毁
  onUnmounted(() => {
    isUnmounted.value = true;
    destroyMap();
  });

  // 返回对外暴露的方法和属性
  return {
    map,
    isMapLoaded,
    markersRef,
    overlaysRef,
    initMap,
    destroyMap,

    addLineLayer,
    addLineLayerImg,
    removeLineLayer,
    removeAllLineLayers,

    recenterMap,

    addCenterChangedEvent,
    removeCenterChangedEvent,

    clearOverlays,

    addPolyline,
    removePolyline,
    removeAllLines,

    addMarkers,
    addMarker,
    removeMarkers,
    removeAllMarkers,

    addWaves,
    removeWaves,

    addCircles,
    removeCircles,
    removeAllCircles,

    addMarkerAndWave,

    trackLine,
    addLineLayerGradient,
    clearAllGradientLines,
    addLineLayerMapvgl,
    flyTo,

    hideMarks,
    showMarks,

    // 文字标注图层
    addNumberMarkers,
    removeNumberMarkers
  };
}

// 声明全局类型
declare const BMapGL: any;
declare const mapvgl: any;
declare const BMapGLLib: any;
