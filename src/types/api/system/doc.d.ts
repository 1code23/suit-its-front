export interface fileItem {
  id: number;
  url: string;
  name: string;
  uid?: number;
}

export type FilePageResult = Array<fileItem>;