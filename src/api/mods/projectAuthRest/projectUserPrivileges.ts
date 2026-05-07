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
    getWholePath('/rest/projectAuth/projectUserPrivileges'),
    paramsObj,
  );
}

/**
 * @desc 查询项目用户拥有的项目级权限清单
 */
export function request(bodyParams: defs.api.ProjectUserIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectAuth/projectUserPrivileges'),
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
