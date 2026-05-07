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
  return urlResolve(getWholePath('/rest/user/save'), paramsObj);
}

/**
 * @desc 创建或更新用户信息
 */
export function request(bodyParams: defs.api.SysUser, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/user/save'),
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
