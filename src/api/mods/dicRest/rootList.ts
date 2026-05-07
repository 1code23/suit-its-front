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
  return urlResolve(getWholePath('/rest/dic/rootList'), paramsObj);
}

/**
 * @desc 数据字典根节点清单
 */
export function request(options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/dic/rootList'),
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
    },
    options,
  );
  return fetch(fetchOption);
}
