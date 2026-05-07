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
  return urlResolve(getWholePath('/rest/opControlGroup/saveConfig'), paramsObj);
}

/**
 * @desc 保存多类策略组合配置
 */
export function request(bodyParams: defs.api.OpControlGroupDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opControlGroup/saveConfig'),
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
