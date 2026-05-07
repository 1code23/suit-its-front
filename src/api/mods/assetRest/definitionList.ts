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
  return urlResolve(getWholePath('/rest/asset/definitionList'), paramsObj);
}

/**
 * @desc 获取资源定义列表
 */
export function request(bodyParams: defs.api.AssetDefinition, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/asset/definitionList'),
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
