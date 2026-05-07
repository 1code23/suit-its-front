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
    getWholePath('/rest/device/listWithDeviceTypeCode'),
    paramsObj,
  );
}

/**
 * @desc 根据设备类别获取设备列表，并根据里程号排序
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.DeviceQueryDto>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/device/listWithDeviceTypeCode'),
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
