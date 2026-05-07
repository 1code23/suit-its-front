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
  return urlResolve(getWholePath('/rest/monitor/channelLastData'), paramsObj);
}

/**
 * @desc 获取通道最新一帧数据
 */
export function request(bodyParams: defs.api.TimeDataQueryDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/monitor/channelLastData'),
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
