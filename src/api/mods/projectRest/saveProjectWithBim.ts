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
  return urlResolve(
    getWholePath('/rest/project/saveProjectWithBim'),
    paramsObj,
  );
}

/**
 * @desc 保存项目,同时保存底座和模型服务项目
 */
export function request(bodyParams: defs.api.Project, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/project/saveProjectWithBim'),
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
