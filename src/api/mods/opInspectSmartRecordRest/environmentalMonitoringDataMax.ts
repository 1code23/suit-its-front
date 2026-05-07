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
    getWholePath('/rest/opInspectSmartRecord/environmentalMonitoringDataMax'),
    paramsObj,
  );
}

/**
 * @desc 环境监测数据最大值
 */
export function request(
  bodyParams: defs.api.EnvironmentalDeviceDirectionVo,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath(
        '/rest/opInspectSmartRecord/environmentalMonitoringDataMax',
      ),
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
