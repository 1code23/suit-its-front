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
    getWholePath('/rest/device/deviceListByCodeAndStructureId'),
    paramsObj,
  );
}

/**
 * @desc 通过structure和编码查询设备列表
 */
export function request(bodyParams: defs.api.QueryDeviceDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/device/deviceListByCodeAndStructureId'),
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
