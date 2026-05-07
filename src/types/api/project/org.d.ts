import {api} from '@/api/api'
import { PageResult } from '../base';

/**
 * 组织detail查询参数类型声明
 */
export interface ProjectOrgParam {
  projectId: number;
  projectOrgId: number;
}

/**
 * 组织detail列表项声明
 */
export interface ProjectOrg {
  // id: number;
  // name: string;
  // nickName: string;
  // orgId: number;
  // projectId: number;
  // recordCreateDate: number;
  // recordUpdateDate: number;
  // type: string;
  // users: api.ProjectUserRolesDto[]
  code?: string;
  enterDate?: string;
  exitDate?: string;
  id?: number;
  name?: string;
  nickName?: string;
  orgId: number | string;
  projectId?: number;
  recordCreateDate?: string;
  recordUpdateDate?: string;
  roleIds?: Array<Array<any>>;
  signature?: string;
  state?: number;
  type?: string;
  users?: Array<api.ProjectUser>;
}

/**
 * 
 */
export type ProjectOrgResult = ProjectOrg;

/**
 * 项目组织添加人员
 */
export interface ProjectUserFormData {
  userIds: number[];
  duty: string;
  roleIds: number[];
  remark?: string;
  names: string[];
  roleNames: string[];
  signature: string;
  userId?: number
}

export interface ProjectUserFormDatas {
  userId: number;
  duty: string;
  remark?: string;
  name: string;
  roleIds: number[];
  roleNames: string[];
  signature?: string
}

