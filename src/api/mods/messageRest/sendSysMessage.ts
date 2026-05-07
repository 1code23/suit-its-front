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
  return urlResolve(getWholePath('/rest/message/sendSysMessage'), paramsObj);
}

/**
 * @desc 发送系统消息，无接收用户列表标识对全体有效用户
 */
export function request(bodyParams: defs.api.SysMessageSendDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/message/sendSysMessage'),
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
