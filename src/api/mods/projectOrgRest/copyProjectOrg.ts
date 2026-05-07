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
  return urlResolve(getWholePath('/rest/projectOrg/orgCopy'), paramsObj);
}

/**
 * @desc 项目组织复制
 */
export function request(bodyParams: defs.api.ProjectOrgCopyDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectOrg/orgCopy'),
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
