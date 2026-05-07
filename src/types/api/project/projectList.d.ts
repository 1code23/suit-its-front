import { PageQueryParam, PageResult } from '../base';
import {api} from '@/api/api'

export interface Project extends api.Project {
  id?: number;
  parent?: boolean;
}

/**
 * 项目查询参数类型声明
 */
export interface ProjectQueryParam extends PageQueryParam {
  params: {
    name?: string;
    orgId?: number
  }
}

/**
 * 项目列表类型声明
 */
export interface ProjectItem {
  id: number;
  code: string;
  address: string;
  cityId: number;
  countyId: number;
  createDate: number;
  createUserId: number;
  detailAddress: string;
  latitude: number;
  longitude: number;
  leaf: boolean;
  location: api.Location;
  name: string;
  org: string;
  orgId: number;
  provinceId: number;
  recordCreateDate: number;
  recordUpdateDate: number;
  remark: string;
  streetId: number;
  treeId: string;
  treeLevel: number
}

/**
 * 项目分页项类型声明
 */
export type ProjectPageResult = Array<ProjectItem>;

/**
 * 项目表单类型声明
 */
export interface ProjectFormData {
  id: number | undefined;
  name: string;
  orgId?: number;
  remark?: string;
  location?: api.Location
}

/**
 * 项目结构表单类型声明
 */
export interface ProjectStructureFormData {
  id?: number | string;
  parentId?: number | string;
  parentName: string;
  name: string;
  projectId: number | string;
}

/**
 * 项目结构列表类型声明
 */
export interface structure {
  id?: number | undefined;
  name?: string;
  type?: string;
  leaf?: boolean;
  children?: string[];
  entity?: Entity;
}

export type structureResult = Array<structure>;

export interface Entity {
  code?: string;
  id?: number;
  leaf: boolean;
  name: string;
  projectId: number;
  recordCreateDate: number;
  recordUpdateDate: number;
  treeId: string;
  treeLevel: number;
}

export interface Platform {
  projectId?: number;
  bimProjectId?: number;
  name?: string;
  code?: string;
  userName: string;
  password: string;
  bimrunUrl: Record<string,string>;
  platformName: string;
  platformUrl: string;
}

export interface UnBindProjectQuery {
  platformUrl: string;
  userName: string;
  password: string;
}

export interface Pro4ListQuery {
  platformUrl?: string;
  userName?: string;
  password?: string;
  projectId?: number;
}

export interface TreeCondition extends api.TreeCondition{
  parent: boolean;
  facility?: boolean;
}