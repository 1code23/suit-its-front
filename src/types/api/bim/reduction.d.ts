/**
 * 减面参数
 */
export interface RedctionArg {
  arguments: string;
}
export interface ReduceByModelsParam {
  projectId?: number;
  sceneModelIds: number[];
  arguments: string
}
export interface ClearReduceParam {
  projectId?: number;
  reduceType: number;
  force: boolean;
  reduceIds: number[];
}
export interface ReduceStatusParam {
  projectId?: number;
  reduceId: number;
}