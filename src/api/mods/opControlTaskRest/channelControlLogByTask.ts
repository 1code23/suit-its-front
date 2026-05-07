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
    getWholePath('/rest/opControlTask/channelControlLogByTask'),
    paramsObj,
  );
}

/**
 * @desc 设备控制通道历史执行记录
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.ChannelControlLogByTaskReqDto>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opControlTask/channelControlLogByTask'),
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
