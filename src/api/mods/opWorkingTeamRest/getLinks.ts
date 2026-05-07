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
  return urlResolve(getWholePath('/rest/opWorkingTeam/getLinks'), paramsObj);
}

/**
 * @desc 获取单条班组表
 */
export function request(bodyParams: defs.api.OpWorkingTeam, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opWorkingTeam/getLinks'),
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
