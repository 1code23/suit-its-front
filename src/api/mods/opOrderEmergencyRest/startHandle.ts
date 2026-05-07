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
    getWholePath('/rest/opOrderEmergency/startHandle'),
    paramsObj,
  );
}

/**
 * @desc 开始处理工单
 */
export function request(bodyParams: defs.api.OpOrder0, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opOrderEmergency/startHandle'),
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
