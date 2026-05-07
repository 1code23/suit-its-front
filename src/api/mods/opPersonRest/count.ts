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
  return urlResolve(getWholePath('/rest/opPerson/personCount'), paramsObj);
}

/**
 * @desc 人员统计表
 */
export function request(bodyParams: defs.api.PersonCountVo, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opPerson/personCount'),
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
