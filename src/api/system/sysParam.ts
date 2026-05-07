import request from '@/utils/request';
import { AxiosPromise } from 'axios';

/**
 * 获取系统参数配置
 */
export function properties(): AxiosPromise<any> {
  return request({
    url: '/rest/sysProperty/properties',
    method: 'post',
    data: {}
  })
}

/**
 * 获取资源定义列表
 */
export function getDefinitionList(bodyParams: defs.api.AssetDefinition): AxiosPromise<any> {
  return request({
    url: '/rest/asset/definitionList',
    method: 'post',
    data: bodyParams
  })
}