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
    getWholePath('/rest/device/deviceListByProjectCodeAndChannel'),
    paramsObj,
  );
}

/**
 * @desc 根据项目编码【方案】条件查询设备清单,并取得所有通道信息
 */
export function request(bodyParams: defs.api.SBZCBMCXDTO, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/device/deviceListByProjectCodeAndChannel'),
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
