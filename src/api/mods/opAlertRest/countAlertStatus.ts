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
  return urlResolve(getWholePath('/rest/opAlert/countDealStatus'), paramsObj);
}

/**
 * @desc 按报警处置状态统计报警次数
 */
export function request(bodyParams: defs.api.OpAlertDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opAlert/countDealStatus'),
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
