/**
 * 场景树节点类型声明
 */
export interface sceneTreeNode {
  id: number;
  type: string;
  state: any;
  label?: string;
  isVisible: boolean;
  bizId: number | string;
  sceneId: number;
  children?: Array<sceneTreeNode>;
}

/**
 * 场景树节点中state类型声明
 */
export interface State {
  isVisible: boolean;
  num?: number;
}

/**
 * 结构树和模型树公共的场景节点类型声明
 */
export interface sceneItem {
  sceneId: number;
  isVisible: boolean;
}