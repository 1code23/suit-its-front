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
  return urlResolve(getWholePath('/rest/opControlQueue/listAll'), paramsObj);
}

/**
 * @desc 查询所有在队列中的设备
 */
export function request(bodyParams: defs.api.OpControlQueue, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opControlQueue/listAll'),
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
