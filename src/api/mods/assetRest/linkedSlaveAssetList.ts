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
    getWholePath('/rest/asset/linkedSlaveAssetList'),
    paramsObj,
  );
}

/**
 * @desc 根据实体关联型(String:AssetLink)实体扩展字段反向查询资源实体关联对应对象列表
 */
export function request(bodyParams: defs.api.AssetLink, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/asset/linkedSlaveAssetList'),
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
