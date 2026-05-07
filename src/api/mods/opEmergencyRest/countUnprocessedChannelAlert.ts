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
    getWholePath('/rest/opEmergency/countUnprocessedChannelAlert'),
    paramsObj,
  );
}

/**
 * @desc 未处理channelAlert告警数量查询
 */
export function request(bodyParams: defs.api.ProjectIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergency/countUnprocessedChannelAlert'),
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
