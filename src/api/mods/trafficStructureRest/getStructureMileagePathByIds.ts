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
    getWholePath('/rest/trafficStructure/getStructureMileagePathByIds'),
    paramsObj,
  );
}

/**
 * @desc 获取多个空间里程路径，绘制空间地图
 */
export function request(bodyParams: Array<number>, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/trafficStructure/getStructureMileagePathByIds'),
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
