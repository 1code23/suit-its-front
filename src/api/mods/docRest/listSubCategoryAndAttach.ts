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
    getWholePath('/rest/doc/listSubCategoryAndAttach'),
    paramsObj,
  );
}

/**
 * @desc 获取目录下的文档和子目录
 */
export function request(bodyParams: defs.api.DocQueryDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/doc/listSubCategoryAndAttach'),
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
