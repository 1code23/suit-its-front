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
  return urlResolve(getWholePath('/rest/presetStructure/get'), paramsObj);
}

/**
 * @desc 获取单条记录
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.PresetStructure>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/presetStructure/get'),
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
