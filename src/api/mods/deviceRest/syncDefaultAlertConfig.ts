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
    getWholePath('/rest/device/syncDefaultAlertConfig'),
    paramsObj,
  );
}

/**
 * @desc 同步设备默认报警配置
 */
export function request(bodyParams: defs.api.Id, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/device/syncDefaultAlertConfig'),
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
