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
  return urlResolve(getWholePath('/rest/user/orgTreeUsers'), paramsObj);
}

/**
 * @desc 根据组织机构查子机构及成员
 */
export function request(bodyParams: defs.api.OrgIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/user/orgTreeUsers'),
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
