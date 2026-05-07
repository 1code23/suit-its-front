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
  return urlResolve(getWholePath('/rest/doc/zipDownload'), paramsObj);
}

/**
 * @desc 打包下载
 */
export function request(bodyParams: defs.api.DocDownloadDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/doc/zipDownload'),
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
