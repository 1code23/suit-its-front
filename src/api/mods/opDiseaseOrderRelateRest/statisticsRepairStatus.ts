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
    getWholePath('/rest/opDiseaseOrderRelate/statisticsRepairStatus'),
    paramsObj,
  );
}

/**
 * @desc 设备故障/设施病害联系单维修状态统计
 */
export function request(
  bodyParams: defs.api.DiseaseCountStatusDto,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath('/rest/opDiseaseOrderRelate/statisticsRepairStatus'),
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
