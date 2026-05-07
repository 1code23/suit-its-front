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
    getWholePath('/rest/opInspectPlan/statisticsOpInspectPlanStatus'),
    paramsObj,
  );
}

/**
 * @desc 统计巡检计划状态
 */
export function request(bodyParams: number, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opInspectPlan/statisticsOpInspectPlanStatus'),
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
