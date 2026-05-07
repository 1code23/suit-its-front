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
  return urlResolve(getWholePath('/rest/asset/tableExtList'), paramsObj);
}

/**
 * @desc 资源扩展属性列表查询接口
 */
export function request(bodyParams: defs.api.TableExt, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/asset/tableExtList'),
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
