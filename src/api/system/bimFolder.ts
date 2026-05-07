import { api } from '@/api';
import useStore from '@/store';
import { ClearReduceParam, ReduceByModelsParam, ReduceStatusParam } from '@/types';
import request from '@/utils/request';
import { AxiosPromise } from 'axios';
const { app } = useStore();

export function getModelInfo(sceneId: number, version?: number): AxiosPromise<any> {
  // console.log("app.bimServerUrl: ", app.bimServerUrl)
  return request({
    url: version
    ? `${app.bimServerUrl}/bim/webgl/getModelExtendInfo?sceneId=${sceneId}&version=${version}`
    : `${app.bimServerUrl}/bim/webgl/getModelExtendInfo?sceneId=${sceneId}`,
    method: 'get'
  })
}

// 获取多个模型在CIM中的坐标 【post: /webgl/fetchCIMInfos】
export function getCIMInfos(projectId: number, modelIds: string, Type?: string): AxiosPromise<any> {
  const type = Type ? Type : ''
  return request({
    url: `${app.bimServerUrl}/bim/webgl/getCIMInfos?projectId=${projectId}&modelIds=${modelIds}&type=${type}`,
    method: 'get'
  })
}

// 类型属性
export function getSimpleModelInfo(modelId: number): AxiosPromise<any> {
  return request({
    url: `${app.bimServerUrl}/bim/webgl/getSimpleModelInfo?modelId=${modelId}`, // https://tech0.suitbim.com.cn/bim/
    method: 'get'
  })
}

// 实例属性
export function getFamilyTypePropertyInfo(modelId: number): AxiosPromise<any> {
  return request({
    url: `${app.bimServerUrl}/bim/webgl/getFamilyTypePropertyInfo?modelId=${modelId}`,
    method: 'get'
  })
}

// proje
export function projectsInTiles(projectIds: number): AxiosPromise<any> {
  return request({
    url: `${app.bimServerUrl}/bim/webgl/projectsInTiles?projectIds=${projectIds}`,
    method: 'get'
  })
}

/**
 * 视口保存接口
 *
 */
export function bimViewpointSave(data: api.BimPoint): AxiosPromise<any> {
  return request({
    url: '/rest/bimViewpoint/save',
    method: 'post',
    data: data
  });
}

/**
 * 漫游保存接口
 *
 */
export function bimPathSave(data: api.BimPath): AxiosPromise<any> {
  return request({
    url: '/rest/bimPath/save',
    method: 'post',
    data: data
  });
}

/**
 * 地形镂空保存接口
 *
 */
export function mapExcavateSave(data: api.MapExcavate): AxiosPromise<any> {
  return request({
    url: '/rest/mapExcavate/save',
    method: 'post',
    data: data
  });
}

/**
   * 重新计算, 改变整个项目的包围盒
   * @param {number} projectIdsAndVersions (使用projectId)
   * @param onlyTransform
   */
export function octTreeFromCache(projectIdsAndVersions: number, onlyTransform: boolean): AxiosPromise<any> {
  return request({
    url: `${app.bimServerUrl}/bim/webgl/octTreeFromCache?projectIdsAndVersions=${projectIdsAndVersions}&onlyTransform=${onlyTransform}`,
    method: 'get'
  })
}

/**
   * 更新场景八叉树
   * @param {number} projectId
   * @param {string} sceneIds
   */
export function updateOctTree(projectId: number, sceneIds: string): AxiosPromise<any> {
  return request({
    url: `${app.bimServerUrl}/bim/webgl/updateOctTree?projectId=${projectId}&sceneIds=${sceneIds}`,
    method: 'get'
  })
}

/**
 * 通过模型id查询该模型的几何信息
 * @param modelId number
 * @returns 
 */
export function getModelReductionInfo(modelId: number): AxiosPromise<any> {
  return request({
    url: `${app.bimServerUrl}/bim/reduction/getModelReductionInfo?modelId=${modelId}`,
    method: 'get'
  })
}
// 减面
// https://tech0.suitbim.com.cn/bim/reduction/reduceByModels?projectId=2926878&sceneModelIds=3871955&arguments=-sx 1
// projectId: number, sceneModelIds: number[], args: string
export function reduceByModels(data:ReduceByModelsParam): AxiosPromise<any> {
  return request({
    // url: `https://tech0.suitbim.com.cn/bim/reduction/reduceByModels?projectId=${projectId}&sceneModelIds=${sceneModelIds}&arguments=${args}`,
    url: `http://192.168.30.125:5226/meta-web/rest/bimTrans/reduceByModels`,
    method: 'post',
    data
  })
}
// 恢复减面
// https://tech0.suitbim.com.cn/bim/reduction/clearReduce?projectId=2926878&reduceType=5&force=true&reduceIds=3871955,3871971
// projectId: number, reduceType: number, force: boolean, reduceIds: string
export function clearReduce(data:ClearReduceParam): AxiosPromise<any> {
  return request({
    // url: `https://tech0.suitbim.com.cn/bim/reduction/clearReduce?projectId=${projectId}&reduceType=${reduceType}&force=${force}&reduceIds=${reduceIds}`,
    url: `http://192.168.30.125:5226/meta-web/rest/bimTrans/clearReduce`,
    method: 'post',
    data
  })
}
// 获取构件减面状态
export function getReduceStatus(data:ReduceStatusParam) { 
  return request({
    url: `${app.bimServerUrl}/bim/webgl/reduceStatus`,
    method: 'post',
    data
  })
}

/**
 * 对场景模型进行减面
 * @param arguments 减面参数
 * @param sceneId 场景ID
 * @param force 强制更新
 * @returns 
 */
export function reduceByScene(sceneId: number, force: boolean): AxiosPromise<any> {
  return request({
    url: `${app.bimServerUrl}/bim/reduction/reduceByScene?sceneId=${sceneId}&force=${force}`,
    method: 'get'
  })
}

// 获取对场景模型进行减面的状态
export function getSceneReduceStatus(sceneId: number): AxiosPromise<any> {
  return request({
    url: `${app.bimServerUrl}/bim/webgl/reduceStatus?sceneId=${sceneId}`,
    method: 'get'
  })
}
