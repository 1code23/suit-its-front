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
    getWholePath('/rest/opEquipment/exportEquipmentByTypeId'),
    paramsObj,
  );
}

/**
 * @desc 导出设备库存详情列表
 */
export function request(bodyParams: defs.api.OpEquipment, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opEquipment/exportEquipmentByTypeId'),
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
