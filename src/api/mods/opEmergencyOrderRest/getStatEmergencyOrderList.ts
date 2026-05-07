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
    getWholePath('/rest/opEmergencyOrder/getStatEmergencyOrderList'),
    paramsObj,
  );
}

/**
 * @desc 工单列表(小程序)
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.StatEmergencyOrderVo>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergencyOrder/getStatEmergencyOrderList'),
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
