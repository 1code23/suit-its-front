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
  return urlResolve(getWholePath('/rest/user/userUnlock'), paramsObj);
}

/**
 * @desc 用户解锁
 */
export function request(bodyParams: defs.api.UserIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/user/userUnlock'),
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
