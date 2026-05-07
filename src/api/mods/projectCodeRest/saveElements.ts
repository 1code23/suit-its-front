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
  return urlResolve(getWholePath('/rest/projectCode/saveElements'), paramsObj);
}

/**
 * @desc 批量保存项目编码方案元素
 */
export function request(
  bodyParams: Array<defs.api.ProjectCodeElement>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectCode/saveElements'),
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
