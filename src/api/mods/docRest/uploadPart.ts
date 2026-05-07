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
  return urlResolve(getWholePath('/rest/doc/uploadPart'), paramsObj);
}

/**
 * @desc 上传分片 "chunk", String uploadId, Integer chunkIndex"
 */
export function request(params: any, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/doc/uploadPart'),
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
