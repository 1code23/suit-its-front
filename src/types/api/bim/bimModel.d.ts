import { PageQueryParam, PageResult } from '../base';
import { api } from '@/api/api';

/**
 * 模型目录异步树类型声明
 */
export interface BimModelItem {
  id?: number;
  leaf?: boolean;
  name?: string;
  parent?: boolean;
  type?: string;
  entity?: T0;
}

export type BimModelPageResult = BimModelItem[]

export interface BimCategory extends api.BimCategory {
  id?: number;
}

/**
 * 模型目录列表类型声明
 */
export interface bimCategoryItem {
  code: string,
  id: number,
  leaf: true,
  name: string,
  parentId: number,
  projectId: number,
  recordUpdateDate: number,
  treeId: string,
  treeLevel: number,
  isVisible?: boolean
}

export type bimCategoryPageResult = Array<bimCategoryItem>

/**
 * 模型目录、BIM模型文件列表查询声明（通用、查询所有）
 */
export interface bimProjectQueryParam extends PageQueryParam {
  params: {
    projectId?: number | null;
  }
}

/**
 * BIM模型文件列表查询声明
 */
export interface bimQueryParam extends PageQueryParam {
  params: {
    name?: string | null;
    bimCategoryId?: number | null;
    projectId?: number;
  }
}

/**
 * 模型文件列表类型声明
 */
export interface BimInfoItem {
  bimCategoryId?: number,
  code?: string,
  docId?: number,
  majorType?: string,
  name?: string,
  phaseType?: string,
  projectId?: number,
  recordCreateDate?: string,
  recordUpdateDate?: string,
  sceneId?: number,
  sceneVersion: number,
  state?: number,
  proj4Code?:string,
  compensatingLevelSurface?:number,
}

export type BimInfoPageResult = Array<BimInfoItem>

/**
 * BIM模型附件列表查询声明
 */
 export interface bimAttachQueryParam extends PageQueryParam {
  params: {
    name?: string | null;
    bimInfoId?: number | null;
    sceneStatus?: string |null
  }
}

/**
 * BIM模型附件列表类型声明
 */
export interface BimAttachItem {
  id: number;
  name: string;
  contentType: string;
  fileName: string;
  attachId: number;
  bimInfoId: number;
  length: number;
  recordUpdateDate: number;
  sceneStatus: string;
  sceneVersion: number;
  sceneId: number;
  uploadUser: string;
  uploadDate: string;
  remark: string;
  consoleContent:string;
  percent:number;
  convertParameter:string;
}

export type BimAttachPageResult = Array<BimAttachItem>

/**
 * 上传附件类型声明
 */
export interface uploadForm {
  bimInfoId: number | null | undefined;
  projectId: number | null | undefined;
  remark: string;
}

/**
 * location
 */
export interface Location {
  longitude?: number,
  latitude?: number,
  height?: number,
  xDeg?: number,
  yDeg?: number,
  zDeg?: number
}

/**
 * bimModelMove
 */
export interface modelMoveForm {
  groupId?: number;
  projectId?: number;
  modelCount?: number;
  name?: string;
  label?: string;
  location: Location;
  matrix?: number[];
  proj4Code?: string;
  bimProjectId?: number;
  platformName?: string;
  platformUrl?: string;
  userName?: string;
  password?: string;
  bimrunUrl?: Record<string,string>;
  compensatingLevelSurface?: number;
  id?:number;
}

/**
 * bimScene
 */
export interface BimScene {
  groupId: number,
  projectId: number,
  matrix: number[],
  id: number,
  proj4Code?: string,
  sceneMat?: any,
  versionNum?:number,
}

export interface BimSceneQueryParam {
  groupId: number,
  projectId: number,
  sceneIds: number[]
}

export interface Proj4 {
  longitude?: number,
  latitude?: number,
  deltaX?: number
}

/**
 * BIM模型转换参数声明（通用、查询所有）
 */
export interface ConvertRecord extends api.ConvertRecord {
   id?: number ;
}