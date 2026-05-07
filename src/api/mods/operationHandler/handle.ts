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
  return urlResolve(getWholePath('/actuator/health'), paramsObj);
}

/**
 * @desc handle
 */
export function request(bodyParams: ObjectMap<any, string>, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/actuator/health'),
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },

      data: bodyParams,
    },
    options,
  );
  return fetch(fetchOption);
}
