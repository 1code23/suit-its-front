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
  return urlResolve(getWholePath('/rest/opCallList/save'), paramsObj);
}

/**
 * @desc 保存调用清单
 */
export function request(bodyParams: defs.api.OpCallList, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opCallList/save'),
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
