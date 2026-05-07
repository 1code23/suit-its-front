import { PageResult } from '../base';

/**
 * 设备类型列表声明
 */
export interface DeviceTypeItem {
  id: number;
  code: string;
  leaf: boolean;
  name: string;
  monitorEquipment: string;
  recordCreateDate: number;
  recordUpdateDate: number;
  remark: string;
  treeId: string;
  treeLevel: number,
  parentId: number,
  parentCode: string,
  parentName: string,
  children?: Array[DeviceTypeItem]
}

/**
 * 设备类型分页项类型声明
 */
export type DeviceTypeResult = PageResult<DeviceTypeItem[]>;

/**
 * 设备类型表单类型声明
 */
export interface DeviceTypeFormData {
  id?: number | undefined;
  name?: string;
  code?: string;
  remark?: string;
  parentId?: number
}