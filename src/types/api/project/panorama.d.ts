import { PageQueryParam, PageResult } from '../base';
import { api } from '@/api/api';

/**
 * 用户查询参数类型声明
 */
export interface PanoramaQueryParam extends PageQueryParam {
  params: {
    name?: string;
    projectId?: number;
  },
  sortRule?: string
}

export interface PanoramaViewpoint {
  hlookat: number;
  vlookat: number;
  fov: number;
  stagewidth: number;
}

export interface TagPosition {
  ath: number;
  atv: number;
}

export interface PanoramaTag extends api.PanoramaTag{
  id?: number;
}