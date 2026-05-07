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
    getWholePath('/rest/opInspectTaskStandardChoice/list'),
    paramsObj,
  );
}

/**
 * @desc 分页查询巡检项判断标准选项表列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.OpInspectTaskStandardChoice>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opInspectTaskStandardChoice/list'),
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
