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
  return urlResolve(getWholePath('/rest/auth/loginCode'), paramsObj);
}

/**
 * @desc 获取登录动态码
 */
export function request(bodyParams: defs.api.AppKeyDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/auth/loginCode'),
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
