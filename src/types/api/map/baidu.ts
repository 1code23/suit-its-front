/*
 * @Description
 * @Autor lhg
 * @Date 2024/12/10 14:40
 * @LastEditors lhg
 * @LastEditTime 2024/12/10 14:40
 */
// 业务相关的内容
import {MapOperationTypeEnum} from "@/views/project/visualizedOperationScreen/components/layerEnum";

export interface Info {
  code: number;
  scene: number;
  urgencyLabel?: string;
}
export interface Pointer {
  lat: number;
  lng: number;
  color: string;
  info?: Info;
  iconSrc?: string;
  marker?: any;
  eventTypeList?: string[];
  handleEvent?: (pointer: Pointer, eventType: 'click' | 'mouseover' | 'mouseout'|[key:string]) => void;
}
export interface Circle {
  lat: number;
  lng: number;
  radius: number;
}

export interface InteractionOptions extends DialogInteractionOptions, GeometryInteractionOptions{
  operationType: MapOperationTypeEnum; // 操作类型
  data?: any
}
export interface DialogInteractionOptions {
  data?: Record<string, any>;
  source?: string; // 显示地图弹窗时需要展示的组件名称
  dialogWidth?: number; // 地图弹窗的宽度
  operationType:any
}
export interface GeometryInteractionOptions {
  key: string; // 地图操作需要的key
  data?: Array<Pointer>;
  isShowMapMode?:boolean;//是否显示地图模式
  handleEvent?: (...args: any[]) => void;
}
export interface HoverInteractionOptions {
  visible: boolean; // 地图操作需要的key
  info?: any;
  style?: any;
}
export interface DialogLocationOptions {
  lat: number; // 地图操作需要的key
  lng: number;
  width: number;
}

