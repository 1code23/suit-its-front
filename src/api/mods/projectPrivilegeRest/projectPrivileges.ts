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
    getWholePath('/rest/projectPrivilege/projectPrivileges'),
    paramsObj,
  );
}

/**
 * @desc 项目拥有的权限清单，结果为所传项目的顶级项目权限清单
 */
export function request(bodyParams: defs.api.ProjectIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectPrivilege/projectPrivileges'),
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
