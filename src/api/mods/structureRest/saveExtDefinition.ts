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
    getWholePath('/rest/structure/saveExtDefinition'),
    paramsObj,
  );
}

/**
 * @desc 保存扩展字段定义，编码作唯一性
 */
export function request(bodyParams: defs.api.TableExt, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/structure/saveExtDefinition'),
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
