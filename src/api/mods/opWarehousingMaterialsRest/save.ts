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
    getWholePath('/rest/opWarehousingMaterials/save'),
    paramsObj,
  );
}

/**
 * @desc 保存物资入库
 */
export function request(
  bodyParams: defs.api.OpWarehousingMaterials1,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opWarehousingMaterials/save'),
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
