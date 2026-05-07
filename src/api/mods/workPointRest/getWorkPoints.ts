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
  return urlResolve(getWholePath('/rest/workPoint/getWorkPoints'), paramsObj);
}

/**
 * @desc 根据单个或多个标段查询工点
 */
export function request(bodyParams: defs.api.WorkPointDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/workPoint/getWorkPoints'),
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
