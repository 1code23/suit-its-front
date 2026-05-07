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
    getWholePath('/rest/opControlQueue/addByDevice'),
    paramsObj,
  );
}

/**
 * @desc 设备直接添加至设备控制队列
 */
export function request(bodyParams: defs.api.AddQueueDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opControlQueue/addByDevice'),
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
