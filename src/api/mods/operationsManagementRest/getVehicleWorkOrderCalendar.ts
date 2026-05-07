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
    getWholePath('/rest/operationsManagement/getVehicleWorkOrderCalendar'),
    paramsObj,
  );
}

/**
 * @desc 获取运营车辆相关工单日历
 */
export function request(
  bodyParams: defs.api.OpEmergencyOrderCalendarReqDto,
  options?: any,
) {
  const fetchOption = Object.assign(
    {
      url: getWholePath(
        '/rest/operationsManagement/getVehicleWorkOrderCalendar',
      ),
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
