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
  return urlResolve(getWholePath('/rest/sysApp/getAppUrl'), paramsObj);
}

/**
 * @desc 根据code获取应用跳转URL
 */
export function request(bodyParams: defs.api.Code, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/sysApp/getAppUrl'),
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
