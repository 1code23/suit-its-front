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
    getWholePath('/rest/projectOrg/projectUserTreeData'),
    paramsObj,
  );
}

/**
 * @desc 异步的项目人员树数据，注意不同于同步，根节点type为project，id为项目ID
 */
export function request(bodyParams: defs.api.TreeCondition, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectOrg/projectUserTreeData'),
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
