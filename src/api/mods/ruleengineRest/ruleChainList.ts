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
  return urlResolve(getWholePath('/rest/ruleengine/ruleChainList'), paramsObj);
}

/**
 * @desc 分页获取规则链列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.RuleChain>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/ruleengine/ruleChainList'),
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
