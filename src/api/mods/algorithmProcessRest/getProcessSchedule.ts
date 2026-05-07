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
    getWholePath('/rest/algorithmProcess/getProcessSchedule'),
    paramsObj,
  );
}

/**
 * @desc 获取工作流定时
 */
export function request(bodyParams: defs.api.DolphinProcessDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/algorithmProcess/getProcessSchedule'),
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
