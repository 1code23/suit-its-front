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
  return urlResolve(getWholePath('/rest/structure/listAncestor'), paramsObj);
}

/**
 * @desc 根据条件查询空间列表及上层空间
 */
export function request(bodyParams: defs.api.Structure, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/structure/listAncestor'),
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
