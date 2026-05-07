import request from '@/utils/request';
import { AxiosPromise } from 'axios';

export function getSysCategoryTreeData(data): AxiosPromise<any> {
  return request({
    url: '/rest/sysCategory/treeData',
    method: 'post',
    data
  })
}
