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
    getWholePath('/rest/opEquipment/getEquipmentByTypeId'),
    paramsObj,
  );
}

/**
 * @desc 根据设备类型查询设备/车辆库存列表
 */
export function request(bodyParams: defs.api.OpEquipment, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEquipment/getEquipmentByTypeId'),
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
