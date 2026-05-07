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
    getWholePath('/rest/presetStructure/getListByCategoryId'),
    paramsObj,
  );
}

/**
 * @desc 获取系统分类下预设结构图
 */
export function request(bodyParams: defs.api.SysCategoryReqDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/presetStructure/getListByCategoryId'),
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
