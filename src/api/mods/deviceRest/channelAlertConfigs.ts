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
    getWholePath('/rest/device/channelAlertConfigs'),
    paramsObj,
  );
}

/**
 * @desc 获取设备测点报警配置
 */
export function request(bodyParams: defs.api.ChannelIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/device/channelAlertConfigs'),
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
