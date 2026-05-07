import {api} from '@/api/api';

export interface ProcessType extends api.ProcessType {
  id?: number;
  realId?: number;
}

export interface ProcessTemplate extends api.ProcessTemplate {
  id?: number;
  templateId?: number;
  typeName?: string;
}