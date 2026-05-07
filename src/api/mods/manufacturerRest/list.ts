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
  return urlResolve(getWholePath('/rest/manufacturer/list'), paramsObj);
}

/**
 * @desc 供应商分页列表查询
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.Manufacturer>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/manufacturer/list'),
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
