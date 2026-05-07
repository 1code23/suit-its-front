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
  return urlResolve(getWholePath('/rest/auth/updateEquipmentCode'), paramsObj);
}

/**
 * @desc 更新用户的登录设备编号
 */
export function request(bodyParams: defs.api.UserEquipmentDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/auth/updateEquipmentCode'),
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
