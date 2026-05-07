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
  return urlResolve(getWholePath('/rest/opRegistrationUseFan/save'), paramsObj);
}

/**
 * @desc 保存风机使用登记
 */
export function request(
  bodyParams: defs.api.OpRegistrationUseFan,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opRegistrationUseFan/save'),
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
