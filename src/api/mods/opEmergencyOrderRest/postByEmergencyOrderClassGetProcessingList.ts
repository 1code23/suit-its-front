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
    getWholePath(
      '/rest/opEmergencyOrder/{emergencyOrderClass}/getProcessingList',
    ),
    paramsObj,
  );
}

/**
 * @desc 应急工单当前处置中列表(小程序)
 */
export function request(
  params: any,
  bodyParams: defs.api.PageRequestBody<defs.api.ProjectIdDto>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath(
        '/rest/opEmergencyOrder/{emergencyOrderClass}/getProcessingList',
      ),
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      params: params,
      data: bodyParams,
    },
    options,
  );
  return fetch(fetchOption);
}
