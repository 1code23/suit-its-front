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
    getWholePath('/rest/asset/getDefinitionWithCode'),
    paramsObj,
  );
}

/**
 * @desc 根据编码获取资源定义
 */
export function request(bodyParams: defs.api.Code, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/asset/getDefinitionWithCode'),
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
