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
    getWholePath('/rest/opEmergencyOrder/{emergencyOrderClass}/getSourceList'),
    paramsObj,
  );
}

/**
 * @desc 获取来源类型列表
 */
export function request(
  params: any,
  bodyParams: defs.api.OpEmergencyOrderVo,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath(
        '/rest/opEmergencyOrder/{emergencyOrderClass}/getSourceList',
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
