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
  return urlResolve(getWholePath('/rest/user/configRoles'), paramsObj);
}

/**
 * @desc 用户角色配置
 */
export function request(bodyParams: defs.api.UserRoleConfigDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/user/configRoles'),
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
