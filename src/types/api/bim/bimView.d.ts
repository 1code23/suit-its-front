import { PageQueryParam, PageResult } from '../base';

/**
 * BIM模型文件列表查询声明
 */
export interface bimViewQueryParam extends PageQueryParam {
  params: {
    name?: string | null;
    projectId?: number | null;
  },
  sortRule?: string
}

/**
 * 模型目录异步树类型声明
 */
export interface BimViewItem {
  id: number;
  name?: string;
  camera?: string;
  code?: string;
  createDate?: string;
  createUserId?: number;
  description?: string;
  extraInfo?: string;
  pic?: string;
  projectId?: number;
  recordCreateDate?: string;
  recordUpdateDate?: string;
  state?: number;
  type?: string;
  viewInfo?: string;
}

export type BimViewPageResult = PageResult<BimViewItem[]>

// 视图表单类型声明
export interface BimViewFormData {
  id?: number | undefined;
  name?: string;
  camera?: string;
  description?: string;
  extraInfo?: string;
  pic?: string;
  projectId?: number;
  type?: string;
  viewInfo?: string;
}

/**
 * 视口表单类型声明
 */
export interface BimViewPointFormData {
  id?: number | undefined;
  camera?: string;
  code?: string;
  description?: string;
  keyView?: boolean;
  name?: string;
  pic?: string;
  projectId?: number;
  bimViewId?: number;
  shared?: boolean;
}

export interface viewLinkQueryParam {
  extParam?: object;
  linkType?: string;
  remark?: string;
  sourceId: number | null | undefined;
  sourceType: string;
  projectId: number | null | undefined;
}

/**
 * 视图列表查询声明
 */
export interface BimViewPointQueryParam extends PageQueryParam {
  params: {
    name?: string | null;
    projectId?: number | null;
    bimViewId?: number;
  }
}

/**
 * 获取视图可共享视口列表查询声明
 */
export interface BimViewPointSharedQueryParam {
  projectId?: number;
  bimViewId?: number;
}

/**
 * 使用-弃用共享视口查询声明
 */
export interface shareViewPointQueryParam {
  bimViewpointId?: number,
  id?: number,
  share?: boolean
}

/**
 * 视点列表类型声明
 */
export interface BimViewPointItem {
  id: number;
  name: string;
  camera: string;
  pic?: string;
  bimViewId: number;
  projectId: number;
  shared: boolean;
  recordCreateDate?: string;
  recordUpdateDate?: string;
  isLink?: boolean;
  bimViewName?: string;
}

export type BimViewPointPageResult = Array<BimViewPointItem>

/**
 * 视图信息 viewInfo
 */
export interface ViewInfo {
  visible: boolean;
  familyTypeList: Array<Item>,
  familyList: Array<Item>,
  modelList: Array<Item>
}

/**
 * 族、族类型、model对应的item
 */
export interface Item {
  id: number; 
  visible: boolean;
}

/**
 * 加载视图的view类型
 */
export interface View {
  viewInfo?: Record<number, ViewInfo>;
  cameraPose?: any;
  projectId?: number; // bimrun项目id
  id?: number;
}