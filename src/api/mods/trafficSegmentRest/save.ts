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
  return urlResolve(getWholePath('/rest/trafficSegment/save'), paramsObj);
}

/**
 * @desc 保存特殊路段
 */
export function request(bodyParams: defs.api.TrafficSegment, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/trafficSegment/save'),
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
