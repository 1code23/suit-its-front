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
    getWholePath('/rest/sysUserGroup/listGlobalGroupUsers'),
    paramsObj,
  );
}

/**
 * @desc 查询所有用户组的用户
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.SysUser>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/sysUserGroup/listGlobalGroupUsers'),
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
