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
    getWholePath('/rest/project/configStructureView'),
    paramsObj,
  );
}

/**
 * @desc 配置设施结构视口
 */
export function request(bodyParams: defs.api.Structure, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/project/configStructureView'),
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
