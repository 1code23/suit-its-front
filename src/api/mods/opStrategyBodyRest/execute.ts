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
  return urlResolve(getWholePath('/rest/opStrategyBody/execute'), paramsObj);
}

/**
 * @desc 生成管控推荐
 */
export function request(bodyParams: defs.api.EventStrategyDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opStrategyBody/execute'),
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
