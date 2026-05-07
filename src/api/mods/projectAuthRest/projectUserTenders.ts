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
    getWholePath('/rest/projectAuth/projectUserTenders'),
    paramsObj,
  );
}

/**
 * @desc 获取当前项目用户所有标段
 */
export function request(bodyParams: defs.api.ProjectQueryDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectAuth/projectUserTenders'),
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
