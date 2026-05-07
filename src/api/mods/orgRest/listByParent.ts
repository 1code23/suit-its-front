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
  return urlResolve(getWholePath('/rest/org/listByParent'), paramsObj);
}

/**
 * @desc 根据父ID或者code查询组织信息
 */
export function request(bodyParams: defs.api.SysOrg, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/org/listByParent'),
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
