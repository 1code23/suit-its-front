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
  return urlResolve(getWholePath('/rest/asset/saveTableExt'), paramsObj);
}

/**
 * @desc 保存资源扩展字段信息
 */
export function request(bodyParams: defs.api.TableExt, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/asset/saveTableExt'),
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
