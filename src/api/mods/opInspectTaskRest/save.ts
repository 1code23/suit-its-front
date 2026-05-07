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
  return urlResolve(getWholePath('/rest/opInspectTask/save'), paramsObj);
}

/**
 * @desc 保存巡检项表
 */
export function request(bodyParams: defs.api.OpInspectTask, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opInspectTask/save'),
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
