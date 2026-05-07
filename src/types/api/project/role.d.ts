import { PageQueryParam, PageResult } from '../base';

/**
 * 项目角色查询参数类型声明
 */
export interface ProjectRoleQueryParam extends PageQueryParam {
  params: {
    projectId?: number | undefined;
    name?: string;
    code?: string
  }
}

/**
 * 项目角色分页列表项声明
 */
 export interface ProjectRoleItem {
  id: string;
  name: string;
  code: string;
  projectId: number;
  description: string;
  recordCreateDate: number;
  recordUpdateDate: number
}

/**
 * 项目角色分页项类型声明
 */
 export type ProjectRolePageResult = PageResult<ProjectRoleItem[]>;
 
/**
 * 项目角色表单类型声明
 */
export interface ProjectRoleFormData {
  id?: number | undefined;
  name: string;
  code: string;
  description?: string
}