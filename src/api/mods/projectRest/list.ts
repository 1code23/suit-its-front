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
  return urlResolve(getWholePath('/rest/project/list'), paramsObj);
}

/**
 * @desc 项目列表，分页查询
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.Project>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/project/list'),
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
