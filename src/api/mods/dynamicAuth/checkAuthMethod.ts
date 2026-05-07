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
    getWholePath('/rest/dynamic/auth/checkAuthMethod'),
    paramsObj,
  );
}

/**
 * @desc 选择需要的控制的controller 方法
 */
export function request(bodyParams: defs.api.Ids, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/dynamic/auth/checkAuthMethod'),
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
