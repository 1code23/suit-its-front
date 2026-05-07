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
    getWholePath('/rest/project/getStructureWithCode'),
    paramsObj,
  );
}

/**
 * @desc 通过CODE获取结构信息
 */
export function request(bodyParams: defs.api.Code, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/project/getStructureWithCode'),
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
