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
    getWholePath('/rest/opControlNormalDevice/saveControlNormalAndConfig'),
    paramsObj,
  );
}

/**
 * @desc 保存编辑机电管控设备及配置
 */
export function request(
  bodyParams: defs.api.OpControlNormalAndConfigDto,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath(
        '/rest/opControlNormalDevice/saveControlNormalAndConfig',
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
