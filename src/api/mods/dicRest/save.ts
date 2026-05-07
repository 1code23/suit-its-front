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
  return urlResolve(getWholePath('/rest/dic/save'), paramsObj);
}

/**
 * @desc 保存或修改数据字典
 */
export function request(bodyParams: defs.api.SysDic, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/dic/save'),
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
