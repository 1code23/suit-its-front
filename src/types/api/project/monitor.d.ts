import {api} from '@/api/api'
import { PageResult } from '../base';


/**
 * 监测时间段
 */
export interface MonitorTimePeriod {
  startTime?: string;
  startValue?: number | string;
  endTime?: string;
  endValue?: number | string;
}

/**
 * 设备、设备类型查询
 */
export interface DeviceQuery {
  deviceType?: number;
  device?: any;
  // device?: api.Device;
}

/**
 * 项目结构设备异步树查询参数
 */
export interface MonitorTreeQuery {
  id?: number;
  type?: string;
}

/**
 * 通道
 */
export interface Channel {
  id?: number;

  /** 报警标志 */
  alert?: boolean;

  /** 通用字段：编码 */
  code?: string;

  /** 设备ID */
  deviceId?: number;

  /** 默认指标展示（关键指标）【】 */
  keyIndex?: boolean;

  /** 上限值 */
  maxLimit?: number;

  /** 最大值 */
  maxValue?: number;

  /** 测点ID */
  measurePointId?: number;

  /** 下限值 */
  minLimit?: number;

  /** 最小值 */
  minValue?: number;

  /** 通用字段：名称 */
  name?: string;

  /** 周期 */
  period?: string;

  /** 协议编码 */
  protocolCode?: string;

  /** 系统字段，记录创建的时间 */
  recordCreateDate?: string;

  /** 系统字段，记录修改的时间 */
  recordUpdateDate?: string;

  /** 备注 */
  remark?: string;

  /** 基准值 */
  standard?: number;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state?: number;

  /** 通道类型 */
  type?: string;

  /** 单位 */
  unit?: string;
}

/**
 * 查询通道一段时间数据的查询类型
 */
export interface ChannelDataParam {
  id: number; // *通道ID
  beginTime: string;
  endTime: string;
  method?: string; // 统计方法，如平均值【统计时为必填】
  period?: string; // 统计周期，如10分钟【统计时为必须】
  full?: boolean; // 周期段值为空时是否时间占位，默认为false
}

/**
 * 通道的监测数据
 */
export interface ChannelMonitorData {
  time: number | string;
  value: number | string;
}