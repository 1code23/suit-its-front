/**
 * 测点查询类型声明
 */
export interface MeasureQueryParam {
  name: string;
  type: string;
  id: number
}

/**
 * 测点类型声明
 */
export interface Measure {
  id: number;
  code: string;
  alert: boolean;
  deviceTypeId: number;
  name: string;
  period: string;
  recordCreateDate: number;
  recordUpdateDate: number;
  type: string;
  unit: string
}

/**
 * 测点分页项类型声明
 */
export type MeasurePageResult = Array<Measure[]>;

/**
 * 测点表单类型声明
 */
export interface MeasureFormData {
  id?: number | undefined;
  name: string;
  code: string;
  type?: string;
  unit: string;  
}

/**
 * 配置设备状态类型声明
 */
export interface configForm {
  id?: number;
  measurePointId: number;
  name: string;
  value: number;
  warnColor: string;
}