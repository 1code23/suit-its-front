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
    getWholePath('/rest/deviceType/getMeasureForChannel'),
    paramsObj,
  );
}

/**
 * @desc 根据通道获取测点
 */
export function request(bodyParams: defs.api.DeviceMeasureVo, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/deviceType/getMeasureForChannel'),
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
