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
  return urlResolve(getWholePath('/rest/asset/updateBindEntity'), paramsObj);
}

/**
 * @desc 更新多个资源关联至单个实体,如多个MBS关联至专项方案
 */
export function request(bodyParams: defs.api.BindEntityDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/asset/updateBindEntity'),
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
