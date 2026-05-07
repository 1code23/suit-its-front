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
  return urlResolve(getWholePath('/rest/opMaterials/save'), paramsObj);
}

/**
 * @desc 保存物料材料管理
 */
export function request(bodyParams: defs.api.OpMaterials1, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opMaterials/save'),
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
