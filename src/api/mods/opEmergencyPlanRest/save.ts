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
  return urlResolve(getWholePath('/rest/opEmergencyPlan/save'), paramsObj);
}

/**
 * @desc 保存事件预案表
 */
export function request(bodyParams: defs.api.OpEmergencyPlan, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergencyPlan/save'),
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
