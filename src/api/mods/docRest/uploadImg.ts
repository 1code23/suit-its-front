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
  return urlResolve(getWholePath('/rest/doc/uploadImg'), paramsObj);
}

/**
 * @desc 单上传图片 "attach"
 */
export function request(params: any, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/doc/uploadImg'),
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      data: params,
    },
    options,
  );
  return fetch(fetchOption);
}
