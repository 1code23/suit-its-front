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
  return urlResolve(getWholePath('/rest/projectCode/elementList'), paramsObj);
}

/**
 * @desc 查询项目编码方案元素列表
 */
export function request(bodyParams: defs.api.ProjectIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectCode/elementList'),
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
