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
  return urlResolve(getWholePath('/rest/opOrderEmergencyLogs/save'), paramsObj);
}

/**
 * @desc 保存事件工单日志表
 */
export function request(
  bodyParams: defs.api.OpOrderEmergencyLogs,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opOrderEmergencyLogs/save'),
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
