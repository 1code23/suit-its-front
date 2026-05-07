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
    getWholePath('/rest/sysUserGroup/queryUserSate'),
    paramsObj,
  );
}

/**
 * @desc 查询当前用户是否拥有权限
 */
export function request(options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/sysUserGroup/queryUserSate'),
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  );
  return fetch(fetchOption);
}
