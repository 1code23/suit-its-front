import { PageQueryParam, PageResult } from '../base';

/**
 * 项目设备查询参数类型声明
 */
export interface ProjectDeviceQueryParam extends PageQueryParam {
  params: {
    projectId?: number;
    deviceTypeId?: number;
    structureId?: number;
    deviceParentTypeId?: number;
    name?: string;
    code?: string;
    findDeviceCategoryCode?:string;
  }
}

/**
 * 项目设备列表类型声明
 */
export interface ProjectDeviceItem {
  code: string,
  deviceParentType: string,
  deviceParentTypeCode: string,
  deviceParentTypeId: number,
  deviceType: string,
  deviceTypeId: number,
  ex1: string,
  id: number,
  name: string,
  project: string,
  projectId: number
  psn: string,
  recordCreateDate: number,
  recordUpdateDate: number,
  viewpoint?: string,
}

/**
 * 项目设备分页项类型声明
 */
export type ProjectDevicePageResult = Array<ProjectDeviceItem>;

/**
 * 项目设备表单类型声明
 */
export interface ProjectDeviceFormData {
  id: number | undefined;
  name: string;
  structureId?: number;
  deviceParentTypeId: number;
  deviceTypeId: number;
  modelSize?: string;
  num?: string;
  unit?: string;
  installPosition?: string;
  mileage?: string;
  installCompany?: string;
  installDate?: string;
  useDate?: string;
  monitor?: boolean;
  protocolCode?: string;
  gatewayCode?: string
}
