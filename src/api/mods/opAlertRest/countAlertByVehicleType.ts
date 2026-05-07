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
    getWholePath('/rest/opAlert/countAlertByVehicleType'),
    paramsObj,
  );
}

/**
 * @desc 按车辆类型统计报警次数
 */
export function request(bodyParams: defs.api.OpAlertDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opAlert/countAlertByVehicleType'),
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
