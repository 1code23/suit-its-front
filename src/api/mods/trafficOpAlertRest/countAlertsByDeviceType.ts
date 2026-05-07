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
    getWholePath('/rest/trafficOpAlert/countAlertsByDeviceType'),
    paramsObj,
  );
}

/**
 * @desc 统计所有设备类型下设备的状态
 */
export function request(
  bodyParams: defs.api.OpAlertDeviceTypeStatusReqDto,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/trafficOpAlert/countAlertsByDeviceType'),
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
