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
  return urlResolve(getWholePath('/rest/sysIcon/list'), paramsObj);
}

/**
 * @desc 分页查询系统图标表列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.SysIcon>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/sysIcon/list'),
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
