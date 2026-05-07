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
  return urlResolve(getWholePath('/rest/auth/appUrl'), paramsObj);
}

/**
 * @desc 获取应用访问url等授权信息
 */
export function request(bodyParams: defs.api.SysApp, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/auth/appUrl'),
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
