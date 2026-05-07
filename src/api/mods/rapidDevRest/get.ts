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
  return urlResolve(getWholePath('/rest/rapidDev/get'), paramsObj);
}

/**
 * @desc 获取单条快速开发
 */
export function request(bodyParams: defs.api.RapidDev, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/rapidDev/get'),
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
