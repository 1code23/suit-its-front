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
    getWholePath('/rest/opEmergency/listByLimitTime'),
    paramsObj,
  );
}

/**
 * @desc 分页查询事件表列表(加时间段)
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.OpEmergency>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergency/listByLimitTime'),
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
