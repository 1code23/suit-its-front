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
    getWholePath('/rest/projectPrivilege/saveProjectRole'),
    paramsObj,
  );
}

/**
 * @desc 维护项目角色
 */
export function request(bodyParams: defs.api.ProjectRole, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectPrivilege/saveProjectRole'),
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
