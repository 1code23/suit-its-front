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
    getWholePath('/rest/opGoodsOutStorageList/save'),
    paramsObj,
  );
}

/**
 * @desc 保存物资出库单清单
 */
export function request(
  bodyParams: defs.api.OpGoodsOutStorageList,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opGoodsOutStorageList/save'),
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
