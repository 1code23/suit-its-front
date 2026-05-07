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
  return urlResolve(getWholePath('/rest/device/save'), paramsObj);
}

/**
 * @desc 添加/保存设备信息
 */
export function request(bodyParams: defs.api.Device, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/device/save'),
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
