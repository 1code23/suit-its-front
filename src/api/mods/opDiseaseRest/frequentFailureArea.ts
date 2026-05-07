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
    getWholePath('/rest/opDisease/frequentFailureArea'),
    paramsObj,
  );
}

/**
 * @desc 频繁故障区域
 */
export function request(bodyParams: defs.api.FailureAreaDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opDisease/frequentFailureArea'),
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
