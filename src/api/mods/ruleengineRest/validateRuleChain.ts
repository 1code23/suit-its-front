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
    getWholePath('/rest/ruleengine/validateRuleChain'),
    paramsObj,
  );
}

/**
 * @desc 规则链表达式校验
 */
export function request(bodyParams: defs.api.RuleChain, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/ruleengine/validateRuleChain'),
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
