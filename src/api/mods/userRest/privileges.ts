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
  return urlResolve(getWholePath('/rest/user/privileges'), paramsObj);
}

/**
 * @desc 用户拥有权限清单，包含从角色继承得到的权限
 */
export function request(bodyParams: defs.api.UserIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/user/privileges'),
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
