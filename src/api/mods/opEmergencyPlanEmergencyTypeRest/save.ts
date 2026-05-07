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
    getWholePath('/rest/opEmergencyPlanEmergencyType/save'),
    paramsObj,
  );
}

/**
 * @desc 保存应急预案告警类型关联表
 */
export function request(
  bodyParams: defs.api.OpEmergencyPlanEmergencyType,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergencyPlanEmergencyType/save'),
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
