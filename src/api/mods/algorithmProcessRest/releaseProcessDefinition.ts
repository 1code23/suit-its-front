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
    getWholePath('/rest/algorithmProcess/releaseProcessDefinition'),
    paramsObj,
  );
}

/**
 * @desc 上/下线工作流定义
 */
export function request(bodyParams: defs.api.DolphinProcessDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/algorithmProcess/releaseProcessDefinition'),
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
