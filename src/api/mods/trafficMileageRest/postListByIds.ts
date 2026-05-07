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
  return urlResolve(getWholePath('/rest/trafficMileage/listByIds'), paramsObj);
}

/**
 * @desc 批量查询里称号
 */
export function request(bodyParams: defs.api.Ids, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/trafficMileage/listByIds'),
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
