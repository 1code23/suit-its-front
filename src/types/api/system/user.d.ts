import { PageQueryParam, PageResult } from '../base';


/**
 * 权限类型声明
 */
export interface Privileges {
  code: string;
  definition: string;
  description: string;
  id: number;
  leaf: boolean;
  name: string;
  scope: string;
  treeId: string;
  treeLevel: number;
  type: string
}
/**
 * 登录用户信息声明
 */
export interface User {
  createDate: number
  enabled: string;
  equipmentCode: string;
  id: number;
  mobile: string;
  name: string;
  nickname: string;
  photo: string;
  recordUpdateDate: number;
  updateDate: number;
  username: string
}


/**
 * 角色类型声明
 */
export interface Role {
  code: string;
  description: string;
  id: number;
  name: string;
  orgId: number
}

export interface Perm {
  id: number;
}

/**
 * 登录用户类型声明
 */
export interface UserInfo {
  user: User;
  roles: Role[];
  privileges: Privileges[];
}

/**
 * 用户查询参数类型声明
 */
export interface UserQueryParam extends PageQueryParam {
  params: {
    name: string;
    mobile: string
  }
}

/**
 * 用户分页列表项声明
 */
export interface UserItem {
  code: string;
  createDate: number;
  duty: string;
  enabled: boolean
  equipmentCode: string;
  id: number;
  idCard: string;
  mobile: string;
  name: string;
  orgId: number;
  orgName: string;
  password: string;
  photo: string;
  sex: string;
  sortNo: number;
  sourceId: string;
  title: string;
  titleLevel: string;
  type: string;
  updateDate: number;
  username: string;
  recordCreateDate: number;
  recordUpdateDate: number
}

/**
 * 用户分页项类型声明
 */
export type UserPageResult = PageResult<UserItem[]>;

/**
 * 用户表单类型声明
 */
export interface UserFormData {
  id: number | undefined;
  deptId: number;
  username: string;
  nickname: string;
  password: string;
  mobile: string;
  email: string;
  gender: number;
  status: number;
  remark: string;
  roleIds: number[];
}

/**
 * 用户导入表单类型声明
 */
export interface UserImportFormData {
  deptId: number;
  roleIds: number[];
}
