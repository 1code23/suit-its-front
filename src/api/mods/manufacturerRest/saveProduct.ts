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
  return urlResolve(getWholePath('/rest/manufacturer/saveProduct'), paramsObj);
}

/**
 * @desc 产品型号保存和修改
 */
export function request(bodyParams: defs.api.Product, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/manufacturer/saveProduct'),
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
