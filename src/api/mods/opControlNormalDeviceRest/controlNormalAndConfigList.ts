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
    getWholePath('/rest/opControlNormalDevice/controlNormalAndConfigList'),
    paramsObj,
  );
}

/**
 * @desc 获取机电管控设备及配置列表
 */
export function request(
  bodyParams: defs.api.OpControlNormalDevice,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath(
        '/rest/opControlNormalDevice/controlNormalAndConfigList',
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
