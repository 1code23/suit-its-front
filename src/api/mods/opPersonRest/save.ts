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
  return urlResolve(getWholePath('/rest/opPerson/save'), paramsObj);
}

/**
 * @desc 保存人员信息
 */
export function request(bodyParams: defs.api.PersonSaveVo, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opPerson/save'),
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
