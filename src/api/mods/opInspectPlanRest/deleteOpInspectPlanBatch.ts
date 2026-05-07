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
    getWholePath('/rest/opInspectPlan/deleteOpInspectPlanBatch'),
    paramsObj,
  );
}

/**
 * @desc 批量删除巡检计划
 */
export function request(bodyParams: Array<defs.api.Id>, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opInspectPlan/deleteOpInspectPlanBatch'),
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
