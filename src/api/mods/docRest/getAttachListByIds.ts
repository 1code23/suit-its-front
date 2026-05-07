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
  return urlResolve(getWholePath('/rest/doc/getAttachListByIds'), paramsObj);
}

/**
 * @desc 根据分类id和docId查文件
 */
export function request(bodyParams: defs.api.DocDownloadDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/doc/getAttachListByIds'),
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
