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
  return urlResolve(getWholePath('/rest/user/enabled'), paramsObj);
}

/**
 * @desc 用户状态修改
 */
export function request(bodyParams: defs.api.UserEnabledDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/user/enabled'),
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
