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
    getWholePath('/rest/opTrafficAccidentRecords/export'),
    paramsObj,
  );
}

/**
 * @desc 导出交通事故记录列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.OpTrafficAccidentRecordsListVo>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opTrafficAccidentRecords/export'),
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
