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
  return urlResolve(getWholePath('/rest/opInspectTask/bind'), paramsObj);
}

/**
 * @desc 更新巡检项设备和空间关系
 */
export function request(bodyParams: defs.api.XJSBKJGXXX, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opInspectTask/bind'),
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
