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
  return urlResolve(getWholePath('/rest/opTemplate/listByType'), paramsObj);
}

/**
 * @desc 按预案类型查询运营预案表列表
 */
export function request(bodyParams: defs.api.OpTemplate, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opTemplate/listByType'),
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
