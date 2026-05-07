import { PageQueryParam, PageResult } from '../base';

export interface TaskQueryParam extends PageQueryParam {
  params: {
    name: string | null,
    code: string | null
  },
  sortRule?: string
}

/**
 * 任务调度分页列表项声明
 */
export interface TaskItem {
  name: string;
  code: string;
  id: number;
  recordCreateDate: number;
  recordUpdateDate: number;
  bean: string;
  method: string;
  params: string;
  cron: string;
  remark: string;
  active: string
}

/**
 * 任务调度分页项类型声明
 */
export type TaskPageResult = PageResult<TaskItem[]>