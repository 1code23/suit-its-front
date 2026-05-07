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
  return urlResolve(getWholePath('/rest/opZeroBusiness/save'), paramsObj);
}

/**
 * @desc 保存零星业务类型标准
 */
export function request(bodyParams: defs.api.zero_business, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opZeroBusiness/save'),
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
