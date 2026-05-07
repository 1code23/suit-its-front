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
  return urlResolve(getWholePath('/rest/projectAuth/projectList'), paramsObj);
}

/**
 * @desc 获取当前用户参与的顶级项目列表
 */
export function request(options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectAuth/projectList'),
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  );
  return fetch(fetchOption);
}
