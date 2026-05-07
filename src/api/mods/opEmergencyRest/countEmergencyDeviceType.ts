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
    getWholePath('/rest/opEmergency/countEmergencyDeviceType'),
    paramsObj,
  );
}

/**
 * @desc 频繁告警设备类型统计
 */
export function request(bodyParams: defs.api.TJJJSJ, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergency/countEmergencyDeviceType'),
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
