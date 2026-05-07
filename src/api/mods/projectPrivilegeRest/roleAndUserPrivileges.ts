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
    getWholePath('/rest/projectPrivilege/roleAndUserPrivileges'),
    paramsObj,
  );
}

/**
 * @desc 项目权限对应的用户和角色清单
 */
export function request(bodyParams: defs.api.ProjectPrivilege, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectPrivilege/roleAndUserPrivileges'),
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
