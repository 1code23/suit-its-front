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
    getWholePath('/rest/opOrderEmergency/submitResult'),
    paramsObj,
  );
}

/**
 * @desc 提交应急处理结果
 */
export function request(bodyParams: defs.api.GJGDCLJG, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opOrderEmergency/submitResult'),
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
