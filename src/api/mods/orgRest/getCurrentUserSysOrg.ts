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
  return urlResolve(getWholePath('/rest/org/getCurrentUserSysOrg'), paramsObj);
}

/**
 * @desc 获取当前用户所属单位
 */
export function request(options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/org/getCurrentUserSysOrg'),
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  );
  return fetch(fetchOption);
}
