import { PageQueryParam, PageResult } from '../base';

/**
 * 地形镂空列表类型声明
 */
export interface MapExcavateItem {
  id?: number;
  bimViewId?: number;
  projectId?: number;
  name: string;
  camera?: string;
  excavateInfo?: string;
  code?: string;
  pic?: string;
  shared: boolean;
  recordCreateDate?: string;
  recordUpdateDate?: string;
  isLink?: boolean;
  bimViewName?: string;
  show?: boolean;
  isVisible?: boolean;
}

export type MapExcavatePageResult = Array<MapExcavateItem>

/**
 * 地形镂空列表查询声明
 */
export interface mapExcavateQueryParam extends PageQueryParam {
  params: {
    bimViewId?: number;
    projectId?: number;
    shared?: boolean;
    name?: string;
  }
}

/**
 * 获取视图可共享地形镂空列表查询声明
 */
export interface MapExcavateSharedQueryParam {
  projectId?: number;
  bimViewId?: number;
}

/**
 * 使用-弃用共享地形镂空查询声明
 */
export interface shareMapExcavateQueryParam {
  mapExcavateId?: number;
  id?: number;
  share?: boolean;
}

/**
 * 地形镂空表单类型声明
 */
export interface mapExcavateForm {
  id?: number;
  bimViewId?: number;
  projectId?: number;
  name?: string;
  camera?: string;
  excavateInfo?: string;
  code?: string;
  pic?: string;
  shared?: boolean;
  recordCreateDate?: string;
  recordUpdateDate?: string;
  show?: boolean;
  isVisible?: boolean;
}