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
    getWholePath('/rest/opMaintainTask/selectMaintainTaskByDeviceTypeId'),
    paramsObj,
  );
}

/**
 * @desc 根据设备类型id查询养护项内容
 */
export function request(
  bodyParams: defs.api.OpMaintainGetByDto,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath(
        '/rest/opMaintainTask/selectMaintainTaskByDeviceTypeId',
      ),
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
