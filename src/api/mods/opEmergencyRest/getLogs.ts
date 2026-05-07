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
  return urlResolve(getWholePath('/rest/opEmergency/getLogs'), paramsObj);
}

/**
 * @desc 获取单条事件的事件进展日志
 */
export function request(bodyParams: defs.api.SJYABJCLRZCX, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergency/getLogs'),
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
