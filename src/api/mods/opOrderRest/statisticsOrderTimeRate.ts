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
    getWholePath('/rest/opOrder/statisticsOrderTimeRate'),
    paramsObj,
  );
}

/**
 * @desc 工单及时率统计
 */
export function request(bodyParams: defs.api.OrderStatisticDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opOrder/statisticsOrderTimeRate'),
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
