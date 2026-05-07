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
  return urlResolve(getWholePath('/rest/structure/saveExtValue'), paramsObj);
}

/**
 * @desc 保存记录扩展属性值
 */
export function request(bodyParams: defs.api.TableRecordExt, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/structure/saveExtValue'),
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
