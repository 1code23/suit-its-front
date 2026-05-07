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
    getWholePath('/rest/opDiseaseTypeStructureType/save'),
    paramsObj,
  );
}

/**
 * @desc 保存故障类型空间分类关联表
 */
export function request(
  bodyParams: defs.api.OpDiseaseTypeStructureType,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opDiseaseTypeStructureType/save'),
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
