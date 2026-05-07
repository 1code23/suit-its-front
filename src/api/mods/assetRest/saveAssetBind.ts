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
  return urlResolve(getWholePath('/rest/asset/saveAssetBind'), paramsObj);
}

/**
 * @desc 单个资源关联至多个实体,如一个视图（BimView）同时关联至项目和工点上
 */
export function request(bodyParams: defs.api.AssetBindDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/asset/saveAssetBind'),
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
