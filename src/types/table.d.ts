export interface TreeItem {
  id: number;
  children: Array<TreeItem>;
  [__: string]: any;
}

export interface TreeTableRef {
  search: (key: string | undefined) => void;
}