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
    getWholePath('/rest/opOrder/statisticsPlanOrderStatus'),
    paramsObj,
  );
}

/**
 * @desc 工单概况（可传计划id）
 */
export function request(bodyParams: defs.api.JHGDTJdto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opOrder/statisticsPlanOrderStatus'),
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
