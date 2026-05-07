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
  return urlResolve(getWholePath('/rest/doc/saveDocInfo'), paramsObj);
}

/**
 * @desc 保存文档
 */
export function request(bodyParams: defs.api.DocInfo, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/doc/saveDocInfo'),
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
