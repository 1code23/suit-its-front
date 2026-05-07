import { PageQueryParam, PageResult } from '../base';
import { api } from '@/api/api';

/**
 * 项目文档目录类型声明
 */
export interface ProjectDocCategory extends api.DocCategory {
  isEdit?: boolean;
}

/**
 * 项目设备表单类型声明
 */
export interface ProjectDocInfo extends api.DocInfo {
  isEdit?: boolean;
}