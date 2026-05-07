
// 行政区列表项声明
export interface AreaItem {
  id: number;
  name: string;
  code: string;
  zipCode?: string;
  type: string;
  leaf: boolean;
  level: number;
  treeId?: string;
  parentId?: number;
}

export type AreaPageResult = Array<AreaItem>;

// 地址表单类型声明
export interface AreaFormData {
  provinceId?: number;
  cityId?: number;
  countyId?: number;
  streetId?: number;
  detailAddress?: string;
  address?: string;
  longitude?: string;
  latitude?: string;
}