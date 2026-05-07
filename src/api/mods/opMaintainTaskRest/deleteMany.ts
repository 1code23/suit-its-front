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
  return urlResolve(getWholePath('/rest/opMaintainTask/deleteMany'), paramsObj);
}

/**
 * @desc 根据养护项ids列表删除养护项
 */
export function request(bodyParams: Array<number>, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opMaintainTask/deleteMany'),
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
