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
    getWholePath('/rest/camera/getAReplayRecordCameraSHistory'),
    paramsObj,
  );
}

/**
 * @desc 获取摄像头历史回放记录
 */
export function request(bodyParams: defs.api.VideoPlaybackVo, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/camera/getAReplayRecordCameraSHistory'),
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
