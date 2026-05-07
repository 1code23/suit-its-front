/**
 * 百度地图工具类
 * 用于统一管理百度地图实例的创建和销毁
 */

// 地图实例缓存
const mapInstances = new Map<string, any>();

/**
 * 创建百度地图实例
 * @param containerId 地图容器ID
 * @param options 地图配置选项
 * @returns 地图实例
 */
export const createBMapInstance = (containerId: string, options?: any) => {
  // 确保BMapGL已加载
  if (typeof BMapGL === 'undefined') {
    console.error('BMapGL未加载，请确保百度地图JS已正确引入');
    return null;
  }

  // 如果已存在则先销毁
  if (mapInstances.has(containerId)) {
    destroyBMapInstance(containerId);
  }

  // 创建地图实例
  const map = new BMapGL.Map(containerId);
  
  // 应用默认配置
  map.disableContinuousZoom(); // 禁止双击平滑缩放
  map.disableDoubleClickZoom(); // 禁止双击缩放
  map.enableAutoResize(); // 自动适应容器尺寸
  map.enableScrollWheelZoom(true);
  if (map.getPanes()?.floatShadow) {
    map.getPanes().floatShadow.style.display = 'none'; // 去掉相关阴影效果
  }

  // 应用自定义配置
  if (options?.center) {
    const point = new BMapGL.Point(options.center.lng, options.center.lat);
    map.centerAndZoom(point, options.zoom || 11);
  }

  // 缓存实例
  mapInstances.set(containerId, map);
  
  return map;
};

/**
 * 销毁百度地图实例
 * @param containerIdOrInstance 地图容器ID或地图实例
 */
export const destroyBMapInstance = (containerIdOrInstance: string | any) => {
  let map: any = null;
  
  // 获取地图实例
  if (typeof containerIdOrInstance === 'string') {
    map = mapInstances.get(containerIdOrInstance);
    if (!map) return;
  } else {
    map = containerIdOrInstance;
    // 从缓存中查找并移除
    mapInstances.forEach((instance, id) => {
      if (instance === map) {
        mapInstances.delete(id);
      }
    });
  }

  // 执行清理操作
  if (map && typeof map === 'object') {
    try {
      // 清除所有覆盖物
      if (typeof map.clearOverlays === 'function') {
        map.clearOverlays();
      }
      
      // 清除所有事件
      if (typeof map.clearEvents === 'function') {
        map.clearEvents();
      }
      
      // 执行销毁
      if (typeof map.destroy === 'function') {
        map.destroy();
      }
    } catch (error) {
      console.warn('销毁地图实例时出现错误:', error);
    } finally {
      // 如果是通过ID获取的，从缓存中移除
      if (typeof containerIdOrInstance === 'string') {
        mapInstances.delete(containerIdOrInstance);
      }
    }
  }
};

/**
 * 全局释放所有地图实例
 * 可在应用退出时调用
 */
export const releaseAllMapInstances = () => {
  mapInstances.forEach((map, id) => {
    destroyBMapInstance(id);
  });
  mapInstances.clear();
};

/**
 * 创建一个带有波纹效果的标记点
 * @param map 地图实例
 * @param point 点位数据
 * @param iconSize 图标大小
 * @returns 标记点实例
 */
export const createMarkerWithWave = (map: any, point: any, iconSize = 40) => {
  if (!map || !point) return null;
  
  const pt = new BMapGL.Point(point.lng, point.lat);
  const myIcon = new BMapGL.Icon(point.iconSrc, new BMapGL.Size(iconSize, iconSize));
  const marker = new BMapGL.Marker(pt, { icon: myIcon });
  
  map.addOverlay(marker);
  point.marker = marker;
  
  // 添加波纹效果
  setTimeout(() => {
    if (!marker.domElement) return;
    
    let divElement = document.createElement('div');
    divElement.className = 'before';
    let divElement2 = document.createElement('div');
    divElement2.className = 'after';
    
    marker.domElement.innerHTML = marker.domElement?.childNodes[0] || '';
    marker.domElement.appendChild(divElement);
    marker.domElement.appendChild(divElement2);
    marker.domElement.className = '';
    marker.domElement.className = `dot ${point.color || ""}`;
    marker.domElement.style.overflow = '';
    if (marker.domElement.firstChild) {
      marker.domElement.firstChild.style.position = 'relative';
      marker.domElement.firstChild.style.zIndex = '5';
    }
  }, 1000);
  
  return marker;
};

/**
 * 移除标记点的波纹效果
 * @param marker 标记点实例
 */
export const removeMarkerWave = (marker: any) => {
  if (!marker || !marker.domElement) return;
  
  const childNodes = marker.domElement.childNodes;
  if (childNodes) marker.domElement.innerHTML = '';
};

/**
 * 声明BMapGL全局变量，以便TypeScript编译
 */
declare const BMapGL: any; 