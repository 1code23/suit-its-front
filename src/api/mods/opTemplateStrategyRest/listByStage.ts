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
    getWholePath('/rest/opTemplateStrategy/listByStage'),
    paramsObj,
  );
}

/**
 * @desc 查询运营预案策略按阶段分类
 */
export function request(
  bodyParams: defs.api.OpTemplateStrategy,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opTemplateStrategy/listByStage'),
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
