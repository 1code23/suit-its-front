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
    getWholePath('/rest/opInspectOrderDeviceResult/list'),
    paramsObj,
  );
}

/**
 * @desc 分页查询巡检工单设施设备完成情况表列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.OpInspectOrderDeviceResult>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opInspectOrderDeviceResult/list'),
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
