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
    getWholePath('/rest/opCtrlcmdTemplatePic/getPics'),
    paramsObj,
  );
}

/**
 * @desc 获取多条模板图片表
 */
export function request(bodyParams: Array<number>, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opCtrlcmdTemplatePic/getPics'),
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
