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
    getWholePath('/rest/opOrderEmergency/countOrderUrgencyLevel'),
    paramsObj,
  );
}

/**
 * @desc 统计工单紧急程度
 */
export function request(options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opOrderEmergency/countOrderUrgencyLevel'),
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  );
  return fetch(fetchOption);
}
