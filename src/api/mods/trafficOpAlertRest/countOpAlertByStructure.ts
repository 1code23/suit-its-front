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
    getWholePath('/rest/trafficOpAlert/countOpAlertByStructure'),
    paramsObj,
  );
}

/**
 * @desc 统计路段热力图根据报警
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.CountDiseaseOrderReqDto>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/trafficOpAlert/countOpAlertByStructure'),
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
