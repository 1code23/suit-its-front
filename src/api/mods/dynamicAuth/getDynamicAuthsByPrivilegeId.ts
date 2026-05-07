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
    getWholePath('/rest/dynamic/auth/getDynamicAuthsByPrivilegeId'),
    paramsObj,
  );
}

/**
 * @desc 通过权限id获取所有的动态权限接口信息
 */
export function request(bodyParams: defs.api.PrivilegeIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/dynamic/auth/getDynamicAuthsByPrivilegeId'),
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
