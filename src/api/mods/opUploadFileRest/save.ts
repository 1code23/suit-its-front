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
  return urlResolve(getWholePath('/rest/opUploadFile/save'), paramsObj);
}

/**
 * @desc 保存上传文件
 */
export function request(bodyParams: defs.api.OpUploadFile, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opUploadFile/save'),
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
