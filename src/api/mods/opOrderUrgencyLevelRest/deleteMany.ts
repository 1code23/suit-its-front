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
    getWholePath('/rest/opOrderUrgencyLevel/deleteMany'),
    paramsObj,
  );
}

/**
 * @desc 删除多条工单紧急程度表
 */
export function request(bodyParams: Array<number>, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opOrderUrgencyLevel/deleteMany'),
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
