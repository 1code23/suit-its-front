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
  return urlResolve(getWholePath('/rest/doc/uploadDocAddVersion'), paramsObj);
}

/**
 * @desc 只支持单文件上传更新版本"attach", Long docId, Long[] delIds
 */
export function request(params: any, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/doc/uploadDocAddVersion'),
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      params: params,
    },
    options,
  );
  return fetch(fetchOption);
}
