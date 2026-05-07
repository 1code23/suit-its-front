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
  return urlResolve(getWholePath('/rest/structure/getChildIds'), paramsObj);
}

/**
 * @desc 获取子空间ids
 */
export function request(bodyParams: defs.api.StructureReqDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/structure/getChildIds'),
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
