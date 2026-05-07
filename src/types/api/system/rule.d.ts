import { api } from '@/api/api';
import { PageQueryParam, PageResult } from '../base';

/**
 * 角色查询参数类型声明
 */
export interface RuleChainQueryParam extends PageQueryParam {
  params: {
    name?: string;
    projectId?: number;
  }
}

export interface RuleChain extends api.RuleChain {
    id?: number;
}

/**
 * 脚本规则查询参数类型声明
 */
export interface RuleScriptQueryParam extends PageQueryParam {
  params: {
    ruleScriptId?: number;
    type?: string;
    language?:string;
  }
}

/**
 * 脚本规则分页列表项声明
 */
export interface RuleScriptItem {
  id: string;
  appName: string;
  code: string;
  enabled: boolean;
  language:string;
  name:string;
  script:string;
  type:string;
  recordCreateDate: number;
  recordUpdateDate: number
}

/**
 * 脚本规则分页项类型声明
 */
export type RuleScriptPageResult = PageResult<RuleScriptItem[]>;
