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
    getWholePath('/rest/auth/generateUserRelationTicket'),
    paramsObj,
  );
}

/**
 * @desc 获取关联用户票据
 */
export function request(params: any, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/auth/generateUserRelationTicket'),
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      params: params,
    },
    options,
  );
  return fetch(fetchOption);
}
