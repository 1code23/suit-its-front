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
    getWholePath('/rest/trafficIndex/getStructureTrafficIndex'),
    paramsObj,
  );
}

/**
 * @desc 获取空间里程路径,绘制空间地图
 */
export function request(
  bodyParams: defs.api.TrafficConditionReqDto,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/trafficIndex/getStructureTrafficIndex'),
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
