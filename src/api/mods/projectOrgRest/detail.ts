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
  return urlResolve(getWholePath('/rest/projectOrg/detail'), paramsObj);
}

/**
 * @desc 获取项目组织详细信息
 */
export function request(bodyParams: defs.api.ProjectOrgIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectOrg/detail'),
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
