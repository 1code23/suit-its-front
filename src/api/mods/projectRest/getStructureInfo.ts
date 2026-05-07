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
  return urlResolve(getWholePath('/rest/project/getStructureInfo'), paramsObj);
}

/**
 * @desc 获取结构以及结构下的设备信息
 */
export function request(bodyParams: defs.api.Code, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/project/getStructureInfo'),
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
