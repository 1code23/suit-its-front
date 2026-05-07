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
    getWholePath('/rest/opControlNormalDeviceConfig/save'),
    paramsObj,
  );
}

/**
 * @desc 保存机电管控设备配置表
 */
export function request(
  bodyParams: defs.api.OpControlNormalDeviceConfig,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opControlNormalDeviceConfig/save'),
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
