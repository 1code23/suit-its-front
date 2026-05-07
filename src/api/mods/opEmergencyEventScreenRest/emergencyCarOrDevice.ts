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
    getWholePath('/rest/opEmergencyEventScreen/emergencyCarOrDevice'),
    paramsObj,
  );
}

/**
 * @desc 应急事件大屏-资源调度-应急车辆
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.EmergencyCarVo>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergencyEventScreen/emergencyCarOrDevice'),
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
