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
    getWholePath('/rest/opControlRealTime/batchControlReset'),
    paramsObj,
  );
}

/**
 * @desc 批量发送设备复位指令
 */
export function request(
  bodyParams: defs.api.BatchControlMessageReqDto,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opControlRealTime/batchControlReset'),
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
