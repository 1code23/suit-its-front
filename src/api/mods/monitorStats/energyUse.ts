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
  return urlResolve(getWholePath('/rest/monitorStats/energyUse'), paramsObj);
}

/**
 * @desc 统计能源使用情况,返回单楼层数据
 */
export function request(bodyParams: defs.api.StatsQueryDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/monitorStats/energyUse'),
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
