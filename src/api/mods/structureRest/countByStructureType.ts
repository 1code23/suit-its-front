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
    getWholePath('/rest/structure/countByStructureType'),
    paramsObj,
  );
}

/**
 * @desc 按照空间类型统计空间数量
 */
export function request(bodyParams: defs.api.ProjectIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/structure/countByStructureType'),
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
