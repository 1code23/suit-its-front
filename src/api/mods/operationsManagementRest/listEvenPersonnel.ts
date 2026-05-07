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
    getWholePath('/rest/operationsManagement/listEvenPersonnel'),
    paramsObj,
  );
}

/**
 * @desc 分页查询事件运营人员
 */
export function request(
  bodyParams: defs.api.PageRequestBody<defs.api.OperationalVehiclesVo>,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/operationsManagement/listEvenPersonnel'),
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
