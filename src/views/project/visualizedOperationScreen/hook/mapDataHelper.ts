// @/utils/mapDataHelper.ts
import { coordTransform } from '@/views/project/visualizedOperationScreen/hook/coordtransform';
const { wgs84tobd09 } = coordTransform();
/**
 * 处理轨迹数据为百度地图LineLayer所需格式
 * @param logLatData 原始轨迹数据数组（包含longitude和latitude）
 * @param useCoordTransform 是否需要进行坐标转换（wgs84转bd09）
 * @returns 符合LineLayer要求的FeatureCollection格式数据
 */
export const handleTrackData = (
  logLatData: Array<{ longitude: number; latitude: number }>,
  useCoordTransform: boolean = true
) => {
  // 处理坐标数据（可选坐标转换）
  const coordinateArray = logLatData.map(item => {
    if (useCoordTransform) {
      // 进行WGS84到百度坐标的转换
      return wgs84tobd09(item.longitude, item.latitude);
    }
    // 不转换时直接返回经纬度数组
    return [item.longitude, item.latitude];
  });

  // 构建标准FeatureCollection格式
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        geometry: {
          type: 'LineString',
          coordinates: coordinateArray
        },
        properties: {} // 可根据需要添加自定义属性
      }
    ]
  };
};