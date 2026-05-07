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
  return urlResolve(getWholePath('/rest/sysUserGroup/login'), paramsObj);
}

/**
 * @desc 验证码授权登录
 */
export function request(bodyParams: defs.api.Code, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/sysUserGroup/login'),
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
