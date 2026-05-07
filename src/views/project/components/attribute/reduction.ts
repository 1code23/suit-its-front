// 减面状态
enum ReductionStatus {
  '未减面' = 0,
  '已减面' = 1,
  '减面失败' = -1,
  '减面中' = 2,
}
/**
 * reductionInfo中英文对应中文
 *   {
 *  * "geometryId":3848017,
 * "refCount":1,
 * "reductionStatus":0
 * * "faceCount":120,
 *  * "vertexCount":99,
 * "oglSize":3928,"
 * "reduceFaceCount":38,
 *  * "reduceVertexCount":50,
 * "reduceOglSize":1868,

 * "extents":{"z":0.344488264751575,"y":0.0984344531310057,"x":2.02719116210938},
 * "modelId":3871955,
 * center":{"z":-6.5513624747382E-8,"y":1.42663561177869E-5,"x":0.0},
 
 * "oglPath":"/resource/2926878/geometry/ogl/53cd8e8b-ef93-4bc1-827a-9f973e2bc5e9.ogl",
 * "reduceOglPath":"/resource/2926878/geometry/ogl/53cd8e8b-ef93-4bc1-827a-9f973e2bc5e9_1.ogl",
}
减面状态：0减面进行中，1已完成，-1减面失败
 */

const enum ReductionInfoName {
  geometryId = 'GeometryId',
  refCount = '被引用次数',
  reductionStatus = '状态',
  faceCount = '面数',
  vertexCount = '顶点数',
  oglSize = 'Ogl大小',
  reduceFaceCount = '面数',
  reduceVertexCount = '顶点数',
  reduceOglSize = 'Ogl大小',
}
export class UnreducedInfo {
  GeometryId?: number;
  被引用次数?: number;
  状态?: string;
  面数?:  number;
  顶点数?: number;
  Ogl大小?: number;
  constructor(arg?:{
    geometryId:number,
    refCount:number,
    reductionStatus?: number,
    faceCount: number,
    vertexCount: number,
    oglSize: number,
    reduceFaceCount?: number,
    reduceVertexCount?: number,
    reduceOglSize?: number,
    modelId?: number,
    oglPath?:string,
    reduceOglPath?:string,
    extents?:any
    center?:any
  }){
    if (!arg) { return; }
    this.GeometryId = arg.geometryId;
    this.被引用次数 = arg.refCount;
    this.状态 = (typeof(arg.reductionStatus) === "undefined") ? '未减面' : ReductionStatus[arg.reductionStatus]
    this.面数 = arg.faceCount;
    this.顶点数 = arg.vertexCount;
    this.Ogl大小 = arg.oglSize;
  }
}
export class ReducedInfo {
  面数?:  string;
  顶点数?: string;
  Ogl大小?: string;
  constructor(arg?:{
    geometryId:number,
    refCount:number,
    reductionStatus?: number,
    faceCount: number,
    vertexCount: number,
    oglSize: number,
    reduceFaceCount?: number,
    reduceVertexCount?: number,
    reduceOglSize?: number,
    modelId?: number,
    oglPath?:string,
    reduceOglPath?:string,
    extents?:any
    center?:any
  }){
    if (!arg) { return; }
    this.面数 = arg.reduceFaceCount ? `${arg.reduceFaceCount}(${Number((sliceToN(1 - arg.reduceFaceCount/arg.faceCount) * 100).toString().slice(0, 2))}%)` : '0%';
    this.顶点数 = arg.reduceVertexCount ? `${arg.reduceVertexCount}(${Number((sliceToN(1 - arg.reduceVertexCount/arg.vertexCount) * 100).toString().slice(0, 2))}%)` : '0%';
    this.Ogl大小 = arg.reduceOglSize ? `${arg.reduceOglSize}(${Number((sliceToN(1 - arg.reduceOglSize/arg.oglSize) * 100).toString().slice(0, 2))}%)` : '0%';
  }
}
const sliceToN = function (n: number, fixn = 2) {
  const nstring = n.toString()
  if (nstring.includes('.')) {
    const arr = nstring.split('.')
    const nz = arr[0]
    const nf = arr[1].slice(0, fixn)
    const res = Number([nz, nf].join('.'))
    return res
  } else { 
    return n
  }
}
export class ReducedPresentsInfo {
  基本信息?: UnreducedInfo
  减面?:ReducedInfo
  constructor(arg?:{
    geometryId:number,
    refCount:number,
    reductionStatus?: number,
    faceCount: number,
    vertexCount: number,
    oglSize: number,
    reduceFaceCount?: number,
    reduceVertexCount?: number,
    reduceOglSize?: number,
    modelId?: number,
    oglPath?:string,
    reduceOglPath?:string,
    extents?:any
    center?:any
  }){
    if (!arg) { return; }
    this.基本信息 = new UnreducedInfo(arg)
    this.减面 = new ReducedInfo(arg)
  }
}
export class ReductionInfo{
  presentsInfo?: ReducedPresentsInfo;
  oglPath?: string;
  reduceOglPath?: string;
  extents: any;
  center: any;
  reductionStatus?: number;
  constructor(arg?:{
    geometryId:number,
    refCount:number,
    reductionStatus?: number,
    faceCount: number,
    vertexCount: number,
    oglSize: number,
    reduceFaceCount?: number,
    reduceVertexCount?: number,
    reduceOglSize?: number,
    modelId?: number,
    oglPath?:string,
    reduceOglPath?:string,
    extents?:any
    center?:any
  }){
    if (!arg) { return; }
    this.presentsInfo = new ReducedPresentsInfo(arg)
    this.oglPath = arg.oglPath;
    this.reduceOglPath = arg.reduceOglPath
    this.extents = arg.extents
    this.center = arg.center
    this.reductionStatus = arg.reductionStatus
  }
}