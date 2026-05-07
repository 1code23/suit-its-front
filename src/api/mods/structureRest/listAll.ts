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
  return urlResolve(getWholePath('/rest/structure/listAll'), paramsObj);
}

/**
 * @desc 获取项目全部空间分解
 */
export function request(bodyParams: defs.api.Structure, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/structure/listAll'),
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
