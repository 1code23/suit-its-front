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
  return urlResolve(getWholePath('/rest/sysUserGroup/list'), paramsObj);
}

/**
 * @desc 分页查询用户组信息表列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.SysUserGroup>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/sysUserGroup/list'),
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
