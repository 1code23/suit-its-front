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
  return urlResolve(getWholePath('/oauth/accessToken'), paramsObj);
}

/**
 * @desc 获取token
 */
export function request(bodyParams: defs.api.SignInDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/oauth/accessToken'),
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
