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
    getWholePath('/rest/device/countDeviceTypeRunningList'),
    paramsObj,
  );
}

/**
 * @desc 查询项目下某个设备类型下的子类型的设备数量和在线状态统计
 */
export function request(bodyParams: defs.api.SBZCFLXDSBSLHZXSL, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/device/countDeviceTypeRunningList'),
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
