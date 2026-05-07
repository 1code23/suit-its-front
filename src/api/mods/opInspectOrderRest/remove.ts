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
  return urlResolve(getWholePath('/rest/opInspectOrder/delete'), paramsObj);
}

/**
 * @desc 删除单条巡检工单表
 */
export function request(bodyParams: defs.api.Id, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opInspectOrder/delete'),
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
