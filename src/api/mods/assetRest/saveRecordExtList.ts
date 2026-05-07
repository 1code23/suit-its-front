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
  return urlResolve(getWholePath('/rest/asset/saveRecordExtList'), paramsObj);
}

/**
 * @desc 批量保存资源实例扩展属性（含属性值
 */
export function request(
  bodyParams: Array<defs.api.TableRecordExt>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/asset/saveRecordExtList'),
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
