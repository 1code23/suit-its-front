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
  return urlResolve(getWholePath('/rest/opControlQueue/editConfig'), paramsObj);
}

/**
 * @desc 编辑单设备的命令配置
 */
export function request(bodyParams: defs.api.OpControlQueueDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opControlQueue/editConfig'),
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
