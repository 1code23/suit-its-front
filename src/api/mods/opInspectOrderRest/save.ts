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
  return urlResolve(getWholePath('/rest/opInspectOrder/save'), paramsObj);
}

/**
 * @desc 保存巡检工单表
 */
export function request(bodyParams: defs.api.OpInspectOrder, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opInspectOrder/save'),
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
