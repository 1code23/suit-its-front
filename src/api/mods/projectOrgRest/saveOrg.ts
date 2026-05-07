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
  return urlResolve(getWholePath('/rest/projectOrg/saveOrg'), paramsObj);
}

/**
 * @desc 保存项目组织-单独保存组织信息
 */
export function request(bodyParams: defs.api.ProjectOrg, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/projectOrg/saveOrg'),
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
