import { PageQueryParam, PageResult } from '../base';

/**
 * 日志查询参数类型声明
 */
export interface LogQueryParam extends PageQueryParam {
  params: {
    name?: string;
    startTime?: string;
    endTime?: string;
    startEndDate?: Array<any> | null;
  }
}

/**
 * 日志列表项声明
 */
export interface LogItem {
  id: number;
  code: string;
  client: string;
  ip: string;
  logDate: number;
  name: string;
  path: string;
  platform: string;
  recordCreateDate: number;
  recordUpdateDate: number;
  remark: string;
  userId: number
}

/**
 * 日志分页项类型声明
 */
export type LogPageResult = PageResult<LogItem[]>;