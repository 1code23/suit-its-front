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
  return urlResolve(getWholePath('/rest/structure/listByIds'), paramsObj);
}

/**
 * @desc 获取多条项目结构表通过ids
 */
export function request(bodyParams: defs.api.Ids, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/structure/listByIds'),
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
