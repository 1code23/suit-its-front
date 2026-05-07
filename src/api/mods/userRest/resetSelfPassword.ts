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
  return urlResolve(getWholePath('/rest/user/resetSelfPassword'), paramsObj);
}

/**
 * @desc 用户重置/设置个人密码
 */
export function request(bodyParams: defs.api.ResetPasswordDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/user/resetSelfPassword'),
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
