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
  return urlResolve(getWholePath('/rest/dynamic/auth/list'), paramsObj);
}

/**
 * @desc 获取所有controller的list
 */
export function request(bodyParams: defs.api.CheckedDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/dynamic/auth/list'),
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
