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
    getWholePath('/rest/deviceType/listChildrenAndParent'),
    paramsObj,
  );
}

/**
 * @desc 设备类型列表查询
 */
export function request(bodyParams: defs.api.DeviceType, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/deviceType/listChildrenAndParent'),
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
