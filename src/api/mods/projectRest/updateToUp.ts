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
  return urlResolve(getWholePath('/rest/project/updateToUp'), paramsObj);
}

/**
 * @desc 同级向上移动设施节点 排序
 */
export function request(bodyParams: defs.api.StructureIdDto, options?: any) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/project/updateToUp'),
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
