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
  return urlResolve(getWholePath('/signin'), paramsObj);
}

/**
 * @desc 用户签入
 */
export function request(bodyParams: defs.api.SignInDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/signin'),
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
