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
  return urlResolve(getWholePath('/rest/doc/attachList'), paramsObj);
}

/**
 * @desc 获取文档列表【docId】
 */
export function request(bodyParams: defs.api.DocIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/doc/attachList'),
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
