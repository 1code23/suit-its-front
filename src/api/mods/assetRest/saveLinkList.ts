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
  return urlResolve(getWholePath('/rest/asset/saveLinkList'), paramsObj);
}

/**
 * @desc 保存实体关联对象
 */
export function request(bodyParams: defs.api.AssetLinkSaveDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/asset/saveLinkList'),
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
