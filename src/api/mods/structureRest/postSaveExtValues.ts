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
  return urlResolve(getWholePath('/rest/structure/saveExtValues'), paramsObj);
}

/**
 * @desc 批量保存记录扩展属性值
 */
export function request(
  bodyParams: Array<defs.api.TableRecordExt>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/structure/saveExtValues'),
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
