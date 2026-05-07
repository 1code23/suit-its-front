import { fetch, urlResolve } from '@/utils/fetch';
import defs from '../../api';
const getWholePath = (path: string) => {
  const prefix = '';
  return prefix + path;
};
/**
 * @desc 获取请求的URL
 */
export function getUrl(paramsObj: any) {
  return urlResolve(
    getWholePath('/rest/trafficVehicle/vehicleTrackingRecordList'),
    paramsObj,
  );
}

/**
 * @desc 在途/历史车辆轨迹记录列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.VehicleTrackingRecordReqDto>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/trafficVehicle/vehicleTrackingRecordList'),
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },

      data: bodyParams,
    },
    options,
  );
  return fetch(fetchOption);
}
