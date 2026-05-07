/**
 * 组件类型声明
 */

/**
 * 弹窗属性类型声明
 */
export interface Dialog {
  title: string;
  visible: boolean;
  ico?: string;
  type?: string;
}

/**
 * 通用组件选择项类型声明
 */
export interface Option {
  value: string;
  label: string;
  children?: Option[];
}

/**
 * 时间对象类型声明
 */
export interface timeFormatObject {
  [y: string] : number;
  [m: string] : number;
  [d: string] : number;
  [h: string] : number;
  [i: string] : number;
  [s: string] : number;
  [a: string] : number;
}

/**
 * 分页点击页码事件传值类型声明
 */
export interface paginationObject {
  page: number;
  limit: number;
}

export interface Tree {
  id: number;
  parentId?: number | undefined;
  treeId?: string;
  treeLevel?: number;
  leaf: boolean;
}

export interface Privilege extends Tree {
  id: number;
  code: string;
  name: string;
  scope: 'system' | 'project';
  type: 'menu' | 'operation';
  definition?: string;
  description?: string;
}

export interface RouteMeta {
  title: string;
  icon: string;
  hidden: boolean;
  keepAlive?: boolean;
  privileges: string[];
  status: boolean;
}
export interface RouteObject {
  id?: string;
  parentId?:string;
  path: string;
  name?: string;
  component: Object;
  meta: RouteMeta;
  redirect?: string;
}


export interface WatermarkSettings {
  watermark_txt: string;
  watermark_x: number; // 水印起始位置x轴坐标
  watermark_y: number, // 水印起始位置Y轴坐标
  watermark_rows: number; // 水印行数
  watermark_cols: number; // 水印列数
  watermark_x_space: number; // 水印x轴间隔 100
  watermark_y_space: number; // 水印y轴间隔 50
  watermark_color: stirng; // 水印字体颜色
  watermark_alpha: number; // 水印透明度
  watermark_fontsize: string; // 水印字体大小
  watermark_font: string; // 水印字体
  watermark_width: number; // 水印宽度
  watermark_height: number; // 水印长度
  watermark_angle: number; // 水印倾斜度数
  offsetHeight: number; // 默认偏移高度
}

export interface Translate {
  x: number;
  y: number;
  z: number;
}
