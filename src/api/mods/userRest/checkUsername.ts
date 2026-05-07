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
  return urlResolve(getWholePath('/rest/user/checkUsername'), paramsObj);
}

/**
 * @desc 检查用户名对应用户状态【存在与否or是否已设置密码】
 */
export function request(bodyParams: defs.api.UsernameDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/user/checkUsername'),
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
