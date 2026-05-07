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
  return urlResolve(getWholePath('/rest/sysCategory/treeData'), paramsObj);
}

/**
 * @desc 系统分类表异步树加载
 */
export function request(bodyParams: defs.api.TreeCondition, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/sysCategory/treeData'),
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
