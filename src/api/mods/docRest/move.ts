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
  return urlResolve(getWholePath('/rest/doc/move'), paramsObj);
}

/**
 * @desc 移动或拷贝文档目录或文档
 */
export function request(bodyParams: defs.api.DocMoveDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/doc/move'),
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
