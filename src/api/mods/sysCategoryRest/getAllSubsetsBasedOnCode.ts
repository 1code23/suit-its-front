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
    getWholePath('/rest/sysCategory/getAllSubsetsBasedOnCode'),
    paramsObj,
  );
}

/**
 * @desc 根据code获取所有子集
 */
export function request(
  bodyParams: defs.api.SubsetsBasedOnCodeVo,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/sysCategory/getAllSubsetsBasedOnCode'),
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
