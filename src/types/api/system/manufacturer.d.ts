import { PageQueryParam, PageResult } from '../base';
import {api} from '@/api/api';

/**
 * 供应商查询参数类型声明
 */
export interface ManufacturerQueryParam extends PageQueryParam {
  params: {
    name: string;
    code: string;
  },
  sortRule?: string
}

/**
 * 供应商分页列表项声明
 */
export interface ManufacturerItem {
  id?: number;
  name?: string;
  code?: string;
  phone?: string;
  contact?: string;
  address?: string;
  location?: api.Location;
  recordCreateDate?: number;
  recordUpdateDate?: number;
}

/**
 * 供应商分页项类型声明
 */
export type ManufacturerPageResult = PageResult<ManufacturerItem[]>;

/**
 * 产品型号查询参数类型声明
 */
export interface ModelQueryParam extends PageQueryParam {
  params: {
    name: string;
    manufacturerId: number | null;
  }
}

/**
 * 产品型号分页列表项声明
 */
export interface ProductItem {
  code?: string;
  deviceParentTypeId?: number;
  deviceParentTypeName?: string;
  deviceType?: string;
  deviceTypeId?: number;
  deviceTypeName?: string;
  id?: number;
  manufacturer?: string;
  manufacturerId?: number;
  modelSize?: string;
  name?: string;
  price?: number;
  recordCreateDate?: number;
  recordUpdateDate?: number;
  unit?: string;
  warrantyPeriod?: string;
}

/**
 * 产品型号分页项类型声明
 */
export type ProductPageResult = Array<ProductItem>;