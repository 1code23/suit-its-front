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
  return urlResolve(getWholePath('/rest/camera/cameraList'), paramsObj);
}

/**
 * @desc 查询系统摄像头列表
 */
export function request(bodyParams: defs.api.Device, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/camera/cameraList'),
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
