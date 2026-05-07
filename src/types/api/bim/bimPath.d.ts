import { PageQueryParam, PageResult } from '../base';

/**
 * 漫游路径列表类型声明
 */
export interface bimPath {
  id: number;
  bimViewId: number;
  projectId: number;
  name: string;
  code?: string;
  path: string;
  shared: boolean;
  createUser: string;
  createUserId: number;
  recordCreateDate: string;
  recordUpdateDate: string;
  playIconVisible?: boolean;
  stopIconVisible?: boolean;
  pathVisible?: boolean;
  currIndex?: number;
  pathList: Array<any>;
  isLink?: boolean;
  bimViewName?: string;
  isVisible?: boolean;
  activeName: string;
}

export type bimPathPageResult = Array<bimPath>

/**
 * 漫游路径列表查询声明
 */
export interface bimPathQueryParam extends PageQueryParam {
  params: {
    createUserId?: number;
    bimViewId?: number;
    projectId?: number;
    shared?: boolean;
  }
}

/**
 * 获取视图可共享漫游列表查询声明
 */
export interface BimPathSharedQueryParam {
  projectId?: number;
  bimViewId?: number;
}

/**
 * 使用-弃用共享漫游查询声明
 */
export interface shareBimPathQueryParam {
  bimPathId?: number,
  id?: number,
  share?: boolean
}

/**
 * 漫游路径表单类型声明
 */
export interface bimPathForm {
  id?: number;
  name?: string;
  createUser?: string;
  createUserId?: number;
  path?: string; 
  bimViewId?: number;
  projectId?: number;
  shared: boolean;
}