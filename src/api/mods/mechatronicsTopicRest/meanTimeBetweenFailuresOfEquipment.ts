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
    getWholePath('/rest/mechatronicsTopic/meanTimeBetweenFailuresOfEquipment'),
    paramsObj,
  );
}

/**
 * @desc 设备平均无故障时间
 */
export function request(
  bodyParams: defs.api.MechatronicsTopicVo,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath(
        '/rest/mechatronicsTopic/meanTimeBetweenFailuresOfEquipment',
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
