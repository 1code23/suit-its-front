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
  return urlResolve(getWholePath('/rest/vehicleCheckoutList/save'), paramsObj);
}

/**
 * @desc 保存车辆出库清单
 */
export function request(
  bodyParams: defs.api.OpVehicleCheckoutList,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/vehicleCheckoutList/save'),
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
