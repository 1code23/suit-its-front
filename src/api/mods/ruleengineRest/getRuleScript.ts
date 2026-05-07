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
  return urlResolve(getWholePath('/rest/ruleengine/getRuleScript'), paramsObj);
}

/**
 * @desc 获取规则脚本信息
 */
export function request(bodyParams: defs.api.Id, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/ruleengine/getRuleScript'),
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
