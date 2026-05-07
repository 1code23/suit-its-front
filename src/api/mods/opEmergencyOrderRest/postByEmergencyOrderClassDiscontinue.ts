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
    getWholePath('/rest/opEmergencyOrder/{emergencyOrderClass}/discontinue'),
    paramsObj,
  );
}

/**
 * @desc 应急工单中止结束
 */
export function request(
  params: any,
  bodyParams: defs.api.OpEmergencyOrderDiscontinueVo,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath(
        '/rest/opEmergencyOrder/{emergencyOrderClass}/discontinue',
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
