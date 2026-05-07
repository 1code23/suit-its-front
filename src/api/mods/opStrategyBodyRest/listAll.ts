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
  return urlResolve(getWholePath('/rest/opStrategyBody/listAll'), paramsObj);
}

/**
 * @desc 查询运营策略记录表列表
 */
export function request(bodyParams: defs.api.OpStrategyBody, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opStrategyBody/listAll'),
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
