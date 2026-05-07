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
  return urlResolve(getWholePath('/rest/doc/initMultipartUpload'), paramsObj);
}

/**
 * @desc 初始化单文件分片上传
 */
export function request(bodyParams: defs.api.DocAttachDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/doc/initMultipartUpload'),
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
