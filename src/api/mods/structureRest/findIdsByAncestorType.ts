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
    getWholePath('/rest/structure/findIdsByAncestorType'),
    paramsObj,
  );
}

/**
 * @desc 查找上级空间ids根据类型
 */
export function request(bodyParams: defs.api.StructureReqDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/structure/findIdsByAncestorType'),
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
