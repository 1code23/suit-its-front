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
  return urlResolve(getWholePath('/rest/opStation/save'), paramsObj);
}

/**
 * @desc 保存基地管理
 */
export function request(bodyParams: defs.api.StationVo, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opStation/save'),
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
