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
  return urlResolve(getWholePath('/rest/monitor/channelHisData'), paramsObj);
}

/**
 * @desc 获取单通道历史数据，兼容统计查询
 */
export function request(bodyParams: defs.api.DurantQueryDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/monitor/channelHisData'),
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
