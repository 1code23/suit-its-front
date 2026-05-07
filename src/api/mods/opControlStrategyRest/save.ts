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
  return urlResolve(getWholePath('/rest/opControlStrategy/save'), paramsObj);
}

/**
 * @desc 保存控制策略表
 */
export function request(bodyParams: defs.api.OpControlStrategy, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opControlStrategy/save'),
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
