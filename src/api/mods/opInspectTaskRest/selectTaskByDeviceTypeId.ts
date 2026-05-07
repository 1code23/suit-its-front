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
    getWholePath('/rest/opInspectTask/selectTaskByDeviceTypeId'),
    paramsObj,
  );
}

/**
 * @desc 根据设备类型id查询巡检项内容，添加关联id-不为空查巡检结果
 */
export function request(bodyParams: defs.api.OpInspectGetByDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opInspectTask/selectTaskByDeviceTypeId'),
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
