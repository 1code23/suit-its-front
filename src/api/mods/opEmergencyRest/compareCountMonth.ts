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
    getWholePath('/rest/opEmergency/compareCountMonth'),
    paramsObj,
  );
}

/**
 * @desc 月度事件量增减趋势对比
 */
export function request(
  bodyParams: defs.api.EmergencyStatisticsCategoryParamDto,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergency/compareCountMonth'),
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
