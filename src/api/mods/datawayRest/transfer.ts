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
  return urlResolve(getWholePath('/rest/dataway/transfer'), paramsObj);
}

/**
 * @desc 通用调用
 */
export function request(bodyParams: defs.api.DatawayDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/dataway/transfer'),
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
