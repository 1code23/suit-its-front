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
    getWholePath('/rest/trafficVehicle/importExcel'),
    paramsObj,
  );
}

/**
 * @desc 导入重点车辆库
 */
export function request(bodyParams: string, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/trafficVehicle/importExcel'),
      method: 'post',
      headers: {
        'Content-Type': 'multipart/form-data',
      },

      data: bodyParams,
    },
    options,
  );
  return fetch(fetchOption);
}
