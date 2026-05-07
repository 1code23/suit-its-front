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
    getWholePath('/rest/opMaintainTaskStandardChoice/list'),
    paramsObj,
  );
}

/**
 * @desc 分页查询养护项判断标准选项表列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.OpMaintainTaskStandardChoice>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opMaintainTaskStandardChoice/list'),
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
