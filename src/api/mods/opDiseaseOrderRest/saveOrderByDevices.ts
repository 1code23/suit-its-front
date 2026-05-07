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
    getWholePath('/rest/opDiseaseOrder/saveOrderByDevices'),
    paramsObj,
  );
}

/**
 * @desc 保存故障工单，通过设备id保存，通过设备id创建故障再保存
 */
export function request(bodyParams: defs.api.GZGDBCST, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opDiseaseOrder/saveOrderByDevices'),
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
