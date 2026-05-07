import { api } from "@/api/api";

export interface TableExt extends api.TableExt {
  id?: number;
  code: string;
}

export interface TableRecordExt extends api.TableRecordExt {
  id?: number;
  isEdit?: boolean;
}