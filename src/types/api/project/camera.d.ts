import { PageQueryParam, PageResult } from '../base';

/**
 * 摄像机设备查询参数类型声明
 */
export interface CameraOuterQueryParam extends PageQueryParam {
  params: {
    name?: string;
    // cameraInnerConfigId?: number;
    deviceId: number;
    cameraPlatform?: string;
    streamType?: string
  }
}

/**
 * 摄像机设备列表类型声明
 */
export interface CameraOuterItem {
  id: number;
  code: string;
  name: string;
  arCamera: boolean;
  cameraInnerConfigId?: number;
  cameraPlatform?: string;
  deviceId: number;
  outerParam?: string;
  streamParam?: string;
  streamType?: string;
  recordCreateDate: string;
  recordUpdateDate: string
}

export type CameraOuterPageResult = Array<CameraOuterItem>

/**
 * 摄像机设备外参表单类型声明
 */
export interface CameraOuterFormData {
  id?: number | undefined;
  name?: string;
  code?: string;
  arCamera?: boolean;
  cameraInnerConfigId?: number;
  cameraPlatform?: string;
  deviceId?: number;
  outerParam?: string;
  streamParam?: string;
  streamType?: string;
}

/**
 * 摄像机设备查询参数类型声明
 */
export interface CameraInnerQueryParam extends PageQueryParam {
  params: {
    name?: string;
    productId?: number;
    resolutionRatio?: string
  }
}

/**
 * 摄像机产品内参列表类型声明
 */
export interface CameraInnerItem {
  id: number;
  code: string;
  name: string;
  innerParam: string;
  productId: number;
  resolutionRatio: string;
  recordCreateDate: string;
  recordUpdateDate: string
}

export type CameraInnerPageResult = Array<CameraInnerItem>;

/**
 * 摄像机产品内参表单类型声明
 */
export interface CameraInnerFormData {
  id?: number;
  name?: string;
  code?: string;
  productId?: number;
  innerParam?: string;
  resolutionRatio?: string;
}

export interface InternalParams{
  width: number;
  height: number;
  cameraMatrix: array;
  distMatrix: array
}

export interface OuterParams{
  initialPos?: array;
  initialRot?: array;
  adjustPos?: array;
  adjustRot?: array;
  fov?: number;
  zoomPix?: number
}