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
  return urlResolve(getWholePath('/rest/trafficLink/save'), paramsObj);
}

/**
 * @desc 保存交通路网
 */
export function request(bodyParams: defs.api.TrafficLink, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/trafficLink/save'),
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
