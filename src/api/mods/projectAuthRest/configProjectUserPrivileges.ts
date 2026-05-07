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
    getWholePath('/rest/projectAuth/configProjectUserPrivileges'),
    paramsObj,
  );
}

/**
 * @desc 配置项目级用户权限
 */
export function request(
  bodyParams: defs.api.ProjectUserPrivilegeSaveDto,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectAuth/configProjectUserPrivileges'),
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
