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
  return urlResolve(getWholePath('/rest/deviceSystem/list'), paramsObj);
}

/**
 * @desc 机电系统列表
 */
export function request(bodyParams: defs.api.DeviceSystem, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/deviceSystem/list'),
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
