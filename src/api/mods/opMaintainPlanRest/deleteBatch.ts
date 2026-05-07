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
    getWholePath('/rest/opMaintainPlan/deleteOpMaintainPlanBatch'),
    paramsObj,
  );
}

/**
 * @desc 批量删除养护计划表
 */
export function request(bodyParams: Array<defs.api.Id>, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opMaintainPlan/deleteOpMaintainPlanBatch'),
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
