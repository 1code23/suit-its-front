/**
 * 字典列表项声明
 */
export interface Dict {
  id: number;
  code: string;
  name: string;
  parentId: number;
  treeId: string;
  treeLevel: number;
}

/**
 * 字典分页项类型声明
 */
export type DictPageResult = Array<Dict[]>;

/**
 * 字典表单类型声明
 */
export interface DictFormData {
  id?: number | undefined;
  parentId?: number | undefined;
  name?: string;
  code?: string;
}

