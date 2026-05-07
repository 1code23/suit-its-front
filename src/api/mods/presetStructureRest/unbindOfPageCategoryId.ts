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
    getWholePath('/rest/presetStructure/unbindOfPageCategoryId'),
    paramsObj,
  );
}

/**
 * @desc 取消关联PageCategoryId
 */
export function request(bodyParams: defs.api.UnbindReqDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/presetStructure/unbindOfPageCategoryId'),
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
