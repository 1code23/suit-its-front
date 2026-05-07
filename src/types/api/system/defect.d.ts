import { PageQueryParam, PageResult } from '../base';
import { api } from "@/api/api";

/**
 * 缺陷查询参数类型声明
 */
export interface DiseaseTypeQueryParam extends PageQueryParam {
  params: {
    deviceCategoryId?: number;
  }
}

export interface OpDiseaseType extends api.OpDiseaseType {
  currLevel?: number;
}