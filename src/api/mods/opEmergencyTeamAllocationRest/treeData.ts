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
    getWholePath('/rest/opEmergencyTeamAllocation/treeData'),
    paramsObj,
  );
}

/**
 * @desc 应急队伍配置异步树加载
 */
export function request(bodyParams: defs.api.TreeCondition, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEmergencyTeamAllocation/treeData'),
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
