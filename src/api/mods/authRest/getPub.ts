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
  return urlResolve(getWholePath('/rest/auth/getPub'), paramsObj);
}

/**
 * @desc 获取public key
 */
export function request(bodyParams: defs.api.PubKeyRequestDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/auth/getPub'),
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
