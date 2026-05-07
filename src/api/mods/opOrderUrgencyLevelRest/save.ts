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
  return urlResolve(getWholePath('/rest/opOrderUrgencyLevel/save'), paramsObj);
}

/**
 * @desc 保存工单紧急程度表
 */
export function request(
  bodyParams: defs.api.OpOrderUrgencyLevel,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opOrderUrgencyLevel/save'),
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
