import { api } from "@/api/api";

/**
 * 权限列表项声明
 */
export interface Auth {
  id: number;
  code: string;
  name: string;
  parentId: number;
  treeId: string;
  treeLevel: number;
  definition?: string,
  description?: string,
  display: boolean,
  icon?: string,
  type: string,
  leaf: boolean,
  scope?: string,
  route?: string;
  numberChildren?: number;
  totalChildren?: number;
}

/**
 * 字典分页项类型声明
 */
export type AuthPageResult = Array<Auth>;

/**
 * 字典表单类型声明
 */
export interface AuthFormData {
  id?: number | undefined;
  parentId?: number | undefined;
  name: string;
  code: string;
  treeId: string;
  treeLevel: number;
  definition?: string,
  description?: string,
  display: boolean,
  icon?: string,
  type: string,
  leaf: boolean,
  scope?: string,
  route?: string
}

export interface SysPrivilege extends api.SysPrivilege {
  id?: number;
}

