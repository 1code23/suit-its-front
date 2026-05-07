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
    getWholePath('/rest/opWorkingTeam/listBindUsers'),
    paramsObj,
  );
}

/**
 * @desc 查询班组关联的用户
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.OpWorkingTeam>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opWorkingTeam/listBindUsers'),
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
