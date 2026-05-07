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
  return urlResolve(getWholePath('/error'), paramsObj);
}

/**
 * @desc errorHtml
 */
export function request(options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/error'),
      method: 'options',
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  );
  return fetch(fetchOption);
}
