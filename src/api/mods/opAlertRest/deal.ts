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
  return urlResolve(getWholePath('/rest/opAlert/deal'), paramsObj);
}

/**
 * @desc 报警处置
 */
export function request(bodyParams: defs.api.OpAlertDealDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opAlert/deal'),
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
