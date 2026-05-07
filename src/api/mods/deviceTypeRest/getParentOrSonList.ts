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
    getWholePath('/rest/deviceType/getParentOrSonList'),
    paramsObj,
  );
}

/**
 * @desc 大类小类列表查询
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.DeviceTypeQueryDto>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/deviceType/getParentOrSonList'),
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
