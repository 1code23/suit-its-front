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
    getWholePath('/rest/opEmergency/getCameraListPage'),
    paramsObj,
  );
}

/**
 * @desc 查询摄像头列表(分页)
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.EmergencyStatisticsCategoryParamDto>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergency/getCameraListPage'),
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
