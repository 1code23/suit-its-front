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
    getWholePath('/rest/opOrder/statisticsUserOrderCount'),
    paramsObj,
  );
}

/**
 * @desc 统计用户工单完成情况
 */
export function request(bodyParams: defs.api.YHGDCLLTJ, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opOrder/statisticsUserOrderCount'),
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
