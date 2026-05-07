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
  return urlResolve(getWholePath('/rest/opGoodsOutStorage/save'), paramsObj);
}

/**
 * @desc 保存物资出库
 */
export function request(bodyParams: defs.api.OpGoodsOutStorage, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opGoodsOutStorage/save'),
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
