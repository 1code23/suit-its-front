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
  return urlResolve(getWholePath('/rest/user/userTreeData'), paramsObj);
}

/**
 * @desc 组织人员选择树形结构
 */
export function request(bodyParams: defs.api.OrgIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/user/userTreeData'),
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
