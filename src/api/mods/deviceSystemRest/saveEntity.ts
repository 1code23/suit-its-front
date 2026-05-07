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
  return urlResolve(getWholePath('/rest/deviceSystem/saveEntity'), paramsObj);
}

/**
 * @desc 保存记录
 */
export function request(bodyParams: defs.api.DeviceSystem, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/deviceSystem/saveEntity'),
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
