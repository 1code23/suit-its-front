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
  return urlResolve(getWholePath('/rest/auth/scanLogin'), paramsObj);
}

/**
 * @desc 通过动态登录码扫码登录
 */
export function request(bodyParams: defs.api.LoginCodeDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/auth/scanLogin'),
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
