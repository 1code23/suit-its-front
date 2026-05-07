import request from '@/utils/request';
import { AxiosPromise } from 'axios';

/**
 * 获取所有字典对象
 *
 * @param data
 */
export function getDictMap(): AxiosPromise<any> {
  return request({
    url: '/rest/dic/getDicMap',
    method: 'post',
    data: {}
  });
}

/**
 * 获取bimrun项目信息
 */
export function bimProjectInfo(projectId: number) {
  return request({
    url: '/rest/bimTrans/bimProjectInfo',
    method: 'post',
    data: {projectId}
  })
}

