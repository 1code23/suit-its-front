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
  return urlResolve(getWholePath('/rest/trafficVehicle/save'), paramsObj);
}

/**
 * @desc 保存交通车辆表
 */
export function request(bodyParams: defs.api.TrafficVehicle, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/trafficVehicle/save'),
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
