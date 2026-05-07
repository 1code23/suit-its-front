import { RouteRecordRaw, RouteLocationNormalized } from 'vue-router';
import { Privileges, Role } from '@/types/api/system/user';
import { BimModelItem } from '@/types/api/bim/bimModel';
import { api } from '@/api/api';
/**
 * 用户状态类型声明
 */
export interface AppState {
  device: string;
  sidebar: {
    opened: boolean;
    withoutAnimation: boolean;
  };
  sidebarStatus: number;
  language: string;
  size: string;
  projectStatus: boolean;
  projectId?: number;
  groupId?: number;
  dictMap: Map;
  fileUrl: string;
  sysParamsMap: Map; //系统参数
  isAccessOuterNet: boolean;
  bimServerUrl: string; // BIM模型服务地址
  definitionMap: Record<string, api.AssetDefinition>;
  definition: api.AssetDefinition;
  rootSysCategoryMap: Map;
  tunnelStructureIds: number[];
}

/**
 * 权限类型声明
 */
export interface PermissionState {
  routes: RouteRecordRaw[];
  addRoutes: RouteRecordRaw[];
}

/**
 * 设置状态类型声明
 */
export interface SettingState {
  theme: string;
  tagsView: boolean;
  fixedHeader: boolean;
  showSettings: boolean;
  sidebarLogo: boolean;
  appMainHeight: number;
}

/**
 * 标签状态类型声明
 */
export interface TagView extends Partial<RouteLocationNormalized> {
  title?: string;
}

export interface TagsViewState {
  visitedViews: TagView[];
  cachedViews: string[];
}

/**
 * 用户状态类型声明
 */
export interface UserState {
  token: string;
  user: User;
  roles: Role[];
  perms: Perm[];
  privileges: Privileges[];
  projectPrivileges: Array<api.SysPrivilege>;
  projectButtonPrivileges: Array<api.SysPrivilege>;
  buttonPrivileges: Array<api.SysPrivilege>;
  isThirdPartyRedirect: boolean;
}

/**
 * bim模型树节点类型声明
 */
export interface BimState {
  currCategoryNode: BimModelItem;
  bimInfo: api.BimInfo | null;
  infoVisible: boolean;
  stateInfoVisible: boolean;
  moveVisible: boolean;
  viewer: any;
  sceneList: any;
  allSceneList: any;
  currentSelectModelId: any;
  currentSceneList: any;
  eyeOpenedSceneList: any;
  isLoad: boolean;
  creatingMr: boolean;
  viewPointList: any;
  currentArMarkerInfoId?: number;
}

/**
 * 镂空 mapExcavateInfo类型声明
 */
export interface MapExcavateInfo {
  isClockWise?: boolean; // 是否是顺时针
  isConcave?: boolean; // 是否是凹多边形
  clippingPoints: Array<number>; // 用于剖切的点
  clickPoints: Array<number>; // 鼠标点击的点
}

/**
 * 当前选中的构件
 */
export interface Model {
  familyTypeId: number;
  familyId: number;
  sceneId: number;
  show: boolean;
  key: string;
}

/**
 * 当前隐藏的构件
 */
export interface HiddenOrSelectModel {
  model: Record<number, Model>;
  familyType: Record<number, Model>;
}

/**
 * cesium类型声明
 */
export interface CesiumState {
  cesiumViewer: any;
  suitCim: any;
  isLoading: boolean;
  mapExcavateInfo: MapExcavateInfo;
  isModelLoadingComplete: boolean;
  clippingPlaneCollections: any;
  removeClickEvent: any;
  isExcavate: boolean;
  currentSelectModelMap: HiddenOrSelectModel;
  currentHiddenModelMap: HiddenOrSelectModel;
  isView: boolean;
  isShowModels: boolean;
  isOther: boolean;
  isFamilyType: boolean;
  isModelTrans: boolean;
  isUpdateTreeCheckedKeys: boolean;
  isChangeCamera: boolean;
}

/**
 * 图层数据结构
 * */
interface Layer {
  name: string;
  code: string;
  isPage: boolean; // 是否有页面展示
  depth: number;
  checked?: boolean;
  children?: Layer[];
}

interface LayerPage extends Layer {
  active: boolean;
  position: string; // 值为‘left或right’,表示在左侧面板或右侧面板，可扩展
}

/**
 * 可视化操控屛类型声明
 */
export interface VisualScreenState {
  dynamicLayersLimit: number;
  layers: Layer[];
  leftLayers: LayerPage[];
  rightLayers: LayerPage[];
  leftActiveLayer: string;
  rightActiveLayer: string;
  stageLeftLayers: LayerPage[];
  stageRightLayers: LayerPage[];
  layerInteractionData: object;
}
