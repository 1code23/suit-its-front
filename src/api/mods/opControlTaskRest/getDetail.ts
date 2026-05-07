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
  return urlResolve(getWholePath('/rest/opControlTask/getDetail'), paramsObj);
}

/**
 * @desc 获取设备控制任务详情
 */
export function request(bodyParams: defs.api.OpControlTaskDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opControlTask/getDetail'),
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
