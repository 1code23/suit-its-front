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
  return urlResolve(getWholePath('/rest/opTemplate/save'), paramsObj);
}

/**
 * @desc 保存运营预案表
 */
export function request(bodyParams: defs.api.OpTemplate, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opTemplate/save'),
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
