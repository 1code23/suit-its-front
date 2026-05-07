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
  return urlResolve(getWholePath('/rest/device/bindDevices'), paramsObj);
}

/**
 * @desc 设备关联关系绑定设备列表
 */
export function request(bodyParams: defs.api.BCSBGLGXDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/device/bindDevices'),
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
