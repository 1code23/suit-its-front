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
    getWholePath('/rest/algorithmProcess/getProcessDefinitionByCode'),
    paramsObj,
  );
}

/**
 * @desc 获取算法工作流定义
 */
export function request(bodyParams: defs.api.AlgorithmProcess, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/algorithmProcess/getProcessDefinitionByCode'),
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
