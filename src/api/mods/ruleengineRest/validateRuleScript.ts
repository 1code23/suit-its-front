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
    getWholePath('/rest/ruleengine/validateRuleScript'),
    paramsObj,
  );
}

/**
 * @desc 规则脚本校验
 */
export function request(bodyParams: defs.api.RuleScript, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/ruleengine/validateRuleScript'),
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
