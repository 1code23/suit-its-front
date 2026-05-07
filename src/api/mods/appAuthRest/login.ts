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
  return urlResolve(getWholePath('/rest/appAuth/login'), paramsObj);
}

/**
 * @desc 应用授权登录，获取应用授权token
 */
export function request(bodyParams: defs.api.StecSecurityApp, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/appAuth/login'),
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
