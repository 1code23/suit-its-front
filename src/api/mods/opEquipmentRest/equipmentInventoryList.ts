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
    getWholePath('/rest/opEquipment/equipmentInventoryList'),
    paramsObj,
  );
}

/**
 * @desc 分页设备/车辆库存列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.OpWarehousingMaterialsVo>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEquipment/equipmentInventoryList'),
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
