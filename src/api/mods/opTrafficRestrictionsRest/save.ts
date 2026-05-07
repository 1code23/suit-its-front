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
    getWholePath('/rest/opTrafficRestrictions/save'),
    paramsObj,
  );
}

/**
 * @desc 保存交通管制表
 */
export function request(
  bodyParams: defs.api.OpTrafficRestrictions,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opTrafficRestrictions/save'),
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
