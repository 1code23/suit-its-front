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
    getWholePath('/rest/opMaintainTaskDeviceType/save'),
    paramsObj,
  );
}

/**
 * @desc 保存养护项设施设备类关联表
 */
export function request(
  bodyParams: defs.api.OpMaintainTaskDeviceType,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opMaintainTaskDeviceType/save'),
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
