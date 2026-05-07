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
  return urlResolve(getWholePath('/rest/device/getDeviceByPsn'), paramsObj);
}

/**
 * @desc 根据psn获取设备列表
 */
export function request(bodyParams: defs.api.DeviceMeasureVo, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/device/getDeviceByPsn'),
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
