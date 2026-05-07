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
  return urlResolve(getWholePath('/rest/org/save'), paramsObj);
}

/**
 * @desc 保存或修改组织信息
 */
export function request(bodyParams: defs.api.SysOrg, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/org/save'),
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
