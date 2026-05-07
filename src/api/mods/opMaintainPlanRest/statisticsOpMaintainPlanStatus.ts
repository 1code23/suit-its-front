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
    getWholePath('/rest/opMaintainPlan/statisticsOpMaintainPlanStatus'),
    paramsObj,
  );
}

/**
 * @desc 统计养护计划状态
 */
export function request(bodyParams: number, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opMaintainPlan/statisticsOpMaintainPlanStatus'),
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
