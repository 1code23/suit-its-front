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
    getWholePath('/rest/opStrategyOrder/saveDiseaseOrder'),
    paramsObj,
  );
}

/**
 * @desc 保存事件策略中病害工单
 */
export function request(
  bodyParams: defs.api.OpDiseaseOrderRelateSaveDto,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opStrategyOrder/saveDiseaseOrder'),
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
