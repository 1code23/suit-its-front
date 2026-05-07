import { PageQueryParam, PageResult } from '../base';

/**
 * 项目设备系统查询参数类型声明
 */
export interface DeviceSystemQueryParam {
  deviceId?: number;
  deviceTypeId?: number;
  name?: number;
  priority?: string;
  projectId: number;
}



export interface DeviceSystem {
  id?: number;
  name: string;
  code: string;
}