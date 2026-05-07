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
  return urlResolve(getWholePath('/rest/monitor/treeData'), paramsObj);
}

/**
 * @desc 异步加载项目空间设备树
 */
export function request(bodyParams: defs.api.TreeCondition, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/monitor/treeData'),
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
