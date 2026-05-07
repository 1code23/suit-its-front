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
  return urlResolve(getWholePath('/rest/sysUserGroup/listAddUsers'), paramsObj);
}

/**
 * @desc 查询待添加用户
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.SysUser>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/sysUserGroup/listAddUsers'),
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
