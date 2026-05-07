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
  return urlResolve(getWholePath('/rest/opTemplate/copy'), paramsObj);
}

/**
 * @desc 复制预案
 */
export function request(bodyParams: defs.api.CopyTemplateDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opTemplate/copy'),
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
