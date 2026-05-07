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
    getWholePath('/rest/opMaintainOrderResult/save'),
    paramsObj,
  );
}

/**
 * @desc 保存养护工单设施设备完成情况表
 */
export function request(
  bodyParams: defs.api.OpMaintainOrderResult,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opMaintainOrderResult/save'),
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
