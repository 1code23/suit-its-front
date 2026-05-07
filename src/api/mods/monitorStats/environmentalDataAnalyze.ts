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
    getWholePath('/rest/monitorStats/environmentalDataAnalyze'),
    paramsObj,
  );
}

/**
 * @desc 单设备传感日数据时间范围均值
 */
export function request(bodyParams: defs.api.StatsQueryDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/monitorStats/environmentalDataAnalyze'),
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
