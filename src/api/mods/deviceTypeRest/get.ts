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
  return urlResolve(getWholePath('/rest/deviceType/get'), paramsObj);
}

/**
 * @desc 根据ID或CODE获取设备类型信息+
 */
export function request(bodyParams: defs.api.DeviceType, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/deviceType/get'),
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
