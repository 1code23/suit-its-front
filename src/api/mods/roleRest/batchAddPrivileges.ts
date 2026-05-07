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
  return urlResolve(getWholePath('/rest/role/batchAddPrivileges'), paramsObj);
}

/**
 * @desc 批量新增系统角色权限
 */
export function request(
  bodyParams: Array<defs.api.SysRolePrivilegeDto>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/role/batchAddPrivileges'),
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
