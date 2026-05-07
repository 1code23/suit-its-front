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
    getWholePath('/rest/device/countDeviceCategory'),
    paramsObj,
  );
}

/**
 * @desc 根据设备的查询条件统计每一个SBZCFLXDSBSL
 */
export function request(bodyParams: defs.api.Device, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/device/countDeviceCategory'),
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
