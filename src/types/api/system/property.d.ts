import { PageQueryParam, PageResult } from '../base';

/**
 * 系统参数配置查询参数类型声明
 */
export interface PropertyQueryParam extends PageQueryParam {
  params: {
    name: string | null;
    code: string | null;
  }
}

/**
 * 系统参数配置分页列表项声明
 */
export interface PropertyItem {
  id?: number;
  code?: string;
  name?: string;
  description?: string;
  value?: string;
  recordCreateDate: number;
  recordUpdateDate: number
}

/**
 * 系统参数配置分页项类型声明
 */
export type PropertyPageResult = PageResult<PropertyItem[]>;