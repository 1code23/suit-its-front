/**
 * mr的list列表
 */
export interface BimMr {
  /** 地理海拔高度【】 */
  altitude?: number;

  /** 相机视角【】 */
  cameraPosition?: string;

  /** 通用字段：编码 */
  code?: string;

  /** 下载次数【】 */
  downloadCount?: number;

  /** 启用数字资产码【】 */
  enableAsset?: boolean;

  /** 记录ID */
  id?: number;

  /** 地理坐标纬度【】 */
  latitude?: number;

  /** 地理坐标经度【】 */
  longitude?: number;

  /** 模型编码【】 */
  modelCode?: string;

  /** 模型id【】 */
  modelId?: number;

  /** 通用字段：名称 */
  name?: string;

  /** 缩略图【】 */
  pic?: string;

  /** 位置信息【】 */
  poseInfo?: string;

  /** 项目id【】 */
  projectId?: number;

  /** 系统字段，记录创建的时间 */
  recordCreateDate?: string;

  /** 系统字段，记录修改的时间 */
  recordUpdateDate?: string;

  /** 绕x轴旋转的旋转角度【】 */
  rx?: number;

  /** 绕y轴旋转的旋转角度【】 */
  ry?: number;

  /** 绕z轴旋转的旋转角度【】 */
  rz?: number;

  /** 扫描次数【】 */
  scanCount?: number;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state?: number;

  /** 用户id【】 */
  userId?: number;

  /** 用户名 */
  userName?: string;

  /** 用户头像 */
  photo?: string;

  /** uuid【】 */
  uuid?: string;

  /** 3D世界坐标的x分量【】 */
  x?: number;

  /** 3D世界坐标的y分量【】 */
  y?: number;

  /** 3D世界坐标的z分量【】 */
  z?: number;
  /**是否展开详情 */
  extend?: boolean;
}
export interface SelectOptions {
  label: string,
  value: string
}