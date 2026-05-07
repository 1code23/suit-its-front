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
    getWholePath('/rest/opEmergencyOrder/{emergencyOrderClass}/export'),
    paramsObj,
  );
}

/**
 * @desc 导出应急工单
 */
export function request(
  params: any,
  bodyParams: defs.api.OpEmergencyOrderVo,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergencyOrder/{emergencyOrderClass}/export'),
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      params: params,
      data: bodyParams,
    },
    options,
  );
  return fetch(fetchOption);
}
