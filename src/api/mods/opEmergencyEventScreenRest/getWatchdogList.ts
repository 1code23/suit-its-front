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
    getWholePath('/rest/opEmergencyEventScreen/getWatchdogList'),
    paramsObj,
  );
}

/**
 * @desc 应急事件大屏-应急指挥-监控设备列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.WatchdogListVo>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergencyEventScreen/getWatchdogList'),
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
