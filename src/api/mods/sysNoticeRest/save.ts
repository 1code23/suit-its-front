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
  return urlResolve(getWholePath('/rest/sysNotice/save'), paramsObj);
}

/**
 * @desc 保存系统通知
 */
export function request(bodyParams: defs.api.SysNotice, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/sysNotice/save'),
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
