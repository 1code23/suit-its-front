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
    getWholePath('/rest/device/queryDeviceListByType'),
    paramsObj,
  );
}

/**
 * @desc 根据设备类型查询下设备信息和空间信息
 */
export function request(bodyParams: defs.api.DeviceQueryDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/device/queryDeviceListByType'),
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
