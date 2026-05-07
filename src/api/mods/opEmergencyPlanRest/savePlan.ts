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
  return urlResolve(getWholePath('/rest/opEmergencyPlan/savePlan'), paramsObj);
}

/**
 * @desc 保存应急预案项
 */
export function request(bodyParams: defs.api.YABCdto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergencyPlan/savePlan'),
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
