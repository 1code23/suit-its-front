import {api} from '@/api/api'
import { PageQueryParam, PageResult } from '../base';
/**
 * 组织列表项声明
 */
export interface Org {
  id: number;
  code: string;
  leaf: boolean;
  name: string;
  location: api.Location,
  recordCreateDate: number,
  recordUpdateDate: number,
  treeId: string,
  treeLevel: number,
  type: string,
  parentId: number;
  address: string;
  cityId: number;
  countyId: number;
  detailAddress: string;
  latitude: number;
  longitude: number;
  provinceId: number;
  streetId: number;
  numberChildren: number;
  totalChildren: number;
}

/**
 * 组织分页项类型声明
 */
export type OrgPageResult = Array<Org>;

/**
 * 组织表单类型声明
 */
export interface OrgFormData {
  id?: number | undefined;
  name?: string;
  code?: string;
  type?: string;
  parentId?: number
}


/**
 * 用户组织职责查询参数
 */
export interface OrgDutyQueryParam extends PageQueryParam {
  params: {
    name?: string;
    sysUserId?: number;
    duty?: string;
    sysOrgId?: number;
  }
}