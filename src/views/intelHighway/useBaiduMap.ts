import { ref, onMounted, onUnmounted, Ref } from 'vue';
import { createBMapInstance, destroyBMapInstance } from '@/utils/mapUtils';
import styleJson from './styleJson.json';
import { points} from './poinits';
import { Pointer, Circle } from '@/types/api/map/baidu';
import { MapTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { transform } from 'html2canvas/dist/types/css/property-descriptors/transform';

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
    autoInit?: boolean;
  }
) {
  const overlaysData = ref<any>(new Map()); // 地图上所有覆盖物数据
  const map: any = ref(null);
  const isMapLoaded = ref(false);
  const markersRef = ref<any[]>([]);
  const overlaysRef = ref<Map<string, any[]>>(new Map());
  
  const lineLayers = new Map(); // 用于存储多个线路
  const lineLayersKeyAreas = new Map(); // 用于存储重点区域的多个线路
  // 初始化地图
  const initMap = () => {
    if (typeof BMapGL === 'undefined') {
      console.error('BMapGL is not defined. Make sure the Baidu Map script is loaded.');
      return false;
    }
    try {
      map.value = createBMapInstance(containerId, options);
      map.value.setTilt(50);

      map.value.addEventListener('click', (e)=>{
        console.log(e,'77777777777776')
     
      });
      // 设置地图样式
      map.value.setMapStyleV2({styleJson});

      const allPoints = points.map((point:any) => new BMapGL.Point(parseFloat(point.lng), parseFloat(point.lat)))
      createCombinedPrism(allPoints)

      isMapLoaded.value = true;
      return true;
    } catch (error) {
      console.error('Failed to initialize Baidu Map:', error);
      return false;
    }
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
    map.value?.addNormalLayer(lineLayer);
    
    const targetMap = options.addLineType === 'KeyAreas' ? lineLayersKeyAreas : lineLayers;
    targetMap.set(key, lineLayer);
  };
  // 创建合并后的3D棱柱
  function createCombinedPrism(points: any[]) {
    // 创建单一的3D棱柱，包含所有区域
    const prism = new BMapGL.Prism(points, 5000, {
      topFillColor: '#5679ea',
      topFillOpacity: 0.5,
      sideFillColor: '#5679ea',
      sideFillOpacity: 0.9,
      // 保留边界
      topStrokeColor: '#3a5ac5',
      sideStrokeColor: '#3a5ac5',
      topStrokeOpacity: 0.7,
      sideStrokeOpacity: 0.7
    });

    map.value.addOverlay(prism);
  }

  // 销毁地图
  const destroyMap = () => {
    if (!map.value) return;
    destroyBMapInstance(map.value);
    map.value = null;
    isMapLoaded.value = false;
    markersRef.value = [];
    overlaysRef.value.clear();
  };

  // 组件挂载时自动初始化
  onMounted(() => {
    if (options?.autoInit !== false) {
      initMap();
    }
  });

  // 组件卸载时自动销毁
  onUnmounted(() => {
    destroyMap();
  });



   // 地图上添加marker
  const addMarker = (
    pointer: any,
    handleEvent?: (pointer: Pointer, eventType: 'click' | 'mouseover' | 'mouseout') => void,
    iconWidth = 30,
    iconHeight = 40
  ) => {
    const pt = new BMapGL.Point(pointer.lng, pointer.lat);
    const myIcon = new BMapGL.Icon(pointer.iconSrc, new BMapGL.Size(iconWidth, iconHeight));
    // myIcon.setImageClass('floating-marker'); // 应用 CSS 类
    const marker = new BMapGL.Marker(pt, {
      icon: myIcon,
      // offset: new BMapGL.Size(Math.random() * 20 - 10, Math.random() * 20 - 10) // 随机偏移
    });
    
    // marker.domElement.className = marker.domElement.className + ' floating-marker';


    (pointer.eventTypeList || []).forEach(eventType => {
      marker.addEventListener(eventType, () => {
        handleEvent?.(pointer, eventType as 'click' | 'mouseover' | 'mouseout');
      });
    });

    pointer.marker = marker;
    map.value?.addOverlay(marker);
    console.log(marker,'marker');
    // setTimeout(() => {
    //   // if(marker?.domElement?.className){
    //     marker.domElement.className = marker.domElement.className + ' floating-marker';
    //   // }  
    // }, 2000);
    
    
    
    // let offsetY = 0;
    // let step = 2;
    // const maxOffset = 10;

    // function floatMarker() {
    //     offsetY += step;
    //     if (Math.abs(offsetY) >= maxOffset) {
    //         step = -step;
    //     }
    //     marker.setPosition(new BMapGL.Point(pointer.lng, pointer.lat + offsetY / 100000));
    //     // setTimeout(floatMarker, 10);
    // }

    // floatMarker();


    if(pointer?.labelText){//存在label 添加label
      setLabel(pointer,iconWidth,iconHeight)//撒点标题
    }
    
    return marker;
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
  // 添加单个点位或线段
  const setMarkOverlays = (instance: any, key: string, type: MapTypeEnum | string) => {
    overlaysData.value.set(`${key}-${type}`, instance);
  };
  // 添加label
  const setLabel = (
    pointer:any,
    iconWidth:number,
    iconHeight:number
  ) => {
    const point = new BMapGL.Point(pointer.lng, pointer.lat);
    const content = pointer?.labelText;
    const label = new BMapGL.Label(content, {       // 创建文本标注
        position: point,                          // 设置标注的地理位置
        offset: new BMapGL.Size(0, -iconHeight-8) // 设置标注的偏移量
    })
    map.value.addOverlay(label);   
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
    }
    if(pointer.labelColor=='yellow'){
      Object.assign(style,{
        color: '#F4EA2A',
        border: '2px solid #99921A',
        background: 'linear-gradient( 180deg, #606C40 0%, #383206 53%, #6E763C 97%)',
      })
    }else if(pointer.labelColor=='green'){
      Object.assign(style,{
        color: '#6DF42A',
        border: '2px solid #44991A',
        background: 'linear-gradient( 180deg, #1F6526 0%, #0C360A 53%, #1F6526 97%)',
      })
    }
    label.setStyle(style) // 将标注添加到地图中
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
  


  // 返回对外暴露的方法和属性
  return {
    map,
    isMapLoaded,
    markersRef,
    overlaysRef,
    addLineLayer,
    initMap,
    destroyMap,

    addMarker, //添加单个撒点
    addMarkers,//添加多个撒点 
    setLabel,//添加文字标题

    removeMarkers,//删除marker
    removeAllMarkers,// 清除所有marker
  };
}

// 声明全局BMapGL类型
declare const BMapGL: any;
