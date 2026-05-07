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
  return urlResolve(getWholePath('/rest/privilege/save'), paramsObj);
}

/**
 * @desc 保存或修改权限
 */
export function request(bodyParams: defs.api.SysPrivilege, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/privilege/save'),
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
