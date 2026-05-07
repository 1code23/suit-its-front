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
  return urlResolve(getWholePath('/rest/deviceType/saveDeviceType'), paramsObj);
}

/**
 * @desc 保存设备类型
 */
export function request(bodyParams: defs.api.DeviceType, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/deviceType/saveDeviceType'),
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
