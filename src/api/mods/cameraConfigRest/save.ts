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
  return urlResolve(getWholePath('/rest/cameraConfig/outerSave'), paramsObj);
}

/**
 * @desc 保存摄像机外参配置
 */
export function request(bodyParams: defs.api.CameraOuterConfig, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/cameraConfig/outerSave'),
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
