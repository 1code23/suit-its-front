import { PageQueryParam, PageResult } from '../base';

/**
 * gis查询参数类型声明
 */
export interface GisListQueryParam extends PageQueryParam {
  params: {
    name?: string;
    gisType?: string;
    startTime?: string;
    endTime?: string;
    projectId?: number;
    startEndDate?: Array<any> | null;
  }
}

export interface GisItem {
    /** 通用字段：编码 */
    code?: string;

    /** GIS资源类型【GIS资源类型：各种线、影像类的】 */
    gisType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 资源地址【gis资源发布地址】 */
    url?: string;

    /** 资源类型： "WMS地图服务","WMTS地图服务"*/
    layer?: string;
    id?: number;
    isVisible?: boolean;

    /** 资源类型： "WMS地图服务","WMTS地图服务","TMS地图服务",天地图影像服务(img_w)","天地图影像服务(cia_w)" */
    bindingBox?: string;

    /** 资源类型： "天地图影像服务(img_w)","天地图影像服务(cia_w)" */
    assetToken?: string;

    /** GIS扩展参数【GIS扩展参数，json格式字符串】 */
    gisConfig?: string;

    /** 地图类型 */
    coordinateSys?: string;
  }
/**
 * gis分页项类型声明
 */
export type GisPageResult = PageResult<GisItem[]>;

/**
 * 树节点类型声明
 */
export interface CheckResourceItem {
  id: number;
  isVisible: boolean;
}