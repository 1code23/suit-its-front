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
  return urlResolve(getWholePath('/rest/opBtMileage/save'), paramsObj);
}

/**
 * @desc 保存里程桩号表
 */
export function request(bodyParams: defs.api.OpBtMileage, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opBtMileage/save'),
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
