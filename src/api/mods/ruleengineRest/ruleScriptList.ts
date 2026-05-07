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
  return urlResolve(getWholePath('/rest/ruleengine/ruleScriptList'), paramsObj);
}

/**
 * @desc 分页获取规则脚本列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.RuleScript>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/ruleengine/ruleScriptList'),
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
