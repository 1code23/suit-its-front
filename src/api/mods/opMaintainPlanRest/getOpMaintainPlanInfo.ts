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
    getWholePath('/rest/opMaintainPlan/getOpMaintainPlanInfo'),
    paramsObj,
  );
}

/**
 * @desc 获取单条计划详情
 */
export function request(bodyParams: defs.api.Id, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opMaintainPlan/getOpMaintainPlanInfo'),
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
