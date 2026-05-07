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
  return urlResolve(getWholePath('/rest/channelConfig/list'), paramsObj);
}

/**
 * @desc 分页查询通道配置列表
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.ChannelConfig>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/channelConfig/list'),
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
