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
    getWholePath('/rest/opInspectPlan/updatePlanStatus'),
    paramsObj,
  );
}

/**
 * @desc 巡检计划状态变更
 */
export function request(bodyParams: defs.api.JHZTGX, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opInspectPlan/updatePlanStatus'),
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
