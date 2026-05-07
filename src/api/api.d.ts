type ObjectMap<Key extends string | number | symbol = any, Value = any> = {
  [key in Key]: Value;
};

import { RequestConfig } from '@/utils/fetch';
type Required<T> = { [P in keyof T]-?: T[P] };
type Pick<T, K extends keyof T> = { [P in K]: T[P] };

declare namespace api {
  export class AKJTJGJLXXX {
    /** 告警类型 */
    alertType?: string;

    /** 告警类型Code */
    alertTypeCode?: string;

    /** 数量 */
    count?: number;

    /** 所占百分比 */
    proportion?: number;
  }

  export class AddQueueDto {
    /** 业务id */
    businessId?: number;

    /** 单类设备策略列表id */
    controlStrategyIdList?: Array<number>;

    /** 发布人id【】 */
    createUserId?: number;

    /** 发布人名称【】 */
    createUserName?: string;

    /** 是否有设备添加入队列 */
    deviceAdded?: boolean;

    /** 空间方向（上行/下行） */
    direction?: string;

    /** 重复设备列表 */
    duplicateDeviceList?: Array<api.DuplicateDeviceDto>;

    /** 结束里称号 */
    endMileage?: string;

    /** 所占车道字典列表 */
    laneCodeList?: Array<string>;

    /** 里称号 */
    mileage?: string;

    /** 里称号id */
    mileageId?: number;

    /** projectId */
    projectId?: number;

    /** 来源类型 */
    sourceType?: string;
  }

  export class AdjustTheTime {
    /** 控制通道id */
    channelId?: number;

    /** 控制时间表达式 */
    cron?: string;

    /** 操控描述信息 */
    description?: string;

    /** 配置id */
    id?: number;

    /** 控制时间点 */
    time?: string;

    /** 数据值 */
    value?: string;
  }

  export class AdvEntity {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;
  }

  export class AlertPointConfig {
    /** 报警颜色【报警颜色】 */
    alertColor?: string;

    /** 报警等级【等级数值越大，等级越高】 */
    alertLevel?: number;

    /** 报警遥信值【用于遥信量故障报警】 */
    alertStatus?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 上限值【上限，为空表示大于下限值】 */
    maxLimit?: number;

    /** 遥测参数ID【遥测参数ID，遥测参数并报警为true时配置】 */
    measurePointId?: number;

    /** 下限值【下限值：为空表示小于小于上限值】 */
    minLimit?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class AlgorithmDto {
    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    description?: string;

    /** 工作流定义编号【】 */
    dolphinProcessCode?: string;

    /** 工作流定义id【】 */
    dolphinProcessId?: number;

    /** 调度项目编号【与project_id一对一】 */
    dolphinProjectCode?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 用途【】 */
    purpose?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 工作流定义状态 */
    releaseState?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 算法类型【来自数据字典】 */
    type?: string;
  }

  export class AlgorithmProcess {
    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    description?: string;

    /** 工作流定义编号【】 */
    dolphinProcessCode?: string;

    /** 工作流定义id【】 */
    dolphinProcessId?: number;

    /** 调度项目编号【与project_id一对一】 */
    dolphinProjectCode?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 用途【】 */
    purpose?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 算法类型【来自数据字典】 */
    type?: string;
  }

  export class AppKeyDto {
    /** appKey */
    appKey?: string;
  }

  export class ArrayChannelDataDto {
    /** 报警标志【报警标志】 */
    alert?: boolean;

    /** 控制通道关联的监测通道ID【控制通道关联的监测通道ID】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 信号量数据对照配置 */
    configList?: Array<api.MeasurePointConfig>;

    /** 监测数据列表 */
    datas?: Array<api.MonitorDataDto>;

    /** 设备ID【设备ID】 */
    deviceId?: number;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 上限值【上限值】 */
    maxLimit?: number;

    /** 最大值【最大值】 */
    maxValue?: number;

    /** 测点ID【测点ID】 */
    measurePointId?: number;

    /** 下限值【下限值】 */
    minLimit?: number;

    /** 最小值【最小值】 */
    minValue?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 周期【周期】 */
    period?: string;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 基准值【基准值】 */
    standard?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 通道类型【通道类型：遥测、遥信、遥控】 */
    type?: string;

    /** 单位【单位】 */
    unit?: string;

    /** 是否故障报警【】 */
    useFault?: boolean;
  }

  export class AssetBindDto {
    /** 资源ID */
    assetId: number;

    /** 资源类型 */
    assetType: string;

    /** 关联类型 */
    linkType?: string;

    /** 需关联的主实体列表 */
    sourceList: Array<api.SourceDto>;
  }

  export class AssetDefinition {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class AssetLink {
    /** 通用字段：编码 */
    code?: string;

    /** 创建时间 */
    createDate?: string;

    /** 连接类型 */
    linkType?: string;

    /** 主资源CODE */
    masterCode?: string;

    /** 主资源ID */
    masterId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 引用备注 */
    remark?: string;

    /** 从资源CODE */
    slaveCode?: string;

    /** 从资源ID */
    slaveId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class AssetLinkSaveDto {
    /** 资源实例关联类型扩展字段ID(TableRecordExt) */
    id?: number;

    /** 关联的资源ID列表 */
    linkSlaveIds?: Array<number>;
  }

  export class AuditLog {
    /** 客户端 */
    client?: string;

    /** 编码：用户账号 */
    code?: string;

    /** 主键ID */
    id?: number;

    /** ip */
    ip?: string;

    /** 日志记录时间 */
    logDate?: string;

    /** 消息 */
    message?: string;

    /** 名称：用户姓名 */
    name?: string;

    /** 参数 */
    param?: string;

    /** 路径，页面等 */
    path?: string;

    /** 平台 */
    platform?: string;

    /** 记录创建时间 */
    recordCreateDate?: string;

    /** 记录修改时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 记录状态 */
    state?: number;

    /** 操作状态 */
    success?: boolean;

    /** 用户ID */
    userId?: number;
  }

  export class AuditLogQueryDto {
    /** 客户端 */
    client?: string;

    /** 查询结束时间 */
    endTime?: string;

    /** 姓名 */
    name?: string;

    /** 接口路径或页面路由 */
    path?: string;

    /** 日志备注 */
    remark?: string;

    /** 查询开始时间 */
    startTime?: string;
  }

  export class AuthAppResponseDto {
    /** appUrl */
    appUrl?: string;

    /** loginCode */
    loginCode?: string;

    /** loginWay */
    loginWay?: string;
  }

  export class AuthLoginUserRequestDto {
    /** loginCode */
    loginCode?: string;

    /** securityKey */
    securityKey?: string;
  }

  export class AuthLoginWayRequestDto {
    /** loginCode */
    loginCode?: string;

    /** loginWay */
    loginWay?: string;
  }

  export class AuthTokenResponseDto {
    /** code */
    code?: number;

    /** token */
    token?: string;
  }

  export class AuthUserBindRequestDto {
    /** loginCode */
    loginCode?: string;

    /** loginWay */
    loginWay?: string;

    /** password */
    password?: string;

    /** username */
    username?: string;
  }

  export class AuthUserResponseDto {
    /** code */
    code?: number;

    /** user */
    user?: api.SysUser;
  }

  export class BCSBGLGXDto {
    /** 设备关联关系 */
    deviceIds?: Array<number>;

    /** 设备关联关系 */
    deviceLinkIds?: Array<number>;
  }

  export class BXCLJGTJST {
    /** 报修图片id */
    docInfoId?: number;

    /** 报修故障原因id */
    opDiseaseCauseId?: number;

    /** 报修故障原因 */
    opDiseaseCauseName?: string;

    /** 报修处理方式id */
    opDiseaseHandleId?: number;

    /** 报修处理方式 */
    opDiseaseHandleName?: string;

    /** 报修故障id */
    opDiseaseId?: number;

    /** 报修工单id */
    opDiseaseOrderId?: number;

    /** 维修结果描述 */
    resultDetail?: string;

    /** sysUserId */
    sysUserId?: number;
  }

  export class BXGDFPCLRST {
    /** diseaseOrderId */
    diseaseOrderId?: number;

    /** nowUserId */
    nowUserId?: number;

    /** sysUserId */
    sysUserId?: number;
  }

  export class BatchControlMessageReqDto {
    /** 业务id【】 */
    businessId?: number;

    /** 业务类型【】 */
    businessType?: string;

    /** 控制通道ids */
    channelIds?: Array<number>;

    /** 任务ID */
    controlTaskId?: number;

    /** 操控描述信息 */
    description?: string;

    /** 设备ids */
    deviceIds?: Array<number>;

    /** 控制通道id */
    measurePointId?: number;

    /** 操作人名称 */
    opUser?: string;

    /** 操作人id */
    opUserId?: number;

    /** 项目id */
    projectId?: number;

    /** 数据值 */
    value?: string;
  }

  export class BatchControlMessageResDto {
    /** 控制记录列表 */
    channelControlLogList?: Array<api.ChannelControlLogDto>;

    /** 错误发送日志 */
    errorControlLogList?: Array<api.ChannelControlLogDto>;
  }

  export class BatchMigrationVo {
    /** 物料/设备id集合 */
    ids?: Array<number>;

    /** 标段空间id */
    projectId?: number;
  }

  export class BimLocationDto {
    /** 项目高程 */
    height?: number;

    /** 项目纬度 */
    latitude?: number;

    /** 项目经度 */
    longitude?: number;

    /** xdeg */
    xdeg?: number;

    /** ydeg */
    ydeg?: number;

    /** zdeg */
    zdeg?: number;
  }

  export class BindEntityDto {
    /** 资源ID */
    assetIds: Array<number>;

    /** 资源类型 */
    assetType: string;

    /** 关联类型 */
    linkType?: string;

    /** 需关联的主实体列表 */
    source: api.SourceDto;
  }

  export class BindOpMaintainTaskDeviceTypeDto {
    /** 设备类型id列表【】 */
    deviceTypeIds?: Array<number>;

    /** 养护项id列表【】 */
    opMaintainTaskIds?: Array<number>;
  }

  export class BindStructureReqDto {
    /** 预设结构图Ids */
    presetStructureIds?: Array<number>;

    /** 空间Id */
    structureId?: number;
  }

  export class CallListDetailsDto {
    /** 数量【】 */
    amount?: number;

    /** 到达状态（字典表）【】 */
    arrivalState?: string;

    /** 姓名 */
    name?: string;

    /** 类型 */
    parentTypeName?: string;

    /** 联系方式 */
    personPhone?: string;

    /** 单位 */
    plateNumber?: string;

    /** 抢险角色 */
    rescueRole?: string;

    /** 规格型号 */
    specificationModel?: string;

    /** 名称 */
    typeName?: string;

    /** 单位【】 */
    unit?: string;
  }

  export class CallListDetailsVo {
    /** 调用类型【】 */
    callType?: string;

    /** 事件id */
    eventId?: number;
  }

  export class CallMaterialStatisticsDto {
    /** 人员数 */
    numberOfPersonnel?: number;

    /** 工单数 */
    numberOfTickets?: number;

    /** 车辆数 */
    numberOfVehicles?: number;
  }

  export class CameraInnerConfig {
    /** 通用字段：编码 */
    code?: string;

    /** 内参参数【内参参数】 */
    innerParam?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 摄像头型号ID【摄像头型号ID】 */
    productId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 视频分辨率【使用字典[resolution_ratio]】 */
    resolutionRatio?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class CameraMultiParamInfoDto {
    /** 摄像头设备信息 */
    camera?: api.Device;

    /** 多分辨率视频配置列表 */
    paramInfoDtoList?: Array<api.ParamInfoDto>;
  }

  export class CameraOuterConfig {
    /** 是否ARCamera【是否ARCamera】 */
    arCamera?: boolean;

    /** 摄像头内参[分辨率]ID【摄像头外参[分辨率]ID】 */
    cameraInnerConfigId?: number;

    /** 视频平台【视频平台：如海康、萤石云、华为云等，使用字典camera_platform,与平台的provider_type对应】 */
    cameraPlatform?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 摄像头ID【摄像头ID】 */
    deviceId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 外参参数【ARCamera外参参数配置】 */
    outerParam?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 码流参数【对应码流类型获取该码流的参数配置】 */
    streamParam?: string;

    /** 码流类型【码流类型：使用字典stream_type:hls,rtsp,rtmp】 */
    streamType?: string;
  }

  export class CameraParamInfoDto {
    /** 关联摄像头设备信息 */
    camera?: api.Device;

    /** 摄像头视频信号地址 */
    cameraUrl?: string;

    /** 对应分辨率的内参信息 */
    innerConfig?: api.CameraInnerConfig;

    /** 摄像头对应的外参信息 */
    outerConfig?: api.CameraOuterConfig;
  }

  export class Channel {
    /** 报警标志【报警标志】 */
    alert?: boolean;

    /** 控制通道关联的监测通道ID【控制通道关联的监测通道ID】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 设备ID【设备ID】 */
    deviceId?: number;

    /** 记录ID */
    id?: number;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 上限值【上限值】 */
    maxLimit?: number;

    /** 最大值【最大值】 */
    maxValue?: number;

    /** 测点ID【测点ID】 */
    measurePointId?: number;

    /** 下限值【下限值】 */
    minLimit?: number;

    /** 最小值【最小值】 */
    minValue?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 周期【周期】 */
    period?: string;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 基准值【基准值】 */
    standard?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 通道类型【通道类型：遥测、遥信、遥控】 */
    type?: string;

    /** 单位【单位】 */
    unit?: string;

    /** 是否故障报警【】 */
    useFault?: boolean;
  }

  export class ChannelAlert {
    /** 警报判断【未处置/已处置（已消警）】 */
    alert?: boolean;

    /** 报警级别【一般报警为二级报警，严重报警为二级报警】 */
    alertLevel?: string;

    /** 报警级别（数字）【报警级别（数字）】 */
    alertLevelNo?: number;

    /** 警报状态【是否属实】 */
    alertStatus?: boolean;

    /** 报警类型【】 */
    alertType?: string;

    /** 设备通道ID【设备通道ID】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处理时间【处理时间】 */
    dealDate?: string;

    /** 处理状态【警报人工处理状态】 */
    dealStatus?: string;

    /** 处理人姓名【处理人姓名】 */
    dealUser?: string;

    /** 处理人ID【处理人ID】 */
    dealUserId?: number;

    /** 设备ID【】 */
    deviceId?: number;

    /** 结束时间【结束时间】 */
    endDate?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目ID【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 开始时间【设备通道ID】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施ID【】 */
    structureId?: number;
  }

  export class ChannelAlertConfig {
    /** 报警颜色【报警颜色】 */
    alertColor?: string;

    /** 报警等级【等级数值越大，等级越高】 */
    alertLevel?: number;

    /** 测点多级报警配置ID【测点多级报警配置ID】 */
    alertPointConfigId?: number;

    /** 报警遥信值【】 */
    alertStatus?: string;

    /** 遥测通道ID【遥测通道ID】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 上限值【上限，为空表示大于下限值】 */
    maxLimit?: number;

    /** 下限值【下限值：为空表示小于小于上限值】 */
    minLimit?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class ChannelAlertCopyToDeviceDto {
    /** 当前设备Id */
    currentDeviceId?: number;

    /** 目标设备Id集合 */
    targetDeviceIdList?: Array<number>;
  }

  export class ChannelAlertLevelDto {
    /** 五级报警 */
    alertLevelFive?: number;

    /** 四级报警 */
    alertLevelFour?: number;

    /** 一级报警 */
    alertLevelOne?: number;

    /** 七级报警 */
    alertLevelSeven?: number;

    /** 六级报警 */
    alertLevelSix?: number;

    /** 三级报警 */
    alertLevelThree?: number;

    /** 二级报警 */
    alertLevelTwo?: number;
  }

  export class ChannelAlertQueryDto {
    /** 是否已报警 */
    alert?: boolean;

    /** 报警级别 */
    alertLevel?: string;

    /** 报警级别（数字）【报警级别（数字）】 */
    alertLevelNo?: number;

    /** 报警状态 */
    alertStatus?: boolean;

    /** 报警类型【】 */
    alertType?: string;

    /** 报警次数 */
    channelAlertCount?: number;

    /** 指标ID */
    channelId?: number;

    /** 指标名称 */
    channelName?: string;

    /** 编码 */
    code?: string;

    /** 处理日期 */
    dealDate?: string;

    /** 处理状态 */
    dealStatus?: string;

    /** 处理人名称 */
    dealUser?: string;

    /** 处理人id */
    dealUserId?: number;

    /** 设备编号 */
    deviceCode?: string;

    /** 设备id */
    deviceId?: number;

    /** 设备名称 */
    deviceName?: string;

    /** 设备类型ID */
    deviceTypeId?: number;

    /** 设备类型名称 */
    deviceTypeName?: string;

    /** 结束日期 */
    endDate?: string;

    /** 主键ID */
    id?: number;

    /** 名称 */
    name?: string;

    /** 名称或编码 */
    nameOrCode?: string;

    /** 项目ID */
    projectId?: number;

    /** 项目id集合 */
    projectIds?: Array<number>;

    /** 项目名称 */
    projectName?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 开始日期 */
    startDate?: string;

    /** state */
    state?: number;

    /** 设施ID【】 */
    structureId?: number;

    /** 视口 */
    viewpoint?: string;
  }

  export class ChannelAlertReportDto {
    /** 验收备注【】 */
    acceptDetail?: string;

    /** 验收时间【】 */
    acceptTime?: string;

    /** 验收意见 */
    acceptView?: boolean;

    /** 验收人id【】 */
    accepterId?: number;

    /** 通道报警id */
    channelAlertId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处理完成时间【】 */
    dealTime?: string;

    /** 备注 */
    detail?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 归档日期【】 */
    finishDate?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或code【模糊查询用】 */
    nameOrCode?: string;

    /** 工单id【】 */
    opOrderId?: number;

    /** 班组id */
    opWorkingTeamId?: number;

    /** 处理人id */
    operatorId?: number;

    /** 事件工单备注【】 */
    orderDetail?: string;

    /** 工单名称 */
    orderName?: string;

    /** 期望处理完成时间 */
    planFinishDate?: string;

    /** 工单名称 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 创建人id */
    reporterId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型【】 */
    type?: string;

    /** 应急事件等级 */
    urgencyLevel?: number;
  }

  export class ChannelAlertStatisticsDto {
    /** 一级报警数量 */
    alertLevelOne?: number;

    /** 二级报警数量 */
    alertLevelTwo?: number;

    /** 已处理的一级报警数量 */
    dealStatusDoAndLevelOne?: number;

    /** 已处理的二级报警数量 */
    dealStatusDoAndLevelTwo?: number;

    /** 已处理的报警数量 */
    dealStatusDoed?: number;
  }

  export class ChannelAlertStatusDto {
    /** 已处置 */
    processedCount?: number;

    /** 未处置 */
    processingCount?: number;
  }

  export class ChannelAndChannelAlertConfigDto {
    /** 通道报警配置列表 */
    channelAlertConfigList?: Array<api.ChannelAlertConfig>;

    /** 测控通道Id */
    channelId?: number;
  }

  export class ChannelConfig {
    /** 通道ID */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 结束时间 */
    endDate?: string;

    /** 上限值 */
    maxLimit?: number;

    /** 最大值 */
    maxValue?: number;

    /** 下限值 */
    minLimit?: number;

    /** 最小值 */
    minValue?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 开始时间 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class ChannelControlLog {
    /** 控制通道ID【控制通道ID】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 控制值【下发的控制值】 */
    controlValue?: string;

    /** 发布模板id【】 */
    ctrlcmdTemplatePublishId?: number;

    /** 控制描述【操控的说明，业务使用】 */
    description?: string;

    /** 设备编码【】 */
    deviceCode?: string;

    /** 控制设备ID【操控设备ID】 */
    deviceId?: number;

    /** 控制设备【控制设备】 */
    deviceName?: string;

    /** 里程【】 */
    mileage?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 控制操作时间【控制操作时间】 */
    opDate?: string;

    /** 控制下发时间【控制执行时间】 */
    opDownDate?: string;

    /** 控制反馈信息【控制反馈信息】 */
    opMsg?: string;

    /** 执行状态【执行状态：未下发(un_down)、已下发(down)、执行成功(success)、执行失败(failure)】 */
    opStatus?: string;

    /** 控制反馈时间【控制反馈时间】 */
    opUpDate?: string;

    /** 操作用户【操作用户】 */
    opUser?: string;

    /** 操作用户ID【操作用户ID】 */
    opUserId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 是否是复位操作【】 */
    useRestate?: boolean;

    /** 控制值释义【状态控制类的解释：开/关，正转/反转等；】 */
    valueConfig?: string;
  }

  export class ChannelControlLogByTaskReqDto {
    /** 通道id */
    channelId?: number;

    /** 任务ID */
    controlTaskId?: number;

    /** 设备id */
    deviceId?: number;

    /** 设备父类型id */
    deviceParentTypeId?: number;

    /** 设备类型id */
    deviceTypeId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 记录Ids */
    ids?: Array<number>;

    /** 项目Id */
    projectId?: number;

    /** 开始时间 */
    startTime?: string;

    /** 空间ids */
    structureIds?: Array<number>;
  }

  export class ChannelControlLogDto {
    /** 控制通道ID【控制通道ID】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 控制类型 */
    controlType?: string;

    /** 控制值【下发的控制值】 */
    controlValue?: string;

    /** 发布模板id【】 */
    ctrlcmdTemplatePublishId?: number;

    /** 控制描述【操控的说明，业务使用】 */
    description?: string;

    /** 设备编码 */
    deviceCode?: string;

    /** 设备Id */
    deviceId?: number;

    /** 控制设备【控制设备】 */
    deviceName?: string;

    /** 设备类型编码【】 */
    deviceTypeCode?: string;

    /** 设备类型Id */
    deviceTypeId?: number;

    /** 设备类型Name */
    deviceTypeName?: string;

    /** 设备方向 */
    direction?: string;

    /** 控制配置Id */
    measurePointId?: number;

    /** 里程【】 */
    mileage?: string;

    /** 监测控制通道code */
    monitorChannelCode?: string;

    /** 监测控制通道Id */
    monitorChannelId?: number;

    /** 监测控制配置Id */
    monitorPointId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 控制操作时间【控制操作时间】 */
    opDate?: string;

    /** 控制下发时间【控制执行时间】 */
    opDownDate?: string;

    /** 控制反馈信息【控制反馈信息】 */
    opMsg?: string;

    /** 执行状态【执行状态：未下发(un_down)、已下发(down)、执行成功(success)、执行失败(failure)】 */
    opStatus?: string;

    /** 控制反馈时间【控制反馈时间】 */
    opUpDate?: string;

    /** 操作用户【操作用户】 */
    opUser?: string;

    /** 操作用户ID【操作用户ID】 */
    opUserId?: number;

    /** 监测控制设备psn */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位状态 */
    resetState?: boolean;

    /** 复位值 */
    resetValue?: string;

    /** 起始里程号 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 是否是复位操作【】 */
    useRestate?: boolean;

    /** 控制值释义【状态控制类的解释：开/关，正转/反转等；】 */
    valueConfig?: string;
  }

  export class ChannelControlLogReqDto {
    /** 通道id */
    channelId?: number;

    /** 设备id */
    deviceId?: number;

    /** 设备父类型id */
    deviceParentTypeId?: number;

    /** 设备类型id */
    deviceTypeId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 记录Ids */
    ids?: Array<number>;

    /** 项目Id */
    projectId?: number;

    /** 开始时间 */
    startTime?: string;

    /** 空间ids */
    structureIds?: Array<number>;
  }

  export class ChannelDataQueryDto {
    /** 查询开始时间，必填项 */
    beginTime?: string;

    /** 测点列表 */
    codeList?: Array<string>;

    /** 设备id */
    deviceId?: number;

    /** 查询结束时间，必填项 */
    endTime?: string;

    /** 统计时结果是否空值占位，默认空值抛弃 */
    full?: boolean;

    /** 统计方法，非必填【MEAN、MAX、MIN、FIRST、SUM、COUNT等】 */
    method?: string;

    /** 统计周期，配合统计方法【10M、1H等】 */
    period?: string;
  }

  export class ChannelIdDto {
    /** channelId */
    channelId?: number;
  }

  export class CheckedDto {
    /** checked */
    checked?: number;
  }

  export class Code {
    /** 编码 */
    code: string;
  }

  export class ControlMessageDto {
    /** 控制通道id */
    channelId?: number;

    /** 发布模板id【】 */
    ctrlcmdTemplatePublishId?: number;

    /** 操控描述信息 */
    description?: string;

    /** 数据值 */
    value?: string;
  }

  export class ControlPointConfig {
    /** 通用字段：编码 */
    code?: string;

    /** 最大值域【】 */
    maxValue?: number;

    /** 监测点配置id【关联监测点参数配置，与控制参数的关联监测参数关联】 */
    measurePointConfigId?: number;

    /** 测点id【】 */
    measurePointId?: number;

    /** 最小值域【】 */
    minValue?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位状态【】 */
    resetState?: boolean;

    /** 复位值【】 */
    resetValue?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态值【】 */
    statusValue?: string;

    /** 值域精度【】 */
    step?: number;
  }

  export class CopyTemplateDto {
    /** 通用字段：编码 */
    code?: string;

    /** 控制策略实施次数【】 */
    controlCount?: number;

    /** 预案描述【】 */
    description?: string;

    /** 是否启用【】 */
    enabled?: boolean;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 规则链code【】 */
    ruleChainCode?: string;

    /** 规则链id【】 */
    ruleChainId?: number;

    /** 源预案id */
    sourceId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 预案类型【事件/报警/预警】 */
    type?: string;

    /** 有效操作次数【】 */
    validCount?: number;

    /** 版本号【】 */
    version?: string;
  }

  export class CopyTemplateStrategyDto {
    /** 当前预案id */
    opTemplateId?: number;

    /** 源事件分类id */
    sourceEventCategoryId?: number;

    /** 当前/目标事件分类id */
    targetEventCategoryId?: number;
  }

  export class CountDiseaseOrderReqDto {
    /** 报警级别（数字）【】 */
    alertLevelNos?: Array<number>;

    /** 统计指标:number数量 */
    countIndexType?: string;

    /** 处置状态【】 */
    dealStatus?: Array<string>;

    /** 结束日期 */
    endDate?: string;

    /** 项目id */
    projectId?: number;

    /** 报警类型【不同报警来源下的报警类型】 */
    sourceType?: string;

    /** 开始日期 */
    startDate?: string;

    /** 根据空间单元上层空间类型统计 */
    structureType?: string;
  }

  export class CountEmergencyAreaDto {
    /** count */
    count?: number;

    /** 区域名称 */
    structureName?: string;
  }

  export class CountEmergencyReqDto {
    /** 统计指标:number数量 */
    countIndexType?: string;

    /** 结束时间 */
    endDate?: string;

    /** 事件类型 */
    eventCategoryIdList?: Array<number>;

    /** 事件等级 */
    levelCode?: string;

    /** 项目id */
    projectId?: number;

    /** 1:0 2:<1000m 3:1000m-5000m 4:>5000m */
    queryBlockingLevelNoList?: Array<string>;

    /** 1:0 2:1人 3:2-3人 4:>3人 */
    queryDeathLevelNoList?: Array<string>;

    /** 开始时间 */
    startDate?: string;

    /** 事件状态 */
    status?: string;

    /** 根据空间单元上层空间类型统计 */
    structureType?: string;
  }

  export class CountExpirationStatusDto {
    /** 设备类型父类型id */
    deviceParentTypeId?: number;

    /** 设备类型id */
    deviceTypeId?: number;

    /** 在保设备（个） */
    expirationDevice?: number;

    /** 过保设备（个） */
    expirationOverDevice?: number;

    /** 临保设备（个） */
    expirationSoonDevice?: number;

    /** 项目id */
    projectId?: number;
  }

  export class CountVehicleTrackingReq {
    /** 项目id */
    projectId?: number;
  }

  export class CountVehicleTrackingRes {
    /** 根据车辆类型统计数量 */
    vehicleTypeAlertCount?: Array<object>;

    /** 根据车辆类型统计数量 */
    vehicleTypeCount?: Array<object>;
  }

  export class DataPaging<T> {
    /** currPage */
    currPage?: number;

    /** exp */
    exp?: object;

    /** limit */
    limit?: number;

    /** list */
    list?: Array<T0>;

    /** offset */
    offset?: number;

    /** start */
    start?: number;

    /** total */
    total?: number;

    /** totalPage */
    totalPage?: number;
  }

  export class DataWayDorisDto {
    /** 返回数据是否为数组 */
    array?: boolean;

    /** 调用方式 */
    method?: string;

    /** 参数 */
    params?: ObjectMap<any, object>;

    /** 地址 */
    path?: string;
  }

  export class DatawayDto {
    /** 返回数据是否为数组 */
    array?: boolean;

    /** 调用方式 */
    method?: string;

    /** 参数 */
    params?: ObjectMap<any, object>;

    /** 地址 */
    path?: string;
  }

  export class Device {
    /** 基地ID【基地ID】 */
    baseId?: number;

    /** 基地名称【基地名称】 */
    baseName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期【】 */
    completeDate?: string;

    /** 组成编码【组成编码】 */
    componentCode?: string;

    /** 是否是施工期数据【是否是施工期数据】 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 设备分类id【关联sys_category根节点code:device_category】 */
    deviceCategoryId?: number;

    /** 设备分类名称【】 */
    deviceCategoryName?: string;

    /** 设备分类类型【设备、设施】 */
    deviceCategoryType?: string;

    /** 设备类型父节点名称【设备类型父节点名称】 */
    deviceParentType?: string;

    /** 设备类型父节点编码【设备类型父节点编码】 */
    deviceParentTypeCode?: string;

    /** 设备类型父节点ID【设备类型父节点ID】 */
    deviceParentTypeId?: number;

    /** 设备状态【设备状态】 */
    deviceState?: string;

    /** 机电系统id【】 */
    deviceSystemId?: number;

    /** 设备类型名称【设备类型名称】 */
    deviceType?: string;

    /** 设备类型code【设备类型code】 */
    deviceTypeCode?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 方位（仅指南线或北线）【】 */
    direction?: string;

    /** 文件ID【文件ID】 */
    docId?: number;

    /** 终点纬度【纬度】 */
    endLatitude?: number;

    /** 终点经度【经度】 */
    endLongitude?: number;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【】 */
    ex4?: string;

    /** 附加字段5【】 */
    ex5?: string;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 质保期【】 */
    expirationDate?: string;

    /** 在保状态【】 */
    expirationStatus?: string;

    /** 网关编码【网关编码】 */
    gatewayCode?: string;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 安装公司【安装公司】 */
    installCompany?: string;

    /** 安装日期【安装日期】 */
    installDate?: string;

    /** 安装位置【安装位置】 */
    installPosition?: string;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
    lifeHours?: number;

    /** 使用年限【】 */
    lifespan?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 运维商名称【运维商名称】 */
    maintenance?: string;

    /** 运维商ID【运维商ID】 */
    maintenanceId?: number;

    /** 厂商名称【厂商名称】 */
    manufacturer?: string;

    /** 厂商ID【厂商ID】 */
    manufacturerId?: number;

    /** 里程【里程】 */
    mileage?: string;

    /** 里程值（纯数字）【】 */
    mileageValue?: number;

    /** 模型文件编码【模型文件编码】 */
    modelFileCode?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型尺寸【模型尺寸】 */
    modelSize?: string;

    /** 监控【监控】 */
    monitor?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 号码【号码】 */
    num?: number;

    /** 所属单位id【】 */
    orgIds?: string;

    /** 产品型号名称【产品型号名称】 */
    product?: string;

    /** 产品型号ID【产品型号ID】 */
    productId?: number;

    /** 项目名称【项目名称】 */
    project?: string;

    /** 相关项目ID【相关项目ID】 */
    projectId?: number;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 协议序列号【协议序列号】 */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 运行状态【】 */
    runningStatus?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 设备来源【】 */
    source?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 项目结构ID【项目结构ID】 */
    structureId?: number;

    /** 结构名称【结构名称】 */
    structureName?: string;

    /** 单位【单位】 */
    unit?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 使用日期【使用日期】 */
    useDate?: string;

    /** 设备使用率【设备使用率（0~1）】 */
    useRate?: number;

    /** 使用状态【使用状态】 */
    useState?: string;

    /** 使用类型【使用类型】 */
    useType?: string;

    /** 视口【设备默认视口配置】 */
    viewpoint?: string;

    /** 工点ID【工点ID】 */
    workPointId?: number;
  }

  export class DeviceAndStructureDto {
    /** 基地ID【基地ID】 */
    baseId?: number;

    /** 基地名称【基地名称】 */
    baseName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期【】 */
    completeDate?: string;

    /** 组成编码【组成编码】 */
    componentCode?: string;

    /** 是否是施工期数据【是否是施工期数据】 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 设备分类id【关联sys_category根节点code:device_category】 */
    deviceCategoryId?: number;

    /** 设备分类名称【】 */
    deviceCategoryName?: string;

    /** 设备分类类型【设备、设施】 */
    deviceCategoryType?: string;

    /** 设备类型父节点名称【设备类型父节点名称】 */
    deviceParentType?: string;

    /** 设备类型父节点编码【设备类型父节点编码】 */
    deviceParentTypeCode?: string;

    /** 设备类型父节点ID【设备类型父节点ID】 */
    deviceParentTypeId?: number;

    /** 设备状态【设备状态】 */
    deviceState?: string;

    /** 机电系统id【】 */
    deviceSystemId?: number;

    /** 设备类型名称【设备类型名称】 */
    deviceType?: string;

    /** 设备类型code【设备类型code】 */
    deviceTypeCode?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 方位（仅指南线或北线）【】 */
    direction?: string;

    /** 文件ID【文件ID】 */
    docId?: number;

    /** 终点纬度【纬度】 */
    endLatitude?: number;

    /** 终点经度【经度】 */
    endLongitude?: number;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【】 */
    ex4?: string;

    /** 附加字段5【】 */
    ex5?: string;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 质保期【】 */
    expirationDate?: string;

    /** 在保状态【】 */
    expirationStatus?: string;

    /** 网关编码【网关编码】 */
    gatewayCode?: string;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 安装公司【安装公司】 */
    installCompany?: string;

    /** 安装日期【安装日期】 */
    installDate?: string;

    /** 安装位置【安装位置】 */
    installPosition?: string;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
    lifeHours?: number;

    /** 使用年限【】 */
    lifespan?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 运维商名称【运维商名称】 */
    maintenance?: string;

    /** 运维商ID【运维商ID】 */
    maintenanceId?: number;

    /** 厂商名称【厂商名称】 */
    manufacturer?: string;

    /** 厂商ID【厂商ID】 */
    manufacturerId?: number;

    /** 里程【里程】 */
    mileage?: string;

    /** 里程值（纯数字）【】 */
    mileageValue?: number;

    /** 模型文件编码【模型文件编码】 */
    modelFileCode?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型尺寸【模型尺寸】 */
    modelSize?: string;

    /** 监控【监控】 */
    monitor?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 号码【号码】 */
    num?: number;

    /** 所属单位id【】 */
    orgIds?: string;

    /** 产品型号名称【产品型号名称】 */
    product?: string;

    /** 产品型号ID【产品型号ID】 */
    productId?: number;

    /** 项目名称【项目名称】 */
    project?: string;

    /** 相关项目ID【相关项目ID】 */
    projectId?: number;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 协议序列号【协议序列号】 */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 运行状态【】 */
    runningStatus?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 设备来源【】 */
    source?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间编码 */
    structureCode?: string;

    /** 空间Id */
    structureId?: number;

    /** 空间层级 */
    structureLevel?: number;

    /** 空间名称 */
    structureName?: string;

    /** 父级空间id */
    structureParentId?: number;

    /** 单位【单位】 */
    unit?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 使用日期【使用日期】 */
    useDate?: string;

    /** 设备使用率【设备使用率（0~1）】 */
    useRate?: number;

    /** 使用状态【使用状态】 */
    useState?: string;

    /** 使用类型【使用类型】 */
    useType?: string;

    /** 视口【设备默认视口配置】 */
    viewpoint?: string;

    /** 工点ID【工点ID】 */
    workPointId?: number;
  }

  export class DeviceCategoryDto {
    /** 设备类别编码 */
    code?: string;

    /** 设备类别Id */
    id?: number;

    /** 设备类别名称 */
    name?: string;

    /** 设备父类别编码 */
    parentCode?: string;

    /** 设备父类别Id */
    parentId?: number;

    /** 设备父类别名称 */
    parentName?: string;

    /** 路段Id */
    structureId?: number;

    /** 路段Id集合 */
    structureIds?: Array<number>;
  }

  export class DeviceChannelDto {
    /** 通道Id */
    channelId?: number;

    /** 通道编码 */
    code?: string;

    /** 设备小类名称 */
    deviceCategoryName?: string;

    /** 设备小类编码 */
    deviceTypeCode?: string;

    /** ex7 */
    ex7?: string;

    /** ex8 */
    ex8?: string;

    /** 设备Id */
    id?: number;

    /** 测点Id */
    measurePointId?: number;

    /** 设备psn */
    psn?: number;

    /** 隧道Id */
    structureId?: number;
  }

  export class DeviceIdDto {
    /** deviceId */
    deviceId?: number;
  }

  export class DeviceListReqDto {
    /** 设备类型编码列表 */
    deviceCategoryCodes?: Array<string>;

    /** 设备名称 */
    deviceName?: string;

    /** 设备状态【】 */
    deviceState?: string;

    /** 结束里程号Id */
    endMileageId?: number;

    /** 项目id */
    projectId?: number;

    /** 开始里程号Id【开始里程】 */
    startMileageId?: number;

    /** 空间ID */
    structureIds?: Array<number>;
  }

  export class DeviceListResDto {
    /** 基地ID【基地ID】 */
    baseId?: number;

    /** 基地名称【基地名称】 */
    baseName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期【】 */
    completeDate?: string;

    /** 组成编码【组成编码】 */
    componentCode?: string;

    /** 是否是施工期数据【是否是施工期数据】 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 设备类型编码【】 */
    deviceCategoryCode?: string;

    /** 设备分类id【关联sys_category根节点code:device_category】 */
    deviceCategoryId?: number;

    /** 设备类型名称【】 */
    deviceCategoryName?: string;

    /** 设备分类类型【设备、设施】 */
    deviceCategoryType?: string;

    /** 设备类型父节点名称【设备类型父节点名称】 */
    deviceParentType?: string;

    /** 设备类型父节点编码【设备类型父节点编码】 */
    deviceParentTypeCode?: string;

    /** 设备类型父节点ID【设备类型父节点ID】 */
    deviceParentTypeId?: number;

    /** 设备状态【设备状态】 */
    deviceState?: string;

    /** 机电系统id【】 */
    deviceSystemId?: number;

    /** 设备类型名称【设备类型名称】 */
    deviceType?: string;

    /** 设备类型code【设备类型code】 */
    deviceTypeCode?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 方位（仅指南线或北线）【】 */
    direction?: string;

    /** 维修状态【】 */
    diseaseRepairStatus?: string;

    /** 文件ID【文件ID】 */
    docId?: number;

    /** 终点纬度【纬度】 */
    endLatitude?: number;

    /** 终点经度【经度】 */
    endLongitude?: number;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【】 */
    ex4?: string;

    /** 附加字段5【】 */
    ex5?: string;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 质保期【】 */
    expirationDate?: string;

    /** 在保状态【】 */
    expirationStatus?: string;

    /** 网关编码【网关编码】 */
    gatewayCode?: string;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 安装公司【安装公司】 */
    installCompany?: string;

    /** 安装日期【安装日期】 */
    installDate?: string;

    /** 安装位置【安装位置】 */
    installPosition?: string;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
    lifeHours?: number;

    /** 使用年限【】 */
    lifespan?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 运维商名称【运维商名称】 */
    maintenance?: string;

    /** 运维商ID【运维商ID】 */
    maintenanceId?: number;

    /** 厂商名称【厂商名称】 */
    manufacturer?: string;

    /** 厂商ID【厂商ID】 */
    manufacturerId?: number;

    /** 里程【里程】 */
    mileage?: string;

    /** 里程值（纯数字）【】 */
    mileageValue?: number;

    /** 模型文件编码【模型文件编码】 */
    modelFileCode?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型尺寸【模型尺寸】 */
    modelSize?: string;

    /** 监控【监控】 */
    monitor?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 号码【号码】 */
    num?: number;

    /** 维修工单ids【】 */
    opDiseaseOrderIds?: string;

    /** 所属单位id【】 */
    orgIds?: string;

    /** 产品型号名称【产品型号名称】 */
    product?: string;

    /** 产品型号ID【产品型号ID】 */
    productId?: number;

    /** 项目名称【项目名称】 */
    project?: string;

    /** 相关项目ID【相关项目ID】 */
    projectId?: number;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 协议序列号【协议序列号】 */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 运行状态【】 */
    runningStatus?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 设备来源【】 */
    source?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 项目结构ID【项目结构ID】 */
    structureId?: number;

    /** 结构名称【结构名称】 */
    structureName?: string;

    /** 单位【单位】 */
    unit?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 使用日期【使用日期】 */
    useDate?: string;

    /** 设备使用率【设备使用率（0~1）】 */
    useRate?: number;

    /** 使用状态【使用状态】 */
    useState?: string;

    /** 使用类型【使用类型】 */
    useType?: string;

    /** 视口【设备默认视口配置】 */
    viewpoint?: string;

    /** 工点ID【工点ID】 */
    workPointId?: number;
  }

  export class DeviceMeasureVo {
    /** 通道编码 */
    codes?: Array<string>;

    /** 设备psn */
    psn?: number;
  }

  export class DeviceQueryByNameDto {
    /** deviceName */
    deviceName?: string;

    /** deviceTypeId */
    deviceTypeId?: number;

    /** structureId */
    structureId?: number;
  }

  export class DeviceQueryDto {
    /** 基地ID【基地ID】 */
    baseId?: number;

    /** 基地名称【基地名称】 */
    baseName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期【】 */
    completeDate?: string;

    /** 组成编码【组成编码】 */
    componentCode?: string;

    /** 是否是施工期数据【是否是施工期数据】 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 设备分类id【关联sys_category根节点code:device_category】 */
    deviceCategoryId?: number;

    /** 设备分类id集合 */
    deviceCategoryIds?: Array<number>;

    /** 设备分类名称 */
    deviceCategoryName?: string;

    /** 设备分类类型【设备、设施】 */
    deviceCategoryType?: string;

    /** 设备类型父节点名称【设备类型父节点名称】 */
    deviceParentType?: string;

    /** 设备类型父节点编码【设备类型父节点编码】 */
    deviceParentTypeCode?: string;

    /** 设备类型父节点ID【设备类型父节点ID】 */
    deviceParentTypeId?: number;

    /** 父节点类型数组 */
    deviceParentTypeIds?: Array<number>;

    /** 设备大类名称 */
    deviceParentTypeName?: string;

    /** 设备状态【设备状态】 */
    deviceState?: string;

    /** 机电系统id【】 */
    deviceSystemId?: number;

    /** 设备类型名称【设备类型名称】 */
    deviceType?: string;

    /** 设备类型编码 */
    deviceTypeCode?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 设备类型名称 */
    deviceTypeName?: string;

    /** 方位（仅指南线或北线）【】 */
    direction?: string;

    /** 文件ID【文件ID】 */
    docId?: number;

    /** 终点纬度【纬度】 */
    endLatitude?: number;

    /** 终点经度【经度】 */
    endLongitude?: number;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【】 */
    ex4?: string;

    /** 附加字段5【】 */
    ex5?: string;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 质保期【】 */
    expirationDate?: string;

    /** 在保状态【】 */
    expirationStatus?: string;

    /** 根据code查找资产分类下的所有分类 */
    findDeviceCategoryCode?: string;

    /** 网关编码【网关编码】 */
    gatewayCode?: string;

    /** 记录ID */
    id?: number;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 安装公司【安装公司】 */
    installCompany?: string;

    /** 安装日期【安装日期】 */
    installDate?: string;

    /** 安装位置【安装位置】 */
    installPosition?: string;

    /** 是否有物联网标识 */
    isGatewayCode?: boolean;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
    lifeHours?: number;

    /** 使用年限【】 */
    lifespan?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 运维商名称【运维商名称】 */
    maintenance?: string;

    /** 运维商ID【运维商ID】 */
    maintenanceId?: number;

    /** 维护名称 */
    maintenanceName?: string;

    /** 厂商名称【厂商名称】 */
    manufacturer?: string;

    /** 厂商ID【厂商ID】 */
    manufacturerId?: number;

    /** 生产商名称 */
    manufacturerName?: string;

    /** 里程【里程】 */
    mileage?: string;

    /** 里程值（纯数字）【】 */
    mileageValue?: number;

    /** 模型文件编码【模型文件编码】 */
    modelFileCode?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型尺寸【模型尺寸】 */
    modelSize?: string;

    /** 监控【监控】 */
    monitor?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 设备名称或编码 */
    nameOrCode?: string;

    /** 号码【号码】 */
    num?: number;

    /** 所属单位id【】 */
    orgIds?: string;

    /** 产品型号名称【产品型号名称】 */
    product?: string;

    /** 产品型号ID【产品型号ID】 */
    productId?: number;

    /** 产品名称 */
    productName?: string;

    /** 项目名称【项目名称】 */
    project?: string;

    /** 相关项目ID【相关项目ID】 */
    projectId?: number;

    /** 使用时长 */
    projectIds?: Array<number>;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 协议序列号【协议序列号】 */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 运行状态【】 */
    runningStatus?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 设备来源【】 */
    source?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 项目结构ID【项目结构ID】 */
    structureId?: number;

    /** 设施id数组 */
    structureIds?: Array<number>;

    /** 管理单元名称 */
    structureName?: string;

    /** 设备类型编码集合 */
    typeCodes?: Array<string>;

    /** 单位【单位】 */
    unit?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 使用日期【使用日期】 */
    useDate?: string;

    /** 设备使用率【设备使用率（0~1）】 */
    useRate?: number;

    /** 使用状态【使用状态】 */
    useState?: string;

    /** 使用类型【使用类型】 */
    useType?: string;

    /** 使用时长 */
    usedDate?: number;

    /** 视口【设备默认视口配置】 */
    viewpoint?: string;

    /** 工点ID【工点ID】 */
    workPointId?: number;
  }

  export class DeviceSystem {
    /** 通用字段：编码 */
    code?: string;

    /** 设备id */
    deviceId?: number;

    /** 设备类型关联id */
    deviceTypeId?: number;

    /** 图片id */
    docId?: number;

    /** 记录ID */
    id?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 重要度 */
    priority?: string;

    /** 项目id */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 描述 */
    remark?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 单位 */
    unit?: string;
  }

  export class DeviceType {
    /** 通用字段：编码 */
    code?: string;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 文档ID【文档ID】 */
    docId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【】 */
    ex2?: string;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 监测设备【监测设备】 */
    monitorEquipment?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 父节点编码【父节点编码】 */
    parentCode?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 父节点名称【父节点名称】 */
    parentName?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;
  }

  export class DeviceTypeDevicesDto {
    /** deviceType */
    deviceType?: api.DeviceType;

    /** devices */
    devices?: Array<api.Device>;
  }

  export class DeviceTypeIdDto {
    /** deviceTypeId */
    deviceTypeId?: number;
  }

  export class DeviceTypeQueryDto {
    /** 通用字段：编码 */
    code?: string;

    /** 是否 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 设备类型父节点id */
    deviceParentTypeId?: number;

    /** 设备类型id数组 */
    deviceTypeIds?: Array<number>;

    /** 文档ID【文档ID】 */
    docId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【】 */
    ex2?: string;

    /** 设备质保状态 */
    expirationStatus?: string;

    /** 记录ID */
    id?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 类型 */
    listType?: string;

    /** 监测设备【监测设备】 */
    monitorEquipment?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 父亲类型 */
    parent?: string;

    /** 父节点编码【父节点编码】 */
    parentCode?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 父节点名称【父节点名称】 */
    parentName?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 儿子类型 */
    son?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;
  }

  export class DeviceTypeStructureTypeBindDto {
    /** 设备类型id列表 */
    deviceTypeIds?: Array<number>;

    /** id */
    idList?: Array<number>;

    /** 空间分类编码 */
    structureTypeCodes?: Array<string>;
  }

  export class DeviceWrapDto {
    /** 基地ID【基地ID】 */
    baseId?: number;

    /** 基地名称【基地名称】 */
    baseName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期【】 */
    completeDate?: string;

    /** 组成编码【组成编码】 */
    componentCode?: string;

    /** 是否是施工期数据【是否是施工期数据】 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 设备分类id【关联sys_category根节点code:device_category】 */
    deviceCategoryId?: number;

    /** 设备分类名称【】 */
    deviceCategoryName?: string;

    /** 设备分类类型【设备、设施】 */
    deviceCategoryType?: string;

    /** 设备类型父节点名称【设备类型父节点名称】 */
    deviceParentType?: string;

    /** 设备类型父节点编码【设备类型父节点编码】 */
    deviceParentTypeCode?: string;

    /** 设备类型父节点ID【设备类型父节点ID】 */
    deviceParentTypeId?: number;

    /** 设备状态【设备状态】 */
    deviceState?: string;

    /** 机电系统id【】 */
    deviceSystemId?: number;

    /** deviceType */
    deviceType?: string;

    /** 设备类型code【设备类型code】 */
    deviceTypeCode?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 方位（仅指南线或北线）【】 */
    direction?: string;

    /** 文件ID【文件ID】 */
    docId?: number;

    /** 终点纬度【纬度】 */
    endLatitude?: number;

    /** 终点经度【经度】 */
    endLongitude?: number;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【】 */
    ex4?: string;

    /** 附加字段5【】 */
    ex5?: string;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 质保期【】 */
    expirationDate?: string;

    /** 在保状态【】 */
    expirationStatus?: string;

    /** 网关编码【网关编码】 */
    gatewayCode?: string;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 安装公司【安装公司】 */
    installCompany?: string;

    /** 安装日期【安装日期】 */
    installDate?: string;

    /** 安装位置【安装位置】 */
    installPosition?: string;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
    lifeHours?: number;

    /** 使用年限【】 */
    lifespan?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 运维商名称【运维商名称】 */
    maintenance?: string;

    /** 运维商ID【运维商ID】 */
    maintenanceId?: number;

    /** 厂商名称【厂商名称】 */
    manufacturer?: string;

    /** 厂商ID【厂商ID】 */
    manufacturerId?: number;

    /** 里程【里程】 */
    mileage?: string;

    /** 里程值（纯数字）【】 */
    mileageValue?: number;

    /** 模型文件编码【模型文件编码】 */
    modelFileCode?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型尺寸【模型尺寸】 */
    modelSize?: string;

    /** 监控【监控】 */
    monitor?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 号码【号码】 */
    num?: number;

    /** 所属单位id【】 */
    orgIds?: string;

    /** 产品型号名称【产品型号名称】 */
    product?: string;

    /** 产品型号ID【产品型号ID】 */
    productId?: number;

    /** project */
    project?: string;

    /** 相关项目ID【相关项目ID】 */
    projectId?: number;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 协议序列号【协议序列号】 */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 运行状态【】 */
    runningStatus?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 设备来源【】 */
    source?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 项目结构ID【项目结构ID】 */
    structureId?: number;

    /** 结构名称【结构名称】 */
    structureName?: string;

    /** 单位【单位】 */
    unit?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 使用日期【使用日期】 */
    useDate?: string;

    /** 设备使用率【设备使用率（0~1）】 */
    useRate?: number;

    /** 使用状态【使用状态】 */
    useState?: string;

    /** 使用类型【使用类型】 */
    useType?: string;

    /** 视口【设备默认视口配置】 */
    viewpoint?: string;

    /** 工点ID【工点ID】 */
    workPointId?: number;
  }

  export class DiseaseCauseAnalysisDto {
    /** 查询设备类型ID */
    deviceTypeId?: number;

    /** 故障类型代码 */
    diseaseCauseTypeCode?: string;

    /** 故障原因类型数量 */
    diseaseCauseTypeCount?: number;

    /** 故障原因类型名称 */
    diseaseCauseTypeName?: string;
  }

  export class DiseaseCauseHandleBindDto {
    /** 故障处理方式id列表 */
    diseaseHandleridList?: Array<number>;

    /** 故障原因id */
    id?: number;
  }

  export class DiseaseCountStatusDto {
    /** 空间分解属性类型 */
    attribute?: string;

    /** 结束时间 */
    endTime?: string;

    /** 项目id */
    projectId?: number;

    /** 来源id */
    sourceId?: number;

    /** 来源类型 */
    sourceType?: string;

    /** 开始时间 */
    startTime?: string;

    /** 类型【】 */
    type?: string;
  }

  export class DiseaseDeviceDto {
    /** 设备id */
    deviceId?: number;

    /** 病害类型id */
    diseaseTypeId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 项目id */
    projectId?: number;

    /** 来源类型 */
    sourceType?: string;

    /** 开始时间 */
    startTime?: string;
  }

  export class DiseaseDto {
    /** 详细地址 */
    address?: string;

    /** 面积【单位：平方米】 */
    area?: number;

    /** 所属工区【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 审核意见【】 */
    auditOpinion?: string;

    /** 验收意见【】 */
    checkDetail?: string;

    /** 时钟方向 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 病害完成时间【】 */
    completeTime?: string;

    /** 组织id【】 */
    departmentId?: number;

    /** 描述【】 */
    detail?: string;

    /** 检测长度【单位：m】 */
    detectionLength?: string;

    /** 故障设备 */
    device?: api.Device;

    /** 设备编码 */
    deviceCode?: string;

    /** 设施设备id【】 */
    deviceId?: number;

    /** 设备名称 */
    deviceName?: string;

    /** 故障发现时间【】 */
    diseaseDiscoverDate?: string;

    /** 故障解决时间【】 */
    diseaseFinishTime?: string;

    /** 处置方式【】 */
    diseaseRepairWay?: string;

    /** 故障上报时间【】 */
    diseaseReportTime?: string;

    /** 故障状态【】 */
    diseaseStatus?: string;

    /** 检测距离【单位：m】 */
    distance?: string;

    /** 维修结果附件【】 */
    docInfoId?: number;

    /** 报修上报附件【】 */
    docReportId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 来源类型 */
    fromType?: string;

    /** 处理状态【】 */
    handleStatus?: string;

    /** 处理时间【】 */
    handleTime?: string;

    /** 高度【单位：m】 */
    height?: number;

    /** 是否下井【0否1是】 */
    isDownWell?: string;

    /** 是否gis【】 */
    isGis?: string;

    /** 是否为中点缺陷 */
    isPointDisease?: string;

    /** 是否问题上报 */
    isProblem?: string;

    /** 关键词 */
    keyword?: string;

    /** 长度【单位：m】 */
    length?: number;

    /** 病害等级【】 */
    level?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 故障原因id【】 */
    opDiseaseCauseId?: number;

    /** 故障处理方式id【】 */
    opDiseaseHandleId?: number;

    /** 故障类型id【】 */
    opDiseaseTypeId?: number;

    /** 故障等级项 */
    opDiseaseTypeLevel?: api.OpDiseaseTypeLevel;

    /** 故障等级id【】 */
    opDiseaseTypeLevelId?: number;

    /** 故障类型名称 */
    opDiseaseTypeName?: string;

    /** 关联工单编号 */
    opOrderCode?: string;

    /** 工单id【故障生成的工单id】 */
    opOrderId?: number;

    /** 处理人【】 */
    operatorId?: number;

    /** 处理人名称 */
    operatorName?: string;

    /** 管段编码【】 */
    pipeCode?: string;

    /** 管径【】 */
    pipeDiameter?: number;

    /** 问题来源【】 */
    problemType?: string;

    /** 流程定义id */
    processBodyId?: number;

    /** 流程id */
    processId?: string;

    /** 流程图模板id */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【】 */
    remark?: string;

    /** 修复指数【单位：m】 */
    repairExponent?: string;

    /** 维修工单编号【】 */
    repairOrderCode?: string;

    /** 维修工单id【】 */
    repairOrderId?: number;

    /** 上报人【】 */
    reportUser?: string;

    /** 上报人id【】 */
    reporterId?: number;

    /** 上报人名称 */
    reporterName?: string;

    /** 维修结果描述【】 */
    resultDetail?: string;

    /** 所在道路【】 */
    road?: string;

    /** 终点迄端【】 */
    roadEnd?: string;

    /** 路段id */
    roadId?: number;

    /** 道路名称【】 */
    roadName?: string;

    /** 道路安全附件id【】 */
    roadSafeImage?: number;

    /** 道路起端【】 */
    roadStart?: string;

    /** 标记时间 */
    signDate?: string;

    /** 来源id【】 */
    sourceId?: string;

    /** 来源工单编码 */
    sourceOrderCode?: string;

    /** 来源工单id【】 */
    sourceOrderId?: number;

    /** 视频缺陷起点位置（米） */
    startLocation?: number;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 街道id【】 */
    streetIds?: number;

    /** 所在空间 */
    structure?: api.Structure;

    /** 资产分类 */
    sysCategory?: api.SysCategory;

    /** 登录用户 */
    sysUserId?: number;

    /** 作业id【】 */
    taskId?: number;

    /** 作业类型 */
    taskType?: string;

    /** 作业井id【】 */
    taskWellId?: number;

    /** 材质【】 */
    texture?: string;

    /** 类型【】 */
    type?: string;

    /** 病害类型描述【】 */
    typeDetail?: string;

    /** 宽度【单位：m】 */
    width?: number;
  }

  export class DiseaseLevelCauseBindDto {
    /** 故障类型id */
    diseaseCauseIdList?: Array<number>;

    /** 故障类型级别id */
    id?: number;
  }

  export class DiseaseOrdersStatusDto {
    /** 全部 */
    allCount?: number;

    /** 已退回 */
    backedCount?: number;

    /** 待验收 */
    checkingCount?: number;

    /** 已超时 */
    delayedCount?: number;

    /** 已完成 */
    finishedCount?: number;

    /** 维修中 */
    processingCount?: number;

    /** 待维修 */
    unprocessedCount?: number;
  }

  export class DiseaseTypeCountResDto {
    /** 设备分类id【】 */
    deviceCategoryId?: number;

    /** 设备分类父级id【】 */
    deviceCategoryParentId?: number;

    /** 故障类型数量【】 */
    diseaseTypeNum?: number;

    /** 父级故障类型数量【】 */
    parentDiseaseTypeNum?: number;
  }

  export class DocAttach {
    /** 通用字段：编码 */
    code?: string;

    /** 附件文件类型 */
    contentType?: string;

    /** 文档目录code */
    docCategoryCode?: string;

    /** 文档目录id */
    docCategoryId?: number;

    /** 文档ID */
    docInfoId?: number;

    /** 附件存储名称 */
    fileName?: string;

    /** 纬度 */
    latitude?: number;

    /** 附件大小（比特） */
    length?: number;

    /** 经度 */
    longitude?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 附件原始名称 */
    originalFileName?: string;

    /** 项目id */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 修改时间 */
    updateDate?: string;

    /** 修改用户 */
    updateUser?: string;

    /** 修改用户ID */
    updateUserId?: number;

    /** 分片上传id */
    uploadId?: string;

    /** 版本 */
    version?: string;
  }

  export class DocAttachDto {
    /** 分片数量 */
    chunkCount?: number;

    /** 分片索引【从1开始】 */
    chunkIndex?: number;

    /** 分片大小【>5M】 */
    chunkSize?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 附件文件类型 */
    contentType?: string;

    /** 文档目录code */
    docCategoryCode?: string;

    /** 文档目录id */
    docCategoryId?: number;

    /** 文档ID */
    docInfoId?: number;

    /** 失效时间【-1表示不失效】 */
    expiredTime?: number;

    /** 附件存储名称 */
    fileName?: string;

    /** 纬度 */
    latitude?: number;

    /** 附件大小（比特） */
    length?: number;

    /** 经度 */
    longitude?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 附件原始名称 */
    originalFileName?: string;

    /** 文件原始路径 */
    originalPath?: string;

    /** 项目id */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 修改时间 */
    updateDate?: string;

    /** 修改用户 */
    updateUser?: string;

    /** 修改用户ID */
    updateUserId?: number;

    /** 分片上传id */
    uploadId?: string;

    /** 已上传分片编号 */
    uploadedChunks?: Array<number>;

    /** 版本 */
    version?: string;
  }

  export class DocCategory {
    /** 通用字段：编码 */
    code?: string;

    /** 创建时间【创建时间】 */
    createDate?: string;

    /** 创建用户ID【创建用户ID】 */
    createUserId?: number;

    /** 创建用户【创建用户】 */
    createUserName?: string;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 路径【路径】 */
    path?: string;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态【状态】 */
    status?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 类型【类型】 */
    type?: string;

    /** 修改时间【修改时间】 */
    updateDate?: string;

    /** 修改用户ID【修改用户ID】 */
    updateUserId?: number;

    /** 更新人名称【】 */
    updateUserName?: string;
  }

  export class DocCodeDto {
    /** DocCode */
    docCode: string;
  }

  export class DocDownloadDto {
    /** 文档目录ID列表 */
    docCategoryIds?: Array<number>;

    /** 文档ID列表 */
    docInfoIds?: Array<number>;
  }

  export class DocIdDto {
    /** DocId */
    docId: number;
  }

  export class DocInfo {
    /** 是否归档【是否归档】 */
    archived?: boolean;

    /** 文档目录ID【】 */
    categoryId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 创建日期【创建日期】 */
    createDate?: string;

    /** 创建用户ID【创建用户ID】 */
    createUserId?: number;

    /** 创建用户【创建用户】 */
    createUserName?: string;

    /** 结束时间【结束时间】 */
    endDate?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 计划结束时间【计划结束时间】 */
    planEndDate?: string;

    /** 计划开始时间【计划开始时间】 */
    planStartTime?: string;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 是否单文档（*）【是否单文档】 */
    single?: boolean;

    /** 开始时间【开始时间】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态【状态】 */
    status?: string;

    /** 更新日期【更新日期】 */
    updateDate?: string;

    /** 更新用户ID【更新用户ID】 */
    updateUserId?: number;

    /** 修改用户【修改用户】 */
    updateUserName?: string;
  }

  export class DocMoveDto {
    /** copy时是否包含子目录，移动时该参数不起作用 */
    containSub?: boolean;

    /** 移动的文档ID列表，拷贝时忽略 */
    docInfoIds?: Array<number>;

    /** 移动与否，true，表式移动，false标识copy */
    move?: boolean;

    /** 源目录ID列表 */
    sourceIds?: Array<number>;

    /** 目标目录ID，为空表式移动或copy为根节点 */
    targetId?: number;
  }

  export class DocQueryDto {
    /** 父目录的code */
    docCategoryCode?: string;

    /** 要过滤的文件和目录的名字 */
    name?: string;

    /** 父目录id */
    parentId?: number;

    /** 项目id */
    projectId?: number;

    /** 排序规则 */
    sortRule?: string;
  }

  export class DolphinProcessDto {
    /** 工作流定义编号 */
    code?: string;

    /** 创建时间 */
    createTime?: string;

    /** 工作流定义描述 */
    description?: string;

    /** 执行类型 */
    executionType?: string;

    /** 工作流定义id */
    id?: number;

    /** 工作流定义名称 */
    name?: string;

    /** 项目编号 */
    projectCode?: string;

    /** 工作流定义状态 */
    releaseState?: string;

    /** 定时信息 */
    schedule?: api.DolphinScheduleDto;

    /** 定时状态 */
    scheduleReleaseState?: string;

    /** 超时时间 */
    timeout?: string;

    /** 更新时间 */
    updateTime?: string;

    /** 版本 */
    version?: string;
  }

  export class DolphinProcessInstanceDto {
    /** 运行类型 */
    commandType?: string;

    /** 创建时间 */
    createTime?: string;

    /** 运行时长 */
    duration?: string;

    /** 执行类型 */
    executionType?: string;

    /** 失败策略 */
    failureStrategy?: string;

    /** 主机 */
    host?: string;

    /** 工作流实例id */
    id?: number;

    /** 工作流实例名称 */
    name?: string;

    /** 工作流定义 */
    processDefinition?: api.DolphinProcessDto;

    /** 工作流定义编号 */
    processDefinitionCode?: string;

    /** 工作流定义版本 */
    processDefinitionVersion?: string;

    /** 流程优先级 */
    processInstancePriority?: string;

    /** 项目编号 */
    projectCode?: string;

    /** 运行次数 */
    runTimes?: number;

    /** 定时时间 */
    scheduleTime?: string;

    /** 运行状态 */
    state?: string;

    /** 测试标志 */
    testFlag?: string;

    /** 超时时间 */
    timeout?: string;

    /** 更新时间 */
    updateTime?: string;

    /** 通知策略 */
    warningType?: string;
  }

  export class DolphinScheduleDto {
    /** 创建时间 */
    createTime?: string;

    /** cron表达式 */
    crontab?: string;

    /** 结束时间 */
    endTime?: string;

    /** 失败策略 */
    failureStrategy?: string;

    /** 工作流定时id */
    id?: number;

    /** 工作流定义编号 */
    processDefinitionCode?: string;

    /** 流程优先级 */
    processInstancePriority?: string;

    /** 项目编号 */
    projectCode?: string;

    /** 发布状态 */
    releaseState?: string;

    /** 定时时间 */
    scheduleTime?: string;

    /** 开始时间 */
    startTime?: string;

    /** 工作流定时状态 */
    status?: string;

    /** 测试标志 */
    testFlag?: string;

    /** 时区 */
    timezoneId?: string;

    /** 更新时间 */
    updateTime?: string;

    /** 通知策略 */
    warningType?: string;
  }

  export class DuplicateCommandDto {
    /** 命令内容 */
    commandName?: string;

    /** 命令参数列表 */
    commandParamList?: Array<api.OpControlRuCommand>;

    /** 控制测点名称【】 */
    controlName?: string;

    /** 控制点 */
    controlPointId?: number;

    /** 控制类型 */
    controlType?: string;

    /** 控制值 */
    controlValue?: string;

    /** 监测点 */
    measurePointId?: number;

    /** 策略Id */
    opControlStrategyId?: number;
  }

  export class DuplicateDeviceDto {
    /** 是否自动复位【事件/作业结束后】 */
    autoRestate?: boolean;

    /** 业务id【】 */
    businessId?: number;

    /** 通道控制记录Id【】 */
    channelControlLogId?: number;

    /** 通道id【】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 命令内容【】 */
    commandName?: string;

    /** 控制命令id【】 */
    controlCommandTemplateId?: number;

    /** 控制策略组合id【】 */
    controlGroupId?: number;

    /** 控制测点名称【】 */
    controlName?: string;

    /** 控制点id【】 */
    controlPointId?: number;

    /** 控制策略id【】 */
    controlStrategyId?: number;

    /** 控制任务id【发布后回填】 */
    controlTaskId?: number;

    /** 控制时间【】 */
    controlTime?: string;

    /** 控制测点类型【】 */
    controlType?: string;

    /** 控制测点参数【】 */
    controlValue?: string;

    /** 发布人id【】 */
    createUserId?: number;

    /** 发布人名称【】 */
    createUserName?: string;

    /** 发布模板id【】 */
    ctrlcmdTemplatePublishId?: number;

    /** 是否发布【】 */
    deploy?: boolean;

    /** 发布状态【成功/失败】 */
    deployStatus?: boolean;

    /** 设备编码【】 */
    deviceCode?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设备名称【】 */
    deviceName?: string;

    /** 设备类型编码【】 */
    deviceTypeCode?: string;

    /** 设备分类id【】 */
    deviceTypeId?: number;

    /** 设备类型名称【】 */
    deviceTypeName?: string;

    /** 方向【】 */
    direction?: string;

    /** 多条命令参数列表 */
    duplicateCommandList?: Array<api.DuplicateCommandDto>;

    /** 失败原因【】 */
    failureReason?: string;

    /** 复位状态【】 */
    hasReset?: boolean;

    /** 监测点id【】 */
    measurePointId?: number;

    /** 里称号【】 */
    mileage?: string;

    /** 里称号id【关联traffic_mileage】 */
    mileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位时长【固定时间分钟、小时、天】 */
    restateTime?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 当前监测工作状态释义 */
    workStatusDescription?: string;
  }

  export class DurantExpressionQueryDto {
    /** 查询开始时间，必填项 */
    beginTime?: string;

    /** 查询结束时间，必填项 */
    endTime?: string;

    /** 计算表达式 */
    expression?: string;

    /** 统计时结果是否空值占位，默认空值抛弃 */
    full?: boolean;

    /** 统计方法，非必填【MEAN、MAX、MIN、FIRST、SUM、COUNT等】 */
    method?: string;

    /** 统计周期，配合统计方法【10M、1H等】 */
    period?: string;
  }

  export class DurantMultiQueryDto {
    /** 查询开始时间，必填项 */
    beginTime?: string;

    /** 查询结束时间，必填项 */
    endTime?: string;

    /** 统计时结果是否空值占位，默认空值抛弃 */
    full?: boolean;

    /** 通道ID列表 */
    ids?: Array<number>;

    /** 统计方法，非必填【MEAN、MAX、MIN、FIRST、SUM、COUNT等】 */
    method?: string;

    /** 统计周期，配合统计方法【10M、1H等】 */
    period?: string;
  }

  export class DurantQueryDto {
    /** 查询开始时间，必填项 */
    beginTime?: string;

    /** 查询结束时间，必填项 */
    endTime?: string;

    /** 统计时结果是否空值占位，默认空值抛弃 */
    full?: boolean;

    /** 主键ID */
    id: number;

    /** 统计方法，非必填【MEAN、MAX、MIN、FIRST、SUM、COUNT等】 */
    method?: string;

    /** 统计周期，配合统计方法【10M、1H等】 */
    period?: string;
  }

  export class DutyPersonnelAssociation {
    /** 通用字段：编码 */
    code?: string;

    /** 值班记录id【】 */
    mdId?: number;

    /** 人员名称【】 */
    name?: string;

    /** 人员id【】 */
    personId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 值班类型【】 */
    type?: string;
  }

  export class DynamicAuthUpdateDto {
    /** dynamicAuthId */
    dynamicAuthId?: number;

    /** loginAuth */
    loginAuth?: number;
  }

  export class DynamicPrivilegesBindDto {
    /** dynamicAuthIds */
    dynamicAuthIds?: Array<number>;

    /** privilegeId */
    privilegeId?: number;
  }

  export class ElectromechanicalOperationDto {
    /** 当前故障 */
    currentFailure?: number;

    /** 分类集合 */
    list?: Array<api.ElectromechanicalStatusDto>;

    /** 设备总数 */
    totalNumberOfDevices?: number;

    /** 隧道总数 */
    totalNumberOfTunnels?: number;
  }

  export class ElectromechanicalStatusDto {
    /** 类型code */
    code?: string;

    /** 类型id */
    id?: number;

    /** 类型名 */
    name?: string;

    /** 故障数 */
    numberOfFailures?: number;

    /** 总数 */
    total?: number;
  }

  export class EmergencyAreaDto {
    /** 区域类型 */
    areaType?: string;

    /** 项目ID */
    projectId?: number;

    /** today */
    timeType?: string;
  }

  export class EmergencyCarVo {
    /** 物资标准ID【】 */
    categoryStandardsId?: number;

    /** 物资标准ID(父级节点)【】 */
    categoryStandardsParentId?: number;

    /** 事件id */
    eventId?: number;

    /** 事件类型id */
    eventTypeId?: number;

    /** id */
    id?: number;

    /** 基地id列表 */
    stationIds?: Array<number>;

    /** 设备类型（device或car或material） */
    type?: string;
  }

  export class EmergencyCompareCountMonthDto {
    /** 当前选中对比时间 */
    contrastTime?: string;

    /** 数量 */
    count?: number;

    /** 环比上月【正数为上升，负数为下降】 */
    ratioMonth?: number;

    /** 同比去年【正数为上升，负数为下降】 */
    ratioYear?: number;
  }

  export class EmergencyCountMileageDto {
    /** 数量 */
    count?: number;

    /** 里程 */
    mileage?: string;

    /** 里程id */
    mileageId?: number;

    /** 里程值 */
    mileageValue?: number;
  }

  export class EmergencyMonthStatisticsDto {
    /** 数量 */
    count?: number;

    /** 月份 */
    month?: number;

    /** 年份 */
    year?: number;
  }

  export class EmergencySectionReqDto {
    /** 时间 */
    date?: string;

    /** 项目ID */
    projectId?: number;

    /** 空间ID */
    structureIds?: Array<number>;
  }

  export class EmergencySectionResDto {
    /** 统计数量 */
    countNum?: number;

    /** 时间 */
    date?: string;

    /** 小时 */
    hour?: number;
  }

  export class EmergencyStatisticsCategoryDto {
    /** 事件数量 */
    count?: number;

    /** 事件类型id */
    eventCategoryId?: number;

    /** 事件类型名称 */
    eventCategoryName?: string;
  }

  export class EmergencyStatisticsCategoryParamDto {
    /** 空间分解属性类型 */
    attribute?: string;

    /** 当前选中对比时间 */
    contrastTime?: string;

    /** 设备名 */
    deviceName?: string;

    /** 结束时间 */
    endTime?: string;

    /** 项目id */
    projectId?: number;

    /** 道路类型 */
    roadType?: string;

    /** 开始时间 */
    startTime?: string;

    /** 空间分解id列表 */
    tunnelStructureIds?: Array<number>;
  }

  export class EmergencyStatisticsListDto {
    /** 空间分解属性类型 */
    attribute?: string;

    /** 结束时间 */
    endTime?: string;

    /** 事件类型ids */
    eventCategoryIds?: Array<number>;

    /** 项目id */
    projectId?: number;

    /** 道路类型 */
    roadType?: string;

    /** 开始时间 */
    startTime?: string;

    /** 事件状态 */
    status?: string;

    /** 隧道id列表 */
    tunnelStructureIds?: Array<number>;

    /** 模糊查询参数 */
    vagueQuery?: string;
  }

  export class EmergencyTypeRankingDto {
    /** 事件数量 */
    count?: number;

    /** 名称 */
    name?: string;
  }

  export class EmergencyYearStatisticsDto {
    /** 处置用时 */
    avgTime?: number;

    /** 总事件数 */
    count?: number;

    /** 事件类型统计列表 */
    emergencyTypeCountList?: Array<api.EmergencyStatisticsCategoryDto>;

    /** 未完成事件数 */
    notOverEventNumber?: number;
  }

  export class EnergyUseDto {
    /** 楼栋 */
    buildingCode?: string;

    /** 楼栋名称 */
    buildingName?: string;

    /** 用冷 */
    cold?: number;

    /** 用电 */
    electricity?: number;

    /** 楼层 */
    floorCode?: string;

    /** 上月用冷 */
    lastCold?: number;

    /** 上月用电 */
    lastElectricity?: number;

    /** 上月用水 */
    lastWater?: number;

    /** 时间 */
    time?: string;

    /** 测点值/传入测点时使用 */
    value?: number;

    /** 用水 */
    water?: number;
  }

  export class EnvironmentalDataDto {
    /** CO */
    co?: number;

    /** CO2 */
    co2?: number;

    /** 楼层 */
    floorCode?: string;

    /** 湿度 */
    humidity?: number;

    /** PM2.5 */
    pm25?: number;

    /** 温度 */
    temperature?: number;

    /** 时间 */
    time?: string;

    /** TVOC */
    tvoc?: number;
  }

  export class EnvironmentalDeviceDirectionDto {
    /** 方向编码 */
    directionCode?: string;

    /** 方向编码 */
    directionName?: string;

    /** 设备故障状态 0-无故障 1-故障 */
    fault?: string;

    /** 设备id */
    id?: number;

    /** 里程 */
    mileage?: string;

    /** 监测编码 */
    monitorCode?: string;

    /** 监测名称 */
    monitorName?: string;

    /** 设备名称 */
    name?: string;

    /** 设备psn */
    psn?: number;

    /** 设备在线状态 1-在线 0-离线 */
    state?: string;

    /** 描述 */
    type?: string;

    /** 监测值单位 */
    unit?: string;

    /** 设备值 */
    value?: string;
  }

  export class EnvironmentalDeviceDirectionVo {
    /** 设备ID */
    deviceIds?: Array<number>;

    /** 项目id */
    projectId?: number;

    /** 设施id */
    structureId?: number;

    /** 特殊路段空间 id */
    structureIds?: Array<number>;
  }

  export class EventRelatedLiveDevice {
    /** 通用字段：编码 */
    code?: string;

    /** 设备ID【】 */
    deviceId?: number;

    /** 事件关联ID【】 */
    eventId?: number;

    /** isDelete */
    isDelete?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class EventStrategyDto {
    /** 事件编码 */
    code?: string;

    /** 事件分类id */
    eventCategoryId?: number;

    /** 事件id */
    id?: number;

    /** 事件名称 */
    name?: string;

    /** 事件参数 */
    params?: object;

    /** 项目id */
    projectId?: number;

    /** 测试标志 */
    testFlag?: boolean;

    /** 事件类型 */
    type?: string;
  }

  export class EventStrategyStatusDto {
    /** 业务id */
    businessId?: number;

    /** 业务类型 */
    businessType?: string;

    /** 处置内容 */
    content?: string;

    /** 处置人id */
    createUserId?: number;

    /** 处置人 */
    createUserName?: string;

    /** 图片 */
    docId?: number;

    /** 事件策略实例id */
    id?: number;

    /** 策略完成情况 */
    status?: string;
  }

  export class ExecuteTheListOnlineDto {
    /** channelId */
    channelId?: number;

    /** 控制名称 */
    controlName?: string;

    /** 控制编号 */
    controlValue?: string;

    /** 设备code */
    deviceCode?: string;

    /** 设备id */
    deviceId?: number;

    /** 设备名称 */
    deviceName?: string;

    /** 设备类型 */
    deviceType?: string;

    /** 设备类型code */
    deviceTypeCode?: string;

    /** ex7 */
    ex7?: string;

    /** ex8 */
    ex8?: string;

    /** 执行结果 */
    executionResult?: string;

    /** 阶段 */
    stage?: string;

    /** 目标状态 */
    targetStatus?: string;
  }

  export class FailureAreaDto {
    /** 设备大类id */
    deviceParentTypeId?: number;

    /** 查询时间类型 */
    queryTimeType?: string;

    /** 区域统计 */
    regionCount?: number;

    /** 区域名称 */
    regionName?: string;

    /** 空间类型 */
    structureType?: string;
  }

  export class GDFPHKSCLXX {
    /** 工单id */
    opOrderId?: number;

    /** 用户id */
    sysUserId?: number;
  }

  export class GDGZXXSZLB {
    /** 故障描述 */
    detail?: string;

    /** 设备id */
    deviceId?: number;

    /** 故障id,传故障id代表已经生成了故障记录 */
    diseaseId?: number;

    /** 维修结果附件 */
    docInfoId?: number;

    /** 报修上报附件 */
    docReportId?: number;

    /** 故障类型id */
    opDiseaseTypeId?: number;

    /** 故障等级id */
    opDiseaseTypeLevelId?: number;
  }

  export class GJGDCLJG {
    /** 备注 */
    detail?: string;

    /** 附件id */
    docInfoId?: number;

    /** 告警工单id */
    orderEmergencyId?: number;

    /** 处理人id */
    sysUserId?: number;
  }

  export class GJZL {
    /** 告警总数 */
    count?: number;

    /** 今日告警总数 */
    todayCount?: number;
  }

  export class GZBHLBXXXX {
    /** 详细地址 */
    address?: string;

    /** 面积【单位：平方米】 */
    area?: number;

    /** 所属工区【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 审核意见【】 */
    auditOpinion?: string;

    /** 验收意见【】 */
    checkDetail?: string;

    /** 时钟方向 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 病害完成时间【】 */
    completeTime?: string;

    /** 组织id【】 */
    departmentId?: number;

    /** 描述【】 */
    detail?: string;

    /** 检测长度【单位：m】 */
    detectionLength?: string;

    /** 设备 */
    device?: api.Device;

    /** 设备编码 */
    deviceCode?: string;

    /** 设施设备id【】 */
    deviceId?: number;

    /** 设备名称 */
    deviceName?: string;

    /** 故障发现时间【】 */
    diseaseDiscoverDate?: string;

    /** 故障解决时间【】 */
    diseaseFinishTime?: string;

    /** 处置方式【】 */
    diseaseRepairWay?: string;

    /** 故障上报时间【】 */
    diseaseReportTime?: string;

    /** 故障状态【】 */
    diseaseStatus?: string;

    /** 检测距离【单位：m】 */
    distance?: string;

    /** 维修结果附件【】 */
    docInfoId?: number;

    /** 报修上报附件【】 */
    docReportId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 来源类型 */
    fromType?: string;

    /** 处理状态【】 */
    handleStatus?: string;

    /** 处理时间【】 */
    handleTime?: string;

    /** 高度【单位：m】 */
    height?: number;

    /** 是否下井【0否1是】 */
    isDownWell?: string;

    /** 是否gis【】 */
    isGis?: string;

    /** 是否为中点缺陷 */
    isPointDisease?: string;

    /** 是否问题上报 */
    isProblem?: string;

    /** 关键词 */
    keyword?: string;

    /** 长度【单位：m】 */
    length?: number;

    /** 病害等级【】 */
    level?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 故障原因id【】 */
    opDiseaseCauseId?: number;

    /** 故障处理方式id【】 */
    opDiseaseHandleId?: number;

    /** 故障类型id【】 */
    opDiseaseTypeId?: number;

    /** 故障等级id【】 */
    opDiseaseTypeLevelId?: number;

    /** 工单 */
    opOrder?: api.OpOrder;

    /** 工单id【故障生成的工单id】 */
    opOrderId?: number;

    /** 处理人【】 */
    operatorId?: number;

    /** 处理人【】 */
    operatorName?: string;

    /** 管段编码【】 */
    pipeCode?: string;

    /** 管径【】 */
    pipeDiameter?: number;

    /** 问题来源【】 */
    problemType?: string;

    /** 流程定义id */
    processBodyId?: number;

    /** 流程id */
    processId?: string;

    /** 流程图模板id */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【】 */
    remark?: string;

    /** 修复指数【单位：m】 */
    repairExponent?: string;

    /** 维修工单编号【】 */
    repairOrderCode?: string;

    /** 维修工单id【】 */
    repairOrderId?: number;

    /** 上报人【】 */
    reportUser?: string;

    /** 上报人 */
    reporter?: api.SysUser;

    /** 上报人id【】 */
    reporterId?: number;

    /** 维修结果描述【】 */
    resultDetail?: string;

    /** 所在道路【】 */
    road?: string;

    /** 终点迄端【】 */
    roadEnd?: string;

    /** 路段id */
    roadId?: number;

    /** 道路名称【】 */
    roadName?: string;

    /** 道路安全附件id【】 */
    roadSafeImage?: number;

    /** 道路起端【】 */
    roadStart?: string;

    /** 标记时间 */
    signDate?: string;

    /** 来源id【】 */
    sourceId?: string;

    /** 来源工单编码 */
    sourceOrderCode?: string;

    /** 来源工单id【】 */
    sourceOrderId?: number;

    /** 视频缺陷起点位置（米） */
    startLocation?: number;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 街道id【】 */
    streetIds?: number;

    /** 空间位置 */
    structure?: api.Structure;

    /** 登录用户 */
    sysUserId?: number;

    /** 作业id【】 */
    taskId?: number;

    /** 作业类型 */
    taskType?: string;

    /** 作业井id【】 */
    taskWellId?: number;

    /** 材质【】 */
    texture?: string;

    /** 类型【】 */
    type?: string;

    /** 病害类型描述【】 */
    typeDetail?: string;

    /** 宽度【单位：m】 */
    width?: number;
  }

  export class GZGDBCST {
    /** 发起时间【】 */
    applyDate?: string;

    /** 发起人ID【】 */
    applyUserId?: number;

    /** 业务表单类型【业务表单类型】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 是否超时【】 */
    delay?: boolean;

    /** 故障发现时间 */
    diseaseDiscoverDate?: string;

    /** 紧急程度id */
    diseaseLevelId?: number;

    /** 实际结束时间【】 */
    endDate?: string;

    /** 记录ID */
    id?: number;

    /** 大字符串【】 */
    metadata?: string;

    /** 通用字段：名称 */
    name?: string;

    /** GDGZXXSZLB */
    opOrderDiseaseSetDtoList?: Array<api.GDGZXXSZLB>;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 班组名称【】 */
    opWorkingTeamName?: string;

    /** 执行人id【】 */
    operatorId?: number;

    /** 执行人名称【】 */
    operatorName?: string;

    /** 工单类型【】 */
    orderType?: string;

    /** 组织ID【】 */
    orgId?: number;

    /** 计划结束时间【】 */
    planEndDate?: string;

    /** 计划开始时间【】 */
    planStartDate?: string;

    /** 流程体ID【】 */
    processBodyId?: number;

    /** 流程ID【】 */
    processId?: string;

    /** 流程模板ID【】 */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 上报人 */
    reporterId?: number;

    /** 源code【】 */
    sourceCode?: string;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源类型【】 */
    sourceType?: string;

    /** 实际开始时间【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态【】 */
    status?: string;

    /** subId【】 */
    subId?: number;

    /** 是否使用流程【】 */
    useProcess?: boolean;
  }

  export class GetInfoOpMaintainPlanDto {
    /** 通用字段：编码 */
    code?: string;

    /** cron表达式【】 */
    cron?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 计划结束时间【】 */
    endDate?: string;

    /** 养护周期名称【】 */
    maintainCycleName?: string;

    /** 养护计划等级【】 */
    maintainLevel?: string;

    /** 养护计划频次字典【】 */
    maintainTimesDic?: string;

    /** 养护执行时间名称【】 */
    maintainTimesName?: string;

    /** 养护类型【】 */
    maintainType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或编码/只用作模糊查询 */
    nameOrCode?: string;

    /** 养护设备列表【】 */
    opMaintainDeviceInfoDtos?: Array<api.GetOpMaintainDeviceInfoDto>;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 养护人id【】 */
    operatorId?: number;

    /** 养护班组 */
    opworkingTeam?: api.OpWorkingTeam;

    /** 计划使用时间【】 */
    planUseTime?: number;

    /** 计划使用时间单位【】 */
    planUseTimeUnit?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始时间【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护计划状态【】 */
    status?: string;

    /** 设备类型【】 */
    sysCategoryId?: number;

    /** 养护人 */
    sysUser?: api.SysUser;
  }

  export class GetOpInspectDeviceInfoDto {
    /** 基地ID【基地ID】 */
    baseId?: number;

    /** 基地名称【基地名称】 */
    baseName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期【】 */
    completeDate?: string;

    /** 组成编码【组成编码】 */
    componentCode?: string;

    /** 是否是施工期数据【是否是施工期数据】 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 设备分类id【关联sys_category根节点code:device_category】 */
    deviceCategoryId?: number;

    /** 设备分类名称【】 */
    deviceCategoryName?: string;

    /** 设备分类类型【设备、设施】 */
    deviceCategoryType?: string;

    /** 设备类型父节点名称【设备类型父节点名称】 */
    deviceParentType?: string;

    /** 设备类型父节点编码【设备类型父节点编码】 */
    deviceParentTypeCode?: string;

    /** 设备类型父节点ID【设备类型父节点ID】 */
    deviceParentTypeId?: number;

    /** 设备状态【设备状态】 */
    deviceState?: string;

    /** 机电系统id【】 */
    deviceSystemId?: number;

    /** 设备类型名称【设备类型名称】 */
    deviceType?: string;

    /** 设备类型code【设备类型code】 */
    deviceTypeCode?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 方位（仅指南线或北线）【】 */
    direction?: string;

    /** 文件ID【文件ID】 */
    docId?: number;

    /** 终点纬度【纬度】 */
    endLatitude?: number;

    /** 终点经度【经度】 */
    endLongitude?: number;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【】 */
    ex4?: string;

    /** 附加字段5【】 */
    ex5?: string;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 质保期【】 */
    expirationDate?: string;

    /** 在保状态【】 */
    expirationStatus?: string;

    /** 网关编码【网关编码】 */
    gatewayCode?: string;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 安装公司【安装公司】 */
    installCompany?: string;

    /** 安装日期【安装日期】 */
    installDate?: string;

    /** 安装位置【安装位置】 */
    installPosition?: string;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
    lifeHours?: number;

    /** 使用年限【】 */
    lifespan?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 运维商名称【运维商名称】 */
    maintenance?: string;

    /** 运维商ID【运维商ID】 */
    maintenanceId?: number;

    /** 厂商名称【厂商名称】 */
    manufacturer?: string;

    /** 厂商ID【厂商ID】 */
    manufacturerId?: number;

    /** 里程【里程】 */
    mileage?: string;

    /** 里程值（纯数字）【】 */
    mileageValue?: number;

    /** 模型文件编码【模型文件编码】 */
    modelFileCode?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型尺寸【模型尺寸】 */
    modelSize?: string;

    /** 监控【监控】 */
    monitor?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 号码【号码】 */
    num?: number;

    /** 设备巡检内容列表【】 */
    opInspectTasks?: Array<api.OpInspectTask>;

    /** 所属单位id【】 */
    orgIds?: string;

    /** 产品型号名称【产品型号名称】 */
    product?: string;

    /** 产品型号ID【产品型号ID】 */
    productId?: number;

    /** 项目名称【项目名称】 */
    project?: string;

    /** 相关项目ID【相关项目ID】 */
    projectId?: number;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 协议序列号【协议序列号】 */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 运行状态【】 */
    runningStatus?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 设备来源【】 */
    source?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 项目结构ID【项目结构ID】 */
    structureId?: number;

    /** 结构名称【结构名称】 */
    structureName?: string;

    /** 设备类型【】 */
    sysCategory?: api.SysCategory;

    /** 单位【单位】 */
    unit?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 使用日期【使用日期】 */
    useDate?: string;

    /** 设备使用率【设备使用率（0~1）】 */
    useRate?: number;

    /** 使用状态【使用状态】 */
    useState?: string;

    /** 使用类型【使用类型】 */
    useType?: string;

    /** 视口【设备默认视口配置】 */
    viewpoint?: string;

    /** 工点ID【工点ID】 */
    workPointId?: number;
  }

  export class GetOpInspectOrderDeviceInfoDto {
    /** 通用字段：编码 */
    code?: string;

    /** 问题反馈【】 */
    comments?: string;

    /** 描述【描述】 */
    description?: string;

    /** 设备【】 */
    device?: api.Device;

    /** 设备id【】 */
    deviceId?: number;

    /** 设备打卡照片【】 */
    docId?: number;

    /** 巡检结果【】 */
    getOpInspectOrderDeviceResultDtos?: Array<api.GetOpInspectOrderDeviceResultDto>;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检计划空间id【】 */
    opInspectOrderStructureId?: number;

    /** 设备巡检内容列表【】 */
    opInspectTasks?: Array<api.OpInspectTask>;

    /** 巡检工单id【】 */
    opOrderId?: number;

    /** 设备所属点位【】 */
    pointId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检完成情况【】 */
    status?: string;
  }

  export class GetOpInspectOrderDeviceResultDto {
    /** 通用字段：编码 */
    code?: string;

    /** 附件id【】 */
    docInfoId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检工单设施设备id【】 */
    opInspectOrderDeviceId?: number;

    /** 巡检计划空间id【】 */
    opInspectOrderStructureId?: number;

    /** 巡检项【】 */
    opInspectTask?: api.OpInspectTask;

    /** 巡检项id【】 */
    opInspectTaskId?: number;

    /** 巡检项完成结果【】 */
    opInspectTaskResult?: string;

    /** 巡检计划结果选项【】 */
    opInspectTaskStandardChoice?: string;

    /** 巡检项完成结果id【】 */
    opInspectTaskStandardChoiceId?: number;

    /** 巡检标准【】 */
    opInspectTaskStandards?: Array<api.OpStandard>;

    /** 工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检项完成状态【】 */
    status?: string;

    /** 类型【】 */
    type?: string;
  }

  export class GetOpInspectOrderInfoDto {
    /** 发起时间【】 */
    applyDate?: string;

    /** 发起人ID【】 */
    applyUserId?: number;

    /** 业务表单类型【业务表单类型】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 是否超时【】 */
    delay?: boolean;

    /** 巡检计划附件id【】 */
    docInfoId?: number;

    /** 实际结束时间【】 */
    endDate?: string;

    /** 巡检路线详情列表【】 */
    getOpInspectOrderStructureDeviceInfoDtos?: Array<api.GetOpInspectOrderStructureDeviceInfoDto>;

    /** 记录ID */
    id?: number;

    /** 巡检类型【】 */
    inspectType?: string;

    /** 大字符串【】 */
    metadata?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检工单【】 */
    opInspectOrder?: api.OpInspectOrder;

    /** 巡检计划【】 */
    opInspectPlan?: api.OpInspectPlan;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 班组名称【】 */
    opWorkingTeamName?: string;

    /** 执行人id【】 */
    operatorId?: number;

    /** 执行人名称【】 */
    operatorName?: string;

    /** 工单类型【】 */
    orderType?: string;

    /** 组织ID【】 */
    orgId?: number;

    /** 计划结束时间【】 */
    planEndDate?: string;

    /** 计划开始时间【】 */
    planStartDate?: string;

    /** 流程体ID【】 */
    processBodyId?: number;

    /** 流程ID【】 */
    processId?: string;

    /** 流程模板ID【】 */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 源code【】 */
    sourceCode?: string;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源类型【】 */
    sourceType?: string;

    /** 实际开始时间【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态【】 */
    status?: string;

    /** subId【】 */
    subId?: number;

    /** 巡检人【】 */
    sysUser?: api.SysUser;

    /** 是否使用流程【】 */
    useProcess?: boolean;

    /** 巡检班组【】 */
    workingTeam?: api.OpWorkingTeam;
  }

  export class GetOpInspectOrderStructureDeviceInfoDto {
    /** 通用字段：编码 */
    code?: string;

    /** 巡检结果【】 */
    getOpInspectOrdeDevicerResultDtos?: Array<api.GetOpInspectOrderDeviceResultDto>;

    /** 巡检工单巡检设备列表【】 */
    getOpInspectOrderDeviceInfoDtos?: Array<api.GetOpInspectOrderDeviceInfoDto>;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检内容【】 */
    opInspectTasks?: Array<api.OpInspectTask>;

    /** 巡检工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检完成情况【】 */
    status?: string;

    /** 巡检空间 */
    structure?: api.Structure;

    /** 空间id【】 */
    structureId?: number;

    /** 巡检人id【】 */
    sysUserId?: number;
  }

  export class GetOpInspectPlanInfoDto {
    /** 工区id【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 审核人id【】 */
    auditUserId?: number;

    /** 审核人员【】 */
    auditUserName?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 创建人员 */
    createUserId?: number;

    /** cron表达式【】 */
    cron?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 结束日期【】 */
    endDate?: string;

    /** 结束日期时间戳 */
    endDateTimeStamp?: number;

    /** 巡视周期【】 */
    inspectCycle?: string;

    /** 巡检执行时间名称【】 */
    inspectCycleName?: string;

    /** 巡视频次【】 */
    inspectTimes?: number;

    /** 巡视频次字典【】 */
    inspectTimesDic?: string;

    /** 巡检周期名称【】 */
    inspectTimesName?: string;

    /** 巡检类型【】 */
    inspectType?: string;

    /** 巡视方式【】 */
    inspectWay?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或编码/只用作模糊查询 */
    nameOrCode?: string;

    /** 巡检路线详情列表【】 */
    opInspectStructureDeviceInfos?: Array<api.GetOpInspectStructureDeviceInfoDto>;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 执行人id【】 */
    operatorId?: number;

    /** 计划使用时间【】 */
    planUseTime?: number;

    /** 计划消耗时间单位【】 */
    planUseTimeUnit?: string;

    /** 打开点数量【】 */
    pointCount?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 审核意见【】 */
    remark?: string;

    /** 开始日期【】 */
    startDate?: string;

    /** 开始日期时间戳 */
    startDateTimeStamp?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 计划状态【】 */
    status?: string;

    /** 巡检人【】 */
    sysUser?: api.SysUser;

    /** 巡检班组【】 */
    workingTeam?: api.OpWorkingTeam;
  }

  export class GetOpInspectStructureDeviceInfoDto {
    /** 面积【单位：平方米】 */
    area?: number;

    /** 所属区域【】 */
    areas?: string;

    /** 空间属性【针对特定空间类型】 */
    attribute?: string;

    /** 建设单位【建设单位】 */
    buildCompany?: string;

    /** 城市管理分类【】 */
    cityManageCategory?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 竣工日期【竣工日期】 */
    completeDate?: string;

    /** 组件编码【组件编码】 */
    componentCode?: string;

    /** 坐标【坐标】 */
    coordinate?: string;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 跨越类型【】 */
    crossType?: string;

    /** 方向【方向】 */
    direction?: string;

    /** 文档ID【文档ID】 */
    docId?: number;

    /** 文档IDs【文档IDs】 */
    docIds?: string;

    /** 终点【】 */
    endLocation?: string;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 结束里程值【】 */
    endMileageValue?: number;

    /** 结束【结束】 */
    endPos?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【附加字段,项目自己维护】 */
    ex4?: string;

    /** 附加字段5【附加字段,项目自己维护】 */
    ex5?: string;

    /** 附加字段6【附加字段,项目自己维护】 */
    ex6?: string;

    /** 附加字段7【附加字段,项目自己维护】 */
    ex7?: string;

    /** 附加字段8【附加字段,项目自己维护】 */
    ex8?: string;

    /** 是否设施【是否设施：用于资产管理】 */
    facility?: boolean;

    /** 高度【单位：m】 */
    height?: number;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 长度【单位：m】 */
    length?: number;

    /** 水平【水平】 */
    level?: number;

    /** 位置【位置】 */
    location?: string;

    /** 经度【经度】 */
    longitude?: number;

    /** 养护等级分类【】 */
    maintainLevel?: string;

    /** 维护单位id【】 */
    maintainOrgId?: number;

    /** 养护类型【】 */
    maintainType?: string;

    /** 管理单位id【】 */
    manageOrgIds?: string;

    /** 管辖范围【】 */
    manageRange?: string;

    /** 材质【】 */
    material?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型视图脚本【模型视图脚本】 */
    modelViewScript?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检设备列表【】 */
    opInspectDeviceInfoDtos?: Array<api.GetOpInspectDeviceInfoDto>;

    /** 巡检内容【】 */
    opInspectTasks?: Array<api.OpInspectTask>;

    /** 运营单位【运营单位】 */
    operationCompany?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 方位【方向】 */
    position?: string;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 项目路段ID【项目路段ID】 */
    projectRoadId?: number;

    /** 项目路段名称【项目路段名称】 */
    projectRoadName?: string;

    /** 产权单位id【】 */
    propertyRightUnitId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 监管单位id【】 */
    regulatoryUnitId?: number;

    /** 备注【】 */
    remark?: string;

    /** 租赁状态【】 */
    rentType?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 房型【】 */
    roomType?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 起点【】 */
    startLocation?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 开始里程值【】 */
    startMileageValue?: number;

    /** 开始【开始】 */
    startPos?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施状态【】 */
    status?: string;

    /** 状态【】 */
    structureCondition?: string;

    /** 结构类型【结构类型】 */
    structureType?: string;

    /** 空间用途【】 */
    structureUsage?: string;

    /** 技术规范分类【】 */
    techCategory?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 类型【类型】 */
    type?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 视口【空间结构默认视口】 */
    viewpoint?: string;

    /** 宽度【单位：m】 */
    width?: number;
  }

  export class GetOpMaintainDeviceInfoDto {
    /** 基地ID【基地ID】 */
    baseId?: number;

    /** 基地名称【基地名称】 */
    baseName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期【】 */
    completeDate?: string;

    /** 组成编码【组成编码】 */
    componentCode?: string;

    /** 是否是施工期数据【是否是施工期数据】 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 设备分类id【关联sys_category根节点code:device_category】 */
    deviceCategoryId?: number;

    /** 设备分类名称【】 */
    deviceCategoryName?: string;

    /** 设备分类类型【设备、设施】 */
    deviceCategoryType?: string;

    /** 设备类型父节点名称【设备类型父节点名称】 */
    deviceParentType?: string;

    /** 设备类型父节点编码【设备类型父节点编码】 */
    deviceParentTypeCode?: string;

    /** 设备类型父节点ID【设备类型父节点ID】 */
    deviceParentTypeId?: number;

    /** 设备状态【设备状态】 */
    deviceState?: string;

    /** 机电系统id【】 */
    deviceSystemId?: number;

    /** 设备类型名称【设备类型名称】 */
    deviceType?: string;

    /** 设备类型code【设备类型code】 */
    deviceTypeCode?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 方位（仅指南线或北线）【】 */
    direction?: string;

    /** 文件ID【文件ID】 */
    docId?: number;

    /** 终点纬度【纬度】 */
    endLatitude?: number;

    /** 终点经度【经度】 */
    endLongitude?: number;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【】 */
    ex4?: string;

    /** 附加字段5【】 */
    ex5?: string;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 质保期【】 */
    expirationDate?: string;

    /** 在保状态【】 */
    expirationStatus?: string;

    /** 网关编码【网关编码】 */
    gatewayCode?: string;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 安装公司【安装公司】 */
    installCompany?: string;

    /** 安装日期【安装日期】 */
    installDate?: string;

    /** 安装位置【安装位置】 */
    installPosition?: string;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
    lifeHours?: number;

    /** 使用年限【】 */
    lifespan?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 运维商名称【运维商名称】 */
    maintenance?: string;

    /** 运维商ID【运维商ID】 */
    maintenanceId?: number;

    /** 厂商名称【厂商名称】 */
    manufacturer?: string;

    /** 厂商ID【厂商ID】 */
    manufacturerId?: number;

    /** 里程【里程】 */
    mileage?: string;

    /** 里程值（纯数字）【】 */
    mileageValue?: number;

    /** 模型文件编码【模型文件编码】 */
    modelFileCode?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型尺寸【模型尺寸】 */
    modelSize?: string;

    /** 监控【监控】 */
    monitor?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 号码【号码】 */
    num?: number;

    /** 养护项列表【】 */
    opMaintainTasks?: Array<api.OpMaintainTask>;

    /** 所属单位id【】 */
    orgIds?: string;

    /** 产品型号名称【产品型号名称】 */
    product?: string;

    /** 产品型号ID【产品型号ID】 */
    productId?: number;

    /** 项目名称【项目名称】 */
    project?: string;

    /** 相关项目ID【相关项目ID】 */
    projectId?: number;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 协议序列号【协议序列号】 */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 运行状态【】 */
    runningStatus?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 设备来源【】 */
    source?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 项目结构ID【项目结构ID】 */
    structureId?: number;

    /** 结构名称【结构名称】 */
    structureName?: string;

    /** 设备类型 */
    sysCategory?: api.SysCategory;

    /** 单位【单位】 */
    unit?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 使用日期【使用日期】 */
    useDate?: string;

    /** 设备使用率【设备使用率（0~1）】 */
    useRate?: number;

    /** 使用状态【使用状态】 */
    useState?: string;

    /** 使用类型【使用类型】 */
    useType?: string;

    /** 视口【设备默认视口配置】 */
    viewpoint?: string;

    /** 工点ID【工点ID】 */
    workPointId?: number;
  }

  export class GetOpMaintainOrderDeviceInfoDto {
    /** 通用字段：编码 */
    code?: string;

    /** 设备【】 */
    device?: api.Device;

    /** 设施设备id【】 */
    deviceId?: number;

    /** 养护结果列表【】 */
    getOpMaintainOrderResultDtos?: Array<api.GetOpMaintainOrderResultDto>;

    /** 养护设施设备完成时间【】 */
    maintainDeviceFinishTime?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 养护项列表【】 */
    opMaintainTasks?: Array<api.OpMaintainTask>;

    /** 养护工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施设备养护完成情况【】 */
    status?: string;

    /** 设备类型【】 */
    sysCategory?: api.SysCategory;
  }

  export class GetOpMaintainOrderInfoDto {
    /** 发起时间【】 */
    applyDate?: string;

    /** 发起人ID【】 */
    applyUserId?: number;

    /** 业务表单类型【业务表单类型】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 是否超时【】 */
    delay?: boolean;

    /** 实际结束时间【】 */
    endDate?: string;

    /** 设备内容列表【】 */
    getOpMaintainOrderDeviceInfoDtos?: Array<api.GetOpMaintainOrderDeviceInfoDto>;

    /** 记录ID */
    id?: number;

    /** 养护等级【】 */
    maintainLevel?: string;

    /** 养护类型【】 */
    maintainType?: string;

    /** 大字符串【】 */
    metadata?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 养护计划【】 */
    opMaintainPlan?: api.OpMaintainPlan;

    /** 养护班组【】 */
    opWorkingTeam?: api.OpWorkingTeam;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 班组名称【】 */
    opWorkingTeamName?: string;

    /** 执行人id【】 */
    operatorId?: number;

    /** 执行人名称【】 */
    operatorName?: string;

    /** 工单类型【】 */
    orderType?: string;

    /** 组织ID【】 */
    orgId?: number;

    /** 计划结束时间【】 */
    planEndDate?: string;

    /** 计划开始时间【】 */
    planStartDate?: string;

    /** 流程体ID【】 */
    processBodyId?: number;

    /** 流程ID【】 */
    processId?: string;

    /** 流程模板ID【】 */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 源code【】 */
    sourceCode?: string;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源类型【】 */
    sourceType?: string;

    /** 实际开始时间【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态【】 */
    status?: string;

    /** subId【】 */
    subId?: number;

    /** 养护人【】 */
    sysUser?: api.SysUser;

    /** 是否使用流程【】 */
    useProcess?: boolean;
  }

  export class GetOpMaintainOrderResultDto {
    /** 通用字段：编码 */
    code?: string;

    /** 附件id【】 */
    docInfoId?: number;

    /** 养护项【储存选择完成时的内容，防止id对应的巡检项更改】 */
    maintainTask?: string;

    /** 养护项完成结果【直接储存选项结果】 */
    maintainTaskChoice?: string;

    /** 养护项检查标准【直接储存结果字符串】 */
    maintainTaskStandard?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 养护工单设施设备id【】 */
    opMaintainOrderDeviceId?: number;

    /** 养护项id【】 */
    opMaintainTaskId?: number;

    /** 养护项完成结果id【】 */
    opMaintainTaskStandardChoiceId?: number;

    /** 工单【】 */
    opOrderId?: number;

    /** 养护标准【】 */
    opStandards?: Array<api.OpStandard>;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护项完成状态【】 */
    status?: string;

    /** 类型【】 */
    type?: string;
  }

  export class GroupUserReturnDto {
    /** 岗位 */
    duty?: string;

    /** 用户班组关联表id */
    id?: number;

    /** 是否为班组长 */
    isGroupLeader?: boolean;

    /** 手机号 */
    mobile?: string;

    /** 用户名 */
    name?: string;

    /** 组织名称 */
    orgName?: string;

    /** 头像 */
    photo?: string;

    /** 用户id */
    userId?: number;
  }

  export class HumanvehicleBindingListDto {
    /** 设备名称 */
    equipmentName?: string;

    /** 设备分类 */
    equipmentTypeName?: string;

    /** id */
    id?: number;

    /** 车牌 */
    licensePlate?: string;

    /** 绑定用户 */
    userList?: Array<api.SysUser>;
  }

  export class HumanvehicleBindingSaveVo {
    /** 设备id集合 */
    equipmentId?: number;

    /** 人员id集合 */
    userIds?: Array<number>;
  }

  export class Id {
    /** 主键ID */
    id: number;
  }

  export class Ids {
    /** ID列表 */
    ids: Array<number>;
  }

  export class JHGDTJdto {
    /** 计划id */
    planId?: number;

    /** 项目id */
    projectId?: number;

    /** 时间类型 */
    timeType?: string;

    /** 工单类型 */
    type?: string;
  }

  export class JHZTGX {
    /** 计划id */
    id?: number;

    /** 工单类型 */
    orderType?: string;

    /** 计划状态 */
    status?: string;
  }

  export class KJFLXDKJSL {
    /** 空间属性名称 */
    attribute?: string;

    /** 空间分类下空间数 */
    count?: number;

    /** 空间分类名称 */
    structureType?: string;
  }

  export class LZTDBJDSJdto {
    /** 警报判断【未处置/已处置（已消警）】 */
    alert?: boolean;

    /** 报警级别【一般报警为二级报警，严重报警为二级报警】 */
    alertLevel?: string;

    /** 报警级别（数字）【报警级别（数字）】 */
    alertLevelNo?: number;

    /** 警报状态【是否属实】 */
    alertStatus?: boolean;

    /** 报警类型【】 */
    alertType?: string;

    /** 设备通道ID【设备通道ID】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处理时间【处理时间】 */
    dealDate?: string;

    /** 处理状态【警报人工处理状态】 */
    dealStatus?: string;

    /** 处理人姓名【处理人姓名】 */
    dealUser?: string;

    /** 处理人ID【处理人ID】 */
    dealUserId?: number;

    /** 设备 */
    device?: api.Device;

    /** 设备编码 */
    deviceCode?: string;

    /** 设备ID【】 */
    deviceId?: number;

    /** 设备关联关系 */
    deviceLinksDtoList?: Array<api.SBGLGXFHDto>;

    /** 设备名称 */
    deviceName?: string;

    /** 设备类型名称 */
    deviceTypeName?: string;

    /** 应急工单id */
    emergencyOrderId?: number;

    /** 结束时间【结束时间】 */
    endDate?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 设备类型id */
    opEmergencyPlanList?: Array<api.OpEmergencyPlan>;

    /** 工单 */
    opOrder?: api.OpOrder;

    /** 工单编码 */
    orderCode?: string;

    /** 项目ID【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 开始时间【设备通道ID】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施ID【】 */
    structureId?: number;

    /** 空间名称 */
    structureName?: string;
  }

  export class Link {
    /** href */
    href?: string;

    /** templated */
    templated?: boolean;
  }

  export class ListOpInspectOrderDto {
    /** 工区id【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 到场截止时间【】 */
    arrivalEndTime?: string;

    /** 到场时效【】 */
    arrivalPrescripte?: string;

    /** 到场打卡时间【】 */
    arrivalTime?: string;

    /** 到场人员id【】 */
    arrivalUserId?: number;

    /** 到场人员名称【】 */
    arrivalUserName?: string;

    /** 审核人id【】 */
    auditUserId?: number;

    /** 审核人名称【】 */
    auditUserName?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 描述【描述】 */
    description?: string;

    /** 附件【】 */
    docId?: number;

    /** 巡视计划结束时间【】 */
    endTime?: string;

    /** 执行结束时间【】 */
    executeEndTime?: string;

    /** 执行开始时间【】 */
    executeStartTime?: string;

    /** 处理时效【】 */
    handlePrescripte?: string;

    /** 巡视周期【】 */
    inspectCycle?: string;

    /** 巡检频次【】 */
    inspectCycleName?: string;

    /** 巡检类型【】 */
    inspectType?: string;

    /** 巡视方式 */
    inspectWay?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 工单【】 */
    opOrder?: api.OpOrder;

    /** 工单id【】 */
    opOrderId?: number;

    /** 工单来源【】 */
    orderSource?: string;

    /** 打卡点数量【】 */
    pointCount?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 工单来源id【】 */
    sourceId?: number;

    /** 巡视计划开始时间【】 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态【】 */
    status?: string;

    /** 巡检人【】 */
    sysUser?: api.SysUser;

    /** 巡检班组【】 */
    workingTeam?: api.OpWorkingTeam;
  }

  export class ListOpInspectPlanDto {
    /** 工区id【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 审核人id【】 */
    auditUserId?: number;

    /** 审核人员【】 */
    auditUserName?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 创建人员 */
    createUserId?: number;

    /** cron表达式【】 */
    cron?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 结束日期【】 */
    endDate?: string;

    /** 结束日期时间戳 */
    endDateTimeStamp?: number;

    /** 巡视周期【】 */
    inspectCycle?: string;

    /** 巡检执行时间名称【】 */
    inspectCycleName?: string;

    /** 巡视频次【】 */
    inspectTimes?: number;

    /** 巡视频次字典【】 */
    inspectTimesDic?: string;

    /** 巡检周期名称【】 */
    inspectTimesName?: string;

    /** 巡检类型【】 */
    inspectType?: string;

    /** 巡视方式【】 */
    inspectWay?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或编码/只用作模糊查询 */
    nameOrCode?: string;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 执行人id【】 */
    operatorId?: number;

    /** 巡检人 */
    operatorName?: string;

    /** 计划使用时间【】 */
    planUseTime?: number;

    /** 计划消耗时间单位【】 */
    planUseTimeUnit?: string;

    /** 打开点数量【】 */
    pointCount?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 审核意见【】 */
    remark?: string;

    /** 开始日期【】 */
    startDate?: string;

    /** 开始日期时间戳 */
    startDateTimeStamp?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 计划状态【】 */
    status?: string;

    /** 养护班组 */
    workingTeam?: api.OpWorkingTeam;
  }

  export class ListOpMaintainOrderDto {
    /** 通用字段：编码 */
    code?: string;

    /** 养护频次【】 */
    inspectCycleName?: string;

    /** 养护等级【】 */
    maintainLevel?: string;

    /** 养护类型【】 */
    maintainType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 工单【】 */
    opOrder?: api.OpOrder;

    /** 工单id【】 */
    opOrderId?: number;

    /** 工单来源【】 */
    orderSource?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 工单来源的计划id【】 */
    sourcePlanId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护人【】 */
    sysUser?: api.SysUser;

    /** 养护班组【】 */
    workingTeam?: api.OpWorkingTeam;
  }

  export class ListOpMaintainPlanDto {
    /** 通用字段：编码 */
    code?: string;

    /** cron表达式【】 */
    cron?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 计划结束时间【】 */
    endDate?: string;

    /** 养护行时间名称【】 */
    maintainCycleName?: string;

    /** 养护计划等级【】 */
    maintainLevel?: string;

    /** 养护计划频次字典【】 */
    maintainTimesDic?: string;

    /** 养护周期名称【】 */
    maintainTimesName?: string;

    /** 养护类型【】 */
    maintainType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或编码/只用作模糊查询 */
    nameOrCode?: string;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 养护人id【】 */
    operatorId?: number;

    /** 养护人【】 */
    operatorName?: string;

    /** 计划使用时间【】 */
    planUseTime?: number;

    /** 计划使用时间单位【】 */
    planUseTimeUnit?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始时间【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护计划状态【】 */
    status?: string;

    /** 设备类型【】 */
    sysCategoryId?: number;

    /** 养护班组 */
    workingTeam?: api.OpWorkingTeam;
  }

  export class ListOpMaintainTaskDto {
    /** 通用字段：编码 */
    code?: string;

    /** 设备类型列表【】 */
    deviceTypeList?: Array<api.SysCategory>;

    /** 是否必填【】 */
    forced?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 判断标准code【】 */
    standardCode?: string;

    /** 判断标准描述【】 */
    standardDetail?: string;

    /** 养护项判断标准列表 */
    standardList?: Array<api.OpStandard>;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护项类型【】 */
    taskType?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class LocalTime {
    /** hour */
    hour?: string;

    /** minute */
    minute?: string;

    /** nano */
    nano?: number;

    /** second */
    second?: string;
  }

  export class Location {
    /** address */
    address?: string;

    /** cityId */
    cityId?: number;

    /** countyId */
    countyId?: number;

    /** detailAddress */
    detailAddress?: string;

    /** latitude */
    latitude?: number;

    /** longitude */
    longitude?: number;

    /** provinceId */
    provinceId?: number;

    /** streetId */
    streetId?: number;
  }

  export class LoginCodeDto {
    /** loginCode */
    loginCode?: string;
  }

  export class Manufacturer {
    /** 全地址 */
    address?: string;

    /** 城市ID */
    cityId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 联系人 */
    contact?: string;

    /** 区县ID */
    countyId?: number;

    /** 详细地址 */
    detailAddress?: string;

    /** 纬度 */
    latitude?: number;

    /** location */
    location?: api.Location;

    /** 经度 */
    longitude?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 联系电话 */
    phone?: string;

    /** 省份ID */
    provinceId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 街道乡镇ID */
    streetId?: number;
  }

  export class MasterEntity {
    /** 通用字段：编码 */
    code?: api.Serializable;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class MeasureAndAlertPointConfigDto {
    /** 多级报警配置列表 */
    alertConfigList?: Array<api.AlertPointConfig>;

    /** 测点 */
    measurePoint?: api.MeasurePoint;
  }

  export class MeasureAndChannelDto {
    /** 通道名称 */
    channelName?: string;

    /** 通道编码 */
    code?: string;

    /** 测点id */
    measurePointId?: number;

    /** 测点名称 */
    name?: string;

    /** 测点值 */
    value?: string;
  }

  export class MeasureAndConfigDto {
    /** 多级报警配置列表 */
    alertConfigList?: Array<api.AlertPointConfig>;

    /** 测点配置列表 */
    configList?: Array<api.MeasurePointConfig>;

    /** 控制配置列表 */
    controlConfigList?: Array<api.ControlPointConfig>;

    /** 测点 */
    measurePoint?: api.MeasurePoint;
  }

  export class MeasurePoint {
    /** 报警标志【为测点增加报警标志】 */
    alert?: boolean;

    /** 通用字段：编码 */
    code?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 记录ID */
    id?: number;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 最大限制【最大限制】 */
    maxLimit?: number;

    /** 最大值【最大值】 */
    maxValue?: number;

    /** 关联监测参数ID【用于控制参数作用的监测参数】 */
    measurePointId?: number;

    /** 最小限制【最小限制】 */
    minLimit?: number;

    /** 最小值【最小值】 */
    minValue?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 周期【周期】 */
    period?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 标准【标准】 */
    standard?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型【类型】 */
    type?: string;

    /** 单位【单位】 */
    unit?: string;

    /** 是否故障报警【】 */
    useFault?: boolean;
  }

  export class MeasurePointConfig {
    /** 通用字段：编码 */
    code?: string;

    /** 图标编码【】 */
    iconCode?: string;

    /** 图标颜色【】 */
    iconColor?: string;

    /** 测点id【】 */
    measurePointId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位状态【】 */
    resetState?: boolean;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 信号值【】 */
    value?: string;

    /** 报警颜色【】 */
    warnColor?: string;
  }

  export class MeasurePointQueryDto {
    /** deviceTypeCode */
    deviceTypeCode?: string;

    /** 主键ID */
    id: number;

    /** name */
    name?: string;

    /** type */
    type?: string;
  }

  export class MechatronicsTopicVo {
    /** 设施 id */
    facilityID?: number;

    /** 项目id */
    projectId?: number;
  }

  export class ModelAndView {
    /** empty */
    empty?: boolean;

    /** model */
    model?: object;

    /** modelMap */
    modelMap?: ObjectMap<any, object>;

    /** reference */
    reference?: boolean;

    /** status */
    status?:
      | 'ACCEPTED'
      | 'ALREADY_REPORTED'
      | 'BAD_GATEWAY'
      | 'BAD_REQUEST'
      | 'BANDWIDTH_LIMIT_EXCEEDED'
      | 'CHECKPOINT'
      | 'CONFLICT'
      | 'CONTINUE'
      | 'CREATED'
      | 'DESTINATION_LOCKED'
      | 'EXPECTATION_FAILED'
      | 'FAILED_DEPENDENCY'
      | 'FORBIDDEN'
      | 'FOUND'
      | 'GATEWAY_TIMEOUT'
      | 'GONE'
      | 'HTTP_VERSION_NOT_SUPPORTED'
      | 'IM_USED'
      | 'INSUFFICIENT_SPACE_ON_RESOURCE'
      | 'INSUFFICIENT_STORAGE'
      | 'INTERNAL_SERVER_ERROR'
      | 'I_AM_A_TEAPOT'
      | 'LENGTH_REQUIRED'
      | 'LOCKED'
      | 'LOOP_DETECTED'
      | 'METHOD_FAILURE'
      | 'METHOD_NOT_ALLOWED'
      | 'MOVED_PERMANENTLY'
      | 'MOVED_TEMPORARILY'
      | 'MULTIPLE_CHOICES'
      | 'MULTI_STATUS'
      | 'NETWORK_AUTHENTICATION_REQUIRED'
      | 'NON_AUTHORITATIVE_INFORMATION'
      | 'NOT_ACCEPTABLE'
      | 'NOT_EXTENDED'
      | 'NOT_FOUND'
      | 'NOT_IMPLEMENTED'
      | 'NOT_MODIFIED'
      | 'NO_CONTENT'
      | 'OK'
      | 'PARTIAL_CONTENT'
      | 'PAYLOAD_TOO_LARGE'
      | 'PAYMENT_REQUIRED'
      | 'PERMANENT_REDIRECT'
      | 'PRECONDITION_FAILED'
      | 'PRECONDITION_REQUIRED'
      | 'PROCESSING'
      | 'PROXY_AUTHENTICATION_REQUIRED'
      | 'REQUESTED_RANGE_NOT_SATISFIABLE'
      | 'REQUEST_ENTITY_TOO_LARGE'
      | 'REQUEST_HEADER_FIELDS_TOO_LARGE'
      | 'REQUEST_TIMEOUT'
      | 'REQUEST_URI_TOO_LONG'
      | 'RESET_CONTENT'
      | 'SEE_OTHER'
      | 'SERVICE_UNAVAILABLE'
      | 'SWITCHING_PROTOCOLS'
      | 'TEMPORARY_REDIRECT'
      | 'TOO_EARLY'
      | 'TOO_MANY_REQUESTS'
      | 'UNAUTHORIZED'
      | 'UNAVAILABLE_FOR_LEGAL_REASONS'
      | 'UNPROCESSABLE_ENTITY'
      | 'UNSUPPORTED_MEDIA_TYPE'
      | 'UPGRADE_REQUIRED'
      | 'URI_TOO_LONG'
      | 'USE_PROXY'
      | 'VARIANT_ALSO_NEGOTIATES';

    /** view */
    view?: api.View;

    /** viewName */
    viewName?: string;
  }

  export class MonitorDataDto {
    /** 数据时间戳 */
    time?: string;

    /** 数据值 */
    value?: object;
  }

  export class NormalDeviceReqDto {
    /** 目标设备类型id */
    deviceTypeId?: number;

    /** 设备名称或code */
    nameOrCode?: string;

    /** 项目id */
    projectId?: number;

    /** 目标设备ids */
    structureIds?: Array<number>;
  }

  export class NormalDeviceResDto {
    /** 通用字段：编码 */
    code?: string;

    /** 目标设备code */
    deviceCode?: string;

    /** 目标设备Id */
    deviceId?: number;

    /** 目标设备名称 */
    deviceName?: string;

    /** 目标设备类型code */
    deviceTypeCode?: string;

    /** 目标设备类型Id */
    deviceTypeId?: string;

    /** 目标设备类型名称 */
    deviceTypeName?: string;

    /** 是否启用【】 */
    enable?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 常规管控方式:定时管控:timed_control 监测数值管控:monitor_num_control【】 */
    regularControlType?: string;

    /** 源设备id【】 */
    sourceDeviceId?: number;

    /** 源设备测控设备类型id【】 */
    sourceDeviceTypeId?: number;

    /** 源设备空间id【】 */
    sourceStructureId?: number;

    /** 目标设备起始里程 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 目标设备空间Id */
    structureId?: string;

    /** 目标设备空间名称 */
    structureName?: string;

    /** 目标设备id【】 */
    targetDeviceId?: number;

    /** 目标设备测控设备类型id【】 */
    targetDeviceTypeId?: number;

    /** 目标设备空间id【】 */
    targetStructureId?: number;
  }

  export class OpAlert {
    /** 报警状态【】 */
    alert?: boolean;

    /** 报警分类【】 */
    alertCategory?: string;

    /** 报警颜色【】 */
    alertColor?: string;

    /** 报警级别名称【】 */
    alertLevel?: string;

    /** 报警级别（数字）【】 */
    alertLevelNo?: number;

    /** 是否属实【】 */
    alertStatus?: boolean;

    /** 报警类型【不同报警来源下的报警类型】 */
    alertType?: string;

    /** 报警指数【】 */
    alertValue?: number;

    /** 设备通道ID【】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处置时间【】 */
    dealDate?: string;

    /** 处置状态【】 */
    dealStatus?: string;

    /** 处置方式【】 */
    dealType?: string;

    /** 设备ID【】 */
    deviceId?: number;

    /** 文档id【图片/视频】 */
    docId?: number;

    /** 结束时间【】 */
    endDate?: string;

    /** 结束纬度【】 */
    endLatitude?: number;

    /** 结束经度【】 */
    endLongitude?: number;

    /** 结束里称号【】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 事件id【】 */
    opEmergencyId?: number;

    /** 项目ID【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 来源id【】 */
    sourceId?: string;

    /** 报警来源类型【】 */
    sourceType?: string;

    /** 开始时间【】 */
    startDate?: string;

    /** 开始纬度【】 */
    startLatitude?: number;

    /** 开始经度【】 */
    startLongitude?: number;

    /** 开始里称号【】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 开始方向路段Id【】 */
    startStructureId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 遥信报警释义【】 */
    strAlertValue?: string;

    /** 空间ID【】 */
    structureId?: number;

    /** 多空间Id【所占车道】 */
    structureIds?: string;

    /** 空间名称【】 */
    structureName?: string;

    /** 车辆id【】 */
    trafficVehicleId?: number;
  }

  export class OpAlertBindEventDto {
    /** 报警id */
    opAlertId?: number;

    /** 事件id */
    opEmergencyId?: boolean;
  }

  export class OpAlertCountMileageDto {
    /** 里程 */
    code?: string;

    /** 数量 */
    count?: number;

    /** 里程id */
    id?: number;

    /** 里程 */
    mileage?: string;

    /** 里程值 */
    mileageValue?: number;

    /** 类型 */
    type?: string;
  }

  export class OpAlertCountMonthDto {
    /** 数量 */
    count?: number;

    /** 月份 */
    month?: number;

    /** 年份 */
    year?: number;
  }

  export class OpAlertCountSourceTypeDto {
    /** 来源类型编码 */
    code?: string;

    /** 数量 */
    count?: number;

    /** 来源类型名称 */
    name?: string;
  }

  export class OpAlertCountYearDto {
    /** 处置用时 */
    avgTime?: number;

    /** 数量 */
    count?: number;

    /** 未完成数量 */
    notOverAlertNumber?: number;

    /** 来源类型统计 */
    sourceTypeList?: Array<api.OpAlertCountSourceTypeDto>;
  }

  export class OpAlertCurrentWeatherResDto {
    /** 自建气象站设备列表 */
    awsDeviceList?: Array<api.TrafficAwsDeviceResDto>;

    /** 路段编码 */
    code?: string;

    /** 结束里称号【】 */
    endMileage?: string;

    /** 结束里程值【】 */
    endMileageValue?: number;

    /** 路段Id */
    id?: string;

    /** 路段名称 */
    name?: string;

    /** 报警信息 */
    opAlertList?: Array<api.OpAlertWeatherDto>;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程值【】 */
    startMileageValue?: number;

    /** 气象环境信息 */
    weatherData?: object;

    /** 气象预警设备列表 */
    weatherDeviceList?: Array<api.OpAlertWeatherDeviceResDto>;
  }

  export class OpAlertDealDto {
    /** 是否消警 */
    alert?: boolean;

    /** 是否属实 */
    alertStatus?: boolean;

    /** 业务id【】 */
    businessId?: number;

    /** 业务类型【】 */
    businessType?: string;

    /** 处置内容【】 */
    content?: string;

    /** 处置人id【】 */
    createUserId?: number;

    /** 处置人【】 */
    createUserName?: string;

    /** 处置类型 */
    dealStatus?: string;

    /** 处置方式 */
    dealType?: string;

    /** id */
    id?: number;
  }

  export class OpAlertDealStatusDto {
    /** 已处置 */
    processedCount?: number;

    /** 未处置 */
    unprocessedCount?: number;
  }

  export class OpAlertDeviceHistoryFaultReqDto {
    /** 设备Id */
    deviceId?: number;

    /** 项目Id */
    projectId?: number;
  }

  export class OpAlertDeviceReqDto {
    /** 设备状态 */
    alertType?: string;

    /** 设备名称 */
    deviceName?: string;

    /** 设备类型编码 */
    deviceTypeCodes?: Array<string>;

    /** 结束里程号Id */
    endMileageId?: number;

    /** 排除设备类型编码 */
    exclDeviceTypeCodes?: Array<string>;

    /** 项目ID */
    projectId?: number;

    /** 开始里程号Id【开始里程】 */
    startMileageId?: number;

    /** 空间ids */
    structureIds?: Array<number>;
  }

  export class OpAlertDeviceResDto {
    /** 报警类型 */
    alertType?: string;

    /** 基地ID【基地ID】 */
    baseId?: number;

    /** 基地名称【基地名称】 */
    baseName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期【】 */
    completeDate?: string;

    /** 组成编码【组成编码】 */
    componentCode?: string;

    /** 是否是施工期数据【是否是施工期数据】 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 设备分类id【关联sys_category根节点code:device_category】 */
    deviceCategoryId?: number;

    /** 设备分类名称【】 */
    deviceCategoryName?: string;

    /** 设备分类类型【设备、设施】 */
    deviceCategoryType?: string;

    /** 设备类型父节点名称【设备类型父节点名称】 */
    deviceParentType?: string;

    /** 设备类型父节点编码【设备类型父节点编码】 */
    deviceParentTypeCode?: string;

    /** 设备类型父节点ID【设备类型父节点ID】 */
    deviceParentTypeId?: number;

    /** 设备状态【设备状态】 */
    deviceState?: string;

    /** 机电系统id【】 */
    deviceSystemId?: number;

    /** 设备类型名称【设备类型名称】 */
    deviceType?: string;

    /** 设备类型code【设备类型code】 */
    deviceTypeCode?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 方位（仅指南线或北线）【】 */
    direction?: string;

    /** 文件ID【文件ID】 */
    docId?: number;

    /** 终点纬度【纬度】 */
    endLatitude?: number;

    /** 终点经度【经度】 */
    endLongitude?: number;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【】 */
    ex4?: string;

    /** 附加字段5【】 */
    ex5?: string;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 质保期【】 */
    expirationDate?: string;

    /** 在保状态【】 */
    expirationStatus?: string;

    /** 网关编码【网关编码】 */
    gatewayCode?: string;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 安装公司【安装公司】 */
    installCompany?: string;

    /** 安装日期【安装日期】 */
    installDate?: string;

    /** 安装位置【安装位置】 */
    installPosition?: string;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
    lifeHours?: number;

    /** 使用年限【】 */
    lifespan?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 运维商名称【运维商名称】 */
    maintenance?: string;

    /** 运维商ID【运维商ID】 */
    maintenanceId?: number;

    /** 厂商名称【厂商名称】 */
    manufacturer?: string;

    /** 厂商ID【厂商ID】 */
    manufacturerId?: number;

    /** 里程【里程】 */
    mileage?: string;

    /** 里程值（纯数字）【】 */
    mileageValue?: number;

    /** 模型文件编码【模型文件编码】 */
    modelFileCode?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型尺寸【模型尺寸】 */
    modelSize?: string;

    /** 监控【监控】 */
    monitor?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 号码【号码】 */
    num?: number;

    /** 报警id【】 */
    opAlertId?: number;

    /** 故障Ids */
    opDiseaseOrderIds?: string;

    /** 所属单位id【】 */
    orgIds?: string;

    /** 产品型号名称【产品型号名称】 */
    product?: string;

    /** 产品型号ID【产品型号ID】 */
    productId?: number;

    /** 项目名称【项目名称】 */
    project?: string;

    /** 相关项目ID【相关项目ID】 */
    projectId?: number;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 协议序列号【协议序列号】 */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 运行状态【】 */
    runningStatus?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 设备来源【】 */
    source?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 项目结构ID【项目结构ID】 */
    structureId?: number;

    /** 结构名称【结构名称】 */
    structureName?: string;

    /** 单位【单位】 */
    unit?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 使用日期【使用日期】 */
    useDate?: string;

    /** 设备使用率【设备使用率（0~1）】 */
    useRate?: number;

    /** 使用状态【使用状态】 */
    useState?: string;

    /** 使用类型【使用类型】 */
    useType?: string;

    /** 视口【设备默认视口配置】 */
    viewpoint?: string;

    /** 工点ID【工点ID】 */
    workPointId?: number;
  }

  export class OpAlertDeviceTypeDto {
    /** 设备类型code */
    deviceCode?: string;

    /** 设备类型Id */
    deviceTypeId?: number;

    /** 设备类型名称 */
    deviceTypeName?: string;

    /** 设备故障数量 */
    faultCount?: number;

    /** 设备正常数量 */
    normalCount?: number;

    /** 设备离线数量 */
    offlineCount?: number;
  }

  export class OpAlertDeviceTypeResDto {
    /** 设备类型下状态统计List */
    deviceTypeStatusList?: Array<api.OpAlertDeviceTypeDto>;

    /** 所有设备故障数量 */
    faultCount?: number;

    /** 所有设备正常数量 */
    normalCount?: number;

    /** 所有设备离线数量 */
    offlineCount?: number;
  }

  export class OpAlertDeviceTypeStatusReqDto {
    /** 项目ID */
    projectId?: number;

    /** 空间ids */
    structureIds?: Array<number>;
  }

  export class OpAlertDto {
    /** 报警状态【】 */
    alert?: boolean;

    /** 报警分类【】 */
    alertCategory?: string;

    /** 报警颜色【】 */
    alertColor?: string;

    /** 报警次数 */
    alertCount?: number;

    /** 报警级别名称【】 */
    alertLevel?: string;

    /** 报警级别（数字）【】 */
    alertLevelNo?: number;

    /** 报警信息 */
    alertMsg?: string;

    /** 是否属实【】 */
    alertStatus?: boolean;

    /** 报警类型【不同报警来源下的报警类型】 */
    alertType?: string;

    /** 报警指数【】 */
    alertValue?: number;

    /** 关联摄像头列表 */
    cameraList?: Array<api.Device>;

    /** 指标编码 */
    channelCode?: string;

    /** 设备通道ID【】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 编码正则表达式 */
    codeRegexp?: string;

    /** 处置时间【】 */
    dealDate?: string;

    /** 处置状态【】 */
    dealStatus?: string;

    /** 处置方式【】 */
    dealType?: string;

    /** 设备编码 */
    deviceCode?: string;

    /** 设备方向 */
    deviceDirection?: string;

    /** 设备Id */
    deviceId?: number;

    /** 设备里称号 */
    deviceMileage?: string;

    /** 设备名称 */
    deviceName?: string;

    /** 设备类型 */
    deviceTypeId?: number;

    /** 设备类型名称 */
    deviceTypeName?: string;

    /** 文档id【图片/视频】 */
    docId?: number;

    /** 结束时间【】 */
    endDate?: string;

    /** 结束纬度【】 */
    endLatitude?: number;

    /** 结束经度【】 */
    endLongitude?: number;

    /** 结束里称号【】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 排除来源类型 */
    exclSourceTypes?: Array<string>;

    /** 图片地址 */
    imageUrl?: string;

    /** 指标名称 */
    indexName?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 同一类报警Ids */
    opAlertIds?: Array<number>;

    /** 事件id【】 */
    opEmergencyId?: number;

    /** 项目ID【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 路段类型 */
    sectionType?: string;

    /** 来源id【】 */
    sourceId?: string;

    /** 报警来源类型【】 */
    sourceType?: string;

    /** 来源类型编码 */
    sourceTypeCode?: string;

    /** 开始时间【】 */
    startDate?: string;

    /** 开始纬度【】 */
    startLatitude?: number;

    /** 开始经度【】 */
    startLongitude?: number;

    /** 开始里称号【】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 开始方向路段Id【】 */
    startStructureId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 遥信报警释义【】 */
    strAlertValue?: string;

    /** 空间编码 */
    structureCode?: string;

    /** 空间结束里称号 */
    structureEndMileage?: string;

    /** 空间ID【】 */
    structureId?: number;

    /** 多空间Id列表查询 */
    structureIdList?: Array<number>;

    /** 多空间Id【所占车道】 */
    structureIds?: string;

    /** 空间名称 */
    structureName?: string;

    /** 多个空间（所占车道）名称 */
    structureNames?: string;

    /** 空间开始里称号 */
    structureStartMileage?: string;

    /** 车辆id【】 */
    trafficVehicleId?: number;

    /** 车辆标签 */
    vehicleLabel?: string;

    /** 查询车辆标签列表 */
    vehicleLabelList?: Array<string>;

    /** 关联车辆列表 */
    vehicleList?: Array<api.TrafficVehicle>;

    /** 车牌号 */
    vehiclePlate?: string;

    /** 车辆类型 */
    vehicleType?: string;

    /** 查询车辆类型列表 */
    vehicleTypeList?: Array<string>;

    /** 视频地址 */
    videoUrl?: string;
  }

  export class OpAlertFutureWeatherByLevelResDto {
    /** 报警颜色【】 */
    alertColor?: string;

    /** 报警级别名称【】 */
    alertLevel?: string;

    /** 报警级别（数字）【】 */
    alertLevelNo?: number;

    /** 统计数量 */
    countNum?: number;
  }

  export class OpAlertFutureWeatherReqDto {
    /** 预警等级 */
    alertLevelNoList?: Array<number>;

    /** 预警类型 */
    alertTypeList?: Array<string>;

    /** 项目ID */
    projectId?: number;
  }

  export class OpAlertFutureWeatherResDto {
    /** 报警标志【为测点增加报警标志】 */
    alert?: boolean;

    /** 报警颜色【】 */
    alertColor?: string;

    /** 预警Id */
    alertId?: number;

    /** 报警级别【一般报警为二级报警，严重报警为二级报警】 */
    alertLevel?: string;

    /** 报警级别（数字）【报警级别（数字）】 */
    alertLevelNo?: number;

    /** 报警类型【不同报警来源下的报警类型】 */
    alertType?: string;

    /** 路段编码 */
    code?: string;

    /** 结束时间 */
    endDate?: string;

    /** 结束里称号【】 */
    endMileage?: string;

    /** 结束里程值【】 */
    endMileageValue?: number;

    /** 路段Id */
    id?: number;

    /** 路段名称 */
    name?: string;

    /** 开始时间 */
    startDate?: string;

    /** 开始纬度【】 */
    startLatitude?: number;

    /** 开始经度【】 */
    startLongitude?: number;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程值【】 */
    startMileageValue?: number;
  }

  export class OpAlertInfoDto {
    /** 报警状态【】 */
    alert?: boolean;

    /** 报警分类【】 */
    alertCategory?: string;

    /** 报警颜色【】 */
    alertColor?: string;

    /** 报警级别名称【】 */
    alertLevel?: string;

    /** 报警级别（数字）【】 */
    alertLevelNo?: number;

    /** 是否属实【】 */
    alertStatus?: boolean;

    /** 报警类型【不同报警来源下的报警类型】 */
    alertType?: string;

    /** 类型或等级名称 */
    alertTypeOrLevel?: string;

    /** 报警指数【】 */
    alertValue?: number;

    /** 摄像头ID */
    cameraId?: number;

    /** 设备通道ID【】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处置时间【】 */
    dealDate?: string;

    /** 处置状态【】 */
    dealStatus?: string;

    /** 处置方式【】 */
    dealType?: string;

    /** 设备ID */
    deviceId?: number;

    /** 设备名称 */
    deviceName?: string;

    /** 文档id【图片/视频】 */
    docId?: number;

    /** 结束时间【】 */
    endDate?: string;

    /** 结束纬度【】 */
    endLatitude?: number;

    /** 结束经度【】 */
    endLongitude?: number;

    /** 结束里称号【】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 车道名称 */
    laneName?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 故障/病害工单信息 */
    opDiseaseOrderList?: Array<api.OpDiseaseOrderRelateListDto>;

    /** 事件id【】 */
    opEmergencyId?: number;

    /** 事件信息 */
    opEmergencyList?: Array<api.OpEmergencyPageListDto>;

    /** 项目ID【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 路段方向名称 */
    roadDirection?: string;

    /** 路段方向id */
    roadDirectionId?: number;

    /** 路段id */
    roadId?: number;

    /** 路段名称 */
    roadName?: string;

    /** 来源id【】 */
    sourceId?: string;

    /** 报警来源类型【】 */
    sourceType?: string;

    /** 报警来源类型名称 */
    sourceTypeName?: string;

    /** 开始时间【】 */
    startDate?: string;

    /** 开始纬度【】 */
    startLatitude?: number;

    /** 开始经度【】 */
    startLongitude?: number;

    /** 开始里称号【】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 开始方向路段Id【】 */
    startStructureId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 遥信报警释义【】 */
    strAlertValue?: string;

    /** 空间ID【】 */
    structureId?: number;

    /** 多空间Id【所占车道】 */
    structureIds?: string;

    /** 空间分解名称【位置】 */
    structureName?: string;

    /** 车辆id【】 */
    trafficVehicleId?: number;
  }

  export class OpAlertLargeScreenListDto {
    /** 报警颜色 */
    alertColor?: string;

    /** 类型或等级名称 */
    alertTypeOrLevel?: string;

    /** 构建小类编码 */
    categoryCode?: string;

    /** 构建小类ID */
    categoryId?: string;

    /** 构建小类名称 */
    categoryName?: string;

    /** 构建大类编码 */
    categoryParentCode?: string;

    /** 构建大类ID */
    categoryParentId?: string;

    /** 构建大类名称 */
    categoryParentName?: string;

    /** 报警处置状态 */
    dealStatus?: string;

    /** 处置类型 */
    dealType?: string;

    /** 设备名 */
    deviceName?: string;

    /** 结束里程号 */
    endMileage?: string;

    /** 附加字段7 */
    ex7?: string;

    /** 附加字段8 */
    ex8?: string;

    /** 报警ID */
    id?: number;

    /** 里程号 */
    mileage?: string;

    /** 工单编码 */
    orderCode?: string;

    /** 工单来源编码 */
    orderSourceType?: string;

    /** 道路ID */
    roadId?: number;

    /** 报警来源ID */
    sourceId?: string;

    /** 报警来源类型 */
    sourceType?: string;

    /** 报警来源类型名称 */
    sourceTypeName?: string;

    /** 报警时间 */
    startDate?: string;

    /** 开始里程号 */
    startMileage?: string;

    /** 空间分解id */
    structureId?: number;

    /** 空间分解名称【位置】 */
    structureName?: string;
  }

  export class OpAlertLargeScreenVo {
    /** 报警状态【】 */
    alert?: boolean;

    /** 报警分类【】 */
    alertCategory?: string;

    /** 报警颜色【】 */
    alertColor?: string;

    /** 预警id */
    alertIds?: Array<number>;

    /** 报警级别名称【】 */
    alertLevel?: string;

    /** 报警级别（数字）【】 */
    alertLevelNo?: number;

    /** 是否属实【】 */
    alertStatus?: boolean;

    /** 报警类型【不同报警来源下的报警类型】 */
    alertType?: string;

    /** 报警指数【】 */
    alertValue?: number;

    /** 空间分解属性 */
    attribute?: string;

    /** 设备通道ID【】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 构建小类 */
    constructionId?: string;

    /** 构建大类 */
    constructionParentId?: string;

    /** 对比时间【】 */
    contrastTime?: string;

    /** 处置时间【】 */
    dealDate?: string;

    /** 报警处置状态 */
    dealStatus?: string;

    /** 处置方式【】 */
    dealType?: string;

    /** 设备ID【】 */
    deviceId?: number;

    /** 文档id【图片/视频】 */
    docId?: number;

    /** 结束时间【】 */
    endDate?: string;

    /** 结束纬度【】 */
    endLatitude?: number;

    /** 结束经度【】 */
    endLongitude?: number;

    /** 结束里称号【】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 结束时间【】 */
    endTime?: string;

    /** 记录ID */
    id?: number;

    /** 是否火灾监测报警 */
    isFireSourceType?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 事件id【】 */
    opEmergencyId?: number;

    /** 项目id */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 道路类型 */
    roadType?: string;

    /** 来源id【】 */
    sourceId?: string;

    /** 报警来源类型 */
    sourceType?: string;

    /** 开始时间【】 */
    startDate?: string;

    /** 开始纬度【】 */
    startLatitude?: number;

    /** 开始经度【】 */
    startLongitude?: number;

    /** 开始里称号【】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 开始方向路段Id【】 */
    startStructureId?: number;

    /** 开始时间【】 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 遥信报警释义【】 */
    strAlertValue?: string;

    /** 空间ID【】 */
    structureId?: number;

    /** 多空间Id【所占车道】 */
    structureIds?: string;

    /** 空间名称【】 */
    structureName?: string;

    /** 车辆id【】 */
    trafficVehicleId?: number;

    /** 隧道id列表 */
    tunnelStructureIds?: Array<number>;
  }

  export class OpAlertLevelDto {
    /** 五级报警 */
    alertLevelFive?: number;

    /** 四级报警 */
    alertLevelFour?: number;

    /** 一级报警 */
    alertLevelOne?: number;

    /** 七级报警 */
    alertLevelSeven?: number;

    /** 六级报警 */
    alertLevelSix?: number;

    /** 三级报警 */
    alertLevelThree?: number;

    /** 二级报警 */
    alertLevelTwo?: number;
  }

  export class OpAlertMonthContrastDto {
    /** 当前选中对比时间 */
    contrastTime?: string;

    /** 数量 */
    count?: number;

    /** 环比上月【正数为上升，负数为下降】 */
    ratioMonth?: number;

    /** 同比去年【正数为上升，负数为下降】 */
    ratioYear?: number;
  }

  export class OpAlertRiskyCongestedReqDto {
    /** 项目ID */
    projectId?: number;

    /** 来源类型 */
    sourceType?: string;
  }

  export class OpAlertSectionReqDto {
    /** 时间 */
    date?: string;

    /** 报警处置状态 */
    dealStatus?: string;

    /** 项目ID */
    projectId?: number;

    /** 项目ID */
    structureIds?: Array<number>;
  }

  export class OpAlertSectionResDto {
    /** 统计数量 */
    countNum?: number;

    /** 时间 */
    date?: string;

    /** 小时 */
    hour?: number;
  }

  export class OpAlertStructureReqDto {
    /** 报警分类【】 */
    alertCategory?: string;

    /** 处置类型 */
    dealStatus?: string;

    /** 事件状态 */
    emergencyStatus?: string;

    /** 项目ID */
    projectId?: number;

    /** 报警来源类型【】 */
    sourceType?: string;

    /** 空间ID */
    structureIds?: Array<number>;

    /** 特殊空间ids */
    trafficSegmentIds?: Array<number>;
  }

  export class OpAlertStructureResDto {
    /** 报警总数 */
    alertNumber?: number;

    /** 天气报警总数 */
    alertWeatherNumber?: number;

    /** 事件总数 */
    emergencyNumber?: number;

    /** 特殊路段Id */
    trafficSegmentId?: number;
  }

  export class OpAlertTrafficSegmentResDto {
    /** 异常路段数量 */
    abnormalSegmentNumber?: number;

    /** 报警总数 */
    alertNumber?: number;

    /** 路段相关统计信息 */
    alertSegmentList?: Array<api.OpAlertStructureResDto>;

    /** 天气报警总数 */
    alertWeatherNumber?: number;

    /** 事件总数 */
    emergencyNumber?: number;

    /** 正常路段数量 */
    normalSegmentNumber?: number;
  }

  export class OpAlertWeatherDeviceResDto {
    /** 设备下channel的code */
    codeList?: Array<string>;

    /** 设备Id */
    deviceId?: number;

    /** 设备名 */
    deviceName?: string;

    /** psn */
    psn?: number;

    /** strPsn */
    strPsn?: string;
  }

  export class OpAlertWeatherDto {
    /** 报警标志【为测点增加报警标志】 */
    alert?: boolean;

    /** 报警颜色【】 */
    alertColor?: string;

    /** 预警Id */
    alertId?: string;

    /** 报警级别【一般报警为二级报警，严重报警为二级报警】 */
    alertLevel?: string;

    /** 报警级别（数字）【报警级别（数字）】 */
    alertLevelNo?: number;

    /** 报警类型【不同报警来源下的报警类型】 */
    alertType?: string;
  }

  export class OpAlertWeatherReqDto {
    /** 项目ID */
    projectId?: number;
  }

  export class OpBreakdownCarStatistics {
    /** 登记时间【】 */
    checkInTime?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 日期【】 */
    date?: string;

    /** 摄像头桩号及故障描述【】 */
    descriptionFault?: string;

    /** 线路方向【】 */
    lineDirection?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 拖车次数【】 */
    numberTrailers?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 登记人【】 */
    registrants?: string;

    /** 登记人id【】 */
    registrantsId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施id【】 */
    structureId?: number;

    /** 时间【】 */
    time?: string;

    /** 拖车性质【】 */
    trailerNature?: string;
  }

  export class OpBreakdownCarStatisticsDto {
    /** 登记时间【】 */
    checkInTime?: string;

    /** 日期【】 */
    date?: string;

    /** 摄像头桩号及故障描述【】 */
    descriptionFault?: string;

    /** 主键ID【】 */
    id?: number;

    /** 线路方向【】 */
    lineDirection?: number;

    /** 线路方向【】 */
    lineDirectionName?: string;

    /** 拖车次数【】 */
    numberTrailers?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 登记人【】 */
    registrants?: string;

    /** 登记人id【】 */
    registrantsId?: number;

    /** 设施id【】 */
    structureId?: number;

    /** 设施名 */
    structureName?: string;

    /** 时间【】 */
    time?: string;

    /** 拖车性质【】 */
    trailerNature?: string;
  }

  export class OpBreakdownCarStatisticsListVo {
    /** 结束日期 */
    endDate?: string;

    /** 线路方向 */
    lineDirection?: string;

    /** 项目id */
    projectId?: number;

    /** 开始日期 */
    startDate?: string;

    /** 设施id */
    structureId?: number;

    /** 拖车性质【】 */
    trailerNature?: string;
  }

  export class OpBtMileage {
    /** 通用字段：编码 */
    code?: string;

    /** 方向（关联字典表：direction）【】 */
    direction?: string;

    /** 距离【】 */
    distance?: number;

    /** 显示标识【】 */
    isShow?: boolean;

    /** 桩号【】 */
    mileage?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpCallList {
    /** 数量 */
    amount?: number;

    /** 到达状态（字典表）【】 */
    arrivalState?: string;

    /** 调用类型【】 */
    callType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 关联id【】 */
    correlationId?: number;

    /** 创建人id【】 */
    createUserId?: number;

    /** 创建人【】 */
    createUserName?: string;

    /** 事件id */
    eventId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 车牌 */
    plateNumber?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设备小类id */
    subComponentId?: number;
  }

  export class OpControlCommandPoint {
    /** 通用字段：编码 */
    code?: string;

    /** 控制命令模版id【】 */
    controlCommandTemplateId?: number;

    /** 控制点id【关联measure_point<type:control>】 */
    controlPointId?: number;

    /** 测控点类型【】 */
    controlType?: string;

    /** 监测点id【关联measure_point<type:status>】 */
    measurePointId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpControlCommandTemplate {
    /** 模板业务类型【】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 模板json【】 */
    content?: string;

    /** 监测设备类型id【】 */
    deviceTypeId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 参数数量【】 */
    paramSize?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 数据来源【】 */
    source?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpControlCommandTemplateDto {
    /** 模板业务类型【】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 模板json【】 */
    content?: string;

    /** 监测设备类型id【】 */
    deviceTypeId?: number;

    /** 记录ID */
    id?: number;

    /** 测点列表 */
    measurePointList?: Array<api.Id>;

    /** 通用字段：名称 */
    name?: string;

    /** 参数数量【】 */
    paramSize?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 数据来源【】 */
    source?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpControlCopyToDeviceReqDto {
    /** 当前设备Id */
    currentDeviceId?: number;

    /** 目标设备Id集合 */
    targetDeviceIdList?: Array<number>;
  }

  export class OpControlDeviceDto {
    /** 是否自动复位【事件/作业结束后】 */
    autoRestate?: boolean;

    /** 业务id【】 */
    businessId?: number;

    /** 通道控制记录Id【】 */
    channelControlLogId?: number;

    /** 监测数据 */
    channelData?: api.SingleChannelDataDto;

    /** 通道id【】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 命令内容【】 */
    commandName?: string;

    /** 控制命令id【】 */
    controlCommandTemplateId?: number;

    /** 控制策略组合id【】 */
    controlGroupId?: number;

    /** 控制测点名称【】 */
    controlName?: string;

    /** 控制点id【】 */
    controlPointId?: number;

    /** 控制策略id【】 */
    controlStrategyId?: number;

    /** 控制任务id【发布后回填】 */
    controlTaskId?: number;

    /** 控制时间【】 */
    controlTime?: string;

    /** 控制测点类型【】 */
    controlType?: string;

    /** 控制测点参数【】 */
    controlValue?: string;

    /** 发布人id【】 */
    createUserId?: number;

    /** 发布人名称【】 */
    createUserName?: string;

    /** 发布模板id【】 */
    ctrlcmdTemplatePublishId?: number;

    /** 是否发布【】 */
    deploy?: boolean;

    /** 发布状态【成功/失败】 */
    deployStatus?: boolean;

    /** 设备编码【】 */
    deviceCode?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设备名称【】 */
    deviceName?: string;

    /** 设备类型编码【】 */
    deviceTypeCode?: string;

    /** 设备分类id【】 */
    deviceTypeId?: number;

    /** 设备类型名称【】 */
    deviceTypeName?: string;

    /** 方向【】 */
    direction?: string;

    /** ex7 */
    ex7?: string;

    /** ex8 */
    ex8?: string;

    /** 失败原因【】 */
    failureReason?: string;

    /** 复位状态【】 */
    hasReset?: boolean;

    /** 监测点id【】 */
    measurePointId?: number;

    /** 里称号【】 */
    mileage?: string;

    /** 里称号id【关联traffic_mileage】 */
    mileageId?: number;

    /** 监测通道编码 */
    monitorChannelCode?: string;

    /** 监测通道名称 */
    monitorChannelName?: string;

    /** 监测通道类型 */
    monitorChannelType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 设备PSN */
    psn?: number;

    /** 已发布模板信息内容 */
    publishedContent?: string;

    /** 已发布模板信息名称 */
    publishedName?: string;

    /** 已发布模板id */
    publishedTemplateId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位时长【固定时间分钟、小时、天】 */
    restateTime?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 当前监测工作状态释义 */
    workStatusDescription?: string;
  }

  export class OpControlGroup {
    /** 通用字段：编码 */
    code?: string;

    /** 策略数量【】 */
    count?: number;

    /** 描述【】 */
    description?: string;

    /** 是否启用【】 */
    enable?: boolean;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpControlGroupDto {
    /** 通用字段：编码 */
    code?: string;

    /** 策略数量【】 */
    count?: number;

    /** 描述【】 */
    description?: string;

    /** 是否启用【】 */
    enable?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 单类策略列表 */
    strategyList?: Array<api.OpControlStrategyDto>;
  }

  export class OpControlNormalAndConfigDto {
    /** 常规机电管控配置列表 */
    configList?: Array<api.OpControlNormalDeviceConfig>;

    /** 常规机电管控设备 */
    controlNormalDevice?: api.OpControlNormalDevice;
  }

  export class OpControlNormalDevice {
    /** 通用字段：编码 */
    code?: string;

    /** 是否启用【】 */
    enable?: boolean;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 常规管控方式:定时管控:timed_control 监测数值管控:monitor_num_control【】 */
    regularControlType?: string;

    /** 源设备id【】 */
    sourceDeviceId?: number;

    /** 源设备测控设备类型id【】 */
    sourceDeviceTypeId?: number;

    /** 源设备空间id【】 */
    sourceStructureId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 目标设备id【】 */
    targetDeviceId?: number;

    /** 目标设备测控设备类型id【】 */
    targetDeviceTypeId?: number;

    /** 目标设备空间id【】 */
    targetStructureId?: number;
  }

  export class OpControlNormalDeviceConfig {
    /** 通用字段：编码 */
    code?: string;

    /** 控制目标设备通道id【】 */
    controlChannelId?: number;

    /** 控制测点命令内容【情报板】 */
    controlCommandName?: string;

    /** 控制结束时间【】 */
    controlEndTime?: api.LocalTime;

    /** 控制测点名称【】 */
    controlName?: string;

    /** 控制开始时间【】 */
    controlStartTime?: api.LocalTime;

    /** 控制测点类型【】 */
    controlType?: string;

    /** 控制测点命令值【遥控】 */
    controlValue?: string;

    /** 发布模板id【】 */
    ctrlcmdTemplatePublishId?: number;

    /** 记录ID */
    id?: number;

    /** 遥测最大值【】 */
    maxValue?: number;

    /** 遥测最小值【】 */
    minValue?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 常规机电管控设备id【】 */
    opControlNormalDeviceId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 常规管控方式:定时管控 监测数值管控 (字典)【】 */
    regularControlType?: string;

    /** 源设备通道id【】 */
    sourceChannelId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 系统调度任务Id【】 */
    sysTaskId?: number;

    /** 遥信值【遥信】 */
    value?: string;
  }

  export class OpControlNormalDeviceConfigDto {
    /** 通用字段：编码 */
    code?: string;

    /** 控制目标设备通道id【】 */
    controlChannelId?: number;

    /** 控制测点命令内容【情报板】 */
    controlCommandName?: string;

    /** 控制结束时间【】 */
    controlEndTime?: api.LocalTime;

    /** 控制测点名称【】 */
    controlName?: string;

    /** 控制开始时间【】 */
    controlStartTime?: api.LocalTime;

    /** 控制测点类型【】 */
    controlType?: string;

    /** 控制测点命令值【遥控】 */
    controlValue?: string;

    /** 发布模板id【】 */
    ctrlcmdTemplatePublishId?: number;

    /** 遥测最大值【】 */
    maxValue?: number;

    /** 遥测最小值【】 */
    minValue?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 常规机电管控设备id【】 */
    opControlNormalDeviceId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 常规管控方式:定时管控 监测数值管控 (字典)【】 */
    regularControlType?: string;

    /** 源设备通道id【】 */
    sourceChannelId?: number;

    /** 源设备测控参数名 */
    sourceChannelName?: string;

    /** 源设备测控参数类型 */
    sourceChannelType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 系统调度任务Id【】 */
    sysTaskId?: number;

    /** 遥信值【遥信】 */
    value?: string;
  }

  export class OpControlNormalDeviceDto {
    /** 通用字段：编码 */
    code?: string;

    /** 常规机电管控配置列表 */
    configList?: Array<api.OpControlNormalDeviceConfigDto>;

    /** 是否启用【】 */
    enable?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 常规管控方式:定时管控:timed_control 监测数值管控:monitor_num_control【】 */
    regularControlType?: string;

    /** 源设备id【】 */
    sourceDeviceId?: number;

    /** 源设备测控设备名称 */
    sourceDeviceName?: string;

    /** 源设备测控设备类型id【】 */
    sourceDeviceTypeId?: number;

    /** 源设备测控设备类型名称 */
    sourceDeviceTypeName?: string;

    /** 源设备空间id【】 */
    sourceStructureId?: number;

    /** 源设备空间名称 */
    sourceStructureName?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 目标设备id【】 */
    targetDeviceId?: number;

    /** 目标设备测控设备类型id【】 */
    targetDeviceTypeId?: number;

    /** 目标设备空间id【】 */
    targetStructureId?: number;
  }

  export class OpControlQueue {
    /** 是否自动复位【事件/作业结束后】 */
    autoRestate?: boolean;

    /** 业务id【】 */
    businessId?: number;

    /** 通道控制记录Id【】 */
    channelControlLogId?: number;

    /** 通道id【】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 命令内容【】 */
    commandName?: string;

    /** 控制命令id【】 */
    controlCommandTemplateId?: number;

    /** 控制策略组合id【】 */
    controlGroupId?: number;

    /** 控制测点名称【】 */
    controlName?: string;

    /** 控制点id【】 */
    controlPointId?: number;

    /** 控制策略id【】 */
    controlStrategyId?: number;

    /** 控制任务id【发布后回填】 */
    controlTaskId?: number;

    /** 控制时间【】 */
    controlTime?: string;

    /** 控制测点类型【】 */
    controlType?: string;

    /** 控制测点参数【】 */
    controlValue?: string;

    /** 发布人id【】 */
    createUserId?: number;

    /** 发布人名称【】 */
    createUserName?: string;

    /** 发布模板id【】 */
    ctrlcmdTemplatePublishId?: number;

    /** 是否发布【】 */
    deploy?: boolean;

    /** 发布状态【成功/失败】 */
    deployStatus?: boolean;

    /** 设备编码【】 */
    deviceCode?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设备名称【】 */
    deviceName?: string;

    /** 设备类型编码【】 */
    deviceTypeCode?: string;

    /** 设备分类id【】 */
    deviceTypeId?: number;

    /** 设备类型名称【】 */
    deviceTypeName?: string;

    /** 方向【】 */
    direction?: string;

    /** 失败原因【】 */
    failureReason?: string;

    /** 复位状态【】 */
    hasReset?: boolean;

    /** 监测点id【】 */
    measurePointId?: number;

    /** 里称号【】 */
    mileage?: string;

    /** 里称号id【关联traffic_mileage】 */
    mileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位时长【固定时间分钟、小时、天】 */
    restateTime?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 当前监测工作状态释义 */
    workStatusDescription?: string;
  }

  export class OpControlQueueDto {
    /** 是否自动复位【事件/作业结束后】 */
    autoRestate?: boolean;

    /** 业务id【】 */
    businessId?: number;

    /** 通道控制记录Id【】 */
    channelControlLogId?: number;

    /** 通道id【】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 命令参数列表 */
    commandList?: Array<api.OpControlRuCommand>;

    /** 命令内容【】 */
    commandName?: string;

    /** 控制命令id【】 */
    controlCommandTemplateId?: number;

    /** 控制策略组合id【】 */
    controlGroupId?: number;

    /** 控制测点名称【】 */
    controlName?: string;

    /** 控制点id【】 */
    controlPointId?: number;

    /** 控制策略id【】 */
    controlStrategyId?: number;

    /** 控制任务id【发布后回填】 */
    controlTaskId?: number;

    /** 控制时间【】 */
    controlTime?: string;

    /** 控制测点类型【】 */
    controlType?: string;

    /** 控制测点参数【】 */
    controlValue?: string;

    /** 发布人id【】 */
    createUserId?: number;

    /** 发布人名称【】 */
    createUserName?: string;

    /** 发布模板id【】 */
    ctrlcmdTemplatePublishId?: number;

    /** 是否发布【】 */
    deploy?: boolean;

    /** 发布状态【成功/失败】 */
    deployStatus?: boolean;

    /** 设备编码【】 */
    deviceCode?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设备名称【】 */
    deviceName?: string;

    /** 设备类型编码【】 */
    deviceTypeCode?: string;

    /** 设备分类id【】 */
    deviceTypeId?: number;

    /** 设备类型名称【】 */
    deviceTypeName?: string;

    /** 方向【】 */
    direction?: string;

    /** 失败原因【】 */
    failureReason?: string;

    /** 复位状态【】 */
    hasReset?: boolean;

    /** 记录ID */
    id?: number;

    /** 监测点id【】 */
    measurePointId?: number;

    /** 里称号【】 */
    mileage?: string;

    /** 里称号id【关联traffic_mileage】 */
    mileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位时长【固定时间分钟、小时、天】 */
    restateTime?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 当前监测工作状态释义 */
    workStatusDescription?: string;
  }

  export class OpControlQueueQueryDto {
    /** 是否自动复位【事件/作业结束后】 */
    autoRestate?: boolean;

    /** 业务id【】 */
    businessId?: number;

    /** 通道控制记录Id【】 */
    channelControlLogId?: number;

    /** 通道id【】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 命令内容【】 */
    commandName?: string;

    /** 控制命令id【】 */
    controlCommandTemplateId?: number;

    /** 控制策略组合id【】 */
    controlGroupId?: number;

    /** 控制测点名称【】 */
    controlName?: string;

    /** 控制点id【】 */
    controlPointId?: number;

    /** 控制策略id【】 */
    controlStrategyId?: number;

    /** 控制任务id【发布后回填】 */
    controlTaskId?: number;

    /** 控制时间【】 */
    controlTime?: string;

    /** 控制测点类型【】 */
    controlType?: string;

    /** 控制测点参数【】 */
    controlValue?: string;

    /** 发布人id【】 */
    createUserId?: number;

    /** 发布人名称【】 */
    createUserName?: string;

    /** 发布模板id【】 */
    ctrlcmdTemplatePublishId?: number;

    /** 是否发布【】 */
    deploy?: boolean;

    /** 发布状态【成功/失败】 */
    deployStatus?: boolean;

    /** 设备编码【】 */
    deviceCode?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设备名称【】 */
    deviceName?: string;

    /** 设备类型编码【】 */
    deviceTypeCode?: string;

    /** 设备分类id【】 */
    deviceTypeId?: number;

    /** 设备类型名称【】 */
    deviceTypeName?: string;

    /** 方向【】 */
    direction?: string;

    /** 查询结束时间 */
    endTime?: string;

    /** 失败原因【】 */
    failureReason?: string;

    /** 复位状态【】 */
    hasReset?: boolean;

    /** 记录ID */
    id?: number;

    /** 监测点id【】 */
    measurePointId?: number;

    /** 里称号【】 */
    mileage?: string;

    /** 里称号id【关联traffic_mileage】 */
    mileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位时长【固定时间分钟、小时、天】 */
    restateTime?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 查询开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 当前监测工作状态释义 */
    workStatusDescription?: string;
  }

  export class OpControlQueueTemplateInfoDto {
    /** 是否自动复位【事件/作业结束后】 */
    autoRestate?: boolean;

    /** 业务id【】 */
    businessId?: number;

    /** 通道控制记录Id【】 */
    channelControlLogId?: number;

    /** 通道id【】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 命令内容【】 */
    commandName?: string;

    /** 控制命令id【】 */
    controlCommandTemplateId?: number;

    /** 控制策略组合id【】 */
    controlGroupId?: number;

    /** 控制测点名称【】 */
    controlName?: string;

    /** 控制点id【】 */
    controlPointId?: number;

    /** 控制策略id【】 */
    controlStrategyId?: number;

    /** 控制任务id【发布后回填】 */
    controlTaskId?: number;

    /** 控制时间【】 */
    controlTime?: string;

    /** 控制测点类型【】 */
    controlType?: string;

    /** 控制测点参数【】 */
    controlValue?: string;

    /** 发布人id【】 */
    createUserId?: number;

    /** 发布人名称【】 */
    createUserName?: string;

    /** 发布模板id【】 */
    ctrlcmdTemplatePublishId?: number;

    /** 是否发布【】 */
    deploy?: boolean;

    /** 发布状态【成功/失败】 */
    deployStatus?: boolean;

    /** 设备编码【】 */
    deviceCode?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设备名称【】 */
    deviceName?: string;

    /** 设备类型编码【】 */
    deviceTypeCode?: string;

    /** 设备分类id【】 */
    deviceTypeId?: number;

    /** 设备类型名称【】 */
    deviceTypeName?: string;

    /** 方向【】 */
    direction?: string;

    /** 失败原因【】 */
    failureReason?: string;

    /** 复位状态【】 */
    hasReset?: boolean;

    /** 监测点id【】 */
    measurePointId?: number;

    /** 里称号【】 */
    mileage?: string;

    /** 里称号id【关联traffic_mileage】 */
    mileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 发布模板信息 */
    publishedTemplateInfo?: api.OpCtrlcmdTemplatePublish;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位时长【固定时间分钟、小时、天】 */
    restateTime?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 当前监测工作状态释义 */
    workStatusDescription?: string;
  }

  export class OpControlReCommand {
    /** 通用字段：编码 */
    code?: string;

    /** 控制点id【关联measure_point<type:control>】 */
    controlPointId?: number;

    /** 控制规则id【】 */
    controlRuleId?: number;

    /** 控制测点类型【状态值/值域】 */
    controlType?: string;

    /** 控制测点参数【】 */
    controlValue?: string;

    /** 图标编码【】 */
    iconCode?: string;

    /** 图标颜色【】 */
    iconColor?: string;

    /** 记录ID */
    id?: number;

    /** 监测点id【关联measure_point<type:status>】 */
    measurePointId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpControlRecordReqDto {
    /** 业务id【】 */
    businessId?: number;

    /** 业务类型【】 */
    businessType?: string;

    /** 设备类型id */
    deviceTypeId?: string;

    /** 查询结束时间 */
    endTime?: string;

    /** 操作人id */
    opUserId?: number;

    /** 项目ID */
    projectId?: number;

    /** 来源类型【】 */
    sourceType?: string;

    /** 查询开始时间 */
    startTime?: string;
  }

  export class OpControlRuCommand {
    /** 通用字段：编码 */
    code?: string;

    /** 控制点id【关联measure_point<type:control>】 */
    controlPointId?: number;

    /** 任务队列id【】 */
    controlQueueId?: number;

    /** 控制测点参数配置id【】 */
    controlReCommandId?: number;

    /** 控制测点类型【】 */
    controlType?: string;

    /** 控制测点参数【】 */
    controlValue?: string;

    /** 图标编码【】 */
    iconCode?: string;

    /** 图标颜色【】 */
    iconColor?: string;

    /** 记录ID */
    id?: number;

    /** 监测点id【关联measure_point<type:status>】 */
    measurePointId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpControlRuleDto {
    /** 通用字段：编码 */
    code?: string;

    /** 命令参数列表 */
    commandList?: Array<api.OpControlReCommand>;

    /** 控制命令内容【】 */
    controlCommandName?: string;

    /** 控制命令id【】 */
    controlCommandTemplateId?: number;

    /** 控制测点名称【】 */
    controlName?: string;

    /** 控制点id【】 */
    controlPointId?: number;

    /** 控制策略id【】 */
    controlStrategyId?: number;

    /** 控制测点类型【】 */
    controlType?: string;

    /** 控制测点参数【】 */
    controlValue?: string;

    /** 结束里称号id【里称号定位】 */
    endMileageId?: number;

    /** 结束里称号【】 */
    endMileageName?: string;

    /** 记录ID */
    id?: number;

    /** 最大距离【位置定位】 */
    maxDistance?: number;

    /** 监测点id【】 */
    measurePointId?: number;

    /** 最小距离【位置定位】 */
    minDistance?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始里称号id【里称号定位】 */
    startMileageId?: number;

    /** 开始里称号【】 */
    startMileageName?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间id【空间定位】 */
    structureId?: number;

    /** 空间ids【】 */
    structureIds?: string;

    /** 空间名称【】 */
    structureName?: string;

    /** 是否删除 */
    useDel?: boolean;
  }

  export class OpControlStrategy {
    /** 通用字段：编码 */
    code?: string;

    /** 设备类型编码【】 */
    deviceTypeCode?: string;

    /** 设备类型id【取设备小类id】 */
    deviceTypeId?: number;

    /** 设备类型名称【】 */
    deviceTypeName?: string;

    /** 方向【起点位置定位/里称号定位】 */
    direction?: boolean;

    /** 是否启用【】 */
    enable?: boolean;

    /** 场景1【】 */
    ex1?: string;

    /** 场景2【】 */
    ex2?: string;

    /** 场景3【】 */
    ex3?: string;

    /** 场景4【】 */
    ex4?: string;

    /** 场景5【】 */
    ex5?: string;

    /** 场景6【】 */
    ex6?: string;

    /** 定位类型【取数据字典】 */
    locationType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 管控场景【】 */
    scene?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 管控类型【取数据字典】 */
    type?: string;

    /** 是否车道级管控【】 */
    useLane?: boolean;
  }

  export class OpControlStrategyDto {
    /** 通用字段：编码 */
    code?: string;

    /** 设备类型编码【】 */
    deviceTypeCode?: string;

    /** 设备类型id【取设备小类id】 */
    deviceTypeId?: number;

    /** 设备类型名称【】 */
    deviceTypeName?: string;

    /** 方向【起点位置定位/里称号定位】 */
    direction?: boolean;

    /** 是否启用【】 */
    enable?: boolean;

    /** 场景1【】 */
    ex1?: string;

    /** 场景2【】 */
    ex2?: string;

    /** 场景3【】 */
    ex3?: string;

    /** 场景4【】 */
    ex4?: string;

    /** 场景5【】 */
    ex5?: string;

    /** 场景6【】 */
    ex6?: string;

    /** 强制删除 */
    forceDel?: boolean;

    /** 记录ID */
    id?: number;

    /** 定位类型【取数据字典】 */
    locationType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 策略规则列表 */
    ruleList?: Array<api.OpControlRuleDto>;

    /** 管控场景【】 */
    scene?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 管控类型【取数据字典】 */
    type?: string;

    /** 是否删除 */
    useDel?: boolean;

    /** 是否车道级管控【】 */
    useLane?: boolean;
  }

  export class OpControlTask {
    /** 是否自动复位【事件/作业结束后】 */
    autoRestate?: boolean;

    /** 关联对象id【】 */
    businessId?: number;

    /** 关联对象名称【】 */
    businessName?: string;

    /** 关联对象类型【】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 管控对象分类【】 */
    controlObjectType?: string;

    /** 控制时间【】 */
    controlTime?: string;

    /** 发布人【】 */
    createUserId?: number;

    /** 发布人名称【】 */
    createUserName?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位状态【true 已复位 false 未复位】 */
    resetStatus?: boolean;

    /** 复位时长【】 */
    restateTime?: string;

    /** 管控场景【取字典】 */
    scene?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 是否是复位操作【】 */
    useRestate?: boolean;
  }

  export class OpControlTaskDto {
    /** 是否自动复位【事件/作业结束后】 */
    autoRestate?: boolean;

    /** 关联对象id【】 */
    businessId?: number;

    /** 关联对象名称【】 */
    businessName?: string;

    /** 关联对象类型【】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 管控对象分类【】 */
    controlObjectType?: string;

    /** 控制时间【】 */
    controlTime?: string;

    /** 发布人【】 */
    createUserId?: number;

    /** 发布人名称【】 */
    createUserName?: string;

    /** 控制设备列表 */
    deviceList?: Array<api.OpControlQueueDto>;

    /** 结束时间 */
    endTime?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 发布进度 */
    progress?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位状态【true 已复位 false 未复位】 */
    resetStatus?: boolean;

    /** 复位时长【】 */
    restateTime?: string;

    /** 管控场景【取字典】 */
    scene?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 是否是复位操作【】 */
    useRestate?: boolean;
  }

  export class OpControlTaskResDto {
    /** 是否自动复位【事件/作业结束后】 */
    autoRestate?: boolean;

    /** 关联对象id【】 */
    businessId?: number;

    /** 关联对象名称【】 */
    businessName?: string;

    /** 关联对象类型【】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 管控对象分类【】 */
    controlObjectType?: string;

    /** 控制时间【】 */
    controlTime?: string;

    /** 发布人【】 */
    createUserId?: number;

    /** 发布人名称【】 */
    createUserName?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 控制队列列表 */
    opControlQueueList?: Array<api.OpControlQueue>;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 复位状态【true 已复位 false 未复位】 */
    resetStatus?: boolean;

    /** 复位时长【】 */
    restateTime?: string;

    /** 管控场景【取字典】 */
    scene?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 是否是复位操作【】 */
    useRestate?: boolean;
  }

  export class OpCtrlcmdTemplateParam {
    /** 通用字段：编码 */
    code?: string;

    /** 所属模板Id【】 */
    controlCommandTemplateId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 参数范围【】 */
    scope?: string;

    /** 参数顺序【】 */
    sequence?: number;

    /** 数据来源【】 */
    source?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 参数类型【】 */
    type?: string;
  }

  export class OpCtrlcmdTemplatePic {
    /** 通用字段：编码 */
    code?: string;

    /** 图片含义【】 */
    mean?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 数据来源【】 */
    source?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 图片类型【】 */
    type?: string;
  }

  export class OpCtrlcmdTemplatePublish {
    /** 模板业务类型【】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 填充后模板json【】 */
    content?: string;

    /** 模板id【】 */
    controlCommandTemplateId?: number;

    /** 设备类型id【】 */
    deviceTypeId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 模板参数值【】 */
    paramsValue?: string;

    /** 父级发布模板【】 */
    parentId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpDisease {
    /** 详细地址 */
    address?: string;

    /** 面积【单位：平方米】 */
    area?: number;

    /** 所属工区【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 审核意见【】 */
    auditOpinion?: string;

    /** 验收意见【】 */
    checkDetail?: string;

    /** 时钟方向 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 病害完成时间【】 */
    completeTime?: string;

    /** 组织id【】 */
    departmentId?: number;

    /** 描述【】 */
    detail?: string;

    /** 检测长度【单位：m】 */
    detectionLength?: string;

    /** 设备编码 */
    deviceCode?: string;

    /** 设施设备id【】 */
    deviceId?: number;

    /** 设备名称 */
    deviceName?: string;

    /** 故障发现时间【】 */
    diseaseDiscoverDate?: string;

    /** 故障解决时间【】 */
    diseaseFinishTime?: string;

    /** 处置方式【】 */
    diseaseRepairWay?: string;

    /** 故障上报时间【】 */
    diseaseReportTime?: string;

    /** 故障状态【】 */
    diseaseStatus?: string;

    /** 检测距离【单位：m】 */
    distance?: string;

    /** 维修结果附件【】 */
    docInfoId?: number;

    /** 报修上报附件【】 */
    docReportId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 来源类型 */
    fromType?: string;

    /** 处理状态【】 */
    handleStatus?: string;

    /** 处理时间【】 */
    handleTime?: string;

    /** 高度【单位：m】 */
    height?: number;

    /** 是否下井【0否1是】 */
    isDownWell?: string;

    /** 是否gis【】 */
    isGis?: string;

    /** 是否为中点缺陷 */
    isPointDisease?: string;

    /** 是否问题上报 */
    isProblem?: string;

    /** 关键词 */
    keyword?: string;

    /** 长度【单位：m】 */
    length?: number;

    /** 病害等级【】 */
    level?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 故障原因id【】 */
    opDiseaseCauseId?: number;

    /** 故障处理方式id【】 */
    opDiseaseHandleId?: number;

    /** 故障类型id【】 */
    opDiseaseTypeId?: number;

    /** 故障等级id【】 */
    opDiseaseTypeLevelId?: number;

    /** 工单id【故障生成的工单id】 */
    opOrderId?: number;

    /** 处理人【】 */
    operatorId?: number;

    /** 处理人【】 */
    operatorName?: string;

    /** 管段编码【】 */
    pipeCode?: string;

    /** 管径【】 */
    pipeDiameter?: number;

    /** 问题来源【】 */
    problemType?: string;

    /** 流程定义id */
    processBodyId?: number;

    /** 流程id */
    processId?: string;

    /** 流程图模板id */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【】 */
    remark?: string;

    /** 修复指数【单位：m】 */
    repairExponent?: string;

    /** 维修工单编号【】 */
    repairOrderCode?: string;

    /** 维修工单id【】 */
    repairOrderId?: number;

    /** 上报人【】 */
    reportUser?: string;

    /** 上报人id【】 */
    reporterId?: number;

    /** 维修结果描述【】 */
    resultDetail?: string;

    /** 所在道路【】 */
    road?: string;

    /** 终点迄端【】 */
    roadEnd?: string;

    /** 路段id */
    roadId?: number;

    /** 道路名称【】 */
    roadName?: string;

    /** 道路安全附件id【】 */
    roadSafeImage?: number;

    /** 道路起端【】 */
    roadStart?: string;

    /** 标记时间 */
    signDate?: string;

    /** 来源id【】 */
    sourceId?: string;

    /** 来源工单编码 */
    sourceOrderCode?: string;

    /** 来源工单id【】 */
    sourceOrderId?: number;

    /** 视频缺陷起点位置（米） */
    startLocation?: number;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 街道id【】 */
    streetIds?: number;

    /** 登录用户 */
    sysUserId?: number;

    /** 作业id【】 */
    taskId?: number;

    /** 作业类型 */
    taskType?: string;

    /** 作业井id【】 */
    taskWellId?: number;

    /** 材质【】 */
    texture?: string;

    /** 类型【】 */
    type?: string;

    /** 病害类型描述【】 */
    typeDetail?: string;

    /** 宽度【单位：m】 */
    width?: number;
  }

  export class OpDisease0 {
    /** 详细地址 */
    address?: string;

    /** 面积【单位：平方米】 */
    area?: number;

    /** 所属工区【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 审核意见【】 */
    auditOpinion?: string;

    /** 验收意见【】 */
    checkDetail?: string;

    /** 时钟方向 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 病害完成时间【】 */
    completeTime?: string;

    /** 组织id【】 */
    departmentId?: number;

    /** 描述【】 */
    detail?: string;

    /** 检测长度【单位：m】 */
    detectionLength?: string;

    /** 对应设施设备项 */
    device?: api.Device;

    /** 设备编码 */
    deviceCode?: string;

    /** 设施设备id【】 */
    deviceId?: number;

    /** 设备名称 */
    deviceName?: string;

    /** 故障发现时间【】 */
    diseaseDiscoverDate?: string;

    /** 故障解决时间【】 */
    diseaseFinishTime?: string;

    /** 处置方式【】 */
    diseaseRepairWay?: string;

    /** 故障上报时间【】 */
    diseaseReportTime?: string;

    /** 故障状态【】 */
    diseaseStatus?: string;

    /** 检测距离【单位：m】 */
    distance?: string;

    /** 维修结果附件【】 */
    docInfoId?: number;

    /** 报修上报附件【】 */
    docReportId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 来源类型 */
    fromType?: string;

    /** 处理状态【】 */
    handleStatus?: string;

    /** 处理时间【】 */
    handleTime?: string;

    /** 高度【单位：m】 */
    height?: number;

    /** 是否下井【0否1是】 */
    isDownWell?: string;

    /** 是否gis【】 */
    isGis?: string;

    /** 是否为中点缺陷 */
    isPointDisease?: string;

    /** 是否问题上报 */
    isProblem?: string;

    /** 关键词 */
    keyword?: string;

    /** 长度【单位：m】 */
    length?: number;

    /** 病害等级【】 */
    level?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 故障原因 */
    opDiseaseCause?: api.OpDiseaseCause;

    /** 故障原因id【】 */
    opDiseaseCauseId?: number;

    /** 故障处理方式 */
    opDiseaseHandle?: api.OpDiseaseHandle;

    /** 故障处理方式id【】 */
    opDiseaseHandleId?: number;

    /** 故障类型项 */
    opDiseaseType?: api.OpDiseaseType;

    /** 故障类型id【】 */
    opDiseaseTypeId?: number;

    /** 故障等级项 */
    opDiseaseTypeLevel?: api.OpDiseaseTypeLevel;

    /** 故障等级id【】 */
    opDiseaseTypeLevelId?: number;

    /** 工单id【故障生成的工单id】 */
    opOrderId?: number;

    /** 处理人【】 */
    operatorId?: number;

    /** 处理人【】 */
    operatorName?: string;

    /** 管段编码【】 */
    pipeCode?: string;

    /** 管径【】 */
    pipeDiameter?: number;

    /** 问题来源【】 */
    problemType?: string;

    /** 流程定义id */
    processBodyId?: number;

    /** 流程id */
    processId?: string;

    /** 流程图模板id */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【】 */
    remark?: string;

    /** 修复指数【单位：m】 */
    repairExponent?: string;

    /** 维修工单编号【】 */
    repairOrderCode?: string;

    /** 维修工单id【】 */
    repairOrderId?: number;

    /** 上报人【】 */
    reportUser?: string;

    /** 上报人id【】 */
    reporterId?: number;

    /** 维修结果描述【】 */
    resultDetail?: string;

    /** 所在道路【】 */
    road?: string;

    /** 终点迄端【】 */
    roadEnd?: string;

    /** 路段id */
    roadId?: number;

    /** 道路名称【】 */
    roadName?: string;

    /** 道路安全附件id【】 */
    roadSafeImage?: number;

    /** 道路起端【】 */
    roadStart?: string;

    /** 标记时间 */
    signDate?: string;

    /** 来源id【】 */
    sourceId?: string;

    /** 来源工单编码 */
    sourceOrderCode?: string;

    /** 来源工单id【】 */
    sourceOrderId?: number;

    /** 视频缺陷起点位置（米） */
    startLocation?: number;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 街道id【】 */
    streetIds?: number;

    /** 所在空间位置 */
    structure?: api.Structure;

    /** 设施设备分类项 */
    sysCategory?: api.SysCategory;

    /** 登录用户 */
    sysUserId?: number;

    /** 作业id【】 */
    taskId?: number;

    /** 作业类型 */
    taskType?: string;

    /** 作业井id【】 */
    taskWellId?: number;

    /** 材质【】 */
    texture?: string;

    /** 报修对象类型 */
    type?: string;

    /** 病害类型描述【】 */
    typeDetail?: string;

    /** 宽度【单位：m】 */
    width?: number;
  }

  export class OpDisease00 {
    /** 详细地址 */
    address?: string;

    /** 接口来源 */
    apiSource?: string;

    /** 面积【单位：平方米】 */
    area?: number;

    /** 所属工区【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 审核意见【】 */
    auditOpinion?: string;

    /** 验收意见【】 */
    checkDetail?: string;

    /** 时钟方向 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 病害完成时间【】 */
    completeTime?: string;

    /** 组织id【】 */
    departmentId?: number;

    /** 描述【】 */
    detail?: string;

    /** 检测长度【单位：m】 */
    detectionLength?: string;

    /** 设备编码 */
    deviceCode?: string;

    /** 设施设备id【】 */
    deviceId?: number;

    /** 设备名称 */
    deviceName?: string;

    /** 故障发现时间【】 */
    diseaseDiscoverDate?: string;

    /** 故障解决时间【】 */
    diseaseFinishTime?: string;

    /** 处置方式【】 */
    diseaseRepairWay?: string;

    /** 故障上报时间【】 */
    diseaseReportTime?: string;

    /** 故障状态【】 */
    diseaseStatus?: string;

    /** 检测距离【单位：m】 */
    distance?: string;

    /** 维修结果附件【】 */
    docInfoId?: number;

    /** 报修上报附件【】 */
    docReportId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 来源类型 */
    fromType?: string;

    /** 处理状态【】 */
    handleStatus?: string;

    /** 处理时间【】 */
    handleTime?: string;

    /** 高度【单位：m】 */
    height?: number;

    /** 记录ID */
    id?: number;

    /** 是否下井【0否1是】 */
    isDownWell?: string;

    /** 是否gis【】 */
    isGis?: string;

    /** 是否为中点缺陷 */
    isPointDisease?: string;

    /** 是否问题上报 */
    isProblem?: string;

    /** 关键词 */
    keyword?: string;

    /** 长度【单位：m】 */
    length?: number;

    /** 病害等级【】 */
    level?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或code（模糊条件） */
    nameOrCode?: string;

    /** 故障原因id【】 */
    opDiseaseCauseId?: number;

    /** 故障处理方式id【】 */
    opDiseaseHandleId?: number;

    /** 故障类型id【】 */
    opDiseaseTypeId?: number;

    /** 故障等级id【】 */
    opDiseaseTypeLevelId?: number;

    /** 工单id【故障生成的工单id】 */
    opOrderId?: number;

    /** 处理人【】 */
    operatorId?: number;

    /** 处理人【】 */
    operatorName?: string;

    /** 管段编码【】 */
    pipeCode?: string;

    /** 管径【】 */
    pipeDiameter?: number;

    /** 问题来源【】 */
    problemType?: string;

    /** 流程定义id */
    processBodyId?: number;

    /** 流程id */
    processId?: string;

    /** 流程图模板id */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【】 */
    remark?: string;

    /** 修复指数【单位：m】 */
    repairExponent?: string;

    /** 维修工单编号【】 */
    repairOrderCode?: string;

    /** 维修工单id【】 */
    repairOrderId?: number;

    /** 上报人【】 */
    reportUser?: string;

    /** 上报人id【】 */
    reporterId?: number;

    /** 维修结果描述【】 */
    resultDetail?: string;

    /** 所在道路【】 */
    road?: string;

    /** 终点迄端【】 */
    roadEnd?: string;

    /** 路段id */
    roadId?: number;

    /** 道路名称【】 */
    roadName?: string;

    /** 道路安全附件id【】 */
    roadSafeImage?: number;

    /** 道路起端【】 */
    roadStart?: string;

    /** 标记时间 */
    signDate?: string;

    /** 来源id【】 */
    sourceId?: string;

    /** 来源工单编码 */
    sourceOrderCode?: string;

    /** 来源工单id【】 */
    sourceOrderId?: number;

    /** 视频缺陷起点位置（米） */
    startLocation?: number;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 街道id【】 */
    streetIds?: number;

    /** 登录用户 */
    sysUserId?: number;

    /** 作业id【】 */
    taskId?: number;

    /** 作业类型 */
    taskType?: string;

    /** 作业井id【】 */
    taskWellId?: number;

    /** 材质【】 */
    texture?: string;

    /** 类型【】 */
    type?: string;

    /** 病害类型描述【】 */
    typeDetail?: string;

    /** 宽度【单位：m】 */
    width?: number;
  }

  export class OpDisease01 {
    /** 详细地址 */
    address?: string;

    /** 面积【单位：平方米】 */
    area?: number;

    /** 所属工区【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 审核意见【】 */
    auditOpinion?: string;

    /** 验收意见【】 */
    checkDetail?: string;

    /** 时钟方向 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 病害完成时间【】 */
    completeTime?: string;

    /** 组织id【】 */
    departmentId?: number;

    /** 描述【】 */
    detail?: string;

    /** 检测长度【单位：m】 */
    detectionLength?: string;

    /** 设备编码 */
    deviceCode?: string;

    /** 设施设备id【】 */
    deviceId?: number;

    /** 设备名称 */
    deviceName?: string;

    /** 故障发现时间【】 */
    diseaseDiscoverDate?: string;

    /** 故障解决时间【】 */
    diseaseFinishTime?: string;

    /** 处置方式【】 */
    diseaseRepairWay?: string;

    /** 故障上报时间【】 */
    diseaseReportTime?: string;

    /** 故障状态【】 */
    diseaseStatus?: string;

    /** 检测距离【单位：m】 */
    distance?: string;

    /** 维修结果附件【】 */
    docInfoId?: number;

    /** 报修上报附件【】 */
    docReportId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 来源类型 */
    fromType?: string;

    /** 处理状态【】 */
    handleStatus?: string;

    /** 处理时间【】 */
    handleTime?: string;

    /** 高度【单位：m】 */
    height?: number;

    /** 记录ID */
    id?: number;

    /** 是否下井【0否1是】 */
    isDownWell?: string;

    /** 是否gis【】 */
    isGis?: string;

    /** 是否为中点缺陷 */
    isPointDisease?: string;

    /** 是否问题上报 */
    isProblem?: string;

    /** 关键词 */
    keyword?: string;

    /** 长度【单位：m】 */
    length?: number;

    /** 病害等级【】 */
    level?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 故障原因id【】 */
    opDiseaseCauseId?: number;

    /** 故障处理方式id【】 */
    opDiseaseHandleId?: number;

    /** 故障类型id【】 */
    opDiseaseTypeId?: number;

    /** 故障等级id【】 */
    opDiseaseTypeLevelId?: number;

    /** 工单id【故障生成的工单id】 */
    opOrderId?: number;

    /** 处理人【】 */
    operatorId?: number;

    /** 处理人【】 */
    operatorName?: string;

    /** 管段编码【】 */
    pipeCode?: string;

    /** 管径【】 */
    pipeDiameter?: number;

    /** 问题来源【】 */
    problemType?: string;

    /** 流程定义id */
    processBodyId?: number;

    /** 流程id */
    processId?: string;

    /** 流程图模板id */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【】 */
    remark?: string;

    /** 修复指数【单位：m】 */
    repairExponent?: string;

    /** 维修工单编号【】 */
    repairOrderCode?: string;

    /** 维修工单id【】 */
    repairOrderId?: number;

    /** 上报人【】 */
    reportUser?: string;

    /** 上报人id【】 */
    reporterId?: number;

    /** 维修结果描述【】 */
    resultDetail?: string;

    /** 所在道路【】 */
    road?: string;

    /** 终点迄端【】 */
    roadEnd?: string;

    /** 路段id */
    roadId?: number;

    /** 道路名称【】 */
    roadName?: string;

    /** 道路安全附件id【】 */
    roadSafeImage?: number;

    /** 道路起端【】 */
    roadStart?: string;

    /** 标记时间 */
    signDate?: string;

    /** 来源id【】 */
    sourceId?: string;

    /** 来源工单编码 */
    sourceOrderCode?: string;

    /** 来源工单id【】 */
    sourceOrderId?: number;

    /** 视频缺陷起点位置（米） */
    startLocation?: number;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 街道id【】 */
    streetIds?: number;

    /** 登录用户 */
    sysUserId?: number;

    /** 作业id【】 */
    taskId?: number;

    /** 作业类型 */
    taskType?: string;

    /** 作业井id【】 */
    taskWellId?: number;

    /** 材质【】 */
    texture?: string;

    /** 类型【】 */
    type?: string;

    /** 病害类型描述【】 */
    typeDetail?: string;

    /** 宽度【单位：m】 */
    width?: number;
  }

  export class OpDiseaseCause {
    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    detail?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpDiseaseCauseDieaseType {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 故障原因id【】 */
    opDiseaseCauseId?: number;

    /** 故障类型id【】 */
    opDiseaseTypeId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpDiseaseHandle {
    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    detail?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpDiseaseHandleCause {
    /** 通用字段：编码 */
    code?: string;

    /** 故障处理方式id【】 */
    diseaseHandleId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 故障原因id【】 */
    opDiseaseCauseId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpDiseaseOrder {
    /** 验收备注【】 */
    acceptDetail?: string;

    /** 验收时间【】 */
    acceptTime?: string;

    /** 验收人id【】 */
    accepterId?: number;

    /** 附件 */
    accessoryId?: number;

    /** 地址 */
    address?: string;

    /** 处理后文件 */
    afterDocId?: number;

    /** 维修后照片【】 */
    afterRepairDocInfoId?: number;

    /** 所属工区id	【】 */
    areaId?: number;

    /** 所属工区	【】 */
    areaName?: string;

    /** 到场时效	【】 */
    arrivalPrescripte?: string;

    /** 处理前文件 */
    beforeDocId?: number;

    /** 销单备注 */
    cancelRemark?: string;

    /** 销单附件id */
    cancelReportId?: number;

    /** 销单人 */
    cancelUser?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 缺损范围【】 */
    defectRange?: number;

    /** 缺损范围计量单位【从字典表获取】 */
    defectRangeUnit?: string;

    /** 派单描述【描述】 */
    description?: string;

    /** 上报备注【】 */
    detail?: string;

    /** 设施编号【】 */
    deviceCode?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设施名称【】 */
    deviceName?: string;

    /** 终止原因【】 */
    discontinueReason?: string;

    /** 病害来源编号 */
    diseaseCode?: string;

    /** 故障发现时间【】 */
    diseaseDiscoverDate?: string;

    /** 病害照片/视频【】 */
    diseaseDocInfoId?: number;

    /** 来源病害id【】 */
    diseaseId?: number;

    /** 紧急程度【】 */
    diseaseLevel?: string;

    /** 紧急程度【】 */
    diseaseLevelId?: number;

    /** 维修结束时间【】 */
    diseaseRepairEndTime?: string;

    /** 维修措施【】 */
    diseaseRepairMeasure?: string;

    /** 维修单位【】 */
    diseaseRepairOrg?: string;

    /** 维修单位id */
    diseaseRepairOrgId?: string;

    /** 维修开始时间【】 */
    diseaseRepairStartTime?: string;

    /** 维修状态【】 */
    diseaseRepairStatus?: string;

    /** 维修方式【】 */
    diseaseRepairWay?: string;

    /** 处理方式数组 */
    diseaseRepairWays?: Array<string>;

    /** 派单人id	【】 */
    dispatchUserId?: number;

    /** 派单人【】 */
    dispatchUserName?: string;

    /** 处置结果 */
    disposeResult?: string;

    /** 问题附件 */
    docReportId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 执行人	【】 */
    executor?: number;

    /** 处理人名称【】 */
    executorName?: string;

    /** 完成附件 */
    finishId?: number;

    /** 完成时间 */
    finishTime?: string;

    /** 来源类型 */
    fromType?: string;

    /** 处理时效	【】 */
    handlePrescripte?: string;

    /** 维修中照片【】 */
    inRepairDocInfoId?: number;

    /** 是否下井【0否1是】 */
    isDownWell?: string;

    /** 关键词 */
    keyword?: string;

    /** 紧急程度【】 */
    level?: string;

    /** 地图定位(经纬度)【】 */
    mapPosition?: string;

    /** 地图定位详情【】 */
    mapPositionInfo?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 病害类型【】 */
    opDiseaseTypeId?: number;

    /** 等级评价id【】 */
    opDiseaseTypeLevelId?: number;

    /** 关联工单【】 */
    opOrderId?: number;

    /** 处理人【】 */
    operatorId?: number;

    /** 处理人名称【】 */
    operatorName?: string;

    /** 工单地点名称	【】 */
    positionName?: string;

    /** 到场时间 */
    presentTime?: string;

    /** 到场人员 */
    presentUser?: string;

    /** 问题来源【】 */
    problemType?: string;

    /** 流程定义id */
    processBodyId?: number;

    /** 流程id */
    processId?: string;

    /** 流程图模板id */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 接单时间【】 */
    receiveTime?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 反映内容 */
    reflectingContent?: string;

    /** 维修工单编码【】 */
    repairOrderCode?: string;

    /** 上报人【】 */
    reportUser?: string;

    /** 工单上报人【】 */
    reporterId?: number;

    /** 道路安全图片【】 */
    roadSafeImage?: number;

    /** 安全作业监管拍照 */
    safeDocId?: number;

    /** 事前安全管理附件 */
    safeFileDocId?: number;

    /** 安全作业等级【】 */
    safeLevel?: string;

    /** 事前安全管理照片 */
    safePhotoDocId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态	【】 */
    status?: string;

    /** 道路id */
    streetIds?: number;

    /** 项目空间分解id【路段名称】 */
    structureId?: number;

    /** 构件类型id【存构件小类id，构件大类id通过小类查出来】 */
    sysCategoryId?: number;

    /** 问题来源【】 */
    sysUserId?: number;

    /** 类型【】 */
    type?: string;
  }

  export class OpDiseaseOrder0 {
    /** 验收备注【】 */
    acceptDetail?: string;

    /** 验收时间【】 */
    acceptTime?: string;

    /** 验收人id【】 */
    accepterId?: number;

    /** 附件 */
    accessoryId?: number;

    /** 地址 */
    address?: string;

    /** 处理后文件 */
    afterDocId?: number;

    /** 维修后照片【】 */
    afterRepairDocInfoId?: number;

    /** 接口来源 */
    apiSource?: string;

    /** 所属工区id	【】 */
    areaId?: number;

    /** 所属工区	【】 */
    areaName?: string;

    /** 到场时效	【】 */
    arrivalPrescripte?: string;

    /** 处理前文件 */
    beforeDocId?: number;

    /** 销单备注 */
    cancelRemark?: string;

    /** 销单附件id */
    cancelReportId?: number;

    /** 销单人 */
    cancelUser?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 缺损范围【】 */
    defectRange?: number;

    /** 缺损范围计量单位【从字典表获取】 */
    defectRangeUnit?: string;

    /** 派单描述【描述】 */
    description?: string;

    /** 上报备注【】 */
    detail?: string;

    /** 设施编号【】 */
    deviceCode?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设施名称【】 */
    deviceName?: string;

    /** 终止原因【】 */
    discontinueReason?: string;

    /** 病害来源编号 */
    diseaseCode?: string;

    /** 故障发现时间【】 */
    diseaseDiscoverDate?: string;

    /** 病害照片/视频【】 */
    diseaseDocInfoId?: number;

    /** 来源病害id【】 */
    diseaseId?: number;

    /** 紧急程度【】 */
    diseaseLevel?: string;

    /** 紧急程度【】 */
    diseaseLevelId?: number;

    /** 维修结束时间【】 */
    diseaseRepairEndTime?: string;

    /** 维修措施【】 */
    diseaseRepairMeasure?: string;

    /** 维修单位【】 */
    diseaseRepairOrg?: string;

    /** 维修单位id */
    diseaseRepairOrgId?: string;

    /** 维修开始时间【】 */
    diseaseRepairStartTime?: string;

    /** 维修状态【】 */
    diseaseRepairStatus?: string;

    /** 维修方式【】 */
    diseaseRepairWay?: string;

    /** 处理方式数组 */
    diseaseRepairWays?: Array<string>;

    /** 派单人id	【】 */
    dispatchUserId?: number;

    /** 派单人【】 */
    dispatchUserName?: string;

    /** 处置结果 */
    disposeResult?: string;

    /** 问题附件 */
    docReportId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 执行人	【】 */
    executor?: number;

    /** 处理人名称【】 */
    executorName?: string;

    /** 完成附件 */
    finishId?: number;

    /** 完成时间 */
    finishTime?: string;

    /** 来源类型 */
    fromType?: string;

    /** 处理时效	【】 */
    handlePrescripte?: string;

    /** 记录ID */
    id?: number;

    /** 维修中照片【】 */
    inRepairDocInfoId?: number;

    /** 是否下井【0否1是】 */
    isDownWell?: string;

    /** 关键词 */
    keyword?: string;

    /** 紧急程度【】 */
    level?: string;

    /** 地图定位(经纬度)【】 */
    mapPosition?: string;

    /** 地图定位详情【】 */
    mapPositionInfo?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或code（模糊条件） */
    nameOrCode?: string;

    /** 病害类型【】 */
    opDiseaseTypeId?: number;

    /** 等级评价id【】 */
    opDiseaseTypeLevelId?: number;

    /** 关联工单【】 */
    opOrderId?: number;

    /** 处理人【】 */
    operatorId?: number;

    /** 处理人名称【】 */
    operatorName?: string;

    /** 工单地点名称	【】 */
    positionName?: string;

    /** 到场时间 */
    presentTime?: string;

    /** 到场人员 */
    presentUser?: string;

    /** 问题来源【】 */
    problemType?: string;

    /** 流程定义id */
    processBodyId?: number;

    /** 流程id */
    processId?: string;

    /** 流程图模板id */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 接单时间【】 */
    receiveTime?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 反映内容 */
    reflectingContent?: string;

    /** 维修工单编码【】 */
    repairOrderCode?: string;

    /** 上报人【】 */
    reportUser?: string;

    /** 工单上报人【】 */
    reporterId?: number;

    /** 道路安全图片【】 */
    roadSafeImage?: number;

    /** 安全作业监管拍照 */
    safeDocId?: number;

    /** 事前安全管理附件 */
    safeFileDocId?: number;

    /** 安全作业等级【】 */
    safeLevel?: string;

    /** 事前安全管理照片 */
    safePhotoDocId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态	【】 */
    status?: string;

    /** 道路id */
    streetIds?: number;

    /** 项目空间分解id【路段名称】 */
    structureId?: number;

    /** 构件类型id【存构件小类id，构件大类id通过小类查出来】 */
    sysCategoryId?: number;

    /** 问题来源【】 */
    sysUserId?: number;

    /** 类型【】 */
    type?: string;
  }

  export class OpDiseaseOrderAccDto {
    /** 验收备注 */
    acceptDetail?: string;

    /** 验收时间 */
    acceptTime?: string;

    /** 验收意见 */
    acceptView?: boolean;

    /** 验收人id */
    accepterId?: number;

    /** 故障工单id */
    opDiseaseOrderId?: number;
  }

  export class OpDiseaseOrderAccManyDto {
    /** 验收备注 */
    acceptDetail?: string;

    /** 验收时间 */
    acceptTime?: string;

    /** 验收意见 */
    acceptView?: boolean;

    /** 验收人id */
    accepterId?: number;

    /** 故障工单id列表 */
    opDiseaseOrderIdList?: Array<number>;
  }

  export class OpDiseaseOrderDevice {
    /** 通用字段：编码 */
    code?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 故障工单id【】 */
    opDiseaseOrderId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpDiseaseOrderLogs {
    /** 通用字段：编码 */
    code?: string;

    /** 日志内容【】 */
    content?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 日志排序【】 */
    sortNo?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 日志相关用户id【】 */
    sysUserId?: number;
  }

  export class OpDiseaseOrderRelateListDto {
    /** 验收备注【】 */
    acceptDetail?: string;

    /** 验收时间【】 */
    acceptTime?: string;

    /** 验收人id【】 */
    accepterId?: number;

    /** 附件 */
    accessoryId?: number;

    /** 地址 */
    address?: string;

    /** 处理后文件 */
    afterDocId?: number;

    /** 维修后照片【】 */
    afterRepairDocInfoId?: number;

    /** 所属工区id	【】 */
    areaId?: number;

    /** 所属工区	【】 */
    areaName?: string;

    /** 到场时效	【】 */
    arrivalPrescripte?: string;

    /** 处理前文件 */
    beforeDocId?: number;

    /** 销单备注 */
    cancelRemark?: string;

    /** 销单附件id */
    cancelReportId?: number;

    /** 销单人 */
    cancelUser?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 缺损范围【】 */
    defectRange?: number;

    /** 缺损范围计量单位【从字典表获取】 */
    defectRangeUnit?: string;

    /** 派单描述【描述】 */
    description?: string;

    /** 上报备注【】 */
    detail?: string;

    /** 设施编号【】 */
    deviceCode?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 构件列表 */
    deviceList?: Array<api.Device>;

    /** 设施名称【】 */
    deviceName?: string;

    /** 维修状态【】 */
    dicName?: string;

    /** 终止原因【】 */
    discontinueReason?: string;

    /** 病害来源编号 */
    diseaseCode?: string;

    /** 故障发现时间【】 */
    diseaseDiscoverDate?: string;

    /** 病害照片/视频【】 */
    diseaseDocInfoId?: number;

    /** 来源病害id【】 */
    diseaseId?: number;

    /** 紧急程度【】 */
    diseaseLevel?: string;

    /** 紧急程度【】 */
    diseaseLevelId?: number;

    /** 维修结束时间【】 */
    diseaseRepairEndTime?: string;

    /** 维修措施【】 */
    diseaseRepairMeasure?: string;

    /** 维修单位【】 */
    diseaseRepairOrg?: string;

    /** 维修单位id */
    diseaseRepairOrgId?: string;

    /** 维修开始时间【】 */
    diseaseRepairStartTime?: string;

    /** 维修状态【】 */
    diseaseRepairStatus?: string;

    /** 维修方式【】 */
    diseaseRepairWay?: string;

    /** 处理方式数组 */
    diseaseRepairWays?: Array<string>;

    /** 派单人id	【】 */
    dispatchUserId?: number;

    /** 派单人【】 */
    dispatchUserName?: string;

    /** 处置结果 */
    disposeResult?: string;

    /** 问题附件 */
    docReportId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 执行人	【】 */
    executor?: number;

    /** 处理人名称【】 */
    executorName?: string;

    /** 完成附件 */
    finishId?: number;

    /** 完成时间 */
    finishTime?: string;

    /** 来源类型 */
    fromType?: string;

    /** 处理时效	【】 */
    handlePrescripte?: string;

    /** 维修中照片【】 */
    inRepairDocInfoId?: number;

    /** 是否下井【0否1是】 */
    isDownWell?: string;

    /** 关键词 */
    keyword?: string;

    /** 紧急程度【】 */
    level?: string;

    /** 等级评价名称 */
    levelName?: string;

    /** 地图定位(经纬度)【】 */
    mapPosition?: string;

    /** 地图定位详情【】 */
    mapPositionInfo?: string;

    /** 里称号 */
    mileage?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 病害类型【】 */
    opDiseaseTypeId?: number;

    /** 等级评价id【】 */
    opDiseaseTypeLevelId?: number;

    /** 等级评价名称 */
    opDiseaseTypeLevelName?: string;

    /** 病害类型名称 */
    opDiseaseTypeName?: string;

    /** 作业位置【】 */
    opEmergencyPosition?: string;

    /** 关联工单【】 */
    opOrderId?: number;

    /** 实施班组id */
    opWorkingTeamId?: string;

    /** 实施班组名称 */
    opWorkingTeamName?: string;

    /** 处理人【】 */
    operatorId?: number;

    /** 处理人名称【】 */
    operatorName?: string;

    /** 要求结束时间【】 */
    planEndTime?: string;

    /** 工单地点名称	【】 */
    positionName?: string;

    /** 到场时间 */
    presentTime?: string;

    /** 到场人员 */
    presentUser?: string;

    /** 问题来源【】 */
    problemType?: string;

    /** 流程定义id */
    processBodyId?: number;

    /** 流程id */
    processId?: string;

    /** 流程图模板id */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 接单时间【】 */
    receiveTime?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 反映内容 */
    reflectingContent?: string;

    /** 维修工单编码【】 */
    repairOrderCode?: string;

    /** 上报人【】 */
    reportUser?: string;

    /** 工单上报人【】 */
    reporterId?: number;

    /** 上报人名称 */
    reporterName?: string;

    /** 道路安全图片【】 */
    roadSafeImage?: number;

    /** 安全作业监管拍照 */
    safeDocId?: number;

    /** 事前安全管理附件 */
    safeFileDocId?: number;

    /** 安全作业等级【】 */
    safeLevel?: string;

    /** 事前安全管理照片 */
    safePhotoDocId?: number;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态	【】 */
    status?: string;

    /** 道路id */
    streetIds?: number;

    /** 项目空间分解id【路段名称】 */
    structureId?: number;

    /** 路段名称 */
    structureName?: string;

    /** 构件大类id */
    sysBigCategoryId?: number;

    /** 构件大类名称 */
    sysBigCategoryName?: string;

    /** 构件类型id【存构件小类id，构件大类id通过小类查出来】 */
    sysCategoryId?: number;

    /** 构件类型名称 */
    sysCategoryName?: string;

    /** 问题来源【】 */
    sysUserId?: number;

    /** 类型【】 */
    type?: string;
  }

  export class OpDiseaseOrderRelateListParamDto {
    /** 空间分解属性类型 */
    attribute?: string;

    /** 维修状态 */
    diseaseRepairStatus?: Array<string>;

    /** 缺陷类型id */
    diseaseTypeId?: string;

    /** 结束时间 */
    endTime?: string;

    /** 是否闭环 */
    isClose?: boolean;

    /** 工单id */
    opOrderId?: number;

    /** 实施班组id */
    opWorkingTeamId?: number;

    /** 项目id */
    projectId?: number;

    /** 来源id */
    sourceId?: number;

    /** 病害来源 */
    sourceType?: string;

    /** 开始时间 */
    startTime?: string;

    /** 空间分解id【路段名称】 */
    structureId?: number;

    /** 类型 */
    type?: Array<string>;

    /** 模糊查询病害名称、单号 */
    vague?: string;
  }

  export class OpDiseaseOrderRelateRepairDto {
    /** 维修后照片【】 */
    afterRepairDocInfoId?: number;

    /** 维修结束时间【】 */
    diseaseRepairEndTime?: string;

    /** 维修措施【】 */
    diseaseRepairMeasure?: string;

    /** 维修单位【】 */
    diseaseRepairOrg?: string;

    /** 维修单位id */
    diseaseRepairOrgId?: string;

    /** 维修开始时间【】 */
    diseaseRepairStartTime?: string;

    /** 维修状态【】 */
    diseaseRepairStatus?: string;

    /** 维修方式【】 */
    diseaseRepairWay?: string;

    /** 联系单id【】 */
    id?: number;

    /** 维修中照片【】 */
    inRepairDocInfoId?: number;
  }

  export class OpDiseaseOrderRelateSaveDto {
    /** 验收备注【】 */
    acceptDetail?: string;

    /** 验收时间【】 */
    acceptTime?: string;

    /** 验收人id【】 */
    accepterId?: number;

    /** 附件 */
    accessoryId?: number;

    /** 地址 */
    address?: string;

    /** 处理后文件 */
    afterDocId?: number;

    /** 维修后照片【】 */
    afterRepairDocInfoId?: number;

    /** 所属工区id	【】 */
    areaId?: number;

    /** 所属工区	【】 */
    areaName?: string;

    /** 到场时效	【】 */
    arrivalPrescripte?: string;

    /** 处理前文件 */
    beforeDocId?: number;

    /** 销单备注 */
    cancelRemark?: string;

    /** 销单附件id */
    cancelReportId?: number;

    /** 销单人 */
    cancelUser?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 缺损范围【】 */
    defectRange?: number;

    /** 缺损范围计量单位【从字典表获取】 */
    defectRangeUnit?: string;

    /** 删除构件id列表 */
    delDeviceIds?: Array<number>;

    /** 派单描述【描述】 */
    description?: string;

    /** 上报备注【】 */
    detail?: string;

    /** 设施编号【】 */
    deviceCode?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 构件id列表 */
    deviceIds?: Array<number>;

    /** 设施名称【】 */
    deviceName?: string;

    /** 终止原因【】 */
    discontinueReason?: string;

    /** 病害来源编号 */
    diseaseCode?: string;

    /** 故障发现时间【】 */
    diseaseDiscoverDate?: string;

    /** 病害照片/视频【】 */
    diseaseDocInfoId?: number;

    /** 来源病害id【】 */
    diseaseId?: number;

    /** 紧急程度【】 */
    diseaseLevel?: string;

    /** 紧急程度【】 */
    diseaseLevelId?: number;

    /** 维修结束时间【】 */
    diseaseRepairEndTime?: string;

    /** 维修措施【】 */
    diseaseRepairMeasure?: string;

    /** 维修单位【】 */
    diseaseRepairOrg?: string;

    /** 维修单位id */
    diseaseRepairOrgId?: string;

    /** 维修开始时间【】 */
    diseaseRepairStartTime?: string;

    /** 维修状态【】 */
    diseaseRepairStatus?: string;

    /** 维修方式【】 */
    diseaseRepairWay?: string;

    /** 处理方式数组 */
    diseaseRepairWays?: Array<string>;

    /** 派单人id	【】 */
    dispatchUserId?: number;

    /** 派单人【】 */
    dispatchUserName?: string;

    /** 处置结果 */
    disposeResult?: string;

    /** 问题附件 */
    docReportId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 执行人	【】 */
    executor?: number;

    /** 处理人名称【】 */
    executorName?: string;

    /** 完成附件 */
    finishId?: number;

    /** 完成时间 */
    finishTime?: string;

    /** 来源类型 */
    fromType?: string;

    /** 处理时效	【】 */
    handlePrescripte?: string;

    /** 记录ID */
    id?: number;

    /** 维修中照片【】 */
    inRepairDocInfoId?: number;

    /** 是否下井【0否1是】 */
    isDownWell?: string;

    /** 关键词 */
    keyword?: string;

    /** 紧急程度【】 */
    level?: string;

    /** 地图定位(经纬度)【】 */
    mapPosition?: string;

    /** 地图定位详情【】 */
    mapPositionInfo?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 病害类型【】 */
    opDiseaseTypeId?: number;

    /** 等级评价id【】 */
    opDiseaseTypeLevelId?: number;

    /** 关联工单【】 */
    opOrderId?: number;

    /** 预案策略id */
    opStrategyBodyId?: number;

    /** 班组id */
    opWorkingTeamId?: number;

    /** 处理人【】 */
    operatorId?: number;

    /** 处理人名称【】 */
    operatorName?: string;

    /** 工单地点名称	【】 */
    positionName?: string;

    /** 到场时间 */
    presentTime?: string;

    /** 到场人员 */
    presentUser?: string;

    /** 问题来源【】 */
    problemType?: string;

    /** 流程定义id */
    processBodyId?: number;

    /** 流程id */
    processId?: string;

    /** 流程图模板id */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 接单时间【】 */
    receiveTime?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 反映内容 */
    reflectingContent?: string;

    /** 维修工单编码【】 */
    repairOrderCode?: string;

    /** 上报人【】 */
    reportUser?: string;

    /** 上报人名称 */
    reportUserName?: string;

    /** 工单上报人【】 */
    reporterId?: number;

    /** 道路安全图片【】 */
    roadSafeImage?: number;

    /** 安全作业监管拍照 */
    safeDocId?: number;

    /** 事前安全管理附件 */
    safeFileDocId?: number;

    /** 安全作业等级【】 */
    safeLevel?: string;

    /** 事前安全管理照片 */
    safePhotoDocId?: number;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态	【】 */
    status?: string;

    /** 道路id */
    streetIds?: number;

    /** 项目空间分解id【路段名称】 */
    structureId?: number;

    /** 构件类型id【存构件小类id，构件大类id通过小类查出来】 */
    sysCategoryId?: number;

    /** 问题来源【】 */
    sysUserId?: number;

    /** 类型【】 */
    type?: string;
  }

  export class OpDiseaseOrderRelateTransferDto {
    /** 联系单id */
    ids: Array<number>;

    /** 目标班组id */
    opWorkingTeamId: number;
  }

  export class OpDiseaseParam {
    /** 属性【】 */
    attribute?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 故障类型id【】 */
    diseaseTypeId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 单位【】 */
    unit?: string;
  }

  export class OpDiseaseRatioRetDto {
    /** 条目数量 */
    count?: number;

    /** 条目名称 */
    name?: string;
  }

  export class OpDiseaseType {
    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    detail?: string;

    /** 设备分类id【】 */
    deviceCategoryId?: number;

    /** 关联设备列表 */
    deviceTypeList?: Array<api.SysCategory>;

    /** 故障等级列表 */
    diseaseTypeLevelList?: Array<api.OpDiseaseTypeLevel>;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 关联空间列表 */
    structureList?: Array<api.Structure>;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpDiseaseType0 {
    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    detail?: string;

    /** 设备分类id【】 */
    deviceCategoryId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpDiseaseType1 {
    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    detail?: string;

    /** 设备分类id【】 */
    deviceCategoryId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpDiseaseTypeDeviceType {
    /** 通用字段：编码 */
    code?: string;

    /** 设施设备类id【】 */
    deviceTypeId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 故障类型id【】 */
    opDiseaseTypeId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpDiseaseTypeLevel {
    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    detail?: string;

    /** 附件id【】 */
    docInfoId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 故障类型id【】 */
    opDiseaseTypeId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpDiseaseTypeLevelDiseaseCause {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 故障原因id【】 */
    opDiseaseCauseId?: number;

    /** 故障类型等级id【】 */
    opDiseaseTypeLevelId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpDiseaseTypeStructureType {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 故障类型id【】 */
    opDiseaseTypeId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间分类【】 */
    structureTypes?: string;
  }

  export class OpEmergency {
    /** 事故原因【】 */
    accidentReason?: string;

    /** 事故车数【】 */
    accidentVehicle?: number;

    /** 事件因素【多选以,相隔】 */
    attachedFactor?: string;

    /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
    cameraId?: string;

    /** 造成拥堵【】 */
    causeBlocking?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处理完成时间【】 */
    dealTime?: string;

    /** 死亡人数【】 */
    deathToll?: number;

    /** 事件描述【】 */
    detail?: string;

    /** 告警设备id【】 */
    deviceId?: number;

    /** 空间方向【】 */
    direction?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 是否影响对向车道【】 */
    effectOppositeLane?: boolean;

    /** 事件结束时间【】 */
    emergencyEndTime?: string;

    /** 事件解除时间【】 */
    emergencyFinishTime?: string;

    /** 事件开始时间【】 */
    emergencyStartTime?: string;

    /** 事件类型编码【】 */
    emergencyTypeCode?: string;

    /** 结束里程号id【】 */
    endMileageId?: number;

    /** 结束里程号名称【】 */
    endMileageName?: string;

    /** 事件分类id【取事件小类】 */
    eventCategoryId?: number;

    /** 事件分类名称【】 */
    eventCategoryName?: string;

    /** 归档时间【】 */
    finishDate?: string;

    /** 受伤人数【】 */
    injuriesToll?: number;

    /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
    laneStructureId?: string;

    /** 事件等级【】 */
    levelCode?: string;

    /** 涉事车牌【】 */
    licensePlateInvolved?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 里称号【】 */
    mileage?: string;

    /** 里程号id【】 */
    mileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 占用车道【】 */
    occupiedLane?: number;

    /** 发生时间【】 */
    occurTime?: string;

    /** 事件类型id【】 */
    opEmergencyTypeId?: number;

    /** 事件工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 上报用户id【】 */
    reporterId?: number;

    /** 现场情况【】 */
    sceneSituation?: string;

    /** 事件来源id【】 */
    sourceId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 事件来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 事件状态【】 */
    status?: string;

    /** 空间id【】 */
    structureId?: number;

    /** 空间名称【】 */
    structureName?: string;

    /** 空间上级id【】 */
    structureParentId?: number;

    /** 特殊空间id【】 */
    structureSpecialId?: number;

    /** 有无边坡【】 */
    useSide?: boolean;

    /** 视频文件id【】 */
    videoDocInfoId?: number;
  }

  export class OpEmergency0 {
    /** 事故原因【】 */
    accidentReason?: string;

    /** 事故车数【】 */
    accidentVehicle?: number;

    /** 事件因素【多选以,相隔】 */
    attachedFactor?: string;

    /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
    cameraId?: string;

    /** 造成拥堵【】 */
    causeBlocking?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处理完成时间【】 */
    dealTime?: string;

    /** 死亡人数【】 */
    deathToll?: number;

    /** 事件描述【】 */
    detail?: string;

    /** 告警设备id【】 */
    deviceId?: number;

    /** 空间方向【】 */
    direction?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 是否影响对向车道【】 */
    effectOppositeLane?: boolean;

    /** 事件结束时间【】 */
    emergencyEndTime?: string;

    /** 事件解除时间【】 */
    emergencyFinishTime?: string;

    /** 事件开始时间【】 */
    emergencyStartTime?: string;

    /** 事件类型编码【】 */
    emergencyTypeCode?: string;

    /** 结束里程号id【】 */
    endMileageId?: number;

    /** 结束里程号名称【】 */
    endMileageName?: string;

    /** 结束时间 */
    endTime?: string;

    /** 事件分类id【取事件小类】 */
    eventCategoryId?: number;

    /** 事件分类名称【】 */
    eventCategoryName?: string;

    /** 归档时间【】 */
    finishDate?: string;

    /** 记录ID */
    id?: number;

    /** 受伤人数【】 */
    injuriesToll?: number;

    /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
    laneStructureId?: string;

    /** 事件等级【】 */
    levelCode?: string;

    /** 涉事车牌【】 */
    licensePlateInvolved?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 里称号【】 */
    mileage?: string;

    /** 里程号id【】 */
    mileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 占用车道【】 */
    occupiedLane?: number;

    /** 发生时间【】 */
    occurTime?: string;

    /** 事件类型id【】 */
    opEmergencyTypeId?: number;

    /** 事件工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 上报用户id【】 */
    reporterId?: number;

    /** 现场情况【】 */
    sceneSituation?: string;

    /** 事件来源id【】 */
    sourceId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 事件来源类型【】 */
    sourceType?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 事件状态【】 */
    status?: string;

    /** 空间id【】 */
    structureId?: number;

    /** 空间名称【】 */
    structureName?: string;

    /** 空间上级id【】 */
    structureParentId?: number;

    /** 特殊空间id【】 */
    structureSpecialId?: number;

    /** 有无边坡【】 */
    useSide?: boolean;

    /** 视频文件id【】 */
    videoDocInfoId?: number;
  }

  export class OpEmergency1 {
    /** 事故原因【】 */
    accidentReason?: string;

    /** 事故车数【】 */
    accidentVehicle?: number;

    /** 事件因素【多选以,相隔】 */
    attachedFactor?: string;

    /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
    cameraId?: string;

    /** 造成拥堵【】 */
    causeBlocking?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处理完成时间【】 */
    dealTime?: string;

    /** 死亡人数【】 */
    deathToll?: number;

    /** 事件描述【】 */
    detail?: string;

    /** 告警设备id【】 */
    deviceId?: number;

    /** 空间方向【】 */
    direction?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 是否影响对向车道【】 */
    effectOppositeLane?: boolean;

    /** 事件结束时间【】 */
    emergencyEndTime?: string;

    /** 事件解除时间【】 */
    emergencyFinishTime?: string;

    /** 事件开始时间【】 */
    emergencyStartTime?: string;

    /** 事件类型编码【】 */
    emergencyTypeCode?: string;

    /** 结束里程号id【】 */
    endMileageId?: number;

    /** 结束里程号名称【】 */
    endMileageName?: string;

    /** 事件分类id【取事件小类】 */
    eventCategoryId?: number;

    /** 事件分类名称【】 */
    eventCategoryName?: string;

    /** 归档时间【】 */
    finishDate?: string;

    /** 受伤人数【】 */
    injuriesToll?: number;

    /** 线路名称 */
    laneName?: string;

    /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
    laneStructureId?: string;

    /** 事件等级【】 */
    levelCode?: string;

    /** 涉事车牌【】 */
    licensePlateInvolved?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 里称号【】 */
    mileage?: string;

    /** 里程号id【】 */
    mileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 占用车道【】 */
    occupiedLane?: number;

    /** 发生时间【】 */
    occurTime?: string;

    /** 事件类型id【】 */
    opEmergencyTypeId?: number;

    /** 事件工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 上报用户id【】 */
    reporterId?: number;

    /** 道路方向 */
    roadDirection?: string;

    /** 道路名称 */
    roadName?: string;

    /** 现场情况【】 */
    sceneSituation?: string;

    /** 事件来源id【】 */
    sourceId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 事件来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 事件状态【】 */
    status?: string;

    /** 空间id【】 */
    structureId?: number;

    /** 空间名称【】 */
    structureName?: string;

    /** 空间上级id【】 */
    structureParentId?: number;

    /** 特殊空间id【】 */
    structureSpecialId?: number;

    /** 有无边坡【】 */
    useSide?: boolean;

    /** 视频文件id【】 */
    videoDocInfoId?: number;
  }

  export class OpEmergency2 {
    /** 事故原因【】 */
    accidentReason?: string;

    /** 事故车数【】 */
    accidentVehicle?: number;

    /** 事件因素【多选以,相隔】 */
    attachedFactor?: string;

    /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
    cameraId?: string;

    /** 造成拥堵【】 */
    causeBlocking?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处理完成时间【】 */
    dealTime?: string;

    /** 死亡人数【】 */
    deathToll?: number;

    /** 事件描述【】 */
    detail?: string;

    /** 告警设备id【】 */
    deviceId?: number;

    /** 空间方向【】 */
    direction?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 是否影响对向车道【】 */
    effectOppositeLane?: boolean;

    /** 事件结束时间【】 */
    emergencyEndTime?: string;

    /** 事件解除时间【】 */
    emergencyFinishTime?: string;

    /** 事件开始时间【】 */
    emergencyStartTime?: string;

    /** 事件类型编码【】 */
    emergencyTypeCode?: string;

    /** 结束里程号id【】 */
    endMileageId?: number;

    /** 结束里程号名称【】 */
    endMileageName?: string;

    /** 事件分类id【取事件小类】 */
    eventCategoryId?: number;

    /** 事件分类名称【】 */
    eventCategoryName?: string;

    /** 归档时间【】 */
    finishDate?: string;

    /** 受伤人数【】 */
    injuriesToll?: number;

    /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
    laneStructureId?: string;

    /** 事件等级【】 */
    levelCode?: string;

    /** 涉事车牌【】 */
    licensePlateInvolved?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 里称号【】 */
    mileage?: string;

    /** 里程号id【】 */
    mileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 占用车道【】 */
    occupiedLane?: number;

    /** 发生时间【】 */
    occurTime?: string;

    /** 事件类型id【】 */
    opEmergencyTypeId?: number;

    /** 事件工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 上报用户id【】 */
    reporterId?: number;

    /** 现场情况【】 */
    sceneSituation?: string;

    /** 事件来源id【】 */
    sourceId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 事件来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 事件状态【】 */
    status?: string;

    /** 空间id【】 */
    structureId?: number;

    /** 空间名称【】 */
    structureName?: string;

    /** 空间上级id【】 */
    structureParentId?: number;

    /** 特殊空间id【】 */
    structureSpecialId?: number;

    /** 有无边坡【】 */
    useSide?: boolean;

    /** 视频文件id【】 */
    videoDocInfoId?: number;
  }

  export class OpEmergencyCountStatusDto {
    /** 工单数量 */
    count?: number;

    /** 工单状态 */
    opEmergencyStatus?: string;

    /** 工单状态名称 */
    opEmergencyStatusName?: string;
  }

  export class OpEmergencyOrder {
    /** 通用字段：编码 */
    code?: string;

    /** 派单时间【】 */
    dispatchTime?: string;

    /** 派单人id【】 */
    dispatchUserId?: number;

    /** 应急工单分类【救援、巡视、养护、外协】 */
    emergencyOrderClass?: string;

    /** 结束里程名称【】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 结束时间【】 */
    endTime?: string;

    /** 作业车辆id【】 */
    equipmentId?: number;

    /** 处置照片/视频【】 */
    handleDocId?: number;

    /** 处置描述【】 */
    handleRemark?: string;

    /** 作业车辆车牌号【】 */
    licensePlate?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 现场照片/视频【】 */
    opEmergencyDocId?: number;

    /** 作业进度节点【】 */
    opEmergencyNode?: number;

    /** 作业位置【】 */
    opEmergencyPosition?: string;

    /** 作业状态【】 */
    opEmergencyStatus?: string;

    /** 作业类型【】 */
    opEmergencyType?: string;

    /** 工单编号【】 */
    opOrderId?: number;

    /** 同行人员【】 */
    personId?: number;

    /** 要求结束时间【】 */
    planEndTime?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 到达照片/视频【】 */
    reachDocId?: number;

    /** 到达时间【】 */
    reachTime?: string;

    /** 接单备注【】 */
    receiveRemark?: string;

    /** 接单时间【】 */
    receiveTime?: string;

    /** 接单人id【】 */
    receiveUserId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注说明【】 */
    remark?: string;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 开始里程名称【】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间分解id【】 */
    structureId?: number;

    /** 空间分解名称【路段名称】 */
    structureName?: string;
  }

  export class OpEmergencyOrderCalendarReqDto {
    /** 结束时间 */
    endTime?: string;

    /** 项目id */
    projectId?: number;

    /** 开始时间 */
    startTime?: string;
  }

  export class OpEmergencyOrderCalendarResDto {
    /** 运营车辆Id */
    equipmentId?: number;

    /** 车牌号 */
    licensePlate?: string;

    /** 工单列表 */
    opEmergencyOrderList?: Array<api.OpsStaffVehicleOrderDto>;

    /** 接单人Id */
    receiveUserId?: number;

    /** 接单人员名称 */
    receiveUserName?: string;
  }

  export class OpEmergencyOrderDiscontinueVo {
    /** 应急工单id */
    id?: number;

    /** 原因说明 */
    remark?: string;
  }

  export class OpEmergencyOrderDisposeVo {
    /** 结束时间【】 */
    endTime?: string;

    /** 处置照片/视频【】 */
    handleDocId?: number;

    /** 处置描述【】 */
    handleRemark?: string;

    /** 应急工单id */
    id?: number;
  }

  export class OpEmergencyOrderDto {
    /** 通用字段：编码 */
    code?: string;

    /** 中止节点【】 */
    discontinueNode?: number;

    /** 中止节点名称【】 */
    discontinueNodeName?: string;

    /** 中止原因说明【】 */
    discontinueReason?: string;

    /** 中止时间【】 */
    discontinueTime?: string;

    /** 中止操作人id【】 */
    discontinueUserId?: number;

    /** 中止操作人名称【】 */
    discontinueUserName?: string;

    /** 派单时间【】 */
    dispatchTime?: string;

    /** 派单人id【】 */
    dispatchUserId?: number;

    /** 派单人名称【】 */
    dispatchUserName?: string;

    /** 应急工单分类【救援、巡视、养护、外协】 */
    emergencyOrderClass?: string;

    /** 结束里程桩号 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 结束时间【】 */
    endTime?: string;

    /** 作业车辆id【】 */
    equipmentId?: number;

    /** 处置照片/视频【】 */
    handleDocId?: number;

    /** 处置描述【】 */
    handleRemark?: string;

    /** 作业车辆车牌号【】 */
    licensePlate?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 现场照片/视频【】 */
    opEmergencyDocId?: number;

    /** 作业进度节点【】 */
    opEmergencyNode?: number;

    /** 作业节点名称【】 */
    opEmergencyNodeName?: string;

    /** 作业位置【】 */
    opEmergencyPosition?: string;

    /** 作业状态【】 */
    opEmergencyStatus?: string;

    /** 作业状态名称【】 */
    opEmergencyStatusName?: string;

    /** 作业类型【】 */
    opEmergencyType?: string;

    /** 作业类型名称【】 */
    opEmergencyTypeName?: string;

    /** 工单编号【】 */
    opOrderId?: number;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 班组名称【】 */
    opWorkingTeamName?: string;

    /** 执行人id【】 */
    operatorId?: number;

    /** 执行人名称【当前责任人】 */
    operatorName?: string;

    /** 同行人员【】 */
    personId?: number;

    /** 同行人员 */
    personList?: Array<api.OpPerson>;

    /** 要求结束时间【】 */
    planEndTime?: string;

    /** 作业进度节点 */
    processNode?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 到达照片/视频【】 */
    reachDocId?: number;

    /** 到达时间【】 */
    reachTime?: string;

    /** 接单备注【】 */
    receiveRemark?: string;

    /** 接单时间【】 */
    receiveTime?: string;

    /** 接单人id【】 */
    receiveUserId?: number;

    /** 接单人名称 */
    receiveUserName?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注说明【】 */
    remark?: string;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源类型名称 */
    sourceName?: string;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 开始里程桩号 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间分解id【】 */
    structureId?: number;

    /** 空间分解名称【路段名称】 */
    structureName?: string;
  }

  export class OpEmergencyOrderLog {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 应急工单id【】 */
    opEmergencyOrderId?: number;

    /** 操作【】 */
    operate?: string;

    /** 操作节点【】 */
    operateNode?: number;

    /** 操作时间【】 */
    operateTime?: string;

    /** 操作人id【】 */
    operateUserId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注说明【】 */
    remark?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEmergencyOrderLogDto {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 应急工单id【】 */
    opEmergencyOrderId?: number;

    /** 操作【】 */
    operate?: string;

    /** 操作节点【】 */
    operateNode?: number;

    /** 操作节点名称 */
    operateNodeName?: string;

    /** 操作时间【】 */
    operateTime?: string;

    /** 操作人id【】 */
    operateUserId?: number;

    /** 操作人名称 */
    operateUserName?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注说明【】 */
    remark?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEmergencyOrderPerson {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 应急工单id【】 */
    oeoId?: number;

    /** 人员id【】 */
    personId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEmergencyOrderReachVo {
    /** 应急工单id */
    id?: number;

    /** 到达照片/视频【】 */
    reachDocId?: number;

    /** 到达时间【】 */
    reachTime?: string;
  }

  export class OpEmergencyOrderReceiveVo {
    /** 作业车辆id【】 */
    equipmentId?: number;

    /** 应急工单id */
    id?: number;

    /** 作业车辆车牌号【】 */
    licensePlate?: string;

    /** 同行人员id【】 */
    personIds?: Array<number>;

    /** 接单备注【】 */
    receiveRemark?: string;
  }

  export class OpEmergencyOrderSaveVo {
    /** 发起时间【】 */
    applyDate?: string;

    /** 发起人ID【】 */
    applyUserId?: number;

    /** 业务表单类型【业务表单类型】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 是否超时【】 */
    delay?: boolean;

    /** 派单时间【】 */
    dispatchTime?: string;

    /** 派单人id【】 */
    dispatchUserId?: number;

    /** 应急工单分类【救援、巡视、养护、外协】 */
    emergencyOrderClass?: string;

    /** 实际结束时间【】 */
    endDate?: string;

    /** 结束里程名称【】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 结束时间【】 */
    endTime?: string;

    /** 作业车辆id【】 */
    equipmentId?: number;

    /** 处置照片/视频【】 */
    handleDocId?: number;

    /** 处置描述【】 */
    handleRemark?: string;

    /** 记录ID */
    id?: number;

    /** 作业车辆车牌号【】 */
    licensePlate?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 大字符串【】 */
    metadata?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 现场照片/视频【】 */
    opEmergencyDocId?: number;

    /** 作业进度节点【】 */
    opEmergencyNode?: number;

    /** 作业位置【】 */
    opEmergencyPosition?: string;

    /** 作业状态【】 */
    opEmergencyStatus?: string;

    /** 作业类型【】 */
    opEmergencyType?: string;

    /** 工单编号【】 */
    opOrderId?: number;

    /** 预案策略id */
    opStrategyBodyId?: number;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 执行人id【】 */
    operatorId?: number;

    /** 工单类型【】 */
    orderType?: string;

    /** 组织ID【】 */
    orgId?: number;

    /** 同行人员【】 */
    personId?: number;

    /** 计划结束时间【】 */
    planEndDate?: string;

    /** 要求结束时间【】 */
    planEndTime?: string;

    /** 计划开始时间【】 */
    planStartDate?: string;

    /** 流程体ID【】 */
    processBodyId?: number;

    /** 流程ID【】 */
    processId?: string;

    /** 流程模板ID【】 */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 到达照片/视频【】 */
    reachDocId?: number;

    /** 到达时间【】 */
    reachTime?: string;

    /** 接单备注【】 */
    receiveRemark?: string;

    /** 接单时间【】 */
    receiveTime?: string;

    /** 接单人id【】 */
    receiveUserId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注说明【】 */
    remark?: string;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 来源类型【】 */
    sourceType?: string;

    /** 实际开始时间【】 */
    startDate?: string;

    /** 开始里程名称【】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态【】 */
    status?: string;

    /** 空间分解id【】 */
    structureId?: number;

    /** 空间分解名称【路段名称】 */
    structureName?: string;

    /** 是否使用流程【】 */
    useProcess?: boolean;
  }

  export class OpEmergencyOrderStatVo {
    /** 项目Id【】 */
    projectId?: number;

    /** 道路类型【】 */
    roadType?: string;
  }

  export class OpEmergencyOrderTransferVo {
    /** 应急工单id */
    ids?: Array<number>;

    /** 目标班组id【】 */
    opWorkingTeamId?: number;

    /** 目标执行人id【】 */
    operatorId?: number;
  }

  export class OpEmergencyOrderVo {
    /** 空间分解属性类型 */
    attribute?: string;

    /** 结束时间 */
    endTime?: string;

    /** 是否闭环【】 */
    isClose?: number;

    /** 作业状态【】 */
    opEmergencyStatus?: Array<string>;

    /** 作业类型【】 */
    opEmergencyType?: string;

    /** 实施班组【】 */
    opWorkingTeamId?: number;

    /** 执行人id【】 */
    operatorId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源类型【】 */
    sourceType?: string;

    /** 开始时间 */
    startTime?: string;

    /** 空间分解id【路段名称】 */
    structureId?: number;

    /** 模糊查询【作业单名称、当前责任人、来源单号】 */
    vague?: string;
  }

  export class OpEmergencyPageListDto {
    /** 事故原因【】 */
    accidentReason?: string;

    /** 事故车数【】 */
    accidentVehicle?: number;

    /** 事件因素【多选以,相隔】 */
    attachedFactor?: string;

    /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
    cameraId?: string;

    /** 摄像头id列表 */
    cameraIds?: Array<number>;

    /** 摄像头列表 */
    cameraList?: Array<api.Device>;

    /** 事件分类ids */
    categoryId?: string;

    /** 事件分类id列表 */
    categoryIds?: Array<number>;

    /** 造成拥堵【】 */
    causeBlocking?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处理工单 */
    dealOrderCount?: number;

    /** 处理完成时间【】 */
    dealTime?: string;

    /** 死亡人数【】 */
    deathToll?: number;

    /** 事件描述【】 */
    detail?: string;

    /** 告警设备 */
    device?: api.Device;

    /** 告警设备id【】 */
    deviceId?: number;

    /** 空间方向【】 */
    direction?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 文件名 */
    docName?: string;

    /** 是否影响对向车道【】 */
    effectOppositeLane?: boolean;

    /** 事件结束时间【】 */
    emergencyEndTime?: string;

    /** 事件解除时间【】 */
    emergencyFinishTime?: string;

    /** 事件开始时间【】 */
    emergencyStartTime?: string;

    /** 事件类型编码【】 */
    emergencyTypeCode?: string;

    /** 结束里程号id【】 */
    endMileageId?: number;

    /** 结束里程号名称【】 */
    endMileageName?: string;

    /** 事件分类id【取事件小类】 */
    eventCategoryId?: number;

    /** 事件分类名称【】 */
    eventCategoryName?: string;

    /** 归档时间【】 */
    finishDate?: string;

    /** 受伤人数【】 */
    injuriesToll?: number;

    /** 所在车道名称 */
    laneName?: string;

    /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
    laneStructureId?: string;

    /** 车道id列表 */
    laneStructureIds?: Array<number>;

    /** 事件等级【】 */
    levelCode?: string;

    /** 涉事车牌【】 */
    licensePlateInvolved?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 里称号【】 */
    mileage?: string;

    /** 里程号id【】 */
    mileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 占用车道【】 */
    occupiedLane?: number;

    /** 发生时间【】 */
    occurTime?: string;

    /** 告警信息 */
    opAlertInfoDto?: api.OpAlertInfoDto;

    /** 事件类型id【】 */
    opEmergencyTypeId?: number;

    /** 事件工单id【】 */
    opOrderId?: number;

    /** 工单类型统计 */
    orderTypeStatisticsList?: Array<api.StatisticsOrderTypeDto>;

    /** 调度人员 */
    personCount?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 上报用户id【】 */
    reporterId?: number;

    /** 上报人名称 */
    reporterName?: string;

    /** 路段方向名称 */
    roadDirection?: string;

    /** 路段方向id */
    roadDirectionId?: number;

    /** 路段id */
    roadId?: number;

    /** 路段名称 */
    roadName?: string;

    /** 现场环境 */
    sceneAmbience?: api.OpEmergencySceneAmbienceDto;

    /** 现场情况【】 */
    sceneSituation?: string;

    /** 事件来源id【】 */
    sourceId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 事件来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 事件状态【】 */
    status?: string;

    /** 空间id【】 */
    structureId?: number;

    /** 空间名称【】 */
    structureName?: string;

    /** 空间上级id【】 */
    structureParentId?: number;

    /** 特殊空间id【】 */
    structureSpecialId?: number;

    /** 有无边坡【】 */
    useSide?: boolean;

    /** 调度车辆 */
    vehicleCount?: number;

    /** 视频文件id【】 */
    videoDocInfoId?: number;
  }

  export class OpEmergencyPageListParamDto {
    /** 空间分解属性类型 */
    attribute?: string;

    /** 伤亡情况 */
    casualties?: boolean;

    /** 结束时间 */
    endTime?: string;

    /** 事故分类ID */
    eventCategoryId?: number;

    /** 事件等级 */
    levelCode?: string;

    /** 项目ID */
    projectId?: number;

    /** 路段id */
    roadId?: number;

    /** 来源类型 */
    roadType?: string;

    /** 来源id */
    sourceId?: number;

    /** 来源类型 */
    sourceType?: string;

    /** 开始时间 */
    startTime?: string;

    /** 状态 */
    status?: string;

    /** 空间分解id列表 */
    structureIds?: Array<number>;

    /** 模糊查询 */
    vagueQuery?: string;
  }

  export class OpEmergencyPlan {
    /** 通用字段：编码 */
    code?: string;

    /** 备注【】 */
    detail?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 预案类型【】 */
    emergencyPlanType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 关联事件类型id【】 */
    opEmergencyTypeId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 预案目的【】 */
    purpose?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 适用范围【】 */
    scope?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 创建人【】 */
    sysUserId?: number;
  }

  export class OpEmergencyPlan0 {
    /** 通用字段：编码 */
    code?: string;

    /** 创建人 */
    creator?: api.SysUser;

    /** 备注【】 */
    detail?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 预案类型【】 */
    emergencyPlanType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 关联事件类型id【】 */
    opEmergencyTypeId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 预案目的【】 */
    purpose?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 适用范围【】 */
    scope?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 创建人【】 */
    sysUserId?: number;
  }

  export class OpEmergencyPlan1 {
    /** 通用字段：编码 */
    code?: string;

    /** 备注【】 */
    detail?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 预案类型【】 */
    emergencyPlanType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 关联事件类型id【】 */
    opEmergencyTypeId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 预案目的【】 */
    purpose?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 适用范围【】 */
    scope?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 创建人【】 */
    sysUserId?: number;
  }

  export class OpEmergencyPlanEmergencyType {
    /** 通用字段：编码 */
    code?: string;

    /** 告警类型编码（字典）【关联告警的字典】 */
    emergencyTypeCode?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 应急预案id【】 */
    opEmergencyPlanId?: number;

    /** 事件分类id【】 */
    opEmergencyTypeId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEmergencyPlanGetStepDto {
    /** 预案内容 */
    content?: string;

    /** 关联设备列表 */
    deviceList?: Array<api.Device>;
  }

  export class OpEmergencyPlanStep {
    /** 通用字段：编码 */
    code?: string;

    /** 步骤内容【】 */
    content?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 事件预案id【】 */
    opEmergencyPlanId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEmergencyPlanStepDevice {
    /** 通用字段：编码 */
    code?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 事件预案步骤id【】 */
    opEmergencyPlanStepId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEmergencyPlanStepDto {
    /** 预案内容 */
    content?: string;

    /** 关联设备id列表 */
    deviceIdList?: Array<number>;
  }

  export class OpEmergencySaveDto {
    /** 事故原因【】 */
    accidentReason?: string;

    /** 事故车数【】 */
    accidentVehicle?: number;

    /** 事件因素【多选以,相隔】 */
    attachedFactor?: string;

    /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
    cameraId?: string;

    /** 摄像头id列表 */
    cameraIds?: Array<number>;

    /** 造成拥堵【】 */
    causeBlocking?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处理完成时间【】 */
    dealTime?: string;

    /** 死亡人数【】 */
    deathToll?: number;

    /** 事件描述【】 */
    detail?: string;

    /** 告警设备id【】 */
    deviceId?: number;

    /** 空间方向【】 */
    direction?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 是否影响对向车道【】 */
    effectOppositeLane?: boolean;

    /** 事件结束时间【】 */
    emergencyEndTime?: string;

    /** 事件解除时间【】 */
    emergencyFinishTime?: string;

    /** 事件开始时间【】 */
    emergencyStartTime?: string;

    /** 事件类型编码【】 */
    emergencyTypeCode?: string;

    /** 结束里程号id【】 */
    endMileageId?: number;

    /** 结束里程号名称【】 */
    endMileageName?: string;

    /** 事件分类id【取事件小类】 */
    eventCategoryId?: number;

    /** 事件分类名称【】 */
    eventCategoryName?: string;

    /** 归档时间【】 */
    finishDate?: string;

    /** 记录ID */
    id?: number;

    /** 受伤人数【】 */
    injuriesToll?: number;

    /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
    laneStructureId?: string;

    /** 车道id列表 */
    laneStructureIds?: Array<number>;

    /** 事件等级【】 */
    levelCode?: string;

    /** 涉事车牌【】 */
    licensePlateInvolved?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 里称号【】 */
    mileage?: string;

    /** 里程号id【】 */
    mileageId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 占用车道【】 */
    occupiedLane?: number;

    /** 发生时间【】 */
    occurTime?: string;

    /** 事件类型id【】 */
    opEmergencyTypeId?: number;

    /** 事件工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 上报人名称 */
    reportUserName?: string;

    /** 上报用户id【】 */
    reporterId?: number;

    /** 现场情况【】 */
    sceneSituation?: string;

    /** 事件来源id【】 */
    sourceId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 事件来源类型【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 事件状态【】 */
    status?: string;

    /** 空间id【】 */
    structureId?: number;

    /** 空间名称【】 */
    structureName?: string;

    /** 空间上级id【】 */
    structureParentId?: number;

    /** 特殊空间id【】 */
    structureSpecialId?: number;

    /** 有无边坡【】 */
    useSide?: boolean;

    /** 视频文件id【】 */
    videoDocInfoId?: number;
  }

  export class OpEmergencySceneAmbienceDto {
    /** 一氧化碳浓度 */
    co?: number;

    /** 湿度 */
    humidity?: number;

    /** 温度 */
    temperature?: number;

    /** 可见度 */
    vi?: number;

    /** 风向 */
    windDirection?: number;

    /** 风速 */
    windSpeed?: number;
  }

  export class OpEmergencyStatistics {
    /** 空间属性 */
    attribute?: string;

    /** 应急工单分类【救援、巡视、养护、外协】 */
    emergencyOrderClass?: string;

    /** 结束时间 */
    endTime?: string;

    /** 项目id */
    projectId?: number;

    /** 来源id */
    sourceId?: number;

    /** 来源类型 */
    sourceType?: string;

    /** 开始时间 */
    startTime?: string;
  }

  export class OpEmergencyStatusStatDto {
    /** 进行中工单数量 */
    count?: number;

    /** 工单类型 */
    orderType?: string;

    /** 工单类型名称 */
    orderTypeName?: string;
  }

  export class OpEmergencyTeamAllocation {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 组织编码【】 */
    orgCode?: string;

    /** 组织名称【】 */
    orgName?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;
  }

  export class OpEmergencyType {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEmployeeType {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 人员id【】 */
    personId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEncAndUser {
    /** 通用字段：编码 */
    code?: string;

    /** 通知配置id【】 */
    encId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 用户id【】 */
    userId?: number;
  }

  export class OpEquipment {
    /** 撤销人id【】 */
    abatorId?: number;

    /** 入账日期【】 */
    accountingDate?: string;

    /** 资产编号【】 */
    assetNumber?: string;

    /** 资产归属(字典code)【】 */
    assetOwnership?: string;

    /** 品牌【】 */
    brand?: string;

    /** 物资标准ID【】 */
    categoryStandardsId?: number;

    /** 物资标准ID(父级节点)【】 */
    categoryStandardsParentId?: number;

    /** 类型id */
    categoryStandardsTopId?: string;

    /** 车架识别号【】 */
    chassisIdentificationNumber?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 逻辑删除标识【逻辑删除标识】 */
    deleteFlag?: number;

    /** 设备图片【】 */
    docId?: number;

    /** 发动机号码【】 */
    engineNumber?: string;

    /** 燃油类型（字典code）【】 */
    fuelType?: string;

    /** 是否绿本【】 */
    greenOrNot?: number;

    /** 记录ID */
    id?: number;

    /** 入库单号 */
    inWarehouseCode?: string;

    /** 租期结束【】 */
    leaseEnd?: string;

    /** 租期开始【】 */
    leaseStart?: string;

    /** 车牌【】 */
    licensePlate?: string;

    /** 生产厂家【】 */
    manufacturer?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 净值【】 */
    netValue?: number;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 所属平台组织【】 */
    orgId?: number;

    /** 原值【】 */
    originalValue?: number;

    /** 产地【】 */
    placeOfOrigin?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 注册日期【】 */
    registrationDate?: string;

    /** 备注【】 */
    remarks?: string;

    /** 完好状态【】 */
    soundCondition?: string;

    /** 规格型号【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【】 */
    stationId?: number;

    /** 库存数量【】 */
    stockQuantity?: number;

    /** 状态【】 */
    storageStatus?: string;

    /** 单位【】 */
    unit?: string;
  }

  export class OpEquipment0 {
    /** 撤销人id【】 */
    abatorId?: number;

    /** 入账日期【】 */
    accountingDate?: string;

    /** 资产编号【】 */
    assetNumber?: string;

    /** 资产归属(字典code)【】 */
    assetOwnership?: string;

    /** 品牌【】 */
    brand?: string;

    /** 物资标准ID【】 */
    categoryStandardsId?: number;

    /** 物资标准 */
    categoryStandardsName?: string;

    /** 物资标准ID(父级节点)【】 */
    categoryStandardsParentId?: number;

    /** 物资标准(父级节点) */
    categoryStandardsParentName?: string;

    /** 类型id */
    categoryStandardsTopId?: string;

    /** 车架识别号【】 */
    chassisIdentificationNumber?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 逻辑删除标识【逻辑删除标识】 */
    deleteFlag?: number;

    /** 设备图片【】 */
    docId?: number;

    /** 发动机号码【】 */
    engineNumber?: string;

    /** 燃油类型（字典code）【】 */
    fuelType?: string;

    /** 是否绿本【】 */
    greenOrNot?: number;

    /** 入库单号 */
    inWarehouseCode?: string;

    /** 是否调入 */
    isTransferred?: boolean;

    /** 纬度 */
    latitude?: string;

    /** 租期结束【】 */
    leaseEnd?: string;

    /** 租期开始【】 */
    leaseStart?: string;

    /** 车牌【】 */
    licensePlate?: string;

    /** 经度 */
    longitude?: string;

    /** 生产厂家【】 */
    manufacturer?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 净值【】 */
    netValue?: number;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 所属平台组织【】 */
    orgId?: number;

    /** 原值【】 */
    originalValue?: number;

    /** 图片列表 */
    pictureList?: Array<string>;

    /** 产地【】 */
    placeOfOrigin?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 注册日期【】 */
    registrationDate?: string;

    /** 备注【】 */
    remarks?: string;

    /** 完好状态【】 */
    soundCondition?: string;

    /** 规格型号【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【】 */
    stationId?: number;

    /** 库存数量【】 */
    stockQuantity?: number;

    /** 状态【】 */
    storageStatus?: string;

    /** 设备类型（device或car或material） */
    type?: string;

    /** 单位【】 */
    unit?: string;

    /** 用户 */
    userList?: Array<api.SysUser>;
  }

  export class OpEquipment1 {
    /** 撤销人id【】 */
    abatorId?: number;

    /** 入账日期【】 */
    accountingDate?: string;

    /** 资产编号【】 */
    assetNumber?: string;

    /** 资产归属(字典code)【】 */
    assetOwnership?: string;

    /** 品牌【】 */
    brand?: string;

    /** 物资标准ID【】 */
    categoryStandardsId?: number;

    /** 物资标准ID(父级节点)【】 */
    categoryStandardsParentId?: number;

    /** 类型id */
    categoryStandardsTopId?: string;

    /** 车架识别号【】 */
    chassisIdentificationNumber?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 逻辑删除标识【逻辑删除标识】 */
    deleteFlag?: number;

    /** 设备图片【】 */
    docId?: number;

    /** 发动机号码【】 */
    engineNumber?: string;

    /** 燃油类型（字典code）【】 */
    fuelType?: string;

    /** 是否绿本【】 */
    greenOrNot?: number;

    /** 入库单号 */
    inWarehouseCode?: string;

    /** 租期结束【】 */
    leaseEnd?: string;

    /** 租期开始【】 */
    leaseStart?: string;

    /** 车牌【】 */
    licensePlate?: string;

    /** 生产厂家【】 */
    manufacturer?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 净值【】 */
    netValue?: number;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 所属平台组织【】 */
    orgId?: number;

    /** 原值【】 */
    originalValue?: number;

    /** 产地【】 */
    placeOfOrigin?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 注册日期【】 */
    registrationDate?: string;

    /** 备注【】 */
    remarks?: string;

    /** 完好状态【】 */
    soundCondition?: string;

    /** 规格型号【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【】 */
    stationId?: number;

    /** 库存数量【】 */
    stockQuantity?: number;

    /** 状态【】 */
    storageStatus?: string;

    /** 单位【】 */
    unit?: string;
  }

  export class OpEquipmentDelivery {
    /** 材料名称id【】 */
    categoryStandardsId?: number;

    /** 设备类型id【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 结束时间 */
    endTime?: string;

    /** 模糊搜索字段【】 */
    fuzzySearchField?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 出库清单【】 */
    opEquipmentDeliveryLists?: Array<api.OpEquipmentDeliveryList>;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 出库编号【】 */
    outboundNumber?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 用途【】 */
    purpose?: string;

    /** 领取人【】 */
    receiver?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地id【】 */
    stationId?: number;
  }

  export class OpEquipmentDelivery0 {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 出库清单 */
    opEquipmentDeliveryLists?: Array<api.OpEquipmentDeliveryList>;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 出库编号【】 */
    outboundNumber?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 用途【】 */
    purpose?: string;

    /** 领取人【】 */
    receiver?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEquipmentDelivery1 {
    /** 材料名称id【】 */
    categoryStandardsId?: number;

    /** 设备类型id【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 结束时间 */
    endTime?: string;

    /** 模糊搜索字段【】 */
    fuzzySearchField?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 出库清单【】 */
    opEquipmentDeliveryLists?: Array<api.OpEquipmentDeliveryList>;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 出库编号【】 */
    outboundNumber?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 用途【】 */
    purpose?: string;

    /** 领取人【】 */
    receiver?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地id【】 */
    stationId?: number;
  }

  export class OpEquipmentDeliveryList {
    /** 资产编号【】 */
    assetNumber?: string;

    /** 设备名称 */
    categoryStandards?: string;

    /** 设备名称id【】 */
    categoryStandardsId?: number;

    /** 设备类型 */
    categoryStandardsParent?: string;

    /** 设备类型id【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 出库id【】 */
    opEquipmentDeliveryId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 规格型号【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地id【】 */
    stationId?: number;

    /** 基地名称 */
    stationName?: string;
  }

  export class OpEquipmentVehicles {
    /** 撤销人id【】 */
    abatorId?: number;

    /** 入账日期【】 */
    accountingDate?: string;

    /** 资产编号【】 */
    assetNumber?: string;

    /** 资产归属(字典code)【】 */
    assetOwnership?: string;

    /** 资产归属导出 */
    assetOwnershipName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 物资标准ID【】 */
    categoryStandardsId?: number;

    /** 物资标准ID(父级节点)【】 */
    categoryStandardsParentId?: number;

    /** 类型id */
    categoryStandardsTopId?: string;

    /** 车架识别号【】 */
    chassisIdentificationNumber?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 逻辑删除标识【逻辑删除标识】 */
    deleteFlag?: number;

    /** 设备图片【】 */
    docId?: number;

    /** 发动机号码【】 */
    engineNumber?: string;

    /** 物资名称 */
    equipmentName?: string;

    /** 物资类型 */
    equipmentTypeName?: string;

    /** 燃油类型（字典code）【】 */
    fuelType?: string;

    /** 是否绿本【】 */
    greenOrNot?: number;

    /** 是否绿本【】 */
    greenOrNotName?: string;

    /** 入库单号 */
    inWarehouseCode?: string;

    /** 租期结束【】 */
    leaseEnd?: string;

    /** 租期开始【】 */
    leaseStart?: string;

    /** 车牌【】 */
    licensePlate?: string;

    /** 生产厂家【】 */
    manufacturer?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 净值【】 */
    netValue?: number;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 所属平台组织【】 */
    orgId?: number;

    /** 平台组织 */
    orgName?: string;

    /** 原值【】 */
    originalValue?: number;

    /** 产地【】 */
    placeOfOrigin?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 所属标段名称 */
    projectName?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 注册日期【】 */
    registrationDate?: string;

    /** 备注【】 */
    remarks?: string;

    /** 完好状态【】 */
    soundCondition?: string;

    /** 规格型号【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【附件】 */
    stationId?: number;

    /** 基地名称 */
    stationName?: string;

    /** 库存数量【】 */
    stockQuantity?: number;

    /** 状态【】 */
    storageStatus?: string;

    /** 单位【】 */
    unit?: string;
  }

  export class OpEquipmentVehicles0 {
    /** 撤销人id【】 */
    abatorId?: number;

    /** 入账日期【】 */
    accountingDate?: string;

    /** 资产编号【】 */
    assetNumber?: string;

    /** 资产归属(字典code)【】 */
    assetOwnership?: string;

    /** 品牌【】 */
    brand?: string;

    /** 物资标准ID【】 */
    categoryStandardsId?: number;

    /** 物资标准ID(父级节点)【】 */
    categoryStandardsParentId?: number;

    /** 类型id */
    categoryStandardsTopId?: string;

    /** 车架识别号【】 */
    chassisIdentificationNumber?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 逻辑删除标识【逻辑删除标识】 */
    deleteFlag?: number;

    /** 设备图片【】 */
    docId?: number;

    /** 发动机号码【】 */
    engineNumber?: string;

    /** 燃油类型（字典code）【】 */
    fuelType?: string;

    /** 是否绿本【】 */
    greenOrNot?: number;

    /** 入库单号 */
    inWarehouseCode?: string;

    /** 租期结束【】 */
    leaseEnd?: string;

    /** 租期开始【】 */
    leaseStart?: string;

    /** 车牌【】 */
    licensePlate?: string;

    /** 生产厂家【】 */
    manufacturer?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 净值【】 */
    netValue?: number;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 所属平台组织【】 */
    orgId?: number;

    /** 原值【】 */
    originalValue?: number;

    /** 产地【】 */
    placeOfOrigin?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 注册日期【】 */
    registrationDate?: string;

    /** 备注【】 */
    remarks?: string;

    /** 完好状态【】 */
    soundCondition?: string;

    /** 规格型号【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【附件】 */
    stationId?: number;

    /** 库存数量【】 */
    stockQuantity?: number;

    /** 状态【】 */
    storageStatus?: string;

    /** 单位【】 */
    unit?: string;
  }

  export class OpEquipmentVehicles1 {
    /** 撤销人id【】 */
    abatorId?: number;

    /** 入账日期【】 */
    accountingDate?: string;

    /** 资产编号【】 */
    assetNumber?: string;

    /** 资产归属(字典code)【】 */
    assetOwnership?: string;

    /** 品牌【】 */
    brand?: string;

    /** 物资标准ID【】 */
    categoryStandardsId?: number;

    /** 物资标准ID(父级节点)【】 */
    categoryStandardsParentId?: number;

    /** 类型id */
    categoryStandardsTopId?: string;

    /** 车架识别号【】 */
    chassisIdentificationNumber?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 逻辑删除标识【逻辑删除标识】 */
    deleteFlag?: number;

    /** 设备图片【】 */
    docId?: number;

    /** 发动机号码【】 */
    engineNumber?: string;

    /** 燃油类型（字典code）【】 */
    fuelType?: string;

    /** 是否绿本【】 */
    greenOrNot?: number;

    /** 记录ID */
    id?: number;

    /** 入库单号 */
    inWarehouseCode?: string;

    /** 租期结束【】 */
    leaseEnd?: string;

    /** 租期开始【】 */
    leaseStart?: string;

    /** 车牌【】 */
    licensePlate?: string;

    /** 生产厂家【】 */
    manufacturer?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 净值【】 */
    netValue?: number;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 所属平台组织【】 */
    orgId?: number;

    /** 原值【】 */
    originalValue?: number;

    /** 产地【】 */
    placeOfOrigin?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 注册日期【】 */
    registrationDate?: string;

    /** 备注【】 */
    remarks?: string;

    /** 完好状态【】 */
    soundCondition?: string;

    /** 规格型号【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【附件】 */
    stationId?: number;

    /** 库存数量【】 */
    stockQuantity?: number;

    /** 状态【】 */
    storageStatus?: string;

    /** 单位【】 */
    unit?: string;
  }

  export class OpEventCaller {
    /** 到达状态（字典表）【】 */
    arrivalState?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 事件id【】 */
    eventId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 人员id【】 */
    personId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEventNotificationConfiguration {
    /** 通用字段：编码 */
    code?: string;

    /** 事件等级code【】 */
    eventLevelCode?: string;

    /** 事件类型id【】 */
    eventTypeId?: number;

    /** 事件类型父类id【】 */
    eventTypeParentId?: number;

    /** 影响因素【】 */
    influencingFactors?: string;

    /** 通知方式（字典）【】 */
    methodNotification?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEventNotificationConfigurationListDto {
    /** 通用字段：编码 */
    code?: string;

    /** 事件等级code【】 */
    eventLevelCode?: string;

    /** 事件类型id【】 */
    eventTypeId?: number;

    /** 事件类型名 */
    eventTypeName?: string;

    /** 事件类型父类id【】 */
    eventTypeParentId?: number;

    /** 事件类型父类名 */
    eventTypeParentName?: string;

    /** 记录ID */
    id?: number;

    /** 影响因素【】 */
    influencingFactors?: string;

    /** 通知用户 */
    list?: Array<api.OpEncAndUser>;

    /** 通知方式（字典）【】 */
    methodNotification?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEventNotificationConfigurationListVo {
    /** 事件等级code【】 */
    eventLevelCode?: string;

    /** 事件类型id【】 */
    eventTypeId?: number;

    /** 影响因素【】 */
    influencingFactors?: string;

    /** 用户名【】 */
    name?: string;

    /** 项目id【】 */
    projectId?: string;

    /** 查询 类型 0 类型 1 因素【】 */
    type?: string;
  }

  export class OpEventNotificationRecords {
    /** 通知类容【】 */
    classCapacity?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 通知配置id【】 */
    encId?: number;

    /** 事件id【】 */
    eventId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 通知用户【】 */
    userId?: number;
  }

  export class OpEventPublish {
    /** 通用字段：编码 */
    code?: string;

    /** 推送描述【】 */
    description?: string;

    /** 推送详情列表 */
    detailList?: Array<api.OpEventPublishDetail>;

    /** 发布失败原因【】 */
    failReason?: string;

    /** 推送简介【】 */
    introduction?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 推送状态【】 */
    opStatus?: string;

    /** 操作用户【】 */
    opUser?: string;

    /** 操作用户ID【】 */
    opUserId?: number;

    /** 项目Id【】 */
    projectId?: number;

    /** 推送时间【】 */
    publishDate?: string;

    /** 推送平台唯一标识【】 */
    publishKey?: string;

    /** 推送平台类型【】 */
    publishType?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEventPublishDetail {
    /** 通用字段：编码 */
    code?: string;

    /** 发布内容【】 */
    content?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 推送id【】 */
    opEventPublishId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 来源id（关联报警或事件的 id）【】 */
    sourceId?: number;

    /** 来源类型（报警或事件）【】 */
    sourceType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpEventPublishReqDto {
    /** 通用字段：编码 */
    code?: string;

    /** 推送描述【】 */
    description?: string;

    /** 推送详情列表 */
    detailList?: Array<api.OpEventPublishDetail>;

    /** 发布失败原因【】 */
    failReason?: string;

    /** 记录ID */
    id?: number;

    /** 推送简介【】 */
    introduction?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 推送名称或编号 */
    nameOrCode?: string;

    /** 推送状态【】 */
    opStatus?: string;

    /** 操作用户【】 */
    opUser?: string;

    /** 操作用户ID【】 */
    opUserId?: number;

    /** 项目Id【】 */
    projectId?: number;

    /** 推送时间【】 */
    publishDate?: string;

    /** 推送平台唯一标识【】 */
    publishKey?: string;

    /** 推送平台类型【】 */
    publishType?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpGoodsOutStorage {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 出库清单 */
    opGoodsOutStorageLists?: Array<api.OpGoodsOutStorageList>;

    /** 归还清单 */
    opRestitutionLists?: Array<api.OpRestitutionList>;

    /** 操作人员【】 */
    operator?: string;

    /** 操作人员id【】 */
    operatorId?: number;

    /** 出库编号【】 */
    outboundNumber?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 用途【】 */
    purpose?: string;

    /** 领取人【】 */
    receiver?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpGoodsOutStorageList {
    /** 材料名称 */
    categoryStandards?: string;

    /** 材料名称id【】 */
    categoryStandardsId?: number;

    /** 材料类型 */
    categoryStandardsParent?: string;

    /** 材料类型id【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 保质期【】 */
    expirationDate?: number;

    /** 过保日期 */
    expirationDateDay?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 出库id【】 */
    opGoodsOutStorageId?: number;

    /** 出库数量【】 */
    outboundQuantity?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 归还数量【】 */
    returnQuantity?: number;

    /** 规格型号id【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 基地id【】 */
    stationId?: number;

    /** 基地名称 */
    stationName?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 生产时间【】 */
    warehouseEntryTime?: string;
  }

  export class OpGoodsOutStorageVo {
    /** 材料名称id【】 */
    categoryStandardsId?: number;

    /** 物资类型id【】 */
    categoryStandardsParentId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 模糊搜索字段【】 */
    fuzzySearchField?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 开始时间 */
    startTime?: string;

    /** 所属基地【】 */
    stationId?: number;
  }

  export class OpHumanvehicleBinding {
    /** 通用字段：编码 */
    code?: string;

    /** 设备id【】 */
    equipmentId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 绑定用户id【】 */
    userId?: number;
  }

  export class OpInspectGetByDto {
    /** 通用字段：编码 */
    code?: string;

    /** 是否必填【】 */
    forced?: number;

    /** 记录ID */
    id?: number;

    /** 巡检工单关联id */
    inspectOrderDeviceId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检计划结果 */
    opInspectOrderDeviceResult?: api.OpInspectOrderDeviceResult;

    /** 类型 */
    orderType?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 判断标准描述【】 */
    standardDetail?: string;

    /** 巡检项包含的标准列表 */
    standardList?: Array<api.OpStandard>;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检项类型【】 */
    taskType?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpInspectOrder {
    /** 工区id【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 到场截止时间【】 */
    arrivalEndTime?: string;

    /** 到场时效【】 */
    arrivalPrescripte?: string;

    /** 到场打卡时间【】 */
    arrivalTime?: string;

    /** 到场人员id【】 */
    arrivalUserId?: number;

    /** 到场人员名称【】 */
    arrivalUserName?: string;

    /** 审核人id【】 */
    auditUserId?: number;

    /** 审核人名称【】 */
    auditUserName?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 描述【描述】 */
    description?: string;

    /** 附件【】 */
    docId?: number;

    /** 巡视计划结束时间【】 */
    endTime?: string;

    /** 执行结束时间【】 */
    executeEndTime?: string;

    /** 执行开始时间【】 */
    executeStartTime?: string;

    /** 处理时效【】 */
    handlePrescripte?: string;

    /** 记录ID */
    id?: number;

    /** 巡视周期【】 */
    inspectCycle?: string;

    /** 巡检类型【】 */
    inspectType?: string;

    /** 巡视方式 */
    inspectWay?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 工单id【】 */
    opOrderId?: number;

    /** 工单来源【】 */
    orderSource?: string;

    /** 打卡点数量【】 */
    pointCount?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 工单来源id【】 */
    sourceId?: number;

    /** 巡视计划开始时间【】 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态【】 */
    status?: string;
  }

  export class OpInspectOrderDevice {
    /** 通用字段：编码 */
    code?: string;

    /** 问题反馈【】 */
    comments?: string;

    /** 描述【描述】 */
    description?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设备打卡照片【】 */
    docId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检计划空间id【】 */
    opInspectOrderStructureId?: number;

    /** 巡检工单id【】 */
    opOrderId?: number;

    /** 设备所属点位【】 */
    pointId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检完成情况【】 */
    status?: string;
  }

  export class OpInspectOrderDeviceResult {
    /** 通用字段：编码 */
    code?: string;

    /** 附件id【】 */
    docInfoId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检工单设施设备id【】 */
    opInspectOrderDeviceId?: number;

    /** 巡检计划空间id【】 */
    opInspectOrderStructureId?: number;

    /** 巡检项id【】 */
    opInspectTaskId?: number;

    /** 巡检项完成结果【】 */
    opInspectTaskResult?: string;

    /** 巡检计划结果选项【】 */
    opInspectTaskStandardChoice?: string;

    /** 巡检项完成结果id【】 */
    opInspectTaskStandardChoiceId?: number;

    /** 工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检项完成状态【】 */
    status?: string;

    /** 类型【】 */
    type?: string;
  }

  export class OpInspectOrderStructure {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检完成情况【】 */
    status?: string;

    /** 空间id【】 */
    structureId?: number;

    /** 巡检人id【】 */
    sysUserId?: number;
  }

  export class OpInspectPlan {
    /** 工区id【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 审核人id【】 */
    auditUserId?: number;

    /** 审核人员【】 */
    auditUserName?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 创建人员 */
    createUserId?: number;

    /** cron表达式【】 */
    cron?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 结束日期【】 */
    endDate?: string;

    /** 巡视周期【】 */
    inspectCycle?: string;

    /** 巡视频次【】 */
    inspectTimes?: number;

    /** 巡视频次字典【】 */
    inspectTimesDic?: string;

    /** 巡检类型【】 */
    inspectType?: string;

    /** 巡视方式【】 */
    inspectWay?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或编码/只用作模糊查询 */
    nameOrCode?: string;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 执行人id【】 */
    operatorId?: number;

    /** 计划使用时间【】 */
    planUseTime?: number;

    /** 计划消耗时间单位【】 */
    planUseTimeUnit?: string;

    /** 打开点数量【】 */
    pointCount?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 审核意见【】 */
    remark?: string;

    /** 开始日期【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 计划状态【】 */
    status?: string;
  }

  export class OpInspectPlanDevice {
    /** 通用字段：编码 */
    code?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检计划id【】 */
    opInspectPlanId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 排序【】 */
    sortNo?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检计划空间id【】 */
    structureId?: number;
  }

  export class OpInspectPlanStructure {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检计划id【】 */
    opInspectPlanId?: number;

    /** 巡检人id【】 */
    operatorId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 排序【】 */
    sortNo?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间id【】 */
    structureId?: number;
  }

  export class OpInspectSmartDevice {
    /** 报警等级【】 */
    alertLevel?: string;

    /** 报警级别（数字）【】【】 */
    alertLevelNo?: number;

    /** 报警参数【】 */
    alertParam?: string;

    /** 报警类型【】 */
    alertType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设备状态【】 */
    deviceState?: string;

    /** 测控设备类型【】 */
    deviceTypeId?: number;

    /** 测控设备类型名称【】 */
    deviceTypeName?: string;

    /** 设备大类【】 */
    deviceTypeParentId?: number;

    /** 设备大类名称【】 */
    deviceTypeParentName?: string;

    /** ex7 */
    ex7?: string;

    /** ex8 */
    ex8?: string;

    /** 记录ID */
    id?: number;

    /** 智能巡检id【】 */
    inspectSmartId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 通用报警id【】 */
    opAlertId?: number;

    /** 项目于Id【】 */
    projectId?: number;

    /** psn */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 报警来源类型【】 */
    sourceType?: string;

    /** 开始里程号【】 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间id【】 */
    structureId?: number;

    /** 空间名称【】 */
    structureName?: string;
  }

  export class OpInspectSmartDeviceResDto {
    /** 报警状态【】 */
    alert?: boolean;

    /** 报警等级【】 */
    alertLevel?: string;

    /** 报警级别（数字）【】【】 */
    alertLevelNo?: number;

    /** 报警参数【】 */
    alertParam?: string;

    /** 报警类型【】 */
    alertType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 处置类型 */
    dealStatus?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设备状态【】 */
    deviceState?: string;

    /** 测控设备类型【】 */
    deviceTypeId?: number;

    /** 测控设备类型名称【】 */
    deviceTypeName?: string;

    /** 设备大类【】 */
    deviceTypeParentId?: number;

    /** 设备大类名称【】 */
    deviceTypeParentName?: string;

    /** ex7 */
    ex7?: string;

    /** ex8 */
    ex8?: string;

    /** 智能巡检id【】 */
    inspectSmartId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 报警Id */
    opAlertId?: number;

    /** 项目于Id【】 */
    projectId?: number;

    /** psn */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 报警来源类型【】 */
    sourceType?: string;

    /** 开始里程号【】 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间id【】 */
    structureId?: number;

    /** 空间名称【】 */
    structureName?: string;
  }

  export class OpInspectSmartRecord {
    /** 指标报警设备数【】 */
    alertCount?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 测控设备类型【】 */
    deviceTypeId?: number;

    /** 测控设备类型名称【】 */
    deviceTypeName?: string;

    /** 故障设备数【】 */
    faultCount?: number;

    /** 记录ID */
    id?: number;

    /** 巡检状态【】 */
    inspectState?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 正常设备数【】 */
    normalCount?: number;

    /** 离线设备数【】 */
    offlineCount?: number;

    /** 待执行数【】 */
    pendingExecutionCount?: number;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间ids【】 */
    structureIds?: string;

    /** 设备总数【】 */
    totalCount?: number;
  }

  export class OpInspectSmartRecordReqDto {
    /** 指标报警设备数【】 */
    alertCount?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 测控设备类型【】 */
    deviceTypeId?: number;

    /** 测控设备类型名称【】 */
    deviceTypeName?: string;

    /** 查询结束时间 */
    endTime?: string;

    /** 故障设备数【】 */
    faultCount?: number;

    /** 记录ID */
    id?: number;

    /** 巡检状态【】 */
    inspectState?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 正常设备数【】 */
    normalCount?: number;

    /** 离线设备数【】 */
    offlineCount?: number;

    /** 待执行数【】 */
    pendingExecutionCount?: number;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 查询开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间ids【】 */
    structureIds?: string;

    /** 设备总数【】 */
    totalCount?: number;
  }

  export class OpInspectSmartRecordVo {
    /** 指标报警设备数【】 */
    alertCount?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 测控设备类型【】 */
    deviceTypeId?: number;

    /** 测控设备类型名称【】 */
    deviceTypeName?: string;

    /** 故障设备数【】 */
    faultCount?: number;

    /** 记录ID */
    id?: number;

    /** 巡检状态【】 */
    inspectState?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 正常设备数【】 */
    normalCount?: number;

    /** 离线设备数【】 */
    offlineCount?: number;

    /** 设备信息 */
    opInspectSmartDevices?: Array<api.OpInspectSmartDevice>;

    /** 待执行数【】 */
    pendingExecutionCount?: number;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间ids【】 */
    structureIds?: string;

    /** 设备总数【】 */
    totalCount?: number;
  }

  export class OpInspectSmartReqDto {
    /** 测控设备类型【】 */
    deviceTypeId?: number;

    /** 测控设备类型【】 */
    deviceTypeIds?: Array<number>;

    /** 测控设备类型名称【】 */
    deviceTypeName?: string;

    /** 项目ID */
    projectId?: number;

    /** 巡检空间ids【】 */
    structureIds?: Array<number>;
  }

  export class OpInspectStructureDeviceDto {
    /** 设备id列表【】 */
    deviceIds?: Array<number>;

    /** 路线id */
    structureId?: number;
  }

  export class OpInspectTask {
    /** 通用字段：编码 */
    code?: string;

    /** 巡检项关联的设备类型列表 */
    deviceTypeList?: Array<api.SysCategory>;

    /** 是否必填【】 */
    forced?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 判断标准描述【】 */
    standardDetail?: string;

    /** 巡检项判断标准列表 */
    standardList?: Array<api.OpStandard>;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检项关联的空间列表 */
    structureList?: Array<api.Structure>;

    /** 巡检项类型【】 */
    taskType?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpInspectTask0 {
    /** 通用字段：编码 */
    code?: string;

    /** 是否必填【】 */
    forced?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 判断标准描述【】 */
    standardDetail?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检项类型【】 */
    taskType?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpInspectTask1 {
    /** 通用字段：编码 */
    code?: string;

    /** 是否必填【】 */
    forced?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 判断标准描述【】 */
    standardDetail?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检项类型【】 */
    taskType?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpInspectTaskDeviceType {
    /** 通用字段：编码 */
    code?: string;

    /** 设施设备类id【】 */
    deviceTypeId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检项id【】 */
    opInspectTaskId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施设备分类id【】 */
    sysCategoryId?: number;
  }

  export class OpInspectTaskStandardChoice {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检项id【】 */
    opInspectTaskId?: number;

    /** 巡检项判断标准【】 */
    opInspectTaskStandardId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpInspectTaskStructureType {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检项id【】 */
    opInspectTaskId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间分类code【】 */
    structureType?: string;
  }

  export class OpJobPositions {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 人员id【】 */
    personId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型id【】 */
    sysCategoryId?: number;
  }

  export class OpMaintainGetByDto {
    /** 通用字段：编码 */
    code?: string;

    /** 是否必填【】 */
    forced?: number;

    /** 养护工单关联id */
    maintainOrderDeviceId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 养护计划结果 */
    opMaintainOrderResult?: api.OpMaintainOrderResult;

    /** 类型 */
    orderType?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 判断标准code【】 */
    standardCode?: string;

    /** 判断标准描述【】 */
    standardDetail?: string;

    /** 养护项包含的标准列表 */
    standardList?: Array<api.OpStandard>;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护项类型【】 */
    taskType?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpMaintainOrder {
    /** 通用字段：编码 */
    code?: string;

    /** 养护等级【】 */
    maintainLevel?: string;

    /** 养护类型【】 */
    maintainType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 工单id【】 */
    opOrderId?: number;

    /** 工单来源【】 */
    orderSource?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 工单来源的计划id【】 */
    sourcePlanId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpMaintainOrderDevice {
    /** 通用字段：编码 */
    code?: string;

    /** 设施设备id【】 */
    deviceId?: number;

    /** 养护设施设备完成时间【】 */
    maintainDeviceFinishTime?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 养护工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施设备养护完成情况【】 */
    status?: string;
  }

  export class OpMaintainOrderResult {
    /** 通用字段：编码 */
    code?: string;

    /** 附件id【】 */
    docInfoId?: number;

    /** 养护项【储存选择完成时的内容，防止id对应的巡检项更改】 */
    maintainTask?: string;

    /** 养护项完成结果【直接储存选项结果】 */
    maintainTaskChoice?: string;

    /** 养护项检查标准【直接储存结果字符串】 */
    maintainTaskStandard?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 养护工单设施设备id【】 */
    opMaintainOrderDeviceId?: number;

    /** 养护项id【】 */
    opMaintainTaskId?: number;

    /** 养护项完成结果id【】 */
    opMaintainTaskStandardChoiceId?: number;

    /** 工单【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护项完成状态【】 */
    status?: string;

    /** 类型【】 */
    type?: string;
  }

  export class OpMaintainPlan {
    /** 通用字段：编码 */
    code?: string;

    /** cron表达式【】 */
    cron?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 计划结束时间【】 */
    endDate?: string;

    /** 养护计划等级【】 */
    maintainLevel?: string;

    /** 养护计划频次字典【】 */
    maintainTimesDic?: string;

    /** 养护类型【】 */
    maintainType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或编码/只用作模糊查询 */
    nameOrCode?: string;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 养护人id【】 */
    operatorId?: number;

    /** 计划使用时间【】 */
    planUseTime?: number;

    /** 计划使用时间单位【】 */
    planUseTimeUnit?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始时间【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护计划状态【】 */
    status?: string;

    /** 设备类型【】 */
    sysCategoryId?: number;
  }

  export class OpMaintainPlanDevice {
    /** 通用字段：编码 */
    code?: string;

    /** 设施设备id【】 */
    deviceId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 养护计划id【】 */
    opInspectOrderStructureId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpMaintainTask {
    /** 通用字段：编码 */
    code?: string;

    /** 是否必填【】 */
    forced?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检项关联的判断标准配置项id列表 */
    opStandardIdList?: Array<number>;

    /** 巡检项关联的判断标准配置项 */
    opStandardList?: Array<api.OpStandard>;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 判断标准code【】 */
    standardCode?: string;

    /** 判断标准描述【】 */
    standardDetail?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护项类型【】 */
    taskType?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpMaintainTask0 {
    /** 通用字段：编码 */
    code?: string;

    /** 是否必填【】 */
    forced?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 判断标准code【】 */
    standardCode?: string;

    /** 判断标准描述【】 */
    standardDetail?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护项类型【】 */
    taskType?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpMaintainTask10 {
    /** 通用字段：编码 */
    code?: string;

    /** 是否必填【】 */
    forced?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 判断标准code【】 */
    standardCode?: string;

    /** 判断标准描述【】 */
    standardDetail?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护项类型【】 */
    taskType?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpMaintainTask11 {
    /** 通用字段：编码 */
    code?: string;

    /** 是否必填【】 */
    forced?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检项关联的判断标准配置项id列表 */
    opStandardIdList?: Array<number>;

    /** 巡检项关联的判断标准配置项 */
    opStandardList?: Array<api.OpStandard>;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 判断标准code【】 */
    standardCode?: string;

    /** 判断标准描述【】 */
    standardDetail?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护项类型【】 */
    taskType?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpMaintainTaskDeviceType {
    /** 通用字段：编码 */
    code?: string;

    /** 设施设备类id【】 */
    deviceTypeId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 养护项id【】 */
    opMaintainTaskId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpMaintainTaskStandardChoice {
    /** 通用字段：编码 */
    code?: string;

    /** 备注 */
    detail?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 养护项id【】 */
    opMaintainTaskId?: number;

    /** 养护项判断标准【】 */
    opMaintainTaskStandardId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpMaintainTaskStructureType {
    /** 通用字段：编码 */
    code?: string;

    /** 设施设备类id【】 */
    deviceTypeId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 养护项id【】 */
    opMaintainTaskId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpMaterials {
    /** 物资标准ID【】 */
    categoryStandardsId?: number;

    /** 物资标准ID(父级节点)【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 逻辑删除标识【逻辑删除标识】 */
    deleteFlag?: number;

    /** 设备图片【】 */
    docId?: number;

    /** 保质期【】 */
    expirationDate?: number;

    /** 过保日期 */
    expirationDateDay?: string;

    /** 物资名称 */
    materialName?: string;

    /** 物资类型 */
    materialTypeName?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 所属平台层组织【】 */
    orgId?: number;

    /** 平台组织 */
    orgName?: string;

    /** 出库数量【】 */
    outboundQuantity?: number;

    /** 单价【】 */
    price?: number;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 所属标段名称 */
    projectName?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【】 */
    remarks?: string;

    /** 搜索字段 */
    searchField?: string;

    /** 规格型号【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【】 */
    stationId?: number;

    /** 基地id列表 */
    stationIds?: Array<number>;

    /** 基地名称 */
    stationName?: string;

    /** 库存数量【】 */
    stockQuantity?: number;

    /** 单位【】 */
    unit?: string;

    /** 生产时间【】 */
    warehouseEntryTime?: string;
  }

  export class OpMaterials0 {
    /** 物资标准ID【】 */
    categoryStandardsId?: number;

    /** 物资标准ID(父级节点)【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 逻辑删除标识【逻辑删除标识】 */
    deleteFlag?: number;

    /** 设备图片【】 */
    docId?: number;

    /** 保质期【】 */
    expirationDate?: number;

    /** 过保日期 */
    expirationDateDay?: string;

    /** 物资名称 */
    materialName?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 所属平台层组织【】 */
    orgId?: number;

    /** 单价【】 */
    price?: number;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【】 */
    remarks?: string;

    /** 搜索字段 */
    searchField?: string;

    /** 规格型号【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【】 */
    stationId?: number;

    /** 基地id列表 */
    stationIds?: Array<number>;

    /** 库存数量【】 */
    stockQuantity?: number;

    /** 单位【】 */
    unit?: string;

    /** 生产时间【】 */
    warehouseEntryTime?: string;
  }

  export class OpMaterials1 {
    /** 物资标准ID【】 */
    categoryStandardsId?: number;

    /** 物资标准ID(父级节点)【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 逻辑删除标识【逻辑删除标识】 */
    deleteFlag?: number;

    /** 设备图片【】 */
    docId?: number;

    /** 保质期【】 */
    expirationDate?: number;

    /** 过保日期 */
    expirationDateDay?: string;

    /** 记录ID */
    id?: number;

    /** 物资名称 */
    materialName?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 所属平台层组织【】 */
    orgId?: number;

    /** 单价【】 */
    price?: number;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【】 */
    remarks?: string;

    /** 搜索字段 */
    searchField?: string;

    /** 规格型号【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【】 */
    stationId?: number;

    /** 基地id列表 */
    stationIds?: Array<number>;

    /** 库存数量【】 */
    stockQuantity?: number;

    /** 单位【】 */
    unit?: string;

    /** 生产时间【】 */
    warehouseEntryTime?: string;
  }

  export class OpMonitoringDutyRecordSheets {
    /** 班次（字典）【】 */
    classes?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 日期【】 */
    date?: string;

    /** 值班记录【】 */
    dutyRecords?: string;

    /** 带班班组长id【】 */
    leaderPersonId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 监控设备运行情况【】 */
    operationEquipment?: string;

    /** 值班人员id【】 */
    personId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 交班班次（字典）【】 */
    shiftShifts?: string;

    /** 交班时间【】 */
    shiftTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态【】 */
    status?: string;

    /** 设施id【】 */
    structureId?: number;

    /** 接班班次（班次）【】 */
    successionShifts?: string;

    /** 接班时间【】 */
    successionTime?: string;

    /** 接班人id【】 */
    successorId?: number;
  }

  export class OpMonitoringDutyRecordSheetsDto {
    /** 班次 */
    classes?: string;

    /** 日期 */
    date?: string;

    /** 值班人员 */
    dutyOfficer?: Array<api.DutyPersonnelAssociation>;

    /** 值班记录【】 */
    dutyRecords?: string;

    /** 设施名 */
    facilityName?: string;

    /** id */
    id?: number;

    /** 监控设备运行情况【】 */
    operationEquipment?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 交班班次（字典）【】 */
    shiftShifts?: string;

    /** 值班组长 */
    shiftTeamLeader?: Array<api.DutyPersonnelAssociation>;

    /** 交班时间【】 */
    shiftTime?: string;

    /** 设施id */
    structureId?: number;

    /** 接班班次（班次）【】 */
    successionShifts?: string;

    /** 接班时间【】 */
    successionTime?: string;

    /** 接班人【】 */
    successor?: string;

    /** 接班人id【】 */
    successorId?: number;

    /** 接班组长 */
    successorShiftLeader?: Array<api.DutyPersonnelAssociation>;

    /** 接班人员 */
    successors?: Array<api.DutyPersonnelAssociation>;
  }

  export class OpMonitoringDutyRecordSheetsListDto {
    /** 班次 */
    classes?: string;

    /** 日期 */
    date?: string;

    /** 值班人员 */
    dutyOfficer?: Array<api.DutyPersonnelAssociation>;

    /** 设施名 */
    facilityName?: string;

    /** 是否填报 */
    fill?: boolean;

    /** id */
    id?: number;

    /** 值班组长 */
    shiftTeamLeader?: Array<api.DutyPersonnelAssociation>;

    /** 状态 */
    status?: string;

    /** 设施id */
    structureId?: number;
  }

  export class OpMonitoringDutyRecordSheetsListVo {
    /** 班次 */
    classes?: string;

    /** 结束日期 */
    endDate?: string;

    /** 班长id */
    leaderPersonId?: number;

    /** 人员id */
    personId?: number;

    /** 电话号码 */
    phone?: string;

    /** 项目id */
    projectId?: number;

    /** 开始日期 */
    startDate?: string;

    /** 设施id */
    structureId?: number;
  }

  export class OpMonitoringDutyRecordSheetsVo {
    /** 班次（字典）【】 */
    classes?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 日期【】 */
    date?: string;

    /** 值班人员 */
    dutyOfficer?: Array<api.DutyPersonnelAssociation>;

    /** 值班记录【】 */
    dutyRecords?: string;

    /** 记录ID */
    id?: number;

    /** 带班班组长id【】 */
    leaderPersonId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 监控设备运行情况【】 */
    operationEquipment?: string;

    /** 值班人员id【】 */
    personId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 交班班次（字典）【】 */
    shiftShifts?: string;

    /** 值班组长 */
    shiftTeamLeader?: Array<api.DutyPersonnelAssociation>;

    /** 交班时间【】 */
    shiftTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态【】 */
    status?: string;

    /** 设施id【】 */
    structureId?: number;

    /** 接班班次（班次）【】 */
    successionShifts?: string;

    /** 接班时间【】 */
    successionTime?: string;

    /** 接班人id【】 */
    successorId?: number;

    /** 接班组长 */
    successorShiftLeader?: Array<api.DutyPersonnelAssociation>;

    /** 接班人员 */
    successors?: Array<api.DutyPersonnelAssociation>;
  }

  export class OpOrder {
    /** 发起时间【】 */
    applyDate?: string;

    /** 发起人ID【】 */
    applyUserId?: number;

    /** 业务表单类型【业务表单类型】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 是否超时【】 */
    delay?: boolean;

    /** 实际结束时间【】 */
    endDate?: string;

    /** 记录ID */
    id?: number;

    /** 大字符串【】 */
    metadata?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 班组名称【】 */
    opWorkingTeamName?: string;

    /** 执行人id【】 */
    operatorId?: number;

    /** 执行人名称【】 */
    operatorName?: string;

    /** 工单类型【】 */
    orderType?: string;

    /** 组织ID【】 */
    orgId?: number;

    /** 计划结束时间【】 */
    planEndDate?: string;

    /** 计划开始时间【】 */
    planStartDate?: string;

    /** 流程体ID【】 */
    processBodyId?: number;

    /** 流程ID【】 */
    processId?: string;

    /** 流程模板ID【】 */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 源code【】 */
    sourceCode?: string;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源类型【】 */
    sourceType?: string;

    /** 实际开始时间【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态【】 */
    status?: string;

    /** subId【】 */
    subId?: number;

    /** 是否使用流程【】 */
    useProcess?: boolean;
  }

  export class OpOrder0 {
    /** 发起时间【】 */
    applyDate?: string;

    /** 发起人ID【】 */
    applyUserId?: number;

    /** 业务表单类型【业务表单类型】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 是否超时【】 */
    delay?: boolean;

    /** 实际结束时间【】 */
    endDate?: string;

    /** 结束时间 */
    endTime?: string;

    /** 记录ID */
    id?: number;

    /** 大字符串【】 */
    metadata?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 班组名称【】 */
    opWorkingTeamName?: string;

    /** 执行人id【】 */
    operatorId?: number;

    /** 执行人名称【】 */
    operatorName?: string;

    /** 工单类型【】 */
    orderType?: string;

    /** 组织ID【】 */
    orgId?: number;

    /** 计划结束时间【】 */
    planEndDate?: string;

    /** 计划开始时间【】 */
    planStartDate?: string;

    /** 流程体ID【】 */
    processBodyId?: number;

    /** 流程ID【】 */
    processId?: string;

    /** 流程模板ID【】 */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 源code【】 */
    sourceCode?: string;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源类型【】 */
    sourceType?: string;

    /** 实际开始时间【】 */
    startDate?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态【】 */
    status?: string;

    /** subId【】 */
    subId?: number;

    /** 是否使用流程【】 */
    useProcess?: boolean;
  }

  export class OpOrder1 {
    /** 发起时间【】 */
    applyDate?: string;

    /** 发起人ID【】 */
    applyUserId?: number;

    /** 业务表单类型【业务表单类型】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 是否超时【】 */
    delay?: boolean;

    /** 实际结束时间【】 */
    endDate?: string;

    /** 记录ID */
    id?: number;

    /** 大字符串【】 */
    metadata?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 班组名称【】 */
    opWorkingTeamName?: string;

    /** 执行人id【】 */
    operatorId?: number;

    /** 执行人名称【】 */
    operatorName?: string;

    /** 工单类型【】 */
    orderType?: string;

    /** 组织ID【】 */
    orgId?: number;

    /** 计划结束时间【】 */
    planEndDate?: string;

    /** 计划开始时间【】 */
    planStartDate?: string;

    /** 流程体ID【】 */
    processBodyId?: number;

    /** 流程ID【】 */
    processId?: string;

    /** 流程模板ID【】 */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 源code【】 */
    sourceCode?: string;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源类型【】 */
    sourceType?: string;

    /** 实际开始时间【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态【】 */
    status?: string;

    /** subId【】 */
    subId?: number;

    /** 是否使用流程【】 */
    useProcess?: boolean;
  }

  export class OpOrderEmergency {
    /** 验收备注【】 */
    acceptDetail?: string;

    /** 验收时间【】 */
    acceptTime?: string;

    /** 验收意见 */
    acceptView?: boolean;

    /** 验收人id【】 */
    accepterId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 处理完成时间【】 */
    dealTime?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 归档日期【】 */
    finishDate?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或code【模糊查询用】 */
    nameOrCode?: string;

    /** 工单id【】 */
    opOrderId?: number;

    /** 事件工单备注【】 */
    orderDetail?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 上报用户id【】 */
    reporterId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型【】 */
    type?: string;

    /** 紧急程度【】 */
    urgencyLevel?: number;
  }

  export class OpOrderEmergencyAccDto {
    /** 验收备注 */
    acceptDetail?: string;

    /** 验收时间 */
    acceptTime?: string;

    /** 验收意见 */
    acceptView?: boolean;

    /** 验收人id */
    accepterId?: number;

    /** 告警工单id */
    opOrderEmergencyId?: number;
  }

  export class OpOrderEmergencyAccManyDto {
    /** 验收备注 */
    acceptDetail?: string;

    /** 验收时间 */
    acceptTime?: string;

    /** 验收意见 */
    acceptView?: boolean;

    /** 验收人id */
    accepterId?: number;

    /** 告警工单id */
    opOrderEmergencyIdList?: Array<number>;
  }

  export class OpOrderEmergencyLogs {
    /** 通用字段：编码 */
    code?: string;

    /** 日志内容【】 */
    content?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 日志排序【】 */
    sortNo?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 日志相关用户id【】 */
    sysUserId?: number;
  }

  export class OpOrderGetReturnDto {
    /** 验收人信息 */
    accepter?: api.SysUser;

    /** 发起时间【】 */
    applyDate?: string;

    /** 发起人ID【】 */
    applyUserId?: number;

    /** 业务表单类型【业务表单类型】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 是否超时【】 */
    delay?: boolean;

    /** 实际结束时间【】 */
    endDate?: string;

    /** 记录ID */
    id?: number;

    /** 大字符串【】 */
    metadata?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 故障工单信息 */
    opDiseaseOrder?: api.OpDiseaseOrder;

    /** 故障信息 */
    opOrderDiseaseReturnDtoList?: Array<api.OpDisease0>;

    /** 紧急程度信息 */
    opOrderUrgencyLevel?: api.OpOrderUrgencyLevel;

    /** 班组信息 */
    opWorkingTeam?: api.OpWorkingTeam;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 班组名称【】 */
    opWorkingTeamName?: string;

    /** 维修人信息 */
    operator?: api.SysUser;

    /** 执行人id【】 */
    operatorId?: number;

    /** 执行人名称【】 */
    operatorName?: string;

    /** 工单类型【】 */
    orderType?: string;

    /** 组织ID【】 */
    orgId?: number;

    /** 计划结束时间【】 */
    planEndDate?: string;

    /** 计划开始时间【】 */
    planStartDate?: string;

    /** 流程体ID【】 */
    processBodyId?: number;

    /** 流程ID【】 */
    processId?: string;

    /** 流程模板ID【】 */
    processTemplateId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 报修人信息 */
    reporter?: api.SysUser;

    /** 源code【】 */
    sourceCode?: string;

    /** 来源id【】 */
    sourceId?: number;

    /** 来源类型【】 */
    sourceType?: string;

    /** 实际开始时间【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态【】 */
    status?: string;

    /** subId【】 */
    subId?: number;

    /** 是否使用流程【】 */
    useProcess?: boolean;
  }

  export class OpOrderUrgencyLevel {
    /** 通用字段：编码 */
    code?: string;

    /** 颜色【】 */
    color?: string;

    /** 描述【】 */
    detail?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 建议完成时间【】 */
    suggestFinishTime?: number;

    /** 单位【】 */
    unit?: string;

    /** 使用次数【】 */
    usedCount?: number;
  }

  export class OpOrderVariationDto {
    /** 新增工单数 */
    count?: number;

    /** 日期点 */
    date?: string;

    /** 完成工单数 */
    finishCount?: number;
  }

  export class OpOrderVariationRetDto {
    /** 统计点列表 */
    opOrderVariationDtoList?: Array<api.OpOrderVariationDto>;

    /** 统计类型 */
    type?: string;
  }

  export class OpPerson {
    /** 所属单位【】 */
    affiliatedUnit?: string;

    /** 年龄【】 */
    age?: number;

    /** 出生日期【】 */
    birthDate?: string;

    /** 身份证【】 */
    cardNumber?: string;

    /** 身份证类型(字典表code)【】 */
    cardType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 联系地址【】 */
    contactAddress?: string;

    /** 紧急联络人【】 */
    emergencyContact?: string;

    /** 紧急联系方式【】 */
    emergencyPhone?: string;

    /** 姓名英文【】 */
    englishName?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 籍贯【】 */
    nativePlace?: string;

    /** 所属平台组织【】 */
    orgId?: number;

    /** 人员编号【】 */
    personCode?: string;

    /** 个人照片【】 */
    personPhoto?: number;

    /** 人员类型(字典表code)【】 */
    personType?: string;

    /** 联系电话【】 */
    phoneNumber?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 性别（1：男 0：女）【】 */
    sex?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【】 */
    stationId?: number;
  }

  export class OpQualificationCertificates {
    /** 证书code【】 */
    certificateCode?: string;

    /** 证书编号【】 */
    certificateNumber?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 附件【】 */
    docId?: string;

    /** 记录ID */
    id?: number;

    /** 发证机关【】 */
    issuingAuthority?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 人员信息Id【】 */
    personId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型id【】 */
    sysCategoryId?: number;

    /** 有效日期【】 */
    validDate?: string;
  }

  export class OpRegistrationUseFan {
    /** 登记时间【】 */
    checkInTime?: string;

    /** 关闭时间【】 */
    closingTime?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 日期【】 */
    date?: string;

    /** 记录ID */
    id?: number;

    /** 线路方向【】 */
    lineDirection?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 备注说明【】 */
    noteDescription?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 原因【】 */
    reason?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 登记人【】 */
    registrants?: string;

    /** 登记人id【】 */
    registrantsId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施id【】 */
    structureId?: number;

    /** 开启时间【】 */
    turnOnTime?: string;
  }

  export class OpRegistrationUseFanDto {
    /** 登记时间【】 */
    checkInTime?: string;

    /** 关闭时间【】 */
    closingTime?: string;

    /** 日期【】 */
    date?: string;

    /** 主键ID【】 */
    id?: number;

    /** 线路id【】 */
    lineDirection?: number;

    /** 线路方向【】 */
    lineDirectionName?: string;

    /** 备注说明【】 */
    noteDescription?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 原因【】 */
    reason?: string;

    /** 登记人【】 */
    registrants?: string;

    /** 登记人id【】 */
    registrantsId?: number;

    /** 设施id */
    structureId?: number;

    /** 设施名 */
    structureName?: string;

    /** 开启时间【】 */
    turnOnTime?: string;
  }

  export class OpRegistrationUseFanListVo {
    /** 结束日期 */
    endDate?: string;

    /** 线路方向 */
    lineDirection?: string;

    /** 项目id */
    projectId?: number;

    /** 原因 */
    reason?: string;

    /** 开始日期 */
    startDate?: string;

    /** 设施id */
    structureId?: number;
  }

  export class OpRestitutionList {
    /** 材料名称id【】 */
    categoryStandardsId?: number;

    /** 材料类型id【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 保质期【】 */
    expirationDate?: number;

    /** 过保日期 */
    expirationDateDay?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 归还数量【】 */
    returnQuantity?: number;

    /** 规格型号id【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 基地id【】 */
    stationId?: number;

    /** 计量单位【】 */
    unit?: string;

    /** 生产时间【】 */
    warehouseEntryTime?: string;
  }

  export class OpSourceListDto {
    /** 来源类型id */
    sourceId?: number;

    /** 来源类型单号/名称 */
    sourceNum?: string;
  }

  export class OpStaffVehicleOrderReqDto {
    /** 通用字段：编码 */
    code?: string;

    /** 派单时间【】 */
    dispatchTime?: string;

    /** 派单人id【】 */
    dispatchUserId?: number;

    /** 应急工单分类【救援、巡视、养护、外协】 */
    emergencyOrderClass?: string;

    /** 结束里程名称【】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 结束时间【】 */
    endTime?: string;

    /** 作业车辆id【】 */
    equipmentId?: number;

    /** 处置照片/视频【】 */
    handleDocId?: number;

    /** 处置描述【】 */
    handleRemark?: string;

    /** 记录ID */
    id?: number;

    /** 作业车辆车牌号【】 */
    licensePlate?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 现场照片/视频【】 */
    opEmergencyDocId?: number;

    /** 作业进度节点【】 */
    opEmergencyNode?: number;

    /** 作业位置【】 */
    opEmergencyPosition?: string;

    /** 作业状态【】 */
    opEmergencyStatus?: string;

    /** 作业类型【】 */
    opEmergencyType?: string;

    /** 工单编号【】 */
    opOrderId?: number;

    /** 同行人员【】 */
    personId?: number;

    /** 要求结束时间【】 */
    planEndTime?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 到达照片/视频【】 */
    reachDocId?: number;

    /** 到达时间【】 */
    reachTime?: string;

    /** 接单结束时间 */
    receiveEndTime?: string;

    /** 接单备注【】 */
    receiveRemark?: string;

    /** 接单开始时间 */
    receiveStartTime?: string;

    /** 接单时间【】 */
    receiveTime?: string;

    /** 接单人id【】 */
    receiveUserId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注说明【】 */
    remark?: string;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 开始里程名称【】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间分解id【】 */
    structureId?: number;

    /** 空间分解名称【路段名称】 */
    structureName?: string;

    /** 是否工作中:true工作中,false非工作中 */
    working?: boolean;
  }

  export class OpStaffVehicleOrderResDto {
    /** 通用字段：编码 */
    code?: string;

    /** 派单时间【】 */
    dispatchTime?: string;

    /** 派单人id【】 */
    dispatchUserId?: number;

    /** 应急工单分类【救援、巡视、养护、外协】 */
    emergencyOrderClass?: string;

    /** 结束里程名称【】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 结束时间【】 */
    endTime?: string;

    /** 作业车辆id【】 */
    equipmentId?: number;

    /** 处置照片/视频【】 */
    handleDocId?: number;

    /** 处置描述【】 */
    handleRemark?: string;

    /** 作业车辆车牌号【】 */
    licensePlate?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 现场照片/视频【】 */
    opEmergencyDocId?: number;

    /** 作业进度节点【】 */
    opEmergencyNode?: number;

    /** 作业位置【】 */
    opEmergencyPosition?: string;

    /** 作业状态【】 */
    opEmergencyStatus?: string;

    /** 作业类型【】 */
    opEmergencyType?: string;

    /** 工单编号【】 */
    opOrderId?: number;

    /** 同行人员【】 */
    personId?: number;

    /** 要求结束时间【】 */
    planEndTime?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 到达照片/视频【】 */
    reachDocId?: number;

    /** 到达时间【】 */
    reachTime?: string;

    /** 接工单数量 */
    receiveOrderCount?: number;

    /** 接单备注【】 */
    receiveRemark?: string;

    /** 接单时间【】 */
    receiveTime?: string;

    /** 接单人id【】 */
    receiveUserId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注说明【】 */
    remark?: string;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 开始里程名称【】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间分解id【】 */
    structureId?: number;

    /** 空间分解名称【路段名称】 */
    structureName?: string;

    /** 工作工单列表 */
    workOrderList?: Array<api.OpsStaffVehicleOrderDto>;
  }

  export class OpStandard {
    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    detail?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpStation {
    /** 地址说明【】 */
    address?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 逻辑删除标识【逻辑删除标识】 */
    deleteFlag?: number;

    /** 基地图片【】 */
    docId?: number;

    /** 纬度【】 */
    latitude?: string;

    /** 经度【】 */
    longitude?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 组织id【】 */
    orgId?: number;

    /** 联系人【】 */
    personName?: string;

    /** 联系方式【】 */
    personPhone?: string;

    /** 业主id */
    projectId?: number;

    /** 业主id */
    projectName?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注说明【】 */
    remark?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 站点类型【】 */
    typeCode?: string;
  }

  export class OpStationProjectOrg {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 标段空间ID【】 */
    projectId?: number;

    /** 项目组织ID【】 */
    projectOrgId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 基地管理id【】 */
    stationId?: number;
  }

  export class OpStrategyBody {
    /** 业务实体id【】 */
    businessId?: number;

    /** 业务类型【】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 策略内容【】 */
    content?: string;

    /** 事件类型【】 */
    eventCategoryId?: number;

    /** 事件id【关联channel_alert/op_emergency】 */
    eventId?: number;

    /** 事件阶段【取字典】 */
    eventStage?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 预案id【】 */
    opTemplateId?: number;

    /** 推荐状态【策略】 */
    recommendStatus?: boolean;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 规则参数配置【】 */
    ruleConfig?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态【】 */
    status?: string;

    /** 策略小类【】 */
    strategyCategoryId?: number;

    /** 策略小类名称【】 */
    strategyCategoryName?: string;

    /** 策略大类【】 */
    strategyParentCategoryId?: number;

    /** 策略大类名称【】 */
    strategyParentCategoryName?: string;

    /** 预案策略id【】 */
    templateStrategyId?: number;
  }

  export class OpTeamManagement {
    /** 通用字段：编码 */
    code?: string;

    /** 应急队伍配置id【】 */
    emergencyTeamAllocationId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 人员id【】 */
    personId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 抢险角色(字典code)【】 */
    rescueRole?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpTemplate {
    /** 通用字段：编码 */
    code?: string;

    /** 控制策略实施次数【】 */
    controlCount?: number;

    /** 预案描述【】 */
    description?: string;

    /** 是否启用【】 */
    enabled?: boolean;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 规则链code【】 */
    ruleChainCode?: string;

    /** 规则链id【】 */
    ruleChainId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 预案类型【事件/报警/预警】 */
    type?: string;

    /** 有效操作次数【】 */
    validCount?: number;

    /** 版本号【】 */
    version?: string;
  }

  export class OpTemplateStrategy {
    /** 附加因素【】 */
    attachedFactor?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 策略内容【】 */
    content?: string;

    /** 事件小类【】 */
    eventCategoryId?: number;

    /** 事件阶段【事件核实/派遣/处置/结束】 */
    eventStage?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 运营预案id【】 */
    opTemplateId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【】 */
    remark?: string;

    /** 规则参数配置【】 */
    ruleConfig?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 策略小类【】 */
    strategyCategoryId?: number;

    /** 策略小类名称【】 */
    strategyCategoryName?: string;

    /** 策略大类【】 */
    strategyParentCategoryId?: number;

    /** 策略大类名称【】 */
    strategyParentCategoryName?: string;

    /** 执行时限【】 */
    timeLimit?: number;

    /** 有无条件【】 */
    useRule?: boolean;

    /** 有效操作次数【】 */
    validCount?: number;
  }

  export class OpTrafficAccidentRecords {
    /** 事故综数【】 */
    accidentTotal?: string;

    /** 伤亡情况【】 */
    casualties?: string;

    /** 登记时间【】 */
    checkInTime?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 日期【】 */
    date?: string;

    /** 记录ID */
    id?: number;

    /** 线路方向【】 */
    lineDirection?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 车数【】 */
    numberCars?: string;

    /** 位置【】 */
    position?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 原因【】 */
    reason?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 登记人【】 */
    registrants?: string;

    /** 登记人id【】 */
    registrantsId?: number;

    /** 备注【】 */
    remarks?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施id【】 */
    structureId?: number;

    /** 时间【】 */
    time?: string;
  }

  export class OpTrafficAccidentRecordsDto {
    /** 事故综数【】 */
    accidentTotal?: string;

    /** 伤亡情况【】 */
    casualties?: string;

    /** 登记时间【】 */
    checkInTime?: string;

    /** 日期【】 */
    date?: string;

    /** 设施名 */
    facilityName?: string;

    /** 主键ID【】 */
    id?: number;

    /** 线路方向【】 */
    lineDirection?: number;

    /** 线路方向【】 */
    lineDirectionName?: string;

    /** 车数【】 */
    numberCars?: string;

    /** 位置【】 */
    position?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 原因【】 */
    reason?: string;

    /** 登记人【】 */
    registrants?: string;

    /** 登记人id【】 */
    registrantsId?: number;

    /** 备注【】 */
    remarks?: string;

    /** 设施id【】 */
    structureId?: number;

    /** 时间【】 */
    time?: string;
  }

  export class OpTrafficAccidentRecordsListVo {
    /** 结束日期 */
    endDate?: string;

    /** 线路方向 */
    lineDirection?: string;

    /** 项目id */
    projectId?: number;

    /** 开始日期 */
    startDate?: string;

    /** 设施id */
    structureId?: number;
  }

  export class OpTrafficRestrictions {
    /** 通用字段：编码 */
    code?: string;

    /** 拥堵里程【】 */
    congestionMileage?: number;

    /** 管制措施【】 */
    controlMeasure?: string;

    /** 缓行里程【】 */
    creepMileage?: number;

    /** 管制措施说明【】 */
    description?: string;

    /** 结束里程【】 */
    endMileage?: string;

    /** 结束时间【】 */
    endTime?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 事件id【】 */
    opEmergencyId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 占道【】 */
    roadOccupation?: string;

    /** 限速【】 */
    speedLimit?: number;

    /** 开始里程【】 */
    startMileage?: string;

    /** 开始时间【】 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间Id【】 */
    structureId?: number;

    /** 空间名称【】 */
    structureName?: string;
  }

  export class OpUploadFile {
    /** 通用字段：编码 */
    code?: string;

    /** 文件id【】 */
    docAttachId?: number;

    /** docId【】 */
    docId?: number;

    /** 文件名称【】 */
    fileName?: string;

    /** 文件类型（字典表code）【】 */
    fileType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 附件名称【】 */
    originalFileName?: string;

    /** 人员id【】 */
    personId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpUserWorkingTeam {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 是否班组负责人【】 */
    isGroupLeader?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 用户id【】 */
    sysUserId?: number;
  }

  export class OpVehicleCheckoutList {
    /** 资产编号【】 */
    assetNumber?: string;

    /** 车辆名称 */
    categoryStandards?: string;

    /** 车辆名称id【】 */
    categoryStandardsId?: number;

    /** 车辆类型 */
    categoryStandardsParent?: string;

    /** 车辆类型id【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 车牌号【】 */
    licensePlate?: string;

    /** 通用字段：名称 */
    name?: string;

    /** opVehicleDeliveryId */
    opVehicleDeliveryId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 规格型号【】 */
    specificationModel?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地id【】 */
    stationId?: number;

    /** 基地名称 */
    stationName?: string;
  }

  export class OpVehicleDelivery {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 出库编号【】 */
    outboundNumber?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 用途【】 */
    purpose?: string;

    /** 领取人【】 */
    receiver?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 出库清单 */
    vehicleCheckoutLists?: Array<api.OpVehicleCheckoutList>;
  }

  export class OpVehicleDelivery0 {
    /** 材料名称id【】 */
    categoryStandardsId?: number;

    /** 车辆类型id【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 结束时间 */
    endTime?: string;

    /** 模糊搜索字段【】 */
    fuzzySearchField?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 出库编号【】 */
    outboundNumber?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 用途【】 */
    purpose?: string;

    /** 领取人【】 */
    receiver?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地id【】 */
    stationId?: number;

    /** 出库清单 */
    vehicleCheckoutLists?: Array<api.OpVehicleCheckoutList>;
  }

  export class OpVehicleDelivery1 {
    /** 材料名称id【】 */
    categoryStandardsId?: number;

    /** 车辆类型id【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 结束时间 */
    endTime?: string;

    /** 模糊搜索字段【】 */
    fuzzySearchField?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 出库编号【】 */
    outboundNumber?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 用途【】 */
    purpose?: string;

    /** 领取人【】 */
    receiver?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地id【】 */
    stationId?: number;

    /** 出库清单 */
    vehicleCheckoutLists?: Array<api.OpVehicleCheckoutList>;
  }

  export class OpWarehousingMaterials {
    /** 撤销人id【】 */
    abatorId?: number;

    /** 物资名称id【】 */
    categoryStandardsId?: number;

    /** 物资类型id【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 设备图片【】 */
    docId?: number;

    /** 保质期【】 */
    expirationDate?: number;

    /** 过保日期 */
    expirationDateDay?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 单价【】 */
    price?: number;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 入库数量【】 */
    selectSum?: number;

    /** 规格型号id【】 */
    specificationModelId?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【】 */
    stationId?: number;

    /** 状态【】 */
    storageStatus?: string;

    /** 供应商【】 */
    supplier?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 生产时间【】 */
    warehouseEntryTime?: string;

    /** 入库编号【】 */
    warehousingNumber?: string;
  }

  export class OpWarehousingMaterials0 {
    /** 撤销人id【】 */
    abatorId?: number;

    /** 物资名称【】 */
    categoryStandards?: string;

    /** 物资名称id【】 */
    categoryStandardsId?: number;

    /** 物资类型【】 */
    categoryStandardsParent?: string;

    /** 物资类型id【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 入库时间【】 */
    creationTime?: string;

    /** 设备图片【】 */
    docId?: number;

    /** 保质期【】 */
    expirationDate?: number;

    /** 过保日期 */
    expirationDateDay?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 单价【】 */
    price?: number;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 入库数量【】 */
    selectSum?: number;

    /** 规格型号id【】 */
    specificationModelId?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【】 */
    stationId?: number;

    /** 基地名称【】 */
    stationName?: string;

    /** 状态【】 */
    storageStatus?: string;

    /** 供应商【】 */
    supplier?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 生产时间【】 */
    warehouseEntryTime?: string;

    /** 入库编号【】 */
    warehousingNumber?: string;
  }

  export class OpWarehousingMaterials1 {
    /** 撤销人id【】 */
    abatorId?: number;

    /** 物资名称id【】 */
    categoryStandardsId?: number;

    /** 物资类型id【】 */
    categoryStandardsParentId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 设备图片【】 */
    docId?: number;

    /** 保质期【】 */
    expirationDate?: number;

    /** 过保日期 */
    expirationDateDay?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 操作人【】 */
    operator?: string;

    /** 操作人id【】 */
    operatorId?: number;

    /** 单价【】 */
    price?: number;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 入库数量【】 */
    selectSum?: number;

    /** 规格型号id【】 */
    specificationModelId?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【】 */
    stationId?: number;

    /** 状态【】 */
    storageStatus?: string;

    /** 供应商【】 */
    supplier?: string;

    /** 计量单位【】 */
    unit?: string;

    /** 生产时间【】 */
    warehouseEntryTime?: string;

    /** 入库编号【】 */
    warehousingNumber?: string;
  }

  export class OpWarehousingMaterialsVo {
    /** 资产归属(字典code)【】 */
    assetOwnership?: string;

    /** 材料名称id【】 */
    categoryStandardsId?: number;

    /** 物资类型id【】 */
    categoryStandardsParentId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 模糊搜索字段【】 */
    fuzzySearchField?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 开始时间 */
    startTime?: string;

    /** 所属基地【】 */
    stationId?: number;

    /** 类型（设备/车辆） */
    stockType?: string;

    /** 状态【】 */
    storageStatus?: string;
  }

  export class OpWorkingTeam {
    /** 通用字段：编码 */
    code?: string;

    /** 班组人数【】 */
    count?: number;

    /** 描述【】 */
    detail?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 所属组织id【】 */
    orgId?: number;

    /** 班组名称【】 */
    orgName?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpWorkingTeam0 {
    /** 通用字段：编码 */
    code?: string;

    /** 班组人数【】 */
    count?: number;

    /** 描述【】 */
    detail?: string;

    /** 班组负责人 */
    groupLeaders?: Array<api.SysUser>;

    /** 班组成员 */
    groupUsers?: Array<api.SysUser>;

    /** 通用字段：名称 */
    name?: string;

    /** 所属组织id【】 */
    orgId?: number;

    /** 班组名称【】 */
    orgName?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OpWorkingTeam1 {
    /** 通用字段：编码 */
    code?: string;

    /** 班组人数【】 */
    count?: number;

    /** 描述【】 */
    detail?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 所属组织id【】 */
    orgId?: number;

    /** 班组名称【】 */
    orgName?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class OperationalVehiclesVo {
    /** 事件id */
    opEmergencyId?: number;

    /** 人员状态 0空闲 1工作中 */
    personnelStatus?: string;

    /** 人员类型集合 */
    personnelTypeIds?: Array<string>;

    /** 项目id */
    projectId?: number;

    /** 查询排序 0空闲在前 1工作中在前 */
    querySort?: number;

    /** 所属单位/人员名称模糊查询 */
    strObj?: string;
  }

  export class OperationalVehiclesVo0 {
    /** 空闲 */
    idle?: number;

    /** 工作中 */
    work?: number;
  }

  export class OpsStaffVehicleOrderDto {
    /** 通用字段：编码 */
    code?: string;

    /** 同行人名称 */
    companionName?: string;

    /** 派单时间【】 */
    dispatchTime?: string;

    /** 派单人id【】 */
    dispatchUserId?: number;

    /** 应急工单分类【救援、巡视、养护、外协】 */
    emergencyOrderClass?: string;

    /** 事件所在空间名称 */
    emergencyStructureName?: string;

    /** 结束里程名称【】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 结束时间【】 */
    endTime?: string;

    /** 作业车辆id【】 */
    equipmentId?: number;

    /** 事件分类名称 */
    eventCategoryName?: string;

    /** 处置照片/视频【】 */
    handleDocId?: number;

    /** 处置描述【】 */
    handleRemark?: string;

    /** 作业车辆车牌号【】 */
    licensePlate?: string;

    /** 地图位置(经纬度)【】 */
    mapPosition?: string;

    /** 地图位置详情【】 */
    mapPositionInfo?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 现场照片/视频【】 */
    opEmergencyDocId?: number;

    /** 事件id */
    opEmergencyId?: number;

    /** 作业进度节点【】 */
    opEmergencyNode?: number;

    /** 作业位置【】 */
    opEmergencyPosition?: string;

    /** 作业状态【】 */
    opEmergencyStatus?: string;

    /** 作业类型【】 */
    opEmergencyType?: string;

    /** 工单编号【】 */
    opOrderId?: number;

    /** 同行人员【】 */
    personId?: number;

    /** 要求结束时间【】 */
    planEndTime?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 到达照片/视频【】 */
    reachDocId?: number;

    /** 到达时间【】 */
    reachTime?: string;

    /** 接单备注【】 */
    receiveRemark?: string;

    /** 接单时间【】 */
    receiveTime?: string;

    /** 接单人id【】 */
    receiveUserId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注说明【】 */
    remark?: string;

    /** 源ID */
    sourceId?: string;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 源类型 */
    sourceType?: string;

    /** 开始里程名称【】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间分解id【】 */
    structureId?: number;

    /** 空间分解名称【路段名称】 */
    structureName?: string;
  }

  export class OrderAcceptableDto {
    /** 工单地址 */
    address?: string;

    /** 工单id */
    id?: number;

    /** 工单地图经纬度 */
    mapPosition?: string;

    /** 工单地图位置详情 */
    mapPositionInfo?: string;

    /** 工单名称 */
    name?: string;

    /** 工单类型 */
    orderType?: string;

    /** 工单上报时间 */
    reportTime?: string;

    /** 工单要求处置时间(故障/病害单无此字段) */
    requireEndTime?: string;

    /** 工单来源id */
    sourceId?: number;

    /** 工单来源单号 */
    sourceNum?: string;

    /** 工单来源类型 */
    sourceType?: string;
  }

  export class OrderStatisticDto {
    /** 工单类型 */
    orderType?: string;

    /** 项目id */
    projectId?: number;

    /** 日期类型 */
    type?: string;
  }

  export class OrgIdDto {
    /** 组织ID */
    orgId: number;
  }

  export class OrgPrivilegeConfigDto {
    /** orgId */
    orgId?: number;

    /** privilegeIds */
    privilegeIds?: Array<number>;
  }

  export class PageRequestBody<T> {
    /** 当前页 */
    currPage?: number;

    /** 分页大小 */
    pageSize?: number;

    /** 查询条件对象 */
    params?: T0;

    /** 排序规则 */
    sortRule?: string;
  }

  export class ParamInfoDto {
    /** 摄像头视频信号地址 */
    cameraUrl?: string;

    /** 对应分辨率的内参信息 */
    innerConfig?: api.CameraInnerConfig;

    /** 摄像头对应的外参信息 */
    outerConfig?: api.CameraOuterConfig;
  }

  export class PasswordResetDto {
    /** currentPassword */
    currentPassword?: string;

    /** originPassword */
    originPassword?: string;

    /** username */
    username?: string;
  }

  export class PersonCountDto {
    /** 数量 */
    count?: number;

    /** 统计模块code */
    moduleCode?: string;

    /** 统计模块 */
    statisticalModule?: string;

    /** 类型 */
    type?: string;

    /** 类型code */
    typeCode?: Array<string>;
  }

  export class PersonCountVo {
    /** 统计模块 */
    statisticalModule?: string;

    /** 类型 */
    type?: string;
  }

  export class PersonDetailsDto {
    /** 所属单位【】 */
    affiliatedUnit?: string;

    /** 年龄【】 */
    age?: number;

    /** 出生日期【】 */
    birthDate?: string;

    /** 身份证【】 */
    cardNumber?: string;

    /** 身份证类型(字典表code)【】 */
    cardType?: string;

    /** 联系地址【】 */
    contactAddress?: string;

    /** 紧急联络人【】 */
    emergencyContact?: string;

    /** 紧急联系方式【】 */
    emergencyPhone?: string;

    /** 姓名英文【】 */
    englishName?: string;

    /** id */
    id?: number;

    /** 姓名 */
    name?: string;

    /** 籍贯【】 */
    nativePlace?: string;

    /** 人员类别 */
    opEmployeeTypeList?: Array<api.OpEmployeeType>;

    /** 岗位工种 */
    opJobPositionsList?: Array<api.OpJobPositions>;

    /** 证书列表 */
    opQualificationCertificatesList?: Array<api.OpQualificationCertificates>;

    /** 其他人事资料文件列表 */
    opUploadFileList?: Array<api.OpUploadFile>;

    /** 所属平台组织【】 */
    orgId?: number;

    /** 人员编号【】 */
    personCode?: string;

    /** 个人照片【】 */
    personPhoto?: number;

    /** 人员类型(字典表code)【】 */
    personType?: string;

    /** 联系电话【】 */
    phoneNumber?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 性别（1：男 0：女）【】 */
    sex?: number;

    /** 所属基地【】 */
    stationId?: number;
  }

  export class PersonListDto {
    /** 所属单位【】 */
    affiliatedUnit?: string;

    /** 年龄 */
    age?: number;

    /** 出生日期 */
    birthDate?: string;

    /** 员工类别 */
    employeeTypeList?: Array<string>;

    /** id */
    id?: number;

    /** 工种/岗位 */
    jobPositionsList?: Array<string>;

    /** 姓名 */
    name?: string;

    /** 籍贯 */
    nativePlace?: string;

    /** 证书列表 */
    opQualificationCertificatesList?: Array<api.OpQualificationCertificates>;

    /** 所属平台组织 */
    orgName?: string;

    /** 人员编号 */
    personCode?: string;

    /** 人员类型(字典表code) */
    personType?: string;

    /** 联系电话 */
    phoneNumber?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 所属项目标段空间名称 */
    projectName?: string;

    /** 性别（1：男 0：女） */
    sex?: number;

    /** 所属基地【】 */
    stationId?: number;

    /** 所属基地名称 */
    stationName?: string;
  }

  export class PersonListVo {
    /** 人员类别Code */
    employeeTypeCode?: string;

    /** 是否查询都持有 */
    isHoldAll?: boolean;

    /** 是否查询标段空间位空 */
    isProjetcIdEmpty?: boolean;

    /** 岗位工种code */
    jobPositionsCode?: string;

    /** 关键字 */
    keyword?: string;

    /** 所属平台组织 */
    orgId?: number;

    /** 人员id(前端无需传) */
    personIds?: Array<number>;

    /** 人员类型(字典表code) */
    personType?: string;

    /** 所属标段空间 */
    projectId?: number;

    /** 证书类别Code */
    qualificationCertificatesCode?: Array<string>;

    /** 所属基地 */
    stationId?: number;
  }

  export class PersonSaveVo {
    /** 所属单位 */
    affiliatedUnit?: string;

    /** 年龄 */
    age?: number;

    /** 出生日期 */
    birthDate?: string;

    /** 身份证 */
    cardNumber?: string;

    /** 身份证类型(字典表code) */
    cardType?: string;

    /** 联系地址 */
    contactAddress?: string;

    /** 删除证书列表 */
    deleteCertificatesIdList?: Array<number>;

    /** 删除其他人事资料文件列表 */
    deleteFileIdList?: Array<number>;

    /** 紧急联络人 */
    emergencyContact?: string;

    /** 紧急联系方式 */
    emergencyPhone?: string;

    /** 姓名英文 */
    englishName?: string;

    /** id */
    id?: number;

    /** 姓名 */
    name?: string;

    /** 籍贯 */
    nativePlace?: string;

    /** 人员类别 */
    opEmployeeTypeList?: Array<api.OpEmployeeType>;

    /** 岗位工种 */
    opJobPositionsList?: Array<api.OpJobPositions>;

    /** 证书列表 */
    opQualificationCertificatesList?: Array<api.OpQualificationCertificates>;

    /** 其他人事资料文件列表 */
    opUploadFileList?: Array<api.OpUploadFile>;

    /** 所属平台组织 */
    orgId?: number;

    /** 人员编号 */
    personCode?: string;

    /** 个人照片 */
    personPhoto?: number;

    /** 人员类型(字典表code) */
    personType?: string;

    /** 联系电话 */
    phoneNumber?: string;

    /** 所属标段空间 */
    projectId?: number;

    /** 性别（1：男 0：女） */
    sex?: number;

    /** 所属基地 */
    stationId?: number;
  }

  export class PersonnelStatisticsDto {
    /** 员工数量 */
    count?: number;

    /** 员工类型 */
    type?: string;
  }

  export class PresetStructure {
    /** 通用字段：编码 */
    code?: string;

    /** 配置脚本【】 */
    configScript?: string;

    /** 描述 */
    description?: string;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 页面分类id【】 */
    pageCategoryId?: number;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 缩略图【】 */
    pic?: string;

    /** 栏目分类【】 */
    presetCategoryId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;
  }

  export class PresetStructureDto {
    /** 指标id */
    channelId?: number;

    /** 指标id数组 */
    channelIds?: Array<number>;

    /** 通用字段：编码 */
    code?: string;

    /** color */
    color?: string;

    /** 配置脚本【】 */
    configScript?: string;

    /** 描述 */
    description?: string;

    /** 测点id数组 */
    deviceIds?: Array<number>;

    /** 结束日期 */
    end?: string;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 页面分类id【】 */
    pageCategoryId?: number;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 缩略图【】 */
    pic?: string;

    /** 栏目分类【】 */
    presetCategoryId?: number;

    /** 项目id */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始日期 */
    start?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 日期 */
    time?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 类型 */
    type?: string;

    /** unit */
    unit?: string;

    /** value */
    value?: number;
  }

  export class PresetStructureResDto {
    /** 空间属性 */
    attribute?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 配置脚本【】 */
    configScript?: string;

    /** 描述 */
    description?: string;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 页面分类id【】 */
    pageCategoryId?: number;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 缩略图【】 */
    pic?: string;

    /** 栏目分类【】 */
    presetCategoryId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 空间Id */
    structureId?: number;

    /** 空间Id列表 */
    structureIdList?: Array<number>;

    /** 空间名称 */
    structureName?: string;

    /** 空间类型 */
    structureType?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;
  }

  export class PrivilegeIdDto {
    /** privilegeId */
    privilegeId?: number;
  }

  export class PrivilegeRelateObjectsDto {
    /** projectRoleList */
    projectRoleList?: Array<api.ProjectRole>;

    /** projectUserList */
    projectUserList?: Array<api.ProjectUser>;

    /** sysOrgList */
    sysOrgList?: Array<api.SysOrg>;

    /** sysRoleList */
    sysRoleList?: Array<api.SysRole>;

    /** sysUserList */
    sysUserList?: Array<api.SysUser>;
  }

  export class Product {
    /** 通用字段：编码 */
    code?: string;

    /** 设备类型父节点ID */
    deviceParentTypeId?: number;

    /** 设备类型名称 */
    deviceType?: string;

    /** 设备类型ID */
    deviceTypeId?: number;

    /** 文档ID */
    docId?: number;

    /** 厂商名称 */
    manufacturer?: string;

    /** 厂商ID */
    manufacturerId?: number;

    /** 模型尺寸 */
    modelSize?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 价格 */
    price?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 运营物资分类【sys_category:<resource_category>】 */
    resourceCategoryId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 单位 */
    unit?: string;

    /** 保修期 */
    warrantyPeriod?: string;
  }

  export class ProductWrapDto {
    /** 通用字段：编码 */
    code?: string;

    /** 设备类型父节点ID */
    deviceParentTypeId?: number;

    /** deviceParentTypeName */
    deviceParentTypeName?: string;

    /** 设备类型名称 */
    deviceType?: string;

    /** 设备类型ID */
    deviceTypeId?: number;

    /** deviceTypeName */
    deviceTypeName?: string;

    /** 文档ID */
    docId?: number;

    /** 厂商名称 */
    manufacturer?: string;

    /** 厂商ID */
    manufacturerId?: number;

    /** 模型尺寸 */
    modelSize?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 价格 */
    price?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 运营物资分类【sys_category:<resource_category>】 */
    resourceCategoryId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 单位 */
    unit?: string;

    /** 保修期 */
    warrantyPeriod?: string;
  }

  export class Project {
    /** 全地址 */
    address?: string;

    /** 区域 */
    area?: string;

    /** 城市ID */
    cityId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期 */
    completeDate?: string;

    /** 坐标 */
    coordinate?: string;

    /** 区县ID */
    countyId?: number;

    /** 创建日期 */
    createDate?: string;

    /** 创建日期 */
    createTime?: string;

    /** 创建用户 */
    createUser?: number;

    /** 创建用户ID */
    createUserId?: number;

    /** 详细地址 */
    detailAddress?: string;

    /** 方向类型 */
    directionType?: string;

    /** 附件 */
    docId?: number;

    /** 竣工日期 */
    endDate?: string;

    /** 结束里程 */
    endMileage?: string;

    /** 线路数量 */
    laneNum?: number;

    /** 纬度 */
    latitude?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** location */
    location?: api.Location;

    /** 经度 */
    longitude?: number;

    /** 里程 */
    mileage?: string;

    /** 模型路径 */
    modelUrl?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 组织名称 */
    org?: string;

    /** 组织ID */
    orgId?: number;

    /** 维护组织 */
    orgMaintain?: number;

    /** 经营组织 */
    orgOperation?: number;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 计划完成时间 */
    planEndDate?: string;

    /** 计划开始时间 */
    planStartDate?: string;

    /** 过程 */
    process?: string;

    /** 项目类型 */
    projectType?: string;

    /** 省份ID */
    provinceId?: number;

    /** 工程量 */
    quantities?: number;

    /** 工程量单位 */
    quantitiesUnit?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 相同组织 */
    sameOrg?: number;

    /** 简称 */
    shortName?: string;

    /** 开工日期 */
    startDate?: string;

    /** 开始里程 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态 */
    status?: string;

    /** 街道乡镇ID */
    streetId?: number;

    /** 标段类型 */
    tendersType?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 修改日期 */
    updateTime?: string;

    /** 修改用户 */
    updateUser?: number;
  }

  export class Project0 {
    /** 全地址 */
    address?: string;

    /** 区域 */
    area?: string;

    /** 城市ID */
    cityId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期 */
    completeDate?: string;

    /** 坐标 */
    coordinate?: string;

    /** 区县ID */
    countyId?: number;

    /** 创建日期 */
    createDate?: string;

    /** 创建日期 */
    createTime?: string;

    /** 创建用户 */
    createUser?: number;

    /** 创建用户ID */
    createUserId?: number;

    /** 详细地址 */
    detailAddress?: string;

    /** 方向类型 */
    directionType?: string;

    /** 附件 */
    docId?: number;

    /** 竣工日期 */
    endDate?: string;

    /** 结束里程 */
    endMileage?: string;

    /** 线路数量 */
    laneNum?: number;

    /** 纬度 */
    latitude?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** location */
    location?: api.Location;

    /** 经度 */
    longitude?: number;

    /** 里程 */
    mileage?: string;

    /** 模型路径 */
    modelUrl?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 组织名称 */
    org?: string;

    /** 组织ID */
    orgId?: number;

    /** 维护组织 */
    orgMaintain?: number;

    /** 经营组织 */
    orgOperation?: number;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 计划完成时间 */
    planEndDate?: string;

    /** 计划开始时间 */
    planStartDate?: string;

    /** 过程 */
    process?: string;

    /** 项目类型 */
    projectType?: string;

    /** 省份ID */
    provinceId?: number;

    /** 工程量 */
    quantities?: number;

    /** 工程量单位 */
    quantitiesUnit?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 相同组织 */
    sameOrg?: number;

    /** 简称 */
    shortName?: string;

    /** 开工日期 */
    startDate?: string;

    /** 开始里程 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态 */
    status?: string;

    /** 街道乡镇ID */
    streetId?: number;

    /** 标段类型 */
    tendersType?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 修改日期 */
    updateTime?: string;

    /** 修改用户 */
    updateUser?: number;
  }

  export class Project1 {
    /** 全地址 */
    address?: string;

    /** 区域 */
    area?: string;

    /** 城市ID */
    cityId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期 */
    completeDate?: string;

    /** 坐标 */
    coordinate?: string;

    /** 区县ID */
    countyId?: number;

    /** 创建日期 */
    createDate?: string;

    /** 创建日期 */
    createTime?: string;

    /** 创建用户 */
    createUser?: number;

    /** 创建用户ID */
    createUserId?: number;

    /** 详细地址 */
    detailAddress?: string;

    /** 方向类型 */
    directionType?: string;

    /** 附件 */
    docId?: number;

    /** 竣工日期 */
    endDate?: string;

    /** 结束里程 */
    endMileage?: string;

    /** 记录ID */
    id?: number;

    /** 线路数量 */
    laneNum?: number;

    /** 纬度 */
    latitude?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** location */
    location?: api.Location;

    /** 经度 */
    longitude?: number;

    /** 里程 */
    mileage?: string;

    /** 模型路径 */
    modelUrl?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 组织名称 */
    org?: string;

    /** 组织ID */
    orgId?: number;

    /** 维护组织 */
    orgMaintain?: number;

    /** 经营组织 */
    orgOperation?: number;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 计划完成时间 */
    planEndDate?: string;

    /** 计划开始时间 */
    planStartDate?: string;

    /** 过程 */
    process?: string;

    /** 项目类型 */
    projectType?: string;

    /** 省份ID */
    provinceId?: number;

    /** 工程量 */
    quantities?: number;

    /** 工程量单位 */
    quantitiesUnit?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 相同组织 */
    sameOrg?: number;

    /** 简称 */
    shortName?: string;

    /** 开工日期 */
    startDate?: string;

    /** 开始里程 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态 */
    status?: string;

    /** 街道乡镇ID */
    streetId?: number;

    /** 标段类型 */
    tendersType?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 修改日期 */
    updateTime?: string;

    /** 修改用户 */
    updateUser?: number;
  }

  export class ProjectCodeBreakdown {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目ID【分解所属项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class ProjectCodeBreakdownDto {
    /** 方案分解 */
    breakdown?: api.ProjectCodeBreakdown;

    /** 方案分解元素关联列表 */
    relations?: Array<api.ProjectCodeRelation>;
  }

  export class ProjectCodeBreakdownElementSaveDto {
    /** 分解方案元素ID */
    elementId?: number;

    /** 分解对应元素的关联类型【空间 or 系统分类】ID */
    typeId?: number;
  }

  export class ProjectCodeBreakdownSaveDto {
    /** 一组元素实例保存列表，列表长度与项目分解方案不包括顺序码的元素数量相等 */
    elementSaveList?: Array<api.ProjectCodeBreakdownElementSaveDto>;
  }

  export class ProjectCodeBreakdownSaveListDto {
    /** 多组方案分解数据 */
    breakdownSaveList?: Array<api.ProjectCodeBreakdownSaveDto>;

    /** 项目ID */
    projectId?: number;
  }

  export class ProjectCodeElement {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 顺序码格式【顺序码模式，date（选填）：日期，index：序号（必填），示例为天，三位数字】 */
    indexPattern?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 排序号【排序号】 */
    sortNo?: number;

    /** 顺序码起始值【顺序码起始值】 */
    startNo?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 顺序码自增步长【顺序码自增步长】 */
    stepLength?: number;

    /** 系统分类ID【分类的根节点ID，类型为分类时设置值】 */
    sysCategoryId?: number;

    /** 类型【元素类型：空间、分类、顺序码】 */
    type?: string;
  }

  export class ProjectCodeElementQueryDto {
    /** 编码元素实例ID列表（空间、分类等） */
    elementIds?: Array<number>;

    /** 编码元素ID */
    id?: number;

    /** 序列编码，类型为顺序码时生效 */
    indexCode?: string;
  }

  export class ProjectCodeItem {
    /** 通用字段：编码 */
    code?: string;

    /** 完整编码【完整编码】 */
    fullCode?: string;

    /** 实例关联ID【实例关联ID】 */
    itemId?: number;

    /** 实例类型【实例类型：设施or设备】 */
    itemType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 编码分解ID【编码分解ID】 */
    projectCodeBreakdownId?: number;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class ProjectCodeItemBatchCreateDto {
    /** 方案分解ID */
    breakdownId?: number;

    /** 创建数目 */
    num?: number;

    /** 项目ID */
    projectId?: number;
  }

  export class ProjectCodeItemGivingDto {
    /** 项目编码实例ID */
    id?: number;

    /** 赋码对象ID */
    itemId?: number;

    /** 赋码对象类型【设施（structure）or设备（device） */
    itemType?: string;

    /** 项目ID */
    projectId?: number;
  }

  export class ProjectCodeItemQueryDto {
    /** 方案分解ID，可以为空 */
    breakdownId?: number;

    /** 项目ID */
    projectId?: number;
  }

  export class ProjectCodeQueryDto {
    /** 编码元素查询条件列表 */
    elementQueryDtoList?: Array<api.ProjectCodeElementQueryDto>;

    /** 项目ID */
    projectId: number;
  }

  export class ProjectCodeRelation {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 编码分解ID【编码分解ID】 */
    projectCodeBreakdownId?: number;

    /** 编码元素ID【编码元素ID】 */
    projectCodeElementId?: number;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型【继承自元素的类型】 */
    type?: string;

    /** 类型关联ID【类型关联ID】 */
    typeId?: number;
  }

  export class ProjectDeviceTypeQueryDto {
    /** parentId */
    parentId?: number;

    /** 项目ID */
    projectId: number;

    /** projectIds */
    projectIds?: Array<number>;
  }

  export class ProjectIdDto {
    /** 项目ID */
    projectId: number;
  }

  export class ProjectOrg {
    /** 通用字段：编码 */
    code?: string;

    /** 入场时间 */
    enterDate?: string;

    /** 离场时间 */
    exitDate?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 简称 */
    nickName?: string;

    /** 组织ID */
    orgId?: number;

    /** 项目ID */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 签章 */
    signature?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型 */
    type?: string;
  }

  export class ProjectOrgCopyDto {
    /** 冲突覆盖原则 */
    clashEnum?: 'APPEND' | 'COVER';

    /** 是否复制权限 */
    includePrivilege?: boolean;

    /** 复制源项目组织id列表 */
    sourceProjectOrgIdList?: Array<number>;

    /** 复制的目标项目或标段id */
    targetProjectId?: number;
  }

  export class ProjectOrgIdDto {
    /** projectOrgId */
    projectOrgId?: number;
  }

  export class ProjectOrgQueryDto {
    /** 单位类型 */
    orgTypeList?: Array<string>;

    /** 项目ID */
    projectId?: number;

    /** 标段ID */
    projectIds?: Array<number>;
  }

  export class ProjectOrgSaveDto {
    /** 通用字段：编码 */
    code?: string;

    /** 入场时间 */
    enterDate?: string;

    /** 离场时间 */
    exitDate?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 简称 */
    nickName?: string;

    /** 组织ID */
    orgId?: number;

    /** 项目ID */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** roleIds */
    roleIds?: Array<Array<any>>;

    /** 签章 */
    signature?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型 */
    type?: string;

    /** users */
    users?: Array<api.ProjectUser>;
  }

  export class ProjectOrgWrapDto {
    /** 通用字段：编码 */
    code?: string;

    /** 入场时间 */
    enterDate?: string;

    /** 离场时间 */
    exitDate?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 简称 */
    nickName?: string;

    /** 组织ID */
    orgId?: number;

    /** 项目ID */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 签章 */
    signature?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型 */
    type?: string;

    /** users */
    users?: Array<api.ProjectUserRolesDto>;
  }

  export class ProjectOrgsDto {
    /** 全地址 */
    address?: string;

    /** 区域 */
    area?: string;

    /** 城市ID */
    cityId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期 */
    completeDate?: string;

    /** 坐标 */
    coordinate?: string;

    /** 区县ID */
    countyId?: number;

    /** 创建日期 */
    createDate?: string;

    /** 创建日期 */
    createTime?: string;

    /** 创建用户 */
    createUser?: number;

    /** 创建用户ID */
    createUserId?: number;

    /** 详细地址 */
    detailAddress?: string;

    /** 方向类型 */
    directionType?: string;

    /** 附件 */
    docId?: number;

    /** 竣工日期 */
    endDate?: string;

    /** 结束里程 */
    endMileage?: string;

    /** 线路数量 */
    laneNum?: number;

    /** 纬度 */
    latitude?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** location */
    location?: api.Location;

    /** 经度 */
    longitude?: number;

    /** 里程 */
    mileage?: string;

    /** 模型路径 */
    modelUrl?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 组织名称 */
    org?: string;

    /** 组织ID */
    orgId?: number;

    /** 维护组织 */
    orgMaintain?: number;

    /** 经营组织 */
    orgOperation?: number;

    /** orgs */
    orgs?: Array<api.ProjectOrg>;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 计划完成时间 */
    planEndDate?: string;

    /** 计划开始时间 */
    planStartDate?: string;

    /** 过程 */
    process?: string;

    /** 项目类型 */
    projectType?: string;

    /** 省份ID */
    provinceId?: number;

    /** 工程量 */
    quantities?: number;

    /** 工程量单位 */
    quantitiesUnit?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 相同组织 */
    sameOrg?: number;

    /** 简称 */
    shortName?: string;

    /** 开工日期 */
    startDate?: string;

    /** 开始里程 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态 */
    status?: string;

    /** 街道乡镇ID */
    streetId?: number;

    /** 标段类型 */
    tendersType?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 修改日期 */
    updateTime?: string;

    /** 修改用户 */
    updateUser?: number;
  }

  export class ProjectPrivilege {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 权限ID */
    privilegeId?: number;

    /** 项目ID */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class ProjectPrivilegeConfigDto {
    /** privilegeIds */
    privilegeIds?: Array<number>;

    /** 项目ID */
    projectId: number;
  }

  export class ProjectQueryDto {
    /** 项目ID */
    projectId?: number;

    /** 标段类型数组 */
    tendersTypeList?: Array<string>;

    /** 项目类型 */
    type?: string;
  }

  export class ProjectRole {
    /** 通用字段：编码 */
    code?: string;

    /** 描述 */
    description?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目ID */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 角色类型 */
    roleType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型 */
    type?: number;
  }

  export class ProjectRoleIdDto {
    /** roleId */
    roleId?: number;
  }

  export class ProjectRolePrivilegeConfigDto {
    /** privilegeIds */
    privilegeIds?: Array<number>;

    /** roleId */
    roleId?: number;
  }

  export class ProjectRolePrivilegeDto {
    /** 权限id数组 */
    privilegeIds?: Array<number>;

    /** 项目id */
    projectId?: number;

    /** 项目角色id */
    roleId?: number;
  }

  export class ProjectUser {
    /** 通用字段：编码 */
    code?: string;

    /** 职务 */
    duty?: string;

    /** 入场时间 */
    enterDate?: string;

    /** 离场时间 */
    exitDate?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目ID */
    projectId?: number;

    /** 项目组织ID */
    projectOrgId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 岗位 */
    remark?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 用户ID */
    userId?: number;
  }

  export class ProjectUserIdDto {
    /** 多项目ID */
    projectId?: number;

    /** 项目用户ID */
    projectUserId?: number;
  }

  export class ProjectUserIds {
    /** projectUserIds */
    projectUserIds?: Array<number>;
  }

  export class ProjectUserInfoDto {
    /** 当前用户拥有的当前项目的权限 */
    projectPrivileges?: Array<api.SysPrivilege>;

    /** 当前用户拥有的项目范围 */
    projects?: Array<api.Project>;
  }

  export class ProjectUserPrivilegeSaveDto {
    /** 配置权限列表 */
    privilegeIds?: Array<number>;

    /** 项目用户ID */
    projectUserId?: number;
  }

  export class ProjectUserQueryDto {
    /** name */
    name?: string;

    /** 项目ID */
    projectId: number;

    /** projectOrgId */
    projectOrgId?: number;
  }

  export class ProjectUserRolesDto {
    /** 通用字段：编码 */
    code?: string;

    /** 职务 */
    duty?: string;

    /** 入场时间 */
    enterDate?: string;

    /** 离场时间 */
    exitDate?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目ID */
    projectId?: number;

    /** 项目组织ID */
    projectOrgId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 岗位 */
    remark?: string;

    /** roles */
    roles?: Array<api.ProjectRole>;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 用户ID */
    userId?: number;
  }

  export class ProjectUserSaveDto {
    /** 主键ID */
    id: number;

    /** roleIds */
    roleIds?: Array<Array<any>>;

    /** users */
    users?: Array<api.ProjectUser>;
  }

  export class ProjectUserWrapDto {
    /** 通用字段：编码 */
    code?: string;

    /** 职务 */
    duty?: string;

    /** 入场时间 */
    enterDate?: string;

    /** 离场时间 */
    exitDate?: string;

    /** mobile */
    mobile?: string;

    /** 通用字段：名称 */
    name?: string;

    /** orgName */
    orgName?: string;

    /** 项目ID */
    projectId?: number;

    /** 项目组织ID */
    projectOrgId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 岗位 */
    remark?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 用户ID */
    userId?: number;
  }

  export class ProjectWrapOrgDto {
    /** 全地址 */
    address?: string;

    /** 区域 */
    area?: string;

    /** 城市ID */
    cityId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期 */
    completeDate?: string;

    /** 坐标 */
    coordinate?: string;

    /** 区县ID */
    countyId?: number;

    /** 创建日期 */
    createDate?: string;

    /** 创建日期 */
    createTime?: string;

    /** 创建用户 */
    createUser?: number;

    /** 创建用户ID */
    createUserId?: number;

    /** 详细地址 */
    detailAddress?: string;

    /** 方向类型 */
    directionType?: string;

    /** 附件 */
    docId?: number;

    /** 竣工日期 */
    endDate?: string;

    /** 结束里程 */
    endMileage?: string;

    /** 线路数量 */
    laneNum?: number;

    /** 纬度 */
    latitude?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** location */
    location?: api.Location;

    /** 经度 */
    longitude?: number;

    /** 里程 */
    mileage?: string;

    /** 模型路径 */
    modelUrl?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 组织名称 */
    org?: string;

    /** 组织ID */
    orgId?: number;

    /** 维护组织 */
    orgMaintain?: number;

    /** 经营组织 */
    orgOperation?: number;

    /** orgs */
    orgs?: Array<api.ProjectOrg>;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 计划完成时间 */
    planEndDate?: string;

    /** 计划开始时间 */
    planStartDate?: string;

    /** 过程 */
    process?: string;

    /** 项目类型 */
    projectType?: string;

    /** 省份ID */
    provinceId?: number;

    /** 工程量 */
    quantities?: number;

    /** 工程量单位 */
    quantitiesUnit?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 相同组织 */
    sameOrg?: number;

    /** 简称 */
    shortName?: string;

    /** 开工日期 */
    startDate?: string;

    /** 开始里程 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态 */
    status?: string;

    /** 街道乡镇ID */
    streetId?: number;

    /** 标段类型 */
    tendersType?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 修改日期 */
    updateTime?: string;

    /** 修改用户 */
    updateUser?: number;
  }

  export class PubKeyRequestDto {
    /** k */
    k?: string;
  }

  export class QueryDeviceDto {
    /** 设备编码 */
    deviceCode?: string;

    /** 设备类型id */
    deviceTypeId?: number;

    /** 是否是监测设备 */
    monitor?: boolean;

    /** 设备名称或编码 */
    nameOrCode?: string;

    /** 项目id */
    projectId?: number;

    /** 空间ids */
    structureIds?: Array<number>;
  }

  export class QueryTrafficSegmentDto {
    /** 路段特征 */
    featureArr?: Array<string>;

    /** 路段特征 */
    features?: string;

    /** 特殊路段名称 */
    name?: string;

    /** true:查询除特殊枢纽及隧道之外的特殊路段 */
    onlySpecialRoad?: boolean;

    /** 特殊路段Ids */
    trafficSegmentIds?: Array<number>;
  }

  export class RYBZB {
    /** 通用字段：编码 */
    code?: string;

    /** 是否班组负责人【】 */
    isGroupLeader?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 班组信息 */
    opWorkingTeam?: api.OpWorkingTeam1;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 用户id【】 */
    sysUserId?: number;
  }

  export class RapidDev {
    /** 更新日志 */
    changeLog?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 创建用户 */
    createUser?: string;

    /** 创建用户ID */
    createUserId?: number;

    /** 依赖表 */
    dependTable?: string;

    /** 元数据表ID */
    dicTableId?: number;

    /** 记录ID */
    id?: number;

    /** 配置信息 */
    jsonString?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目ID */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 修改用户 */
    updateUser?: string;

    /** 修改用户ID */
    updateUserId?: number;
  }

  export class RentCountDto {
    /** 已租面积 */
    rentedArea?: number;

    /** 已租数量 */
    rentedCount?: number;

    /** 未租面积 */
    unRentedArea?: number;

    /** 未租数量 */
    unRentedCount?: number;
  }

  export class ResetCountReqDto {
    /** 业务id【】 */
    businessId?: number;

    /** 业务类型【】 */
    businessType?: string;

    /** 控制日志Ids */
    channelControlLogIds?: Array<number>;

    /** 设备类型Id */
    deviceTypeId?: number;

    /** 项目Id */
    projectId?: number;

    /** 空间IDs */
    structureIds?: Array<number>;
  }

  export class ResetCountResDto {
    /** 小类统计数量 */
    childCount?: number;

    /** 设备类型Id */
    deviceTypeId?: number;

    /** 设备类型名称 */
    deviceTypeName?: string;

    /** 设备类型大类Id */
    deviceTypeParentId?: number;

    /** 设备类型大类名称 */
    deviceTypeParentName?: string;

    /** 大类统计数量 */
    parentCount?: number;
  }

  export class ResetPasswordDto {
    /** 密码 */
    password?: string;

    /** 用户名 */
    username?: string;

    /** 验证码 */
    verifyCode?: string;
  }

  export class ResultForm<T> {
    /** message */
    message?: string;

    /** messages */
    messages?: Array<api.ResultMessage>;

    /** 请求结果对象 */
    result?: T0;

    /** 返回状态: error(0), success(1), warn(2) */
    status?: number;

    /** 返回结果状态标识，true标识成功 */
    success?: boolean;
  }

  export class ResultMessage {
    /** body */
    body?: string;

    /** level */
    level?: number;

    /** title */
    title?: string;
  }

  export class RoleIdDto {
    /** roleId */
    roleId?: number;
  }

  export class RolePrivilegeConfigDto {
    /** privilegeIds */
    privilegeIds?: Array<number>;

    /** roleId */
    roleId?: number;
  }

  export class RuleChain {
    /** 应用名称【编排规则表中应用名称】 */
    appName?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 是否生效【是否生效】 */
    enabled?: boolean;

    /** 规则表达式【EL表达式】 */
    expression?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【规则链说明】 */
    remark?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class RuleNodeDto {
    /** 组件所属类 */
    clazz?: string;

    /** 规则节点编号【唯一】 */
    code?: string;

    /** 脚本语音 */
    language?: string;

    /** 规则节点名称 */
    name?: string;

    /** 是否为脚本节点 */
    script?: boolean;

    /** 规则节点类型 */
    type?: string;

    /** 规则节点类型名 */
    typeName?: string;
  }

  export class RuleScript {
    /** 应用名称【应用名称】 */
    appName?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 是否生效【是否生效】 */
    enabled?: boolean;

    /** 脚本语言【脚本语言】 */
    language?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 脚本【脚本】 */
    script?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 脚本类型【脚本类型：script、switch_script、boolean_script、for_script】 */
    type?: string;
  }

  export class SBGLGXFHDto {
    /** 基地ID【基地ID】 */
    baseId?: number;

    /** 基地名称【基地名称】 */
    baseName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 类型：设施/设备 */
    categoryType?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期【】 */
    completeDate?: string;

    /** 组成编码【组成编码】 */
    componentCode?: string;

    /** 是否是施工期数据【是否是施工期数据】 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 设备分类id【关联sys_category根节点code:device_category】 */
    deviceCategoryId?: number;

    /** 设备分类名称【】 */
    deviceCategoryName?: string;

    /** 设备分类类型【设备、设施】 */
    deviceCategoryType?: string;

    /** 设备类型父节点名称【设备类型父节点名称】 */
    deviceParentType?: string;

    /** 设备类型父节点编码【设备类型父节点编码】 */
    deviceParentTypeCode?: string;

    /** 设备类型父节点ID【设备类型父节点ID】 */
    deviceParentTypeId?: number;

    /** 设备状态【设备状态】 */
    deviceState?: string;

    /** 机电系统id【】 */
    deviceSystemId?: number;

    /** 设备类型名称【设备类型名称】 */
    deviceType?: string;

    /** 设备类型code【设备类型code】 */
    deviceTypeCode?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 方位（仅指南线或北线）【】 */
    direction?: string;

    /** 文件ID【文件ID】 */
    docId?: number;

    /** 终点纬度【纬度】 */
    endLatitude?: number;

    /** 终点经度【经度】 */
    endLongitude?: number;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【】 */
    ex4?: string;

    /** 附加字段5【】 */
    ex5?: string;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 质保期【】 */
    expirationDate?: string;

    /** 在保状态【】 */
    expirationStatus?: string;

    /** 网关编码【网关编码】 */
    gatewayCode?: string;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 安装公司【安装公司】 */
    installCompany?: string;

    /** 安装日期【安装日期】 */
    installDate?: string;

    /** 安装位置【安装位置】 */
    installPosition?: string;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
    lifeHours?: number;

    /** 使用年限【】 */
    lifespan?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 运维商名称【运维商名称】 */
    maintenance?: string;

    /** 运维商ID【运维商ID】 */
    maintenanceId?: number;

    /** 厂商名称【厂商名称】 */
    manufacturer?: string;

    /** 厂商ID【厂商ID】 */
    manufacturerId?: number;

    /** 里程【里程】 */
    mileage?: string;

    /** 里程值（纯数字）【】 */
    mileageValue?: number;

    /** 模型文件编码【模型文件编码】 */
    modelFileCode?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型尺寸【模型尺寸】 */
    modelSize?: string;

    /** 监控【监控】 */
    monitor?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 号码【号码】 */
    num?: number;

    /** 所属单位id【】 */
    orgIds?: string;

    /** 产品型号名称【产品型号名称】 */
    product?: string;

    /** 产品型号ID【产品型号ID】 */
    productId?: number;

    /** 项目名称【项目名称】 */
    project?: string;

    /** 相关项目ID【相关项目ID】 */
    projectId?: number;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 协议序列号【协议序列号】 */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 运行状态【】 */
    runningStatus?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 设备来源【】 */
    source?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 项目结构ID【项目结构ID】 */
    structureId?: number;

    /** 结构名称【结构名称】 */
    structureName?: string;

    /** 单位【单位】 */
    unit?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 使用日期【使用日期】 */
    useDate?: string;

    /** 设备使用率【设备使用率（0~1）】 */
    useRate?: number;

    /** 使用状态【使用状态】 */
    useState?: string;

    /** 使用类型【使用类型】 */
    useType?: string;

    /** 视口【设备默认视口配置】 */
    viewpoint?: string;

    /** 工点ID【工点ID】 */
    workPointId?: number;
  }

  export class SBHSBXTDXX {
    /** 基地ID【基地ID】 */
    baseId?: number;

    /** 基地名称【基地名称】 */
    baseName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 设备下通道列表 */
    channels?: Array<api.Channel>;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期【】 */
    completeDate?: string;

    /** 组成编码【组成编码】 */
    componentCode?: string;

    /** 是否是施工期数据【是否是施工期数据】 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 设备分类id【关联sys_category根节点code:device_category】 */
    deviceCategoryId?: number;

    /** 设备分类名称【】 */
    deviceCategoryName?: string;

    /** 设备分类类型【设备、设施】 */
    deviceCategoryType?: string;

    /** 设备类型父节点名称【设备类型父节点名称】 */
    deviceParentType?: string;

    /** 设备类型父节点编码【设备类型父节点编码】 */
    deviceParentTypeCode?: string;

    /** 设备类型父节点ID【设备类型父节点ID】 */
    deviceParentTypeId?: number;

    /** 设备状态【设备状态】 */
    deviceState?: string;

    /** 机电系统id【】 */
    deviceSystemId?: number;

    /** 设备类型名称【设备类型名称】 */
    deviceType?: string;

    /** 设备类型code【设备类型code】 */
    deviceTypeCode?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 方位（仅指南线或北线）【】 */
    direction?: string;

    /** 文件ID【文件ID】 */
    docId?: number;

    /** 终点纬度【纬度】 */
    endLatitude?: number;

    /** 终点经度【经度】 */
    endLongitude?: number;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【】 */
    ex4?: string;

    /** 附加字段5【】 */
    ex5?: string;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 质保期【】 */
    expirationDate?: string;

    /** 在保状态【】 */
    expirationStatus?: string;

    /** 网关编码【网关编码】 */
    gatewayCode?: string;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 安装公司【安装公司】 */
    installCompany?: string;

    /** 安装日期【安装日期】 */
    installDate?: string;

    /** 安装位置【安装位置】 */
    installPosition?: string;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
    lifeHours?: number;

    /** 使用年限【】 */
    lifespan?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 运维商名称【运维商名称】 */
    maintenance?: string;

    /** 运维商ID【运维商ID】 */
    maintenanceId?: number;

    /** 厂商名称【厂商名称】 */
    manufacturer?: string;

    /** 厂商ID【厂商ID】 */
    manufacturerId?: number;

    /** 里程【里程】 */
    mileage?: string;

    /** 里程值（纯数字）【】 */
    mileageValue?: number;

    /** 模型文件编码【模型文件编码】 */
    modelFileCode?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型尺寸【模型尺寸】 */
    modelSize?: string;

    /** 监控【监控】 */
    monitor?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 号码【号码】 */
    num?: number;

    /** 所属单位id【】 */
    orgIds?: string;

    /** 产品型号名称【产品型号名称】 */
    product?: string;

    /** 产品型号ID【产品型号ID】 */
    productId?: number;

    /** 项目名称【项目名称】 */
    project?: string;

    /** 相关项目ID【相关项目ID】 */
    projectId?: number;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 协议序列号【协议序列号】 */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 运行状态【】 */
    runningStatus?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 设备来源【】 */
    source?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 项目结构ID【项目结构ID】 */
    structureId?: number;

    /** 结构名称【结构名称】 */
    structureName?: string;

    /** 单位【单位】 */
    unit?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 使用日期【使用日期】 */
    useDate?: string;

    /** 设备使用率【设备使用率（0~1）】 */
    useRate?: number;

    /** 使用状态【使用状态】 */
    useState?: string;

    /** 使用类型【使用类型】 */
    useType?: string;

    /** 视口【设备默认视口配置】 */
    viewpoint?: string;

    /** 工点ID【工点ID】 */
    workPointId?: number;
  }

  export class SBZCBMCXDTO {
    /** 设备编码正则表达式 */
    codeRegex?: string;

    /** 项目id */
    projectId?: number;
  }

  export class SBZCFLXDSBSL {
    /** 设备资产分类下设备数 */
    count?: number;

    /** 设备资产分类名称 */
    deviceCategoryName?: string;
  }

  export class SBZCFLXDSBSLHZXSL {
    /** Code */
    code?: string;

    /** 设备资产分类下设备总数 */
    count?: number;

    /** 设备资产分类ID（大类型） */
    deviceParentTypeId?: number;

    /** 设备资产分类名称 */
    deviceParentTypeName?: string;

    /** 设备资产分类ID（子类型） */
    deviceTypeId?: number;

    /** 资产分类子类型名称 */
    deviceTypeName?: string;

    /** 是否根据子类型分组,大类型id传值时可选择是否分组返回数据 */
    groupByDeviceType?: boolean;

    /** 在线设备数量 */
    online?: number;

    /** 项目ID */
    projectId?: number;
  }

  export class SJARQTJJS {
    /** 统计数量 */
    count?: number;

    /** 统计日期 */
    date?: string;
  }

  export class SJTJRQLX {
    /** 项目id */
    projectId?: number;

    /** 统计时间类型：日，月，年 */
    timeType?: string;
  }

  export class SJYABJCLRZCX {
    /** 业务id【】 */
    businessId?: number;

    /** 业务类型【】 */
    businessType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 处置内容【】 */
    content?: string;

    /** 处置人id【】 */
    createUserId?: number;

    /** 处置人【】 */
    createUserName?: string;

    /** 处置文件【】 */
    docId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 报警id【记录报警日志：1.处置方式 2.基于报警派发工单记录 3.基于报警派发事件的记录】 */
    opAlertId?: number;

    /** 事件id【】 */
    opEmergencyId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 策略推荐id【】 */
    strategyBodyId?: number;
  }

  export class SaveOpInspectPlanDto {
    /** 工区id【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 审核人id【】 */
    auditUserId?: number;

    /** 审核人员【】 */
    auditUserName?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 创建人员 */
    createUserId?: number;

    /** cron表达式【】 */
    cron?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 结束日期【】 */
    endDate?: string;

    /** 巡视周期【】 */
    inspectCycle?: string;

    /** 巡视频次【】 */
    inspectTimes?: number;

    /** 巡视频次字典【】 */
    inspectTimesDic?: string;

    /** 巡检类型【】 */
    inspectType?: string;

    /** 巡视方式【】 */
    inspectWay?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或编码/只用作模糊查询 */
    nameOrCode?: string;

    /** 巡检路线列表【】 */
    opInspectStructureDeviceDtos?: Array<api.OpInspectStructureDeviceDto>;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 执行人id【】 */
    operatorId?: number;

    /** 计划使用时间【】 */
    planUseTime?: number;

    /** 计划消耗时间单位【】 */
    planUseTimeUnit?: string;

    /** 打开点数量【】 */
    pointCount?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 审核意见【】 */
    remark?: string;

    /** 开始日期【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 计划状态【】 */
    status?: string;
  }

  export class SaveOpMaintainPlanDto {
    /** 通用字段：编码 */
    code?: string;

    /** cron表达式【】 */
    cron?: string;

    /** 设备id列表【】 */
    deviceIds?: Array<number>;

    /** 文档id【】 */
    docInfoId?: number;

    /** 计划结束时间【】 */
    endDate?: string;

    /** 记录ID */
    id?: number;

    /** 养护计划等级【】 */
    maintainLevel?: string;

    /** 养护计划频次字典【】 */
    maintainTimesDic?: string;

    /** 养护类型【】 */
    maintainType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或编码/只用作模糊查询 */
    nameOrCode?: string;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 养护人id【】 */
    operatorId?: number;

    /** 计划使用时间【】 */
    planUseTime?: number;

    /** 计划使用时间单位【】 */
    planUseTimeUnit?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始时间【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护计划状态【】 */
    status?: string;

    /** 设备类型【】 */
    sysCategoryId?: number;
  }

  export class SaveTrafficSegmentStructureDto {
    /** 空间Id数组 */
    structureIdList?: Array<number>;

    /** 路段id */
    trafficSegmentId?: number;
  }

  export class Serializable {}

  export class SignInDto {
    /** 验证码 */
    captcha?: string;

    /** 密码 */
    password?: string;

    /** 用户名 */
    username?: string;
  }

  export class SingleChannelDataDto {
    /** 报警标志【报警标志】 */
    alert?: boolean;

    /** 控制通道关联的监测通道ID【控制通道关联的监测通道ID】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 信号量数据对照配置 */
    configList?: Array<api.MeasurePointConfig>;

    /** 监测数据 */
    data?: api.MonitorDataDto;

    /** 设备ID【设备ID】 */
    deviceId?: number;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 上限值【上限值】 */
    maxLimit?: number;

    /** 最大值【最大值】 */
    maxValue?: number;

    /** 测点ID【测点ID】 */
    measurePointId?: number;

    /** 下限值【下限值】 */
    minLimit?: number;

    /** 最小值【最小值】 */
    minValue?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 周期【周期】 */
    period?: string;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 基准值【基准值】 */
    standard?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 通道类型【通道类型：遥测、遥信、遥控】 */
    type?: string;

    /** 单位【单位】 */
    unit?: string;

    /** 是否故障报警【】 */
    useFault?: boolean;
  }

  export class SmartAdjustmentDto {
    /** 定时调节时间 */
    adjustTheTime?: Array<api.AdjustTheTime>;

    /** 生效周期结束时间/yyyy-MM-dd */
    endTime?: string;

    /** 生效周期起始时间/yyyy-MM-dd */
    startTime?: string;
  }

  export class SourceDto {
    /** 查询时的slave实体查询扩展条件 */
    extParam?: object;

    /** 关联类型 */
    linkType?: string;

    /** 备注 */
    remark?: string;

    /** 对象ID */
    sourceId: number;

    /** 对象的类型 */
    sourceType: string;
  }

  export class StatEmergencyOrderDto {
    /** 工单地址 */
    address?: string;

    /** 工单id */
    id?: number;

    /** 工单地图经纬度 */
    mapPosition?: string;

    /** 工单地图位置详情 */
    mapPositionInfo?: string;

    /** 工单名称 */
    name?: string;

    /** 作业状态 */
    opEmergencyStatus?: string;

    /** 作业状态名称【】 */
    opEmergencyStatusName?: string;

    /** 工单类型 */
    orderType?: string;

    /** 工单上报时间 */
    reportTime?: string;

    /** 工单要求处置时间(故障/病害单无此字段) */
    requireEndTime?: string;

    /** 工单来源id */
    sourceId?: number;

    /** 来源类型名称 */
    sourceName?: string;

    /** 工单来源单号 */
    sourceNum?: string;

    /** 工单来源类型 */
    sourceType?: string;
  }

  export class StatEmergencyOrderVo {
    /** 结束时间 */
    endTime?: string;

    /** 工单状态【】 */
    opOrderStatus?: Array<string>;

    /** 工单类型【】 */
    opOrderType?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 道路类型【】 */
    roadType?: string;

    /** 开始时间 */
    startTime?: string;
  }

  export class StationListVo {
    /** 基地名称 */
    name?: string;

    /** 项目id */
    projectId?: number;

    /** stationType */
    stationType?: string;
  }

  export class StationVo {
    /** 地址说明【】 */
    address?: string;

    /** 基地图片【】 */
    docId?: number;

    /** id */
    id?: number;

    /** 纬度【】 */
    latitude?: string;

    /** 经度【】 */
    longitude?: string;

    /** 基地名称【】 */
    name?: string;

    /** 组织id */
    orgId?: number;

    /** 联系人【】 */
    personName?: string;

    /** 联系方式【】 */
    personPhone?: string;

    /** 业主id */
    projectId?: number;

    /** 备注说明【】 */
    remark?: string;

    /** state */
    state?: number;

    /** 站点类型【】 */
    typeCode?: string;
  }

  export class StatisticsCountDto {
    /** 统计后数量/值 */
    count?: number;

    /** 查询设备类型ID */
    deviceTypeId?: number;

    /** 统计后类型 */
    deviceTypeName?: string;

    /** 统计后结果占比百分比 */
    percentage?: number;
  }

  export class StatisticsDeviceFaultDto {
    /** 验收备注【】 */
    acceptDetail?: string;

    /** 验收时间【】 */
    acceptTime?: string;

    /** 验收人id【】 */
    accepterId?: number;

    /** 附件 */
    accessoryId?: number;

    /** 地址 */
    address?: string;

    /** 处理后文件 */
    afterDocId?: number;

    /** 维修后照片【】 */
    afterRepairDocInfoId?: number;

    /** 所属工区id	【】 */
    areaId?: number;

    /** 所属工区	【】 */
    areaName?: string;

    /** 到场时效	【】 */
    arrivalPrescripte?: string;

    /** 处理前文件 */
    beforeDocId?: number;

    /** 销单备注 */
    cancelRemark?: string;

    /** 销单附件id */
    cancelReportId?: number;

    /** 销单人 */
    cancelUser?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 缺损范围【】 */
    defectRange?: number;

    /** 缺损范围计量单位【从字典表获取】 */
    defectRangeUnit?: string;

    /** 派单描述【描述】 */
    description?: string;

    /** 上报备注【】 */
    detail?: string;

    /** 设备类型编码列表 */
    deviceCategoryCodes?: Array<string>;

    /** 设施编号【】 */
    deviceCode?: string;

    /** 设备id【】 */
    deviceId?: number;

    /** 设施名称【】 */
    deviceName?: string;

    /** 终止原因【】 */
    discontinueReason?: string;

    /** 病害来源编号 */
    diseaseCode?: string;

    /** 故障发现时间【】 */
    diseaseDiscoverDate?: string;

    /** 病害照片/视频【】 */
    diseaseDocInfoId?: number;

    /** 来源病害id【】 */
    diseaseId?: number;

    /** 紧急程度【】 */
    diseaseLevel?: string;

    /** 紧急程度【】 */
    diseaseLevelId?: number;

    /** 维修结束时间【】 */
    diseaseRepairEndTime?: string;

    /** 维修措施【】 */
    diseaseRepairMeasure?: string;

    /** 维修单位【】 */
    diseaseRepairOrg?: string;

    /** 维修单位id */
    diseaseRepairOrgId?: string;

    /** 维修开始时间【】 */
    diseaseRepairStartTime?: string;

    /** 维修状态【】 */
    diseaseRepairStatus?: string;

    /** 维修方式【】 */
    diseaseRepairWay?: string;

    /** 处理方式数组 */
    diseaseRepairWays?: Array<string>;

    /** 派单人id	【】 */
    dispatchUserId?: number;

    /** 派单人【】 */
    dispatchUserName?: string;

    /** 处置结果 */
    disposeResult?: string;

    /** 问题附件 */
    docReportId?: number;

    /** 结束时间 */
    endTime?: string;

    /** 执行人	【】 */
    executor?: number;

    /** 处理人名称【】 */
    executorName?: string;

    /** 完成附件 */
    finishId?: number;

    /** 完成时间 */
    finishTime?: string;

    /** 来源类型 */
    fromType?: string;

    /** 处理时效	【】 */
    handlePrescripte?: string;

    /** 记录ID */
    id?: number;

    /** 维修中照片【】 */
    inRepairDocInfoId?: number;

    /** 是否下井【0否1是】 */
    isDownWell?: string;

    /** 关键词 */
    keyword?: string;

    /** 紧急程度【】 */
    level?: string;

    /** 地图定位(经纬度)【】 */
    mapPosition?: string;

    /** 地图定位详情【】 */
    mapPositionInfo?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 病害类型【】 */
    opDiseaseTypeId?: number;

    /** 等级评价id【】 */
    opDiseaseTypeLevelId?: number;

    /** 关联工单【】 */
    opOrderId?: number;

    /** 处理人【】 */
    operatorId?: number;

    /** 处理人名称【】 */
    operatorName?: string;

    /** 工单地点名称	【】 */
    positionName?: string;

    /** 到场时间 */
    presentTime?: string;

    /** 到场人员 */
    presentUser?: string;

    /** 问题来源【】 */
    problemType?: string;

    /** 流程定义id */
    processBodyId?: number;

    /** 流程id */
    processId?: string;

    /** 流程图模板id */
    processTemplateId?: number;

    /** 项目id */
    projectId?: number;

    /** 接单时间【】 */
    receiveTime?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 反映内容 */
    reflectingContent?: string;

    /** 维修工单编码【】 */
    repairOrderCode?: string;

    /** 上报人【】 */
    reportUser?: string;

    /** 工单上报人【】 */
    reporterId?: number;

    /** 道路安全图片【】 */
    roadSafeImage?: number;

    /** 安全作业监管拍照 */
    safeDocId?: number;

    /** 事前安全管理附件 */
    safeFileDocId?: number;

    /** 安全作业等级【】 */
    safeLevel?: string;

    /** 事前安全管理照片 */
    safePhotoDocId?: number;

    /** 来源单号【】 */
    sourceNum?: string;

    /** 开始时间 */
    startTime?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 工单状态	【】 */
    status?: string;

    /** 道路id */
    streetIds?: number;

    /** 项目空间分解id【路段名称】 */
    structureId?: number;

    /** 构件类型id【存构件小类id，构件大类id通过小类查出来】 */
    sysCategoryId?: number;

    /** 问题来源【】 */
    sysUserId?: number;

    /** 类型【】 */
    type?: string;
  }

  export class StatisticsDiseaseOrderDeviceDto {
    /** 故障数量 */
    fault?: number;

    /** 正常数量 */
    normal?: number;
  }

  export class StatisticsOrderStatusDto {
    /** 总数 */
    allCount?: number;

    /** 已超时数量 */
    delayedCount?: number;

    /** 已结束数量 */
    finishedCount?: number;

    /** 执行中数量 */
    processingCount?: number;

    /** 未开始数量 */
    unprocessedCount?: number;
  }

  export class StatisticsOrderTimeRateDto {
    /** 日期点 */
    date?: string;

    /** 及时率 */
    percent?: number;
  }

  export class StatisticsOrderTypeDto {
    /** 数量 */
    count?: number;

    /** 工单类型 */
    orderType?: string;

    /** 工单类型名称 */
    orderTypeName?: string;
  }

  export class StatisticsPlanStatusDto {
    /** 执行中数量 */
    executeNumber?: number;

    /** 已结束数量 */
    finishedNumber?: number;

    /** 未开始数量 */
    notStartedNumber?: number;

    /** 已暂停数量 */
    pausedNumber?: number;
  }

  export class StatisticsRepairStatusDto {
    /** 数量 */
    count?: number;

    /** 维修状态【】 */
    diseaseRepairStatus?: string;

    /** 维修状态名称 */
    diseaseRepairStatusName?: string;
  }

  export class StatisticsUserOrderCountDto {
    /** 工单数量 */
    count?: number;

    /** 用户ID */
    userId?: number;

    /** 用户名称 */
    userName?: string;
  }

  export class StatsQueryDto {
    /** 楼栋 */
    building?: string;

    /** 统计时间 */
    date?: string;

    /** 设备id */
    deviceId?: number;

    /** 设备类型id */
    deviceParentTypeId?: number;

    /** 结束时间 */
    endDate?: string;

    /** 楼层 */
    floor?: number;

    /** 测点code */
    measurePointCode?: string;

    /** 统计时间周期，配合统计方法【10M、1H等】 */
    period?: string;

    /** 起始时间 */
    startDate?: string;
  }

  export class StecSecurityApp {
    /** appKey */
    appKey?: string;

    /** securityKey */
    securityKey?: string;
  }

  export class StrategyUsageCountByTypeResDto {
    /** 项目id */
    projectId?: number;

    /** 控制来源类型 */
    sourceType?: string;
  }

  export class Structure {
    /** 面积【单位：平方米】 */
    area?: number;

    /** 所属区域【】 */
    areas?: string;

    /** 空间属性【针对特定空间类型】 */
    attribute?: string;

    /** 建设单位【建设单位】 */
    buildCompany?: string;

    /** 城市管理分类【】 */
    cityManageCategory?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 竣工日期【竣工日期】 */
    completeDate?: string;

    /** 组件编码【组件编码】 */
    componentCode?: string;

    /** 坐标【坐标】 */
    coordinate?: string;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 跨越类型【】 */
    crossType?: string;

    /** 方向【方向】 */
    direction?: string;

    /** 文档ID【文档ID】 */
    docId?: number;

    /** 文档IDs【文档IDs】 */
    docIds?: string;

    /** 终点【】 */
    endLocation?: string;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 结束里程值【】 */
    endMileageValue?: number;

    /** 结束【结束】 */
    endPos?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【附加字段,项目自己维护】 */
    ex4?: string;

    /** 附加字段5【附加字段,项目自己维护】 */
    ex5?: string;

    /** 附加字段6【附加字段,项目自己维护】 */
    ex6?: string;

    /** 附加字段7【附加字段,项目自己维护】 */
    ex7?: string;

    /** 附加字段8【附加字段,项目自己维护】 */
    ex8?: string;

    /** 是否设施【是否设施：用于资产管理】 */
    facility?: boolean;

    /** 高度【单位：m】 */
    height?: number;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 长度【单位：m】 */
    length?: number;

    /** 水平【水平】 */
    level?: number;

    /** 位置【位置】 */
    location?: string;

    /** 经度【经度】 */
    longitude?: number;

    /** 养护等级分类【】 */
    maintainLevel?: string;

    /** 维护单位id【】 */
    maintainOrgId?: number;

    /** 养护类型【】 */
    maintainType?: string;

    /** 管理单位id【】 */
    manageOrgIds?: string;

    /** 管辖范围【】 */
    manageRange?: string;

    /** 材质【】 */
    material?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型视图脚本【模型视图脚本】 */
    modelViewScript?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 运营单位【运营单位】 */
    operationCompany?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 方位【方向】 */
    position?: string;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 项目路段ID【项目路段ID】 */
    projectRoadId?: number;

    /** 项目路段名称【项目路段名称】 */
    projectRoadName?: string;

    /** 产权单位id【】 */
    propertyRightUnitId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 监管单位id【】 */
    regulatoryUnitId?: number;

    /** 备注【】 */
    remark?: string;

    /** 租赁状态【】 */
    rentType?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 房型【】 */
    roomType?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 起点【】 */
    startLocation?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 开始里程值【】 */
    startMileageValue?: number;

    /** 开始【开始】 */
    startPos?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施状态【】 */
    status?: string;

    /** 状态【】 */
    structureCondition?: string;

    /** 结构类型【结构类型】 */
    structureType?: string;

    /** 空间用途【】 */
    structureUsage?: string;

    /** 技术规范分类【】 */
    techCategory?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 类型【类型】 */
    type?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 视口【空间结构默认视口】 */
    viewpoint?: string;

    /** 宽度【单位：m】 */
    width?: number;
  }

  export class StructureAlertReqDto {
    /** 项目id【】 */
    projectId?: number;

    /** 类型id【】 */
    sysCategoryId?: number;
  }

  export class StructureAlertResDto {
    /** 报警数量 */
    alertCount?: number;

    /** 事件数量 */
    emergencyCount?: number;

    /** 空间Id列表 */
    structureIdList?: Array<number>;

    /** 类型id【】 */
    sysCategoryId?: number;

    /** 资产分类treeId【】 */
    treeId?: string;
  }

  export class StructureDevicesDto {
    /** list */
    list?: Array<api.DeviceTypeDevicesDto>;

    /** structure */
    structure?: api.Structure;
  }

  export class StructureHeatmapResDto {
    /** 面积【单位：平方米】 */
    area?: number;

    /** 所属区域【】 */
    areas?: string;

    /** 空间属性【针对特定空间类型】 */
    attribute?: string;

    /** 建设单位【建设单位】 */
    buildCompany?: string;

    /** 城市管理分类【】 */
    cityManageCategory?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 竣工日期【竣工日期】 */
    completeDate?: string;

    /** 组件编码【组件编码】 */
    componentCode?: string;

    /** 坐标【坐标】 */
    coordinate?: string;

    /** 统计累计小时 */
    countHour?: number;

    /** 统计发生数量 */
    countNum?: number;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 跨越类型【】 */
    crossType?: string;

    /** 方向【方向】 */
    direction?: string;

    /** 文档ID【文档ID】 */
    docId?: number;

    /** 文档IDs【文档IDs】 */
    docIds?: string;

    /** 终点【】 */
    endLocation?: string;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 结束里程值【】 */
    endMileageValue?: number;

    /** 结束【结束】 */
    endPos?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【附加字段,项目自己维护】 */
    ex4?: string;

    /** 附加字段5【附加字段,项目自己维护】 */
    ex5?: string;

    /** 附加字段6【附加字段,项目自己维护】 */
    ex6?: string;

    /** 附加字段7【附加字段,项目自己维护】 */
    ex7?: string;

    /** 附加字段8【附加字段,项目自己维护】 */
    ex8?: string;

    /** 是否设施【是否设施：用于资产管理】 */
    facility?: boolean;

    /** 高度【单位：m】 */
    height?: number;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 长度【单位：m】 */
    length?: number;

    /** 水平【水平】 */
    level?: number;

    /** 位置【位置】 */
    location?: string;

    /** 经度【经度】 */
    longitude?: number;

    /** 养护等级分类【】 */
    maintainLevel?: string;

    /** 维护单位id【】 */
    maintainOrgId?: number;

    /** 养护类型【】 */
    maintainType?: string;

    /** 管理单位id【】 */
    manageOrgIds?: string;

    /** 管辖范围【】 */
    manageRange?: string;

    /** 材质【】 */
    material?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型视图脚本【模型视图脚本】 */
    modelViewScript?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 运营单位【运营单位】 */
    operationCompany?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 方位【方向】 */
    position?: string;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 项目路段ID【项目路段ID】 */
    projectRoadId?: number;

    /** 项目路段名称【项目路段名称】 */
    projectRoadName?: string;

    /** 产权单位id【】 */
    propertyRightUnitId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 监管单位id【】 */
    regulatoryUnitId?: number;

    /** 备注【】 */
    remark?: string;

    /** 租赁状态【】 */
    rentType?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 房型【】 */
    roomType?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 空间单元统计数据 */
    spatialUnitHeatmap?: Array<api.StructureHeatmapResDto>;

    /** 起点【】 */
    startLocation?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 开始里程值【】 */
    startMileageValue?: number;

    /** 开始【开始】 */
    startPos?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施状态【】 */
    status?: string;

    /** 状态【】 */
    structureCondition?: string;

    /** 结构类型【结构类型】 */
    structureType?: string;

    /** 空间用途【】 */
    structureUsage?: string;

    /** 技术规范分类【】 */
    techCategory?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 类型【类型】 */
    type?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 视口【空间结构默认视口】 */
    viewpoint?: string;

    /** 宽度【单位：m】 */
    width?: number;
  }

  export class StructureIdAndCodeDto {
    /** 结构编码 */
    code?: string;

    /** 结构ID */
    structureId?: number;
  }

  export class StructureIdDto {
    /** structureId */
    structureId?: number;
  }

  export class StructureNameCount {
    /** 结构数量 */
    count?: number;

    /** 结构名称 */
    name?: string;

    /** 空间用途 */
    structureUsage?: string;
  }

  export class StructureReqDto {
    /** 项目ID */
    projectId?: number;

    /** 空间ids */
    structureIds?: Array<number>;

    /** 空间类型 */
    structureType?: string;

    /** 空间类型List */
    structureTypeList?: Array<string>;
  }

  export class SubsetsBasedOnCodeVo {
    /** 子编码 */
    code?: string;

    /** 父编码 */
    parentCode?: string;
  }

  export class SuitLicenseDto {
    /** 主板序列号 */
    baseboardSn?: string;

    /** cpu序列号 */
    cpuSn?: string;

    /** 存储硬盘序列号 */
    hardDiskSn?: string;

    /** 授权有效期 */
    limitDate?: string;

    /** 项目数限制 */
    limitProject?: number;

    /** 用户数限制 */
    limitUser?: number;

    /** mac地址 */
    mac?: string;

    /** 产品编码,from:V2 */
    product?: string;

    /** 版本 */
    version?: string;
  }

  export class SyncProjectUserDataDto {
    /** 项目组织列表，注意挂接在项目树节点下 */
    projectOrgs?: Array<api.ProjectOrg>;

    /** 项目参与人员，挂在项目组织下 */
    projectUsers?: Array<api.ProjectUser>;

    /** 项目列表，注意是树结构 */
    projects?: Array<api.Project>;
  }

  export class SysApp {
    /** 生效日期【生效日期】 */
    activeDate?: string;

    /** 应用服务IP【应用服务IP，用于限定应用来源IP】 */
    appIp?: string;

    /** 应用码【唯一标识应用的标识码】 */
    appKey?: string;

    /** 应用URL【为后续应用的校验做准备】 */
    appUrl?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 安全码【与appKey配对使用，解决应用身份识别及验证目的】 */
    securityKey?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 激活状态【】 */
    status?: boolean;
  }

  export class SysArea {
    /** 通用字段：编码 */
    code?: string;

    /** 纬度 */
    latitude?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 级别 */
    level?: number;

    /** 经度 */
    longitude?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 类型 */
    type?: string;

    /** 邮政编码 */
    zipCode?: string;

    /** 缩放级别 */
    zoomLevel?: number;
  }

  export class SysCategory {
    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    description?: string;

    /** 记录ID */
    id?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 类型【】 */
    type?: string;
  }

  export class SysCategoryReqDto {
    /** 是否返回预设结构图配置JSON:true 返回,false 不返回 */
    hasReturnConfigScript?: boolean;

    /** 主键ID */
    id?: number;

    /** 父级ID */
    parentId?: number;
  }

  export class SysCategoryResDto {
    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    description?: string;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 预设结构图List */
    presetStructureList?: Array<api.PresetStructureResDto>;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 类型【】 */
    type?: string;
  }

  export class SysDic {
    /** 所属标准【】 */
    belongStandard?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 描述【】 */
    description?: string;

    /** 分组编码【】 */
    groupCode?: string;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 来源【】 */
    source?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属分类id【】 */
    sysCategoryId?: number;

    /** 所属分类名称【】 */
    sysCategoryName?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;
  }

  export class SysDynamicAuth {
    /** 通用字段：编码 */
    code?: string;

    /** 所属controller */
    controller?: string;

    /** 所属controller名称描述 */
    controllerName?: string;

    /** 是否登录就可以访问 */
    loginAuth?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 路径 */
    path?: string;

    /** privileges */
    privileges?: Array<api.SysPrivilege>;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class SysEnvDto {
    /** baseboardSn */
    baseboardSn?: string;

    /** cpuId */
    cpuId?: string;

    /** hardDiskSnList */
    hardDiskSnList?: Array<string>;

    /** macList */
    macList?: Array<string>;
  }

  export class SysIcon {
    /** 通用字段：编码 */
    code?: string;

    /** 图标编码【】 */
    iconfontCode?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 上传编码【】 */
    uploadedCode?: string;
  }

  export class SysMessageSendDto {
    /** 通用字段：编码 */
    code?: string;

    /** 附件 */
    docId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 公告 */
    notice?: boolean;

    /** 消息参数 */
    param?: string;

    /** 项目ID */
    projectId?: number;

    /** receiveUserIds */
    receiveUserIds?: Array<number>;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 发送用户ID */
    sendUserId?: number;

    /** 发送用户 */
    sendUserName?: string;

    /** 是否已阅 */
    sight?: boolean;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** system */
    system?: boolean;

    /** 标签 */
    tag?: string;

    /** 消息体 */
    text?: string;

    /** 消息时间 */
    time?: string;

    /** 标题 */
    title?: string;
  }

  export class SysMessageText {
    /** 通用字段：编码 */
    code?: string;

    /** 附件 */
    docId?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 公告 */
    notice?: boolean;

    /** 消息参数 */
    param?: string;

    /** 项目ID */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 发送用户ID */
    sendUserId?: number;

    /** 发送用户 */
    sendUserName?: string;

    /** 是否已阅 */
    sight?: boolean;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 标签 */
    tag?: string;

    /** 消息体 */
    text?: string;

    /** 消息时间 */
    time?: string;

    /** 标题 */
    title?: string;
  }

  export class SysNotice {
    /** 通用字段：编码 */
    code?: string;

    /** 内容 */
    content?: string;

    /** 创建用户 */
    createUser?: string;

    /** 创建用户ID */
    createUserId?: number;

    /** 发布日期 */
    deployDate?: string;

    /** 停留时长 */
    duration?: number;

    /** 结束时间 */
    endDate?: string;

    /** 记录ID */
    id?: number;

    /** 失效状态 */
    invalid?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始时间 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型 */
    type?: string;
  }

  export class SysOrg {
    /** 全地址 */
    address?: string;

    /** 城市ID */
    cityId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 法人 */
    corporation?: string;

    /** 区县ID */
    countyId?: number;

    /** 详细地址 */
    detailAddress?: string;

    /** 组ID */
    groupId?: string;

    /** 是否为菜单 */
    isMenu?: string;

    /** 纬度 */
    latitude?: number;

    /** 分管领导 */
    leaderId?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** location */
    location?: api.Location;

    /** 经度 */
    longitude?: number;

    /** 部门主管 */
    managerId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 单位代码 */
    orgCode?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 省份ID */
    provinceId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 签章 */
    signature?: string;

    /** 源ID */
    sourceId?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 街道乡镇ID */
    streetId?: number;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 组织类别 */
    type?: string;

    /** 修改时间 */
    updateDate?: string;
  }

  export class SysOrgDuty {
    /** 通用字段：编码 */
    code?: string;

    /** 职务 */
    duty?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 组织ID */
    sysOrgId?: number;

    /** 组织名称 */
    sysOrgName?: string;

    /** 用户ID */
    sysUserId?: number;

    /** 用户名称 */
    sysUserName?: string;
  }

  export class SysPrivilege {
    /** 通用字段：编码 */
    code?: string;

    /** 权限定义 */
    definition?: string;

    /** 描述 */
    description?: string;

    /** 是否显示 */
    display?: boolean;

    /** 菜单图标 */
    icon?: string;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 页面缓存 */
    pageCache?: boolean;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 路由 */
    route?: string;

    /** 路由参数 */
    routeParam?: string;

    /** 权限范围 */
    scope?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 是否生效 */
    status?: boolean;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 类型 */
    type?: string;

    /** 资源地址 */
    url?: string;
  }

  export class SysProperty {
    /** 通用字段：编码 */
    code?: string;

    /** 描述 */
    description?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 参数值 */
    value?: string;
  }

  export class SysRole {
    /** 通用字段：编码 */
    code?: string;

    /** 描述 */
    description?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 组织ID */
    orgId?: number;

    /** 组织名称 */
    orgName?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 角色类型 */
    roleType?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 类型 */
    type?: number;
  }

  export class SysRolePrivilegeDto {
    /** 权限id数组 */
    privilegeIds?: Array<number>;

    /** 系统角色id */
    roleId?: number;
  }

  export class SysTask {
    /** 任务状态 */
    active?: boolean;

    /** 任务实例 */
    bean?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 调度策略 */
    cron?: string;

    /** 记录ID */
    id?: number;

    /** 实例方法 */
    method?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 任务参数 */
    params?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class SysUser {
    /** 工区id【】 */
    areaId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 创建时间【创建时间】 */
    createDate?: string;

    /** 岗位【岗位】 */
    duty?: string;

    /** 邮箱【邮箱】 */
    email?: string;

    /** 启用状态【启用状态】 */
    enabled?: boolean;

    /** 常用设备编号【用户常用登录设备唯一编号，用于消息推送】 */
    equipmentCode?: string;

    /** 身份证【身份证】 */
    idCard?: string;

    /** 最近登录时间【】 */
    lastLoginDate?: string;

    /** 手机号【手机号】 */
    mobile?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 昵称【昵称】 */
    nickname?: string;

    /** 组织ID【组织ID】 */
    orgId?: number;

    /** 组织名称【组织名称，冗余显示】 */
    orgName?: string;

    /** 密码【密码】 */
    password?: string;

    /** 密码更新时间【用于记录密码修改时间，作密码更新提醒通知用】 */
    passwordUpdateDate?: string;

    /** 头像【头像存储名】 */
    photo?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 性别【性别：字典表sex】 */
    sex?: string;

    /** 签名【签名,存储每个用户的签名】 */
    signature?: string;

    /** 排序号【排序号】 */
    sortNo?: number;

    /** 源ID【同步使用，深圳项目使用】 */
    sourceId?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 职称【职称】 */
    title?: string;

    /** 职称级别【职称级别】 */
    titleLevel?: string;

    /** 类型【类型】 */
    type?: string;

    /** 修改时间【修改时间】 */
    updateDate?: string;

    /** 用户名【用户名】 */
    username?: string;

    /** 实名认证时间【实名认证时间】 */
    validDate?: string;
  }

  export class SysUserDto {
    /** 工区id【】 */
    areaId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 创建时间【创建时间】 */
    createDate?: string;

    /** 岗位【岗位】 */
    duty?: string;

    /** 邮箱【邮箱】 */
    email?: string;

    /** 启用状态【启用状态】 */
    enabled?: boolean;

    /** 常用设备编号【用户常用登录设备唯一编号，用于消息推送】 */
    equipmentCode?: string;

    /** 身份证【身份证】 */
    idCard?: string;

    /** 最近登录时间【】 */
    lastLoginDate?: string;

    /** 手机号【手机号】 */
    mobile?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 昵称【昵称】 */
    nickname?: string;

    /** 组织ID【组织ID】 */
    orgId?: number;

    /** 组织名称【组织名称，冗余显示】 */
    orgName?: string;

    /** 密码【密码】 */
    password?: string;

    /** 密码更新时间【用于记录密码修改时间，作密码更新提醒通知用】 */
    passwordUpdateDate?: string;

    /** 头像【头像存储名】 */
    photo?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 性别【性别：字典表sex】 */
    sex?: string;

    /** 签名【签名,存储每个用户的签名】 */
    signature?: string;

    /** 排序号【排序号】 */
    sortNo?: number;

    /** 源ID【同步使用，深圳项目使用】 */
    sourceId?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 组织信息 */
    sysOrg?: api.SysOrg;

    /** 职称【职称】 */
    title?: string;

    /** 职称级别【职称级别】 */
    titleLevel?: string;

    /** 类型【类型】 */
    type?: string;

    /** 修改时间【修改时间】 */
    updateDate?: string;

    /** 用户组信息 */
    userGroup?: api.SysUserGroup;

    /** 用户名【用户名】 */
    username?: string;

    /** 实名认证时间【实名认证时间】 */
    validDate?: string;
  }

  export class SysUserGroup {
    /** 通用字段：编码 */
    code?: string;

    /** 创建用户ID */
    createUserId?: number;

    /** 描述 */
    description?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 更新用户ID */
    updateUserId?: number;
  }

  export class SysUserGroupDto {
    /** 通用字段：编码 */
    code?: string;

    /** 创建用户ID */
    createUserId?: number;

    /** 创建人 */
    createUserName?: string;

    /** 描述 */
    description?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 更新用户ID */
    updateUserId?: number;

    /** 更新人 */
    updateUserName?: string;

    /** 用户列表 */
    userList?: Array<api.SysUserDto>;
  }

  export class SysUserGroupReqDto {
    /** 通用字段：编码 */
    code?: string;

    /** 创建用户ID */
    createUserId?: number;

    /** 描述 */
    description?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 项目id */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 更新用户ID */
    updateUserId?: number;

    /** 用户列表ID */
    userIds?: Array<number>;
  }

  export class SysUserRelation {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 源用户id */
    sourceUserId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 目标用户id */
    targetUserId?: number;

    /** 验证hash */
    validateCode?: string;
  }

  export class SysUserRelationDto {
    /** 通用字段：编码 */
    code?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** sourceUser */
    sourceUser?: api.SysUser;

    /** 源用户id */
    sourceUserId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** targetUser */
    targetUser?: api.SysUser;

    /** 目标用户id */
    targetUserId?: number;

    /** 验证hash */
    validateCode?: string;
  }

  export class TJJJSJ {
    /** 项目id */
    projectId?: number;

    /** 设备所属空间编码 */
    structureCode?: string;

    /** today */
    timeType?: string;
  }

  export class TJPFGJSB {
    /** 报警类型数量 */
    count?: number;

    /** 设备类型名称 */
    deviceTypeName?: string;
  }

  export class TableExt {
    /** 关联实体编码【字段类型为实体关联[String:Asset]时的实体定义编码】 */
    assetCode?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 数据类型【数据类型】 */
    dataType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目ID【扩展字段作用的项目范围】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 实体表【系统中的现有表名，数据库中的表名】 */
    tableName?: string;
  }

  export class TableExtRemoveDto {
    /** 主键ID */
    id: number;

    /** projectId */
    projectId?: number;

    /** 是否级联删除记录扩展数据，否则降级为实例级属性扩展 */
    removeRecord?: boolean;
  }

  export class TableRecordExt {
    /** 通用字段：编码 */
    code?: string;

    /** 数据类型【数据类型】 */
    dataType?: string;

    /** 数据值【数据值】 */
    dataValue?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 项目ID【项目ID】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 记录ID【记录ID】 */
    recordId?: number;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 关联表【关联表】 */
    tableName?: string;
  }

  export class TableRecordExtRemoveDto {
    /** 编码 */
    code: string;

    /** 记录ID */
    id: number;
  }

  export class TeamManagementListVo {
    /** 所属单位 */
    affiliatedUnit?: string;

    /** 应急队伍配置id */
    emergencyTeamAllocationId?: number;

    /** 员工类别 */
    employeeType?: string;

    /** 员工类别 */
    employeeTypeCode?: string;

    /** 姓名 */
    name?: string;

    /** 人员类型 */
    personType?: string;

    /** 抢险角色 */
    rescueRole?: string;

    /** 特殊工种code */
    specialTypeOfWorkCdoe?: string;
  }

  export class TimeDataMultiQueryDto {
    /** 通道ID列表 */
    ids?: Array<number>;

    /** 时间点，为空时一般为最新【最新值】或最早【第一条值】 */
    time?: string;
  }

  export class TimeDataQueryDto {
    /** 主键ID */
    id: number;

    /** 时间点，为空时一般为最新【最新值】或最早【第一条值】 */
    time?: string;

    /** 通道类型：status */
    type?: string;
  }

  export class TrafficAlignment {
    /** 平曲线半径【平曲线半径】 */
    alignmentRadius?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 圆曲线结束里程【圆曲线结束里程】 */
    curveEndMileageId?: number;

    /** 圆曲线起始里程【圆曲线起始里程】 */
    curveStartMileageId?: number;

    /** 转角【转角】 */
    deflectionAngle?: number;

    /** 方向【方向】 */
    direction?: number;

    /** 终止里程ID【终止里程ID】 */
    endMileageId?: number;

    /** 直曲类型【直曲类型：curve、straight】 */
    fvhType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 缓和曲线长度【缓和曲线长度】 */
    spiralLength?: number;

    /** 起始里程ID【起始里程ID】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 线路ID【线路ID】 */
    structureId?: number;

    /** 超高值【超高值】 */
    superElevation?: number;
  }

  export class TrafficAwsDeviceResDto {
    /** 设备下channel的code */
    codeList?: Array<string>;

    /** 设备Id */
    deviceId?: number;

    /** 设备名 */
    deviceName?: string;

    /** psn */
    psn?: number;

    /** strPsn */
    strPsn?: string;
  }

  export class TrafficConditionReqDto {
    /** 交通态势路况具体指标类型类型 */
    indexType?: string;

    /** 获取时间点前最新交通态势指标,如果不传默认最新交通态势指标 */
    lastDate?: string;

    /** 项目id */
    projectId?: number;

    /** 空间分解id */
    structureId?: number;

    /** 空间ID */
    structureIds?: Array<number>;

    /** 交通态势路况宽泛指标类型 riskPredict:风险预测 risk:风险 congestionPredict:拥堵预测 congestion:拥堵 */
    trafficIndexType?: string;
  }

  export class TrafficCountWeatherReqDto {
    /** 查询开始时间，必填项 */
    beginTime?: string;

    /** 测点列表 */
    codeList?: Array<string>;

    /** 查询结束时间，必填项 */
    endTime?: string;

    /** 统计周期, 1H: 1小时，2H: 2小时，3H: 3小时，4H: 4小时，1D: 1天，2D: 2天，3D: 3天，4D: 4天，1W: 1周，2W: 2周，3W: 3周，4W: 4周 */
    period?: string;

    /** 项目ID */
    projectId?: number;

    /** psn列表 */
    psnList?: Array<string>;

    /** 统计方法, MEAN: 平均，MAX: 最大值，MIN: 最小值，LAST: 最后值，FIRST: 第一个值 */
    statisticMethod?: string;
  }

  export class TrafficCrossSection {
    /** 通用字段：编码 */
    code?: string;

    /** 横断面形式【横断面形式】 */
    crossSectionType?: string;

    /** 横坡【横向坡度】 */
    crossSlope?: number;

    /** 结束里程ID【结束里程ID】 */
    endMileageId?: number;

    /** 记录ID */
    id?: number;

    /** 左侧隔离方式【左侧隔离方式】 */
    leftDivideType?: string;

    /** 左侧隔离宽度【左侧隔离宽度】 */
    leftDivideWidth?: number;

    /** 左侧路缘宽度【左侧路缘宽度】 */
    leftKerbWidth?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 右侧隔离方式【右侧隔离方式】 */
    rightDivideType?: string;

    /** 右侧隔离宽度【右侧隔离宽度】 */
    rightDivideWidth?: string;

    /** 右侧路缘宽度【右侧路缘宽度】 */
    rightKerbWidth?: number;

    /** 路幅形式【路幅形式】 */
    roadwayType?: string;

    /** 起始里程ID【起始里程ID】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 路线ID【路线ID】 */
    structureId?: number;
  }

  export class TrafficDeviceResDto {
    /** 事故距离 */
    accidentDistance?: number;

    /** 基地ID【基地ID】 */
    baseId?: number;

    /** 基地名称【基地名称】 */
    baseName?: string;

    /** 品牌【】 */
    brand?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 完成日期【】 */
    completeDate?: string;

    /** 组成编码【组成编码】 */
    componentCode?: string;

    /** 是否是施工期数据【是否是施工期数据】 */
    construction?: boolean;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 设备分类id【关联sys_category根节点code:device_category】 */
    deviceCategoryId?: number;

    /** 设备分类名称【】 */
    deviceCategoryName?: string;

    /** 设备分类类型【设备、设施】 */
    deviceCategoryType?: string;

    /** 设备类型父节点名称【设备类型父节点名称】 */
    deviceParentType?: string;

    /** 设备类型父节点编码【设备类型父节点编码】 */
    deviceParentTypeCode?: string;

    /** 设备类型父节点ID【设备类型父节点ID】 */
    deviceParentTypeId?: number;

    /** 设备状态【设备状态】 */
    deviceState?: string;

    /** 机电系统id【】 */
    deviceSystemId?: number;

    /** 设备类型名称【设备类型名称】 */
    deviceType?: string;

    /** 设备类型code【设备类型code】 */
    deviceTypeCode?: string;

    /** 设备类型ID【设备类型ID】 */
    deviceTypeId?: number;

    /** 设备类型名称【】 */
    deviceTypeName?: string;

    /** 方位（仅指南线或北线）【】 */
    direction?: string;

    /** 文件ID【文件ID】 */
    docId?: number;

    /** 终点纬度【纬度】 */
    endLatitude?: number;

    /** 终点经度【经度】 */
    endLongitude?: number;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【】 */
    ex4?: string;

    /** 附加字段5【】 */
    ex5?: string;

    /** 附加字段6【】 */
    ex6?: string;

    /** 附加字段7【】 */
    ex7?: string;

    /** 附加字段8【】 */
    ex8?: string;

    /** 质保期【】 */
    expirationDate?: string;

    /** 在保状态【】 */
    expirationStatus?: string;

    /** 网关编码【网关编码】 */
    gatewayCode?: string;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 安装公司【安装公司】 */
    installCompany?: string;

    /** 安装日期【安装日期】 */
    installDate?: string;

    /** 安装位置【安装位置】 */
    installPosition?: string;

    /** 默认指标展示（关键指标）【】 */
    keyIndex?: boolean;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
    lifeHours?: number;

    /** 使用年限【】 */
    lifespan?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 运维商名称【运维商名称】 */
    maintenance?: string;

    /** 运维商ID【运维商ID】 */
    maintenanceId?: number;

    /** 厂商名称【厂商名称】 */
    manufacturer?: string;

    /** 厂商ID【厂商ID】 */
    manufacturerId?: number;

    /** 里程【里程】 */
    mileage?: string;

    /** 里程值（纯数字）【】 */
    mileageValue?: number;

    /** 模型文件编码【模型文件编码】 */
    modelFileCode?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型尺寸【模型尺寸】 */
    modelSize?: string;

    /** 监控【监控】 */
    monitor?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 号码【号码】 */
    num?: number;

    /** 所属单位id【】 */
    orgIds?: string;

    /** 产品型号名称【产品型号名称】 */
    product?: string;

    /** 产品型号ID【产品型号ID】 */
    productId?: number;

    /** 项目名称【项目名称】 */
    project?: string;

    /** 相关项目ID【相关项目ID】 */
    projectId?: number;

    /** 协议编码【协议编码】 */
    protocolCode?: string;

    /** 协议序列号【协议序列号】 */
    psn?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注【备注】 */
    remark?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 运行状态【】 */
    runningStatus?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 排序字段【】 */
    sortNumber?: number;

    /** 设备来源【】 */
    source?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 项目结构ID【项目结构ID】 */
    structureId?: number;

    /** 路段空间名称 */
    structureName?: string;

    /** 单位【单位】 */
    unit?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 使用日期【使用日期】 */
    useDate?: string;

    /** 设备使用率【设备使用率（0~1）】 */
    useRate?: number;

    /** 使用状态【使用状态】 */
    useState?: string;

    /** 使用类型【使用类型】 */
    useType?: string;

    /** 视口【设备默认视口配置】 */
    viewpoint?: string;

    /** 工点ID【工点ID】 */
    workPointId?: number;
  }

  export class TrafficFindMileageReqDto {
    /** 里称号【】 */
    mileage?: string;

    /** 项目ID */
    projectId?: number;

    /** 空间id */
    structureId?: number;
  }

  export class TrafficIndex {
    /** 指标级别名称【】 */
    level?: string;

    /** 指标级别（数字）【】 */
    levelNo?: number;
  }

  export class TrafficIndexPath {
    /** path */
    path?: Array<api.TrafficMileage>;

    /** trafficIndex */
    trafficIndex?: T0;
  }

  export class TrafficLink {
    /** 通用字段：编码 */
    code?: string;

    /** 从车道ID【从车道ID】 */
    fromId?: number;

    /** 通行类型【车道通行类型】 */
    linkType?: string;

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

    /** 到车道ID【到车道ID】 */
    toId?: number;
  }

  export class TrafficLocate {
    /** 通用字段：编码 */
    code?: string;

    /** 设施设备ID【设施设备ID】 */
    deviceId?: number;

    /** 定位类型【定位类型】 */
    locateType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施空间ID【设施空间ID】 */
    structureId?: number;

    /** 里程ID【里程ID】 */
    trafficMileageId?: number;
  }

  export class TrafficMileage {
    /** 通用字段：编码 */
    code?: string;

    /** 高程【高程】 */
    height?: number;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 经度【经度】 */
    longitude?: number;

    /** 里程号【里程号】 */
    mileage?: string;

    /** 里程节点类型【里程节点类型】 */
    mileageType?: string;

    /** 里程值【里程值】 */
    mileageValue?: number;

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

    /** 交通空间ID【路段、行车方向、车道ID】 */
    structureId?: number;

    /** 路段里程号ID【路段里程号ID】 */
    trafficMileageId?: number;
  }

  export class TrafficMileagePath {
    /** path */
    path?: Array<api.TrafficMileage>;
  }

  export class TrafficNearDeviceReqDto {
    /** 空间属性 */
    attribute?: string;

    /** 是否检查设备状态:true:是,false:否 */
    chkDevStatus?: boolean;

    /** 查询范围距离【单位米】  */
    coverageDistance?: number;

    /** 设备名称 */
    deviceName?: string;

    /** 设备状态【】 */
    deviceStates?: Array<string>;

    /** 设备分类Codes【】 */
    deviceTypeCodes?: Array<string>;

    /** 方向 */
    direction?: string;

    /** 结束里称号id【】 */
    endMileageId?: number;

    /** 结束方向路段id【】 */
    endStructureId?: number;

    /** 项目ID */
    projectId?: number;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 开始方向路段id【】 */
    startStructureId?: number;

    /** 空间ids */
    structureIds?: Array<number>;

    /** 空间类型 */
    structureType?: string;
  }

  export class TrafficProfile {
    /** 通用字段：编码 */
    code?: string;

    /** 终点高程【】 */
    endElevation?: number;

    /** 结束流程ID【结束流程ID】 */
    endMileageId?: number;

    /** 直曲类型【直曲类型：curve、straight】 */
    fvhType?: string;

    /** 纵坡【】 */
    grade?: number;

    /** 坡度差【】 */
    gradeDifference?: number;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 纵曲线半径【纵曲线半径】 */
    profileRadius?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 起点高程【起点高程】 */
    startElevation?: number;

    /** 起始里程ID【起始里程ID】 */
    startMileageId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 线路ID【线路ID】 */
    structureId?: number;

    /** 竖曲线顶点高程【竖曲线顶点高程】 */
    summitElevation?: number;

    /** 竖曲线顶点里程ID【竖曲线顶点里程ID】 */
    summitMileageId?: number;
  }

  export class TrafficPsnListReqDto {
    /** 项目ID */
    projectId?: number;

    /** 空间类型 */
    queryStructureType?: string;

    /** 空间ids */
    structureIds?: Array<number>;
  }

  export class TrafficPsnListResDto {
    /** 设备名词 */
    name?: string;

    /** psn */
    psn?: number;

    /** strPsn */
    strPsn?: string;
  }

  export class TrafficRiskyCongestedResDto {
    /** 报警状态【】 */
    alert?: boolean;

    /** 报警分类【】 */
    alertCategory?: string;

    /** 报警颜色【】 */
    alertColor?: string;

    /** 报警级别名称【】 */
    alertLevel?: string;

    /** 报警级别（数字）【】 */
    alertLevelNo?: number;

    /** 是否属实【】 */
    alertStatus?: boolean;

    /** 报警类型【不同报警来源下的报警类型】 */
    alertType?: string;

    /** 报警指数【】 */
    alertValue?: number;

    /** 设备通道ID【】 */
    channelId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 拥堵距离 */
    congestLength?: number;

    /** 处置时间【】 */
    dealDate?: string;

    /** 处置状态【】 */
    dealStatus?: string;

    /** 处置方式【】 */
    dealType?: string;

    /** 设备ID【】 */
    deviceId?: number;

    /** 文档id【图片/视频】 */
    docId?: number;

    /** 结束时间【】 */
    endDate?: string;

    /** 结束纬度【】 */
    endLatitude?: number;

    /** 结束经度【】 */
    endLongitude?: number;

    /** 结束里称号【】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 拥堵处统计 */
    locationCount?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 事件id【】 */
    opEmergencyId?: number;

    /** 项目ID【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 来源id【】 */
    sourceId?: string;

    /** 报警来源类型【】 */
    sourceType?: string;

    /** 开始时间【】 */
    startDate?: string;

    /** 开始纬度【】 */
    startLatitude?: number;

    /** 开始经度【】 */
    startLongitude?: number;

    /** 开始里称号【】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 开始方向路段Id【】 */
    startStructureId?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 遥信报警释义【】 */
    strAlertValue?: string;

    /** 空间ID【】 */
    structureId?: number;

    /** 多空间Id【所占车道】 */
    structureIds?: string;

    /** 空间名称【】 */
    structureName?: string;

    /** 车辆id【】 */
    trafficVehicleId?: number;
  }

  export class TrafficSegment {
    /** 通用字段：编码 */
    code?: string;

    /** 路段特征【】 */
    features?: string;

    /** 记录ID */
    id?: number;

    /** 纬度【】 */
    latitude?: number;

    /** 经度【】 */
    longitude?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;
  }

  export class TrafficSegmentDto {
    /** 通用字段：编码 */
    code?: string;

    /** 路段特征【】 */
    features?: string;

    /** 纬度【】 */
    latitude?: number;

    /** 经度【】 */
    longitude?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 特殊路段结束里程 */
    segmentEndMileage?: string;

    /** 特殊路段长度 */
    segmentLength?: number;

    /** 纬度 */
    segmentStartLatitude?: number;

    /** 经度 */
    segmentStartLongitude?: number;

    /** 特殊路段开始里程 */
    segmentStartMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 特殊路段空间列表 */
    trafficSegmentStructureList?: Array<api.TrafficSegmentStructureDto>;
  }

  export class TrafficSegmentStructureDto {
    /** 组件编码【组件编码】 */
    componentCode?: string;

    /** 方向 */
    direction?: string;

    /** 结束里程 */
    endMileage?: string;

    /** 结束里程值 */
    endMileageValue?: number;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 长度 */
    length?: number;

    /** 位置【位置】 */
    location?: string;

    /** 经度【经度】 */
    longitude?: number;

    /** 方位【方向】 */
    position?: string;

    /** 开始里程 */
    startMileage?: string;

    /** 开始里程值 */
    startMileageValue?: number;

    /** 空间code */
    structureCode?: string;

    /** 空间Id */
    structureId?: number;

    /** 空间名称 */
    structureName?: string;

    /** 子路段Id */
    trafficSegmentStructureId?: number;
  }

  export class TrafficSituationReqDto {
    /** 位置方向：true:行车方向、false:上游方向 */
    direction?: boolean;

    /** 位置范围(米) */
    distance?: number;

    /** 结束时间 */
    endDate?: string;

    /** 开始时间 */
    startDate?: string;

    /** 开始里程id */
    startMileageId?: number;

    /** 空间Ids */
    structureIds?: Array<number>;

    /** 交通态势路况宽泛指标类型 congestionPredict:拥堵预测 congestion:拥堵 */
    trafficIndexType?: string;
  }

  export class TrafficSituationResDto {
    /** 拥堵度 (1-4) */
    congestionLevel?: number;

    /** 日期 */
    date?: string;

    /** 方向路段id */
    directionSectionId?: number;

    /** 小时 (0-23) */
    hour?: number;

    /** 分钟 (0-59) */
    minute?: number;

    /** 开始里程号 */
    startMileage?: string;
  }

  export class TrafficStructByMileageReq {
    /** 结束里程号Id */
    endMileageId?: number;

    /** 项目id */
    projectId?: number;

    /** 开始里程号Id【开始里程】 */
    startMileageId?: number;

    /** 空间ids */
    structureIds?: Array<number>;
  }

  export class TrafficStructureReqDto {
    /** 面积【单位：平方米】 */
    area?: number;

    /** 所属区域【】 */
    areas?: string;

    /** 空间属性 */
    attribute?: string;

    /** 建设单位【建设单位】 */
    buildCompany?: string;

    /** 城市管理分类【】 */
    cityManageCategory?: string;

    /** 时钟方向【】 */
    clockDirection?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 竣工日期【竣工日期】 */
    completeDate?: string;

    /** 组件编码【组件编码】 */
    componentCode?: string;

    /** 坐标【坐标】 */
    coordinate?: string;

    /** 创建时间【创建时间】 */
    createTime?: string;

    /** 创建人【创建人】 */
    createUser?: number;

    /** 跨越类型【】 */
    crossType?: string;

    /** 方向【方向】 */
    direction?: string;

    /** 文档ID【文档ID】 */
    docId?: number;

    /** 文档IDs【文档IDs】 */
    docIds?: string;

    /** 终点【】 */
    endLocation?: string;

    /** 结束里程【结束里程】 */
    endMileage?: string;

    /** 结束里程id【】 */
    endMileageId?: number;

    /** 结束里程值【】 */
    endMileageValue?: number;

    /** 结束【结束】 */
    endPos?: number;

    /** 附加字段1【附加字段,项目自己维护】 */
    ex1?: string;

    /** 附加字段2【附加字段,项目自己维护】 */
    ex2?: string;

    /** 附加字段3【附加字段,项目自己维护】 */
    ex3?: string;

    /** 附加字段4【附加字段,项目自己维护】 */
    ex4?: string;

    /** 附加字段5【附加字段,项目自己维护】 */
    ex5?: string;

    /** 附加字段6【附加字段,项目自己维护】 */
    ex6?: string;

    /** 附加字段7【附加字段,项目自己维护】 */
    ex7?: string;

    /** 附加字段8【附加字段,项目自己维护】 */
    ex8?: string;

    /** 是否设施【是否设施：用于资产管理】 */
    facility?: boolean;

    /** 是否缺陷 true:有缺陷 false:无缺陷 */
    hasDisease?: boolean;

    /** 高度【单位：m】 */
    height?: number;

    /** 记录ID */
    id?: number;

    /** 图片文件ID【图片文件ID】 */
    imageDocId?: number;

    /** 纬度【纬度】 */
    latitude?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 长度【单位：m】 */
    length?: number;

    /** 水平【水平】 */
    level?: number;

    /** 位置【位置】 */
    location?: string;

    /** 经度【经度】 */
    longitude?: number;

    /** 养护等级分类【】 */
    maintainLevel?: string;

    /** 维护单位id【】 */
    maintainOrgId?: number;

    /** 养护类型【】 */
    maintainType?: string;

    /** 管理单位id【】 */
    manageOrgIds?: string;

    /** 管辖范围【】 */
    manageRange?: string;

    /** 材质【】 */
    material?: string;

    /** 模型ID【模型ID】 */
    modelId?: string;

    /** 模型视图脚本【模型视图脚本】 */
    modelViewScript?: string;

    /** 空间名称 */
    name?: string;

    /** 运营单位【运营单位】 */
    operationCompany?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 方位【方向】 */
    position?: string;

    /** 项目ID */
    projectId?: number;

    /** 项目路段ID【项目路段ID】 */
    projectRoadId?: number;

    /** 项目路段名称【项目路段名称】 */
    projectRoadName?: string;

    /** 产权单位id【】 */
    propertyRightUnitId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 监管单位id【】 */
    regulatoryUnitId?: number;

    /** 备注【】 */
    remark?: string;

    /** 租赁状态【】 */
    rentType?: string;

    /** 房间编号【】 */
    roomCode?: string;

    /** 房型【】 */
    roomType?: string;

    /** 流水号【】 */
    serialNumber?: string;

    /** 起点【】 */
    startLocation?: string;

    /** 开始里程【开始里程】 */
    startMileage?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 开始里程值【】 */
    startMileageValue?: number;

    /** 开始【开始】 */
    startPos?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 设施状态【】 */
    status?: string;

    /** 状态【】 */
    structureCondition?: string;

    /** 空间ids */
    structureIds?: Array<number>;

    /** 结构类型 */
    structureType?: string;

    /** 空间用途【】 */
    structureUsage?: string;

    /** 技术规范分类【】 */
    techCategory?: string;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 类型【类型】 */
    type?: string;

    /** 修改时间【修改时间】 */
    updateTime?: string;

    /** 修改人【修改人】 */
    updateUser?: number;

    /** 视口【空间结构默认视口】 */
    viewpoint?: string;

    /** 宽度【单位：m】 */
    width?: number;
  }

  export class TrafficStructureTotalReqDto {
    /** 空间属性 */
    attribute?: string;

    /** 项目ID */
    projectId?: number;

    /** 结构类型 */
    structureType?: string;
  }

  export class TrafficStructureTotalResDto {
    /** 总数 */
    totalCount?: number;

    /** 总长 */
    totalLength?: number;
  }

  export class TrafficVehicle {
    /** 所属单位【】 */
    affiliatedUnit?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 车牌号颜色【】 */
    plateColor?: number;

    /** 车牌号颜色【】 */
    plateColorStr?: string;

    /** 车牌号【】 */
    plateNo?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 车辆颜色【】 */
    vehColor?: number;

    /** 车辆颜色【】 */
    vehColorStr?: string;

    /** 车辆标签【】 */
    vehLabel?: string;

    /** 车辆类型【】 */
    vehType?: number;

    /** 车辆类型【】 */
    vehTypeStr?: string;

    /** 车辆唯一编码【】 */
    vehUniqueCode?: string;
  }

  export class TrafficVehicleAnalysisReqDto {
    /** 结束日期 */
    endTime?: number;

    /** 车牌号 */
    plateNo?: string;

    /** 项目Id */
    projectId?: number;

    /** 开始日期 */
    startTime?: number;

    /** 空间ids */
    structureIds?: Array<number>;
  }

  export class TrafficWeatherReqDto {
    /** 设备psn */
    psn?: string;
  }

  export class TrafficWeatherResDto {
    /** 日最高气温 */
    maxTemperature?: object;

    /** 平均风速 */
    meanWindSpeed?: object;

    /** 日最低气温 */
    minTemperature?: object;

    /** 日降水量 */
    sumRainfall?: object;
  }

  export class TreeCondition {
    /** 父节点ID，一般为单击的节点的ID */
    id?: number;

    /** 项目ID，在多项目应用场景下使用 */
    projectId?: number;

    /** 父节点类型，一般为单击机电的类型，用于复合树 */
    type?: string;
  }

  export class TreeNode<T> {
    /** 节点的子节点，一般同步树时候使用 */
    children?: Array<api.TreeNode<api.DeviceSystem>>;

    /** 节点原始对象 */
    entity?: T0;

    /** 节点ID */
    id?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 节点名称 */
    name?: string;

    /** 是否父节点 */
    parent?: boolean;

    /** 节点的父节点ID */
    parentId?: number;

    /** 节点状态 */
    status?: string;

    /** 节点类型 */
    type?: string;
  }

  export class TypeOfVehicleToOperateDto {
    /** id */
    id?: number;

    /** 空闲 */
    idle?: number;

    /** 名称 */
    name?: string;

    /** 工作中 */
    work?: number;
  }

  export class UnbindReqDto {
    /** 主键ID */
    id: number;
  }

  export class UpdateOpInspectPlanDto {
    /** 工区id【】 */
    areaId?: number;

    /** 工区名称【】 */
    areaName?: string;

    /** 审核人id【】 */
    auditUserId?: number;

    /** 审核人员【】 */
    auditUserName?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 创建人员 */
    createUserId?: number;

    /** cron表达式【】 */
    cron?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 结束日期【】 */
    endDate?: string;

    /** 巡视周期【】 */
    inspectCycle?: string;

    /** 巡视频次【】 */
    inspectTimes?: number;

    /** 巡视频次字典【】 */
    inspectTimesDic?: string;

    /** 巡检类型【】 */
    inspectType?: string;

    /** 巡视方式【】 */
    inspectWay?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或编码/只用作模糊查询 */
    nameOrCode?: string;

    /** 巡检路线列表【】 */
    opInspectStructureDeviceDtos?: Array<api.OpInspectStructureDeviceDto>;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 执行人id【】 */
    operatorId?: number;

    /** 计划使用时间【】 */
    planUseTime?: number;

    /** 计划消耗时间单位【】 */
    planUseTimeUnit?: string;

    /** 打开点数量【】 */
    pointCount?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 审核意见【】 */
    remark?: string;

    /** 开始日期【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 计划状态【】 */
    status?: string;
  }

  export class UserCutDto {
    /** 服务器时间 */
    serverTime?: string;

    /** 用户ID号 */
    userId?: number;
  }

  export class UserEnabledDto {
    /** enabled */
    enabled?: boolean;

    /** 用户ID */
    userId: number;

    /** username */
    username?: string;
  }

  export class UserEquipmentDto {
    /** 设备唯一码 */
    equipmentCode?: string;
  }

  export class UserIdDto {
    /** 用户ID */
    userId: number;
  }

  export class UserInfoDto {
    /** 用户是否登录 */
    isLogin?: number;

    /** 用户所在直属组织 */
    org?: api.SysOrg;

    /** 用户所在的组织序列信息 */
    orgs?: Array<api.SysOrg>;

    /** 用户所拥有的权限列表 */
    privileges?: Array<api.SysPrivilege>;

    /** 用户所拥有的角色列表 */
    roles?: Array<api.SysRole>;

    /** 用户信息 */
    user?: api.SysUser;
  }

  export class UserPasswordResetDto {
    /** password */
    password?: string;

    /** 用户ID */
    userId: number;

    /** username */
    username?: string;
  }

  export class UserPrivilegeConfigDto {
    /** privilegeIds */
    privilegeIds?: Array<number>;

    /** 用户ID */
    userId: number;
  }

  export class UserRoleConfigDto {
    /** roleIds */
    roleIds?: Array<number>;

    /** 用户ID */
    userId: number;
  }

  export class UsernameDto {
    /** 业务代码 */
    bizCode?: string;

    /** 用户名 */
    username?: string;
  }

  export class VehicleAlertListReq {
    /** 项目ID【】 */
    projectId?: number;

    /** uuid */
    uuid?: string;
  }

  export class VehicleTrackingRecordReqDto {
    /** 结束日期 */
    endTime?: number;

    /** opAlertId */
    opAlertId?: number;

    /** 车牌号颜色 */
    plateColor?: string;

    /** 车牌号 */
    plateNo?: string;

    /** 来源类型 */
    sourceType?: string;

    /** 开始日期 */
    startTime?: number;

    /** uuid */
    uuid?: string;
  }

  export class VehicleTrackingRecordResDto {
    /** 告警类型（多个以冒号分隔） */
    alertType?: string;

    /** 抓拍时间 */
    captureTime?: number;

    /** 当前位置记录时间 */
    currentLocationTime?: number;

    /** 当前速度 */
    currentSpeed?: number;

    /** 结束方向路段id */
    endStructureId?: number;

    /** 最后位置方向路段类型 */
    endStructureType?: string;

    /** 驶入时间 */
    entryTime?: number;

    /** 驶出时间 */
    exitTime?: number;

    /** 是否报警:true 是 false 否 */
    hasAlert?: boolean;

    /** 车道ID */
    laneId?: string;

    /** 车道类型 */
    laneType?: string;

    /** 纬度 */
    latitude?: number;

    /** 经度 */
    longitude?: number;

    /** 车牌颜色 */
    plateColor?: string;

    /** 车牌号 */
    plateNo?: string;

    /** 数据来源ID */
    sourceId?: string;

    /** 数据来源类型 */
    sourceType?: string;

    /** 开始方向路段id */
    startStructureId?: number;

    /** 所在空间名称 */
    structureName?: string;

    /** 车辆标签【】 */
    vehLabel?: string;

    /** 车辆类型 */
    vehicleType?: string;
  }

  export class VehicleTrackingReqDto {
    /** 告警类型 */
    alertTypes?: Array<string>;

    /** 结束里称号id【】 */
    endMileageId?: number;

    /** 结束方向路段id【】 */
    endStructureId?: number;

    /** 驶出结束日期 */
    endTime?: number;

    /** 驶入结束日期 */
    entryEndTime?: number;

    /** 驶入开始日期 */
    entryStartTime?: number;

    /** 是否报警:true 是 false 否 */
    hasAlert?: boolean;

    /** 车牌号 */
    plateNo?: string;

    /** 项目id */
    projectId?: number;

    /** 查询类型 */
    queryType?: string;

    /** 开始里程id【】 */
    startMileageId?: number;

    /** 开始方向路段id【】 */
    startStructureId?: number;

    /** 驶出开始日期 */
    startTime?: number;

    /** 空间ids */
    structureIds?: Array<number>;

    /** 车辆标签【】 */
    vehLabels?: Array<string>;
  }

  export class VehicleTrackingResDto {
    /** 单次行程报警次数 */
    alertCount?: number;

    /** 告警类型（多个以冒号分隔） */
    alertType?: string;

    /** 当前位置记录时间 */
    currentLocationTime?: number;

    /** 当前速度 */
    currentSpeed?: number;

    /** 结束方向路段id */
    endStructureId?: number;

    /** 所在空间名称 */
    endStructureName?: string;

    /** 驶入时间 */
    entryTime?: number;

    /** 驶出时间 */
    exitTime?: number;

    /** 累计行程次数 */
    historyCount?: number;

    /** laneId */
    laneId?: string;

    /** laneType */
    laneType?: string;

    /** 纬度 */
    latitude?: number;

    /** 经度 */
    longitude?: number;

    /** 车牌颜色 */
    plateColor?: string;

    /** 车牌号 */
    plateNo?: string;

    /** 开始方向路段id */
    startStructureId?: number;

    /** 开始所在空间名称 */
    startStructureName?: string;

    /** 报警次数 */
    totalAlertCount?: number;

    /** uuid */
    uuid?: string;

    /** 车辆标签【】 */
    vehLabel?: string;

    /** 车辆类型 */
    vehicleType?: string;
  }

  export class VehiclesDto {
    /** 所属单位【】 */
    affiliatedUnit?: string;

    /** 年龄【】 */
    age?: number;

    /** 出生日期【】 */
    birthDate?: string;

    /** 调用状态【】 */
    callStatus?: boolean;

    /** 身份证【】 */
    cardNumber?: string;

    /** 身份证类型(字典表code)【】 */
    cardType?: string;

    /** 通用字段：编码 */
    code?: string;

    /** 联系地址【】 */
    contactAddress?: string;

    /** 紧急联络人【】 */
    emergencyContact?: string;

    /** 紧急联系方式【】 */
    emergencyPhone?: string;

    /** 姓名英文【】 */
    englishName?: string;

    /** 所在基地地点 */
    mapPosition?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 籍贯【】 */
    nativePlace?: string;

    /** 所属平台组织【】 */
    orgId?: number;

    /** 员工类型 */
    personCategory?: string;

    /** 人员编号【】 */
    personCode?: string;

    /** 个人照片【】 */
    personPhoto?: number;

    /** 人员类型(字典表code)【】 */
    personType?: string;

    /** 人员类型 */
    personTypes?: Array<string>;

    /** 联系电话【】 */
    phoneNumber?: string;

    /** 头像文件名 */
    photoFileName?: string;

    /** 所属标段空间【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 性别（1：男 0：女）【】 */
    sex?: number;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 所属基地【】 */
    stationId?: number;

    /** 基地名称 */
    stationName?: string;

    /** 今日单量 */
    todaySSingular?: number;

    /** 状态 0空闲 1工作中【】 */
    workStatus?: string;
  }

  export class VideoPlaybackVo {
    /** 开始时间 */
    beginTime?: string;

    /** 视频通道ID */
    cameraId?: string;

    /** 结束时间 */
    endTime?: string;

    /** ID */
    id?: number;

    /** 录像存储类型 0:平台录像 1:前端录像 (可不传) */
    location?: number;

    /** 码流类型
1:表示主码流
2:表示子码流1
3:表示子码流2  */
    streamType?: number;
  }

  export class View {
    /** contentType */
    contentType?: string;
  }

  export class ViewpointUpdateDto {
    /** 主键ID */
    id: number;

    /** 视口 */
    viewpoint?: string;
  }

  export class WBCCdto {
    /** 通道报警类误报id,可选 */
    channelAlertIds?: Array<number>;

    /**  故障类误报id,可选 */
    diseaseIds?: Array<number>;

    /** 用户id */
    userId?: number;
  }

  export class WatchdogListVo {
    /** 事件id */
    eventId?: number;

    /** 事件发生附近里程 */
    nearMileage?: number;

    /** 标段空间id */
    projectId?: number;
  }

  export class WorkPoint {
    /** 默认视图 */
    bimViewId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 设计环数 */
    designAmount?: number;

    /** 竣工时间 */
    endDate?: string;

    /** 结束里程 */
    endMileage?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 阶段 */
    phase?: string;

    /** 管片型号 */
    pipeType?: string;

    /** 计划结束时间 */
    planEndDate?: string;

    /** 计划开始时间 */
    planStartDate?: string;

    /** 项目ID */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 盾构管片数 */
    shieldComponentNumber?: number;

    /** 排序号 */
    sortNo?: number;

    /** 开工时间 */
    startDate?: string;

    /** 开始里程 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态 */
    status?: string;

    /** 工点类型 */
    type?: string;
  }

  export class WorkPointDto {
    /** 默认视图 */
    bimViewId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 设计环数 */
    designAmount?: number;

    /** 竣工时间 */
    endDate?: string;

    /** 结束里程 */
    endMileage?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 阶段 */
    phase?: string;

    /** 管片型号 */
    pipeType?: string;

    /** 计划结束时间 */
    planEndDate?: string;

    /** 计划开始时间 */
    planStartDate?: string;

    /** 项目ID */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 盾构管片数 */
    shieldComponentNumber?: number;

    /** 排序号 */
    sortNo?: number;

    /** 开工时间 */
    startDate?: string;

    /** 开始里程 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态 */
    status?: string;

    /** 标段ID */
    tendersId?: number;

    /** 标段ID List */
    tendersIds?: Array<number>;

    /** 工点类型 */
    type?: string;
  }

  export class WorkPointQueryDto {
    /** 默认视图 */
    bimViewId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 页码 */
    currPage?: number;

    /** 设计环数 */
    designAmount?: number;

    /** 竣工时间 */
    endDate?: string;

    /** 结束里程 */
    endMileage?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 行数 */
    pageSize?: number;

    /** 阶段 */
    phase?: string;

    /** 管片型号 */
    pipeType?: string;

    /** 计划结束时间 */
    planEndDate?: string;

    /** 计划开始时间 */
    planStartDate?: string;

    /** 项目ID */
    projectId?: number;

    /** 项目id数组 */
    projectIds?: Array<number>;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 盾构管片数 */
    shieldComponentNumber?: number;

    /** 排序号 */
    sortNo?: number;

    /** 开工时间 */
    startDate?: string;

    /** 开始里程 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态 */
    status?: string;

    /** 工点类型 */
    type?: string;
  }

  export class WorkPointSaveDto {
    /** 默认视图 */
    bimViewId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 设计环数 */
    designAmount?: number;

    /** 竣工时间 */
    endDate?: string;

    /** 结束里程 */
    endMileage?: string;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 阶段 */
    phase?: string;

    /** 管片型号 */
    pipeType?: string;

    /** 计划结束时间 */
    planEndDate?: string;

    /** 计划开始时间 */
    planStartDate?: string;

    /** 项目ID */
    projectId?: number;

    /** projectIds */
    projectIds?: Array<number>;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 盾构管片数 */
    shieldComponentNumber?: number;

    /** 排序号 */
    sortNo?: number;

    /** 开工时间 */
    startDate?: string;

    /** 开始里程 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态 */
    status?: string;

    /** 工点类型 */
    type?: string;
  }

  export class WorkPointWrapDto {
    /** 默认视图 */
    bimViewId?: number;

    /** 通用字段：编码 */
    code?: string;

    /** 设计环数 */
    designAmount?: number;

    /** 竣工时间 */
    endDate?: string;

    /** 结束里程 */
    endMileage?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 阶段 */
    phase?: string;

    /** 管片型号 */
    pipeType?: string;

    /** 计划结束时间 */
    planEndDate?: string;

    /** 计划开始时间 */
    planStartDate?: string;

    /** 项目ID */
    projectId?: number;

    /** projectList */
    projectList?: Array<api.Project>;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 备注 */
    remark?: string;

    /** 盾构管片数 */
    shieldComponentNumber?: number;

    /** 排序号 */
    sortNo?: number;

    /** 开工时间 */
    startDate?: string;

    /** 开始里程 */
    startMileage?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 状态 */
    status?: string;

    /** 工点类型 */
    type?: string;
  }

  export class WorkingTeamUserBindDto {
    /** 班组id */
    id?: number;

    /** 班组人员id列表 */
    userList?: Array<api.OpUserWorkingTeam>;
  }

  export class XJGDJGdto {
    /** 通用字段：编码 */
    code?: string;

    /** 附件id【】 */
    docInfoId?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 巡检工单设施设备id【】 */
    opInspectOrderDeviceId?: number;

    /** 巡检计划空间id【】 */
    opInspectOrderStructureId?: number;

    /** 巡检项id【】 */
    opInspectTaskId?: number;

    /** 巡检项完成结果【】 */
    opInspectTaskResult?: string;

    /** 巡检计划结果选项【】 */
    opInspectTaskStandardChoice?: string;

    /** 巡检项完成结果id【】 */
    opInspectTaskStandardChoiceId?: number;

    /** 工单id【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** standards */
    standards?: Array<api.OpStandard>;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 巡检项完成状态【】 */
    status?: string;

    /** 类型【】 */
    type?: string;
  }

  export class XJGDSBJGdto {
    /** 设备/空间id */
    id?: number;

    /** 巡检项内容 */
    inspectTasks?: Array<api.XJGDJGdto>;

    /** 设备/空间名称 */
    name?: string;

    /** 巡检项 */
    opInspectTask?: api.OpInspectTask;

    /** 设备/空间类型 */
    type?: string;
  }

  export class XJSBKJGXXX {
    /** 设备类型id列表 */
    deviceTypeList?: Array<number>;

    /** 巡检项id列表 */
    idList?: Array<number>;

    /** 空间code列表 */
    structureTypeList?: Array<string>;
  }

  export class YABCdto {
    /** 通用字段：编码 */
    code?: string;

    /** 备注【】 */
    detail?: string;

    /** 文档id【】 */
    docInfoId?: number;

    /** 预案类型【】 */
    emergencyPlanType?: string;

    /** 关联事件类型id列表 */
    emergencyTypeCodes?: Array<string>;

    /** 记录ID */
    id?: number;

    /** 通用字段：名称 */
    name?: string;

    /** 预案内容项 */
    opEmergencyPlanStepDtoList?: Array<api.OpEmergencyPlanStepDto>;

    /** 关联事件类型id【】 */
    opEmergencyTypeId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 预案目的【】 */
    purpose?: string;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 适用范围【】 */
    scope?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 创建人【】 */
    sysUserId?: number;
  }

  export class YHGDCLLTJ {
    /** 工单类型 */
    orderType?: string;

    /** 项目ID */
    projectId?: number;

    /** 时间范围 */
    timeType?: string;
  }

  export class YHGDJGdto {
    /** 通用字段：编码 */
    code?: string;

    /** 附件id【】 */
    docInfoId?: number;

    /** 养护项【储存选择完成时的内容，防止id对应的巡检项更改】 */
    maintainTask?: string;

    /** 养护项完成结果【直接储存选项结果】 */
    maintainTaskChoice?: string;

    /** 养护项检查标准【直接储存结果字符串】 */
    maintainTaskStandard?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 养护工单设施设备id【】 */
    opMaintainOrderDeviceId?: number;

    /** 养护项id【】 */
    opMaintainTaskId?: number;

    /** 养护项完成结果id【】 */
    opMaintainTaskStandardChoiceId?: number;

    /** 工单【】 */
    opOrderId?: number;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 标准列表 */
    standards?: Array<api.OpStandard>;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护项完成状态【】 */
    status?: string;

    /** 类型【】 */
    type?: string;
  }

  export class getOrdersByDeviceIdDto {
    /** 设备id */
    deviceId?: number;

    /** 工单类型 */
    orderType?: Array<string>;

    /** 项目id */
    projectId?: number;
  }

  export class updateOpMaintainPlanDto {
    /** 通用字段：编码 */
    code?: string;

    /** cron表达式【】 */
    cron?: string;

    /** 设备id列表【】 */
    deviceIds?: Array<number>;

    /** 文档id【】 */
    docInfoId?: number;

    /** 计划结束时间【】 */
    endDate?: string;

    /** 记录ID */
    id?: number;

    /** 养护计划等级【】 */
    maintainLevel?: string;

    /** 养护计划频次字典【】 */
    maintainTimesDic?: string;

    /** 养护类型【】 */
    maintainType?: string;

    /** 通用字段：名称 */
    name?: string;

    /** 名称或编码/只用作模糊查询 */
    nameOrCode?: string;

    /** 班组id【】 */
    opWorkingTeamId?: number;

    /** 养护人id【】 */
    operatorId?: number;

    /** 计划使用时间【】 */
    planUseTime?: number;

    /** 计划使用时间单位【】 */
    planUseTimeUnit?: string;

    /** 项目id【】 */
    projectId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 开始时间【】 */
    startDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 养护计划状态【】 */
    status?: string;

    /** 设备类型【】 */
    sysCategoryId?: number;
  }

  export class zero_business {
    /** 通用字段：编码 */
    code?: string;

    /** 记录ID */
    id?: number;

    /** 是否叶子节点 */
    leaf?: boolean;

    /** 通用字段：名称 */
    name?: string;

    /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
    parentId?: number;

    /** 系统字段，记录创建的时间 */
    recordCreateDate?: string;

    /** 系统字段，记录修改的时间 */
    recordUpdateDate?: string;

    /** 通用字段：数据状态，1用作逻辑删除 */
    state?: number;

    /** 树结构ID，系统自动组织生成 */
    treeId?: string;

    /** 树结构层级，系统自动组织生成 */
    treeLevel?: number;

    /** 类型 */
    type?: string;
  }
}

declare namespace api {
  /**
   * 算法工作流 CRUD数据管理
   */
  export namespace algorithmProcessRest {
    /**
     * 删除单条算法工作流
     * /its-web/rest/algorithmProcess/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条算法工作流
     * /its-web/rest/algorithmProcess/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.AlgorithmProcess>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取算法工作流定义
     * /its-web/rest/algorithmProcess/getProcessDefinitionByCode
     */
    export namespace getProcessDefinitionByCode {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DolphinProcessDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AlgorithmProcess,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页获取工作流实例
     * /its-web/rest/algorithmProcess/getProcessInstances
     */
    export namespace getProcessInstances {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.DolphinProcessInstanceDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DolphinScheduleDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取工作流定时
     * /its-web/rest/algorithmProcess/getProcessSchedule
     */
    export namespace getProcessSchedule {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DolphinScheduleDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DolphinProcessDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询算法工作流列表
     * /its-web/rest/algorithmProcess/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.AlgorithmDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.AlgorithmProcess>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 上/下线工作流定义
     * /its-web/rest/algorithmProcess/releaseProcessDefinition
     */
    export namespace releaseProcessDefinition {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DolphinProcessDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存算法工作流
     * /its-web/rest/algorithmProcess/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.AlgorithmProcess>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AlgorithmProcess,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 运行工作流
     * /its-web/rest/algorithmProcess/startProcess
     */
    export namespace startProcess {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DolphinScheduleDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 更新工作流定时
     * /its-web/rest/algorithmProcess/updateProcessSchedule
     */
    export namespace updateProcessSchedule {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DolphinScheduleDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 应用认证相关接口
   */
  export namespace appAuthRest {
    /**
     * 应用授权登录，获取应用授权token
     * /its-web/rest/appAuth/login
     */
    export namespace login {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StecSecurityApp,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应用注销登录
     * /its-web/rest/appAuth/logout
     */
    export namespace logout {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }
  }

  /**
   * 行政区划管理
   */
  export namespace areaRest {
    /**
     * 获取子节点
     * /its-web/rest/area/getChildren
     */
    export namespace getChildren {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysArea>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取根节点
     * /its-web/rest/area/rootList
     */
    export namespace rootList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysArea>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }
  }

  /**
   * 资源管理Controller
   */
  export namespace assetRest {
    /**
     * 获取资源定义列表
     * /its-web/rest/asset/definitionList
     */
    export namespace definitionList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.AssetDefinition>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AssetDefinition,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除资源定义
     * /its-web/rest/asset/deleteDefinition
     */
    export namespace deleteDefinition {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除资源实例扩展属性（含属性值）
     * /its-web/rest/asset/deleteRecordExt
     */
    export namespace deleteRecordExt {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除资源扩展字段定义
     * /its-web/rest/asset/deleteTableExt
     */
    export namespace deleteTableExt {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableExtRemoveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据编码获取资源定义
     * /its-web/rest/asset/getDefinitionWithCode
     */
    export namespace getDefinitionWithCode {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.AssetDefinition>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据实体关联型(String:AssetLink)实体扩展字段查询资源实体关联对应对象列表
     * /its-web/rest/asset/linkedAssetList
     */
    export namespace linkedAssetList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.MasterEntity>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据实体关联型(String:AssetLink)实体扩展字段反向查询资源实体关联对应对象列表
     * /its-web/rest/asset/linkedSlaveAssetList
     */
    export namespace linkedSlaveAssetList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.MasterEntity>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AssetLink,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 资源实例扩展属性（含属性值）查询
     * /its-web/rest/asset/recordExtList
     */
    export namespace recordExtList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AdvEntity<string>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 单个资源关联至多个实体,如一个视图（BimView）同时关联至项目和工点上
     * /its-web/rest/asset/saveAssetBind
     */
    export namespace saveAssetBind {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.AssetLink>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AssetBindDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存多个资源关联至单个实体,如多个MBS关联至专项方案
     * /its-web/rest/asset/saveBindEntity
     */
    export namespace saveBindEntity {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.AssetLink>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BindEntityDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存资源定义
     * /its-web/rest/asset/saveDefinition
     */
    export namespace saveDefinition {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.AssetDefinition>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AssetDefinition,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存实体关联对象
     * /its-web/rest/asset/saveLinkList
     */
    export namespace saveLinkList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.MasterEntity>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AssetLinkSaveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量保存资源实例扩展属性（含属性值
     * /its-web/rest/asset/saveRecordExtList
     */
    export namespace saveRecordExtList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.TableRecordExt>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存资源扩展字段信息
     * /its-web/rest/asset/saveTableExt
     */
    export namespace saveTableExt {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 资源扩展属性列表查询接口
     * /its-web/rest/asset/tableExtList
     */
    export namespace tableExtList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 更新多个资源关联至单个实体,如多个MBS关联至专项方案
     * /its-web/rest/asset/updateBindEntity
     */
    export namespace updateBindEntity {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.AssetLink>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BindEntityDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 认证相关接口
   */
  export namespace authRest {
    /**
     * 平台应用列表
     * /its-web/rest/auth/appList
     */
    export namespace appList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysApp>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysApp>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取应用访问url等授权信息
     * /its-web/rest/auth/appUrl
     */
    export namespace appUrl {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.AuthAppResponseDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysApp,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取用户基本信息！
     * /its-web/rest/auth/authUser
     */
    export namespace authUser {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysUser>>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 通过用户名密码绑定第三方平台
     * /its-web/rest/auth/bindUser
     */
    export namespace bindUser {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.AuthTokenResponseDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AuthUserBindRequestDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 绑定用户关系
     * /its-web/rest/auth/bindUserRelation
     */
    export namespace bindUserRelation {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysUserRelation,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取图形验证吗
     * /its-web/rest/auth/captcha
     */
    export namespace captcha {
      export class Params {
        /** codeCount */
        codeCount?: number;
        /** k */
        k?: string;
        /** lineCount */
        lineCount?: number;
      }

      export type ResponseType = Promise<any>;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取图形验证吗
     * /its-web/rest/auth/captcha
     */
    export namespace postCaptcha {
      export class Params {
        /** codeCount */
        codeCount?: number;
        /** k */
        k?: string;
        /** lineCount */
        lineCount?: number;
      }

      export type ResponseType = Promise<any>;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 验证并获取用户信息
     * /its-web/rest/auth/checkUser
     */
    export namespace checkUser {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.UserInfoDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UserCutDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取当前登录用户信息，可用于生成用户的动态二维码
     * /its-web/rest/auth/currentUser
     */
    export namespace currentUser {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.UserCutDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取关联用户信息
     * /its-web/rest/auth/findUserRelation
     */
    export namespace findUserRelation {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysUserRelationDto>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取关联用户票据
     * /its-web/rest/auth/generateUserRelationTicket
     */
    export namespace postGenerateUserRelationTicket {
      export class Params {
        /** targetId */
        targetId?: number;
      }

      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取public key
     * /its-web/rest/auth/getPub
     */
    export namespace getPub {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PubKeyRequestDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取刷新token
     * /its-web/rest/auth/getRefreshToken
     */
    export namespace getRefreshToken {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取登录用户的详细信息
     * /its-web/rest/auth/getUserInfo
     */
    export namespace getUserInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.UserInfoDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取登录动态码
     * /its-web/rest/auth/loginCode
     */
    export namespace loginCode {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.LoginCodeDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AppKeyDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据动态登录码获取登录令牌（token）
     * /its-web/rest/auth/loginToken
     */
    export namespace loginToken {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.AuthTokenResponseDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AuthLoginWayRequestDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据动态登录码+SecurityKey获取授权登录用户，仅平台登录
     * /its-web/rest/auth/loginUser
     */
    export namespace loginUser {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.AuthUserResponseDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AuthLoginUserRequestDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 用户登出
     * /its-web/rest/auth/logout
     */
    export namespace logout {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 通过动态登录码扫码登录
     * /its-web/rest/auth/scanLogin
     */
    export namespace scanLogin {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.LoginCodeDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 解绑用户关系
     * /its-web/rest/auth/unbindUserRelation
     */
    export namespace unbindUserRelation {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysUserRelation,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 更新用户的登录设备编号
     * /its-web/rest/auth/updateEquipmentCode
     */
    export namespace updateEquipmentCode {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UserEquipmentDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * Basic Error Controller
   */
  export namespace basicError {
    /**
     * errorHtml
     * /its-web/error
     */
    export namespace errorHtml {
      export type ResponseType = Promise<Required<api.ModelAndView>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * errorHtml
     * /its-web/error
     */
    export namespace headError {
      export type ResponseType = Promise<Required<api.ModelAndView>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * errorHtml
     * /its-web/error
     */
    export namespace postError {
      export type ResponseType = Promise<Required<api.ModelAndView>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * errorHtml
     * /its-web/error
     */
    export namespace putError {
      export type ResponseType = Promise<Required<api.ModelAndView>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * errorHtml
     * /its-web/error
     */
    export namespace deleteError {
      export type ResponseType = Promise<Required<api.ModelAndView>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * errorHtml
     * /its-web/error
     */
    export namespace optionsError {
      export type ResponseType = Promise<Required<api.ModelAndView>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * errorHtml
     * /its-web/error
     */
    export namespace patchError {
      export type ResponseType = Promise<Required<api.ModelAndView>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }
  }

  /**
   * 摄像机配置 CRUD数据管理
   */
  export namespace cameraConfigRest {
    /**
     * 删除单条摄像机内参配置
     * /its-web/rest/cameraConfig/innerDelete
     */
    export namespace innerDelete {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条摄像机内参配置
     * /its-web/rest/cameraConfig/innerGet
     */
    export namespace innerGet {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.CameraInnerConfig>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询摄像机内参配置列表
     * /its-web/rest/cameraConfig/innerList
     */
    export namespace innerList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.CameraInnerConfig>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.CameraInnerConfig>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存摄像机内参配置
     * /its-web/rest/cameraConfig/innerSave
     */
    export namespace innerSave {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.CameraInnerConfig>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.CameraInnerConfig,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条摄像机外参配置
     * /its-web/rest/cameraConfig/outerDelete
     */
    export namespace outerDelete {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条摄像机外参配置
     * /its-web/rest/cameraConfig/outerGet
     */
    export namespace outerGet {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.CameraOuterConfig>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询摄像机外参配置列表
     * /its-web/rest/cameraConfig/outerList
     */
    export namespace outerList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.CameraOuterConfig>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.CameraOuterConfig>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存摄像机外参配置
     * /its-web/rest/cameraConfig/outerSave
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.CameraOuterConfig>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.CameraOuterConfig,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 摄像机功能接口
   */
  export namespace cameraRest {
    /**
     * 根据摄像头设备ID获取其多个视频配置信息
     * /its-web/rest/camera/cameraDeviceMultiParamInfo
     */
    export namespace cameraDeviceMultiParamInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.CameraMultiParamInfoDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询系统摄像头列表
     * /its-web/rest/camera/cameraList
     */
    export namespace cameraList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Device,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取摄像头及外参详细数据，接口入参为摄像头外参ID
     * /its-web/rest/camera/cameraParamInfo
     */
    export namespace cameraParamInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.CameraParamInfoDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取摄像头历史回放记录
     * /its-web/rest/camera/getAReplayRecordCameraSHistory
     */
    export namespace getAReplayRecordCameraSHistory {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.CameraMultiParamInfoDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.VideoPlaybackVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取摄像头详细数据，接口入参为摄像头外参ID
     * /its-web/rest/camera/recordCameraParamInfo
     */
    export namespace recordCameraParamInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.CameraMultiParamInfoDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 通道报警
   */
  export namespace channelAlertRest {
    /**
     * 统计
     * /its-web/rest/channelAlert/count
     */
    export namespace count {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ChannelAlertStatisticsDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ChannelAlertQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 报警次数统计
     * /its-web/rest/channelAlert/countAlert
     */
    export namespace countAlert {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ChannelAlertQueryDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ChannelAlertQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 报警次数统计按设备类型
     * /its-web/rest/channelAlert/countAlertByDeviceType
     */
    export namespace countAlertByDeviceType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ChannelAlertQueryDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ChannelAlertQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据时间查询报警次数
     * /its-web/rest/channelAlert/countAlertByTime
     */
    export namespace countAlertByTime {
      export type ResponseType = Promise<api.ResultForm<number>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ChannelAlertQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 报警次数统计按多级报警级别
     * /its-web/rest/channelAlert/countAlertLevel
     */
    export namespace countAlertLevel {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ChannelAlertLevelDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ChannelAlertQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 报警次数统计按报警处置状态
     * /its-web/rest/channelAlert/countAlertStatus
     */
    export namespace countAlertStatus {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ChannelAlertStatusDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ChannelAlertQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条记录
     * /its-web/rest/channelAlert/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条记录
     * /its-web/rest/channelAlert/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ChannelAlert>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询
     * /its-web/rest/channelAlert/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ChannelAlertQueryDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ChannelAlertQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存记录
     * /its-web/rest/channelAlert/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ChannelAlert>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ChannelAlert,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 通道配置 CRUD数据管理
   */
  export namespace channelConfigRest {
    /**
     * 批量保存通道配置
     * /its-web/rest/channelConfig/batchSave
     */
    export namespace batchSave {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ChannelConfig>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.ChannelConfig>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条通道配置
     * /its-web/rest/channelConfig/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条通道配置
     * /its-web/rest/channelConfig/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ChannelConfig>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询通道配置列表
     * /its-web/rest/channelConfig/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ChannelConfig>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ChannelConfig>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存通道配置
     * /its-web/rest/channelConfig/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ChannelConfig>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ChannelConfig,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * Control Task Controller
   */
  export namespace controlTask {
    /**
     * 智能定时调节配置
     * /its-web/rest/smartTask/smartAdjustment
     */
    export namespace smartAdjustment {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SmartAdjustmentDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 智能定时调节配置查询
     * /its-web/rest/smartTask/smartAdjustmentQuery
     */
    export namespace smartAdjustmentQuery {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SmartAdjustmentDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * Data Way Doris Rest Controller
   */
  export namespace dataWayDorisRest {
    /**
     * 通用调用
     * /its-web/rest/datawayDoris/transfer
     */
    export namespace transfer {
      export type ResponseType = Promise<api.ResultForm<ObjectMap>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DataWayDorisDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * dataway通用调用
   */
  export namespace datawayRest {
    /**
     * 通用调用
     * /its-web/rest/dataway/transfer
     */
    export namespace transfer {
      export type ResponseType = Promise<api.ResultForm<ObjectMap>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DatawayDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 设备管理
   */
  export namespace deviceRest {
    /**
     * 根据设备类型实施通道数据
     * /its-web/rest/device/addChannelByDeviceTypeId
     */
    export namespace addChannelByDeviceTypeId {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备关联关系绑定设备列表
     * /its-web/rest/device/bindDevices
     */
    export namespace bindDevices {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BCSBGLGXDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取设备测点报警配置
     * /its-web/rest/device/channelAlertConfigs
     */
    export namespace channelAlertConfigs {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ChannelAlertConfig>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ChannelIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取设备测点
     * /its-web/rest/device/channels
     */
    export namespace channels {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Channel>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 复制设备阈值到其他设备
     * /its-web/rest/device/copyChannelAlertToDevice
     */
    export namespace copyChannelAlertToDevice {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ChannelAlertCopyToDeviceDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询设备数
     * /its-web/rest/device/count
     */
    export namespace count {
      export type ResponseType = Promise<api.ResultForm<number>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Device,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据设备资产类型及查询条件统计每一个SBZCFLXDSBSL
     * /its-web/rest/device/countDeviceByCategoryIds
     */
    export namespace countDeviceByCategoryIds {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SBZCFLXDSBSL>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Ids,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据设备的查询条件统计每一个SBZCFLXDSBSL
     * /its-web/rest/device/countDeviceCategory
     */
    export namespace countDeviceCategory {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SBZCFLXDSBSL>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Device,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询项目下某个设备类型下的子类型的设备数量和在线状态统计
     * /its-web/rest/device/countDeviceTypeRunningList
     */
    export namespace countDeviceTypeRunningList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SBZCFLXDSBSLHZXSL>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SBZCFLXDSBSLHZXSL,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备在保状态统计
     * /its-web/rest/device/countExpirationStatus
     */
    export namespace countExpirationStatus {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.CountExpirationStatusDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.CountExpirationStatusDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除设备
     * /its-web/rest/device/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 通过设备名称获取设备列表
     * /its-web/rest/device/deviceList
     */
    export namespace deviceList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceQueryByNameDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 通过structure和编码查询设备列表
     * /its-web/rest/device/deviceListByCodeAndStructureId
     */
    export namespace deviceListByCodeAndStructureId {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.QueryDeviceDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据项目编码【方案】条件查询设备清单
     * /its-web/rest/device/deviceListByProjectCode
     */
    export namespace deviceListByProjectCode {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectCodeQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据项目编码【方案】条件查询设备清单,并取得所有通道信息
     * /its-web/rest/device/deviceListByProjectCodeAndChannel
     */
    export namespace deviceListByProjectCodeAndChannel {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SBHSBXTDXX>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SBZCBMCXDTO,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据大类codeList分页查询设备
     * /its-web/rest/device/deviceListByTypeCodeList
     */
    export namespace deviceListByTypeCodeList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DeviceQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取表的扩展字段定义
     * /its-web/rest/device/extAttrDefinitions
     */
    export namespace extAttrDefinitions {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableExt>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息列表
     * /its-web/rest/device/extListValues
     */
    export namespace extListValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息MAP
     * /its-web/rest/device/extMapValues
     */
    export namespace extMapValues {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, string>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取绑定关联关系的设备列表
     * /its-web/rest/device/getBindDevices
     */
    export namespace getBindDevices {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SBGLGXFHDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取设备信息
     * /its-web/rest/device/getDevice
     */
    export namespace getDevice {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DeviceQueryDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据psn获取设备列表
     * /its-web/rest/device/getDeviceByPsn
     */
    export namespace getDeviceByPsn {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceChannelDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceMeasureVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取设备列表
     * /its-web/rest/device/getDevices
     */
    export namespace getDevices {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备列表查询，分页查询
     * /its-web/rest/device/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DeviceQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据设备类别获取设备列表，并根据里程号排序
     * /its-web/rest/device/listWithDeviceTypeCode
     */
    export namespace listWithDeviceTypeCode {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DeviceQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询设备信息，网关标识条件
     * /its-web/rest/device/pageDeviceList
     */
    export namespace pageDeviceList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DeviceQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据设备编码查询设备信息
     * /its-web/rest/device/queryDeviceByCode
     */
    export namespace queryDeviceByCode {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DeviceQueryDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MechatronicsTopicVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据设备类型查询下设备信息和空间信息
     * /its-web/rest/device/queryDeviceListByType
     */
    export namespace queryDeviceListByType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceAndStructureDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除扩展字段定义，编码作唯一性,不级联删除扩展属性值
     * /its-web/rest/device/removeExtDefinition
     */
    export namespace removeExtDefinition {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除记录扩展属性值，通过唯一编码
     * /its-web/rest/device/removeExtValue
     */
    export namespace removeExtValue {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExtRemoveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 添加/保存设备信息
     * /its-web/rest/device/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<Required<api.Device>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Device,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存修改通道
     * /its-web/rest/device/saveChannel
     */
    export namespace saveChannel {
      export type ResponseType = Promise<api.ResultForm<Required<api.Channel>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Channel,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存测控通道及报警阈值
     * /its-web/rest/device/saveChannelAndChannelAlertConfig
     */
    export namespace saveChannelAndChannelAlertConfig {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ChannelAndChannelAlertConfigDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备文档新增/修改
     * /its-web/rest/device/saveDevicesDoc
     */
    export namespace saveDevicesDoc {
      export class Params {
        /** delIds */
        delIds?: Array<number>;
        /** deviceId */
        deviceId?: number;
        /** docId */
        docId?: number;
      }

      export type ResponseType = Promise<api.ResultForm<Required<api.Device>>>;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备图片新增/修改
     * /its-web/rest/device/saveDevicesImageDoc
     */
    export namespace saveDevicesImageDoc {
      export class Params {
        /** delIds */
        delIds?: Array<number>;
        /** deviceId */
        deviceId?: number;
        /** imageDocId */
        imageDocId?: number;
      }

      export type ResponseType = Promise<api.ResultForm<Required<api.Device>>>;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存扩展字段定义，编码作唯一性
     * /its-web/rest/device/saveExtDefinition
     */
    export namespace saveExtDefinition {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存记录扩展属性值
     * /its-web/rest/device/saveExtValue
     */
    export namespace saveExtValue {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableRecordExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量保存记录扩展属性值
     * /its-web/rest/device/saveExtValues
     */
    export namespace postSaveExtValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.TableRecordExt>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 同步设备默认报警配置
     * /its-web/rest/device/syncDefaultAlertConfig
     */
    export namespace syncDefaultAlertConfig {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据PSN更新设备信息
     * /its-web/rest/device/updateByPsn
     */
    export namespace updateByPsn {
      export type ResponseType = Promise<api.ResultForm<ObjectMap>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Device,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 更新保存设备视口
     * /its-web/rest/device/updateViewpoint
     */
    export namespace updateViewpoint {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ViewpointUpdateDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 设备系统表管理
   */
  export namespace deviceSystemRest {
    /**
     * 删除单条记录
     * /its-web/rest/deviceSystem/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条记录
     * /its-web/rest/deviceSystem/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DeviceSystem>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取子节点
     * /its-web/rest/deviceSystem/getChildren
     */
    export namespace getChildren {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceSystem>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取所有叶子节点
     * /its-web/rest/deviceSystem/getLeafs
     */
    export namespace getLeafs {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceSystem>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 机电系统列表
     * /its-web/rest/deviceSystem/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceSystem>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceSystem,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 机电系统根节点清单
     * /its-web/rest/deviceSystem/rootList
     */
    export namespace rootList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceSystem>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 保存记录，带图片上传
     * /its-web/rest/deviceSystem/save
     */
    export namespace save {
      export class Params {
        /** 通用字段：编码 */
        code?: string;
        /** delIds */
        delIds?: Array<number>;
        /** 设备id */
        deviceId?: number;
        /** 设备类型关联id */
        deviceTypeId?: number;
        /** 图片id */
        docId?: number;
        /** 是否叶子节点 */
        leaf?: boolean;
        /** 通用字段：名称 */
        name?: string;
        /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
        parentId?: number;
        /** 重要度 */
        priority?: string;
        /** 项目id */
        projectId?: number;
        /** 描述 */
        remark?: string;
        /** 通用字段：数据状态，1用作逻辑删除 */
        state?: number;
        /** 树结构ID，系统自动组织生成 */
        treeId?: string;
        /** 树结构层级，系统自动组织生成 */
        treeLevel?: number;
        /** 单位 */
        unit?: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<Required<api.DeviceSystem>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存记录
     * /its-web/rest/deviceSystem/saveEntity
     */
    export namespace saveEntity {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DeviceSystem>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceSystem,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 异步树加载
     * /its-web/rest/deviceSystem/treeData
     */
    export namespace treeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TreeNode<Required<api.DeviceSystem>>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TreeCondition,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 设备类型管理
   */
  export namespace deviceTypeRest {
    /**
     * 设备类型的删除
     * /its-web/rest/deviceType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 测点的删除
     * /its-web/rest/deviceType/deleteMeasure
     */
    export namespace deleteMeasure {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 机电设备类型列表
     * /its-web/rest/deviceType/deviceTypeList
     */
    export namespace deviceTypeList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceTypeQueryDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DeviceTypeQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询设备类型小类
     * /its-web/rest/deviceType/findSonList
     */
    export namespace findSonList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceType>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 根据ID或CODE获取设备类型信息+
     * /its-web/rest/deviceType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DeviceType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceType,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据项目ID查询设备类型
     * /its-web/rest/deviceType/getDeviceType
     */
    export namespace getDeviceType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectDeviceTypeQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单个测点
     * /its-web/rest/deviceType/getMeasure
     */
    export namespace getMeasure {
      export type ResponseType = Promise<api.ResultForm<ObjectMap>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单个测点及测点配置
     * /its-web/rest/deviceType/getMeasureAndConfig
     */
    export namespace getMeasureAndConfig {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.MeasureAndConfigDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据通道获取测点
     * /its-web/rest/deviceType/getMeasureForChannel
     */
    export namespace getMeasureForChannel {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.MeasureAndChannelDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceMeasureVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 大类小类列表查询
     * /its-web/rest/deviceType/getParentOrSonList
     */
    export namespace getParentOrSonList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DeviceTypeQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 用父类型ID查子类型列表
     * /its-web/rest/deviceType/getSonListByParentId
     */
    export namespace getSonListByParentId {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DeviceTypeQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备类型分页列表查询
     * /its-web/rest/deviceType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.DeviceType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DeviceType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据设施查询设备类型
     * /its-web/rest/deviceType/listByStructureId
     */
    export namespace listByStructureId {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Device,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备类型列表查询
     * /its-web/rest/deviceType/listChildrenAndParent
     */
    export namespace listChildrenAndParent {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceType,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询设备的测点列表
     * /its-web/rest/deviceType/measureList
     */
    export namespace measureList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.MeasurePoint>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MeasurePointQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询测点列表
     * /its-web/rest/deviceType/pageMeasure
     */
    export namespace pageMeasure {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.MeasurePoint>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.MeasurePoint>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备类型的保存和修改
     * /its-web/rest/deviceType/save
     */
    export namespace save {
      export class Params {
        /** 通用字段：编码 */
        code?: string;
        /** 创建时间【创建时间】 */
        createTime?: string;
        /** delIds */
        delIds?: Array<number>;
        /** 文档ID【文档ID】 */
        docId?: number;
        /** 附加字段1【附加字段,项目自己维护】 */
        ex1?: string;
        /** 附加字段2【】 */
        ex2?: string;
        /** 是否叶子节点 */
        leaf?: boolean;
        /** 监测设备【监测设备】 */
        monitorEquipment?: string;
        /** 通用字段：名称 */
        name?: string;
        /** 父节点编码【父节点编码】 */
        parentCode?: string;
        /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
        parentId?: number;
        /** 父节点名称【父节点名称】 */
        parentName?: string;
        /** 备注【备注】 */
        remark?: string;
        /** 通用字段：数据状态，1用作逻辑删除 */
        state?: number;
        /** 树结构ID，系统自动组织生成 */
        treeId?: string;
        /** 树结构层级，系统自动组织生成 */
        treeLevel?: number;
      }

      export type ResponseType = Promise<
        api.ResultForm<Required<api.DeviceType>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存设备类型
     * /its-web/rest/deviceType/saveDeviceType
     */
    export namespace saveDeviceType {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DeviceType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceType,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 测点列表保存和修改
     * /its-web/rest/deviceType/saveMeasure
     */
    export namespace saveMeasure {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.MeasurePoint>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MeasurePoint,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存测点及报警阈值
     * /its-web/rest/deviceType/saveMeasureAndAlertPointConfig
     */
    export namespace saveMeasureAndAlertPointConfig {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.MeasurePoint>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MeasureAndAlertPointConfigDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存测点及测点配置
     * /its-web/rest/deviceType/saveMeasureAndConfig
     */
    export namespace saveMeasureAndConfig {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.MeasurePoint>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MeasureAndConfigDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 变量保存和修改
     * /its-web/rest/deviceType/saveVariable
     */
    export namespace saveVariable {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.MeasurePoint>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MeasurePoint,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 上传测点列表
     * /its-web/rest/deviceType/uploadMeasure
     */
    export namespace uploadMeasure {
      export type ResponseType = Promise<api.ResultForm<ObjectMap>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }
  }

  /**
   * 数据字典查询和树形结构
   */
  export namespace dicRest {
    /**
     * 删除字典节点
     * /its-web/rest/dic/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取节点
     * /its-web/rest/dic/get
     */
    export namespace get {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysDic>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取子节点
     * /its-web/rest/dic/getChildren
     */
    export namespace getChildren {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysDic>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取Map
     * /its-web/rest/dic/getDicMap
     */
    export namespace getDicMap {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, Array<Required<api.SysDic>>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 数据字典结构树
     * /its-web/rest/dic/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysDic>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 数据字典根节点清单
     * /its-web/rest/dic/rootList
     */
    export namespace rootList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysDic>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 保存或修改数据字典
     * /its-web/rest/dic/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysDic>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysDic,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 数据下移
     * /its-web/rest/dic/updateToDown
     */
    export namespace updateToDown {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 数据上移
     * /its-web/rest/dic/updateToUp
     */
    export namespace updateToUp {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 文档管理
   */
  export namespace docRest {
    /**
     * 获取文档列表【docId】
     * /its-web/rest/doc/attachList
     */
    export namespace attachList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DocAttach>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DocIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条文档目录
     * /its-web/rest/doc/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除附件
     * /its-web/rest/doc/deleteAttach
     */
    export namespace deleteAttach {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除文档
     * /its-web/rest/doc/deleteDocInfo
     */
    export namespace deleteDocInfo {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取文档列表【docCode】
     * /its-web/rest/doc/docAttachList
     */
    export namespace docAttachList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DocAttach>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DocCodeDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条文档目录
     * /its-web/rest/doc/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DocCategory>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据分类id和docId查文件
     * /its-web/rest/doc/getAttachListByIds
     */
    export namespace getAttachListByIds {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DocAttach>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DocDownloadDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单个文档
     * /its-web/rest/doc/getDocInfo
     */
    export namespace getDocInfo {
      export type ResponseType = Promise<api.ResultForm<Required<api.DocInfo>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取目录下的文档列表
     * /its-web/rest/doc/getDocInfoList
     */
    export namespace getDocInfoList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DocInfo>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 初始化单文件分片上传
     * /its-web/rest/doc/initMultipartUpload
     */
    export namespace initMultipartUpload {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DocAttachDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DocAttachDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询文档目录列表
     * /its-web/rest/doc/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.DocCategory>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DocCategory>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取目录下的文档和子目录
     * /its-web/rest/doc/listSubCategoryAndAttach
     */
    export namespace listSubCategoryAndAttach {
      export type ResponseType = Promise<api.ResultForm<Array>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DocQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移动或拷贝文档目录或文档
     * /its-web/rest/doc/move
     */
    export namespace move {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DocMoveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存文档目录
     * /its-web/rest/doc/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DocCategory,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存文档
     * /its-web/rest/doc/saveDocInfo
     */
    export namespace saveDocInfo {
      export type ResponseType = Promise<api.ResultForm<Required<api.DocInfo>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DocInfo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取系统文档服务器的地址
     * /its-web/rest/doc/serverUrl
     */
    export namespace docServerUrl {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 文档目录异步树加载
     * /its-web/rest/doc/treeData
     */
    export namespace treeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TreeNode<Required<api.DocCategory>>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TreeCondition,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 文档目录节点置底
     * /its-web/rest/doc/updateToBottom
     */
    export namespace updateToBottom {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 文档目录数据下移
     * /its-web/rest/doc/updateToDown
     */
    export namespace updateToDown {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 文档目录数据降级
     * /its-web/rest/doc/updateToDownLevel
     */
    export namespace updateToDownLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 文档目录节点置顶
     * /its-web/rest/doc/updateToTop
     */
    export namespace updateToTop {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 文档目录数据上移
     * /its-web/rest/doc/updateToUp
     */
    export namespace updateToUp {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 文档目录数据升级
     * /its-web/rest/doc/updateToUpLevel
     */
    export namespace updateToUpLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 多文档上传"attach", Long docId, Long[] delIds
     * /its-web/rest/doc/uploadDoc
     */
    export namespace uploadDoc {
      export class Params {
        /** delIds */
        delIds?: Array<number>;
        /** docCategoryCode */
        docCategoryCode?: string;
        /** docCategoryId */
        docCategoryId?: number;
        /** docId */
        docId?: number;
        /** expiredTime */
        expiredTime?: number;
        /** projectId */
        projectId?: number;
      }

      export type ResponseType = Promise<api.ResultForm<Required<api.DocInfo>>>;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 只支持单文件上传更新版本"attach", Long docId, Long[] delIds
     * /its-web/rest/doc/uploadDocAddVersion
     */
    export namespace uploadDocAddVersion {
      export class Params {
        /** delIds */
        delIds?: Array<number>;
        /** docCategoryCode */
        docCategoryCode?: string;
        /** docCategoryId */
        docCategoryId?: number;
        /** docId */
        docId?: number;
        /** expiredTime */
        expiredTime?: number;
        /** projectId */
        projectId?: number;
      }

      export type ResponseType = Promise<api.ResultForm<Required<api.DocInfo>>>;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 单文件上传 "attach"
     * /its-web/rest/doc/uploadFile
     */
    export namespace uploadFile {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 单上传图片 "attach"
     * /its-web/rest/doc/uploadImg
     */
    export namespace uploadImg {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 上传分片 "chunk", String uploadId, Integer chunkIndex"
     * /its-web/rest/doc/uploadPart
     */
    export namespace uploadPart {
      export class Params {
        /** 分片数量 */
        chunkCount?: number;
        /** 分片索引【从1开始】 */
        chunkIndex?: number;
        /** 分片大小【>5M】 */
        chunkSize?: number;
        /** 通用字段：编码 */
        code?: string;
        /** 附件文件类型 */
        contentType?: string;
        /** 文档目录code */
        docCategoryCode?: string;
        /** 文档目录id */
        docCategoryId?: number;
        /** 文档ID */
        docInfoId?: number;
        /** 失效时间【-1表示不失效】 */
        expiredTime?: number;
        /** 附件存储名称 */
        fileName?: string;
        /** 纬度 */
        latitude?: number;
        /** 附件大小（比特） */
        length?: number;
        /** 经度 */
        longitude?: number;
        /** 通用字段：名称 */
        name?: string;
        /** 附件原始名称 */
        originalFileName?: string;
        /** 文件原始路径 */
        originalPath?: string;
        /** 项目id */
        projectId?: number;
        /** 通用字段：数据状态，1用作逻辑删除 */
        state?: number;
        /** 修改时间 */
        updateDate?: string;
        /** 修改用户 */
        updateUser?: string;
        /** 修改用户ID */
        updateUserId?: number;
        /** 已上传分片编号 */
        uploadedChunks?: Array<number>;
        /** 分片上传id */
        uploadId?: string;
        /** 版本 */
        version?: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<Required<api.DocAttachDto>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 打包下载
     * /its-web/rest/doc/zipDownload
     */
    export namespace zipDownload {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DocDownloadDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 值班人员关联 CRUD数据管理
   */
  export namespace dutyPersonnelAssociationRest {
    /**
     * 删除单条值班人员关联
     * /its-web/rest/dutyPersonnelAssociation/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条值班人员关联
     * /its-web/rest/dutyPersonnelAssociation/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DutyPersonnelAssociation>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询值班人员关联列表
     * /its-web/rest/dutyPersonnelAssociation/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.DutyPersonnelAssociation>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DutyPersonnelAssociation>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存值班人员关联
     * /its-web/rest/dutyPersonnelAssociation/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DutyPersonnelAssociation>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DutyPersonnelAssociation,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 动态权限认证相关接口
   */
  export namespace dynamicAuth {
    /**
     * 给dynamic绑定相关的Privilege
     * /its-web/rest/dynamic/auth/bindPrivileges
     */
    export namespace bindPrivileges {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DynamicPrivilegesBindDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 选择需要的控制的controller 方法
     * /its-web/rest/dynamic/auth/checkAuthMethod
     */
    export namespace checkAuthMethod {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Ids,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 通过权限id获取所有的动态权限接口信息
     * /its-web/rest/dynamic/auth/getDynamicAuthsByPrivilegeId
     */
    export namespace getDynamicAuthsByPrivilegeId {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysDynamicAuth>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PrivilegeIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取所有controller的list
     * /its-web/rest/dynamic/auth/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysDynamicAuth>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.CheckedDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 修改登录权限
     * /its-web/rest/dynamic/auth/modifyLoginAuth
     */
    export namespace modifyLoginAuth {
      export type ResponseType = Promise<object>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DynamicAuthUpdateDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件相关直播设备 CRUD数据管理
   */
  export namespace eventRelatedLiveDeviceRest {
    /**
     * 删除单条事件相关直播设备
     * /its-web/rest/eventRelatedLiveDevice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件相关直播设备
     * /its-web/rest/eventRelatedLiveDevice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.EventRelatedLiveDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件相关直播设备列表
     * /its-web/rest/eventRelatedLiveDevice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.EventRelatedLiveDevice>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.EventRelatedLiveDevice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件相关直播设备
     * /its-web/rest/eventRelatedLiveDevice/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.EventRelatedLiveDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EventRelatedLiveDevice,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 日志管理
   */
  export namespace logRest {
    /**
     * 日志查询，分页查询
     * /its-web/rest/log/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.AuditLog>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.AuditLogQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 供应商管理
   */
  export namespace manufacturerRest {
    /**
     * 删除供应商
     * /its-web/rest/manufacturer/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除产品型号
     * /its-web/rest/manufacturer/deleteProduct
     */
    export namespace deleteProduct {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 供应商分页列表查询
     * /its-web/rest/manufacturer/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.Manufacturer>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.Manufacturer>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 供应商查询
     * /its-web/rest/manufacturer/manufacturerList
     */
    export namespace manufacturerList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Manufacturer>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceTypeIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 产品型号列表查询
     * /its-web/rest/manufacturer/productList
     */
    export namespace productList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ProductWrapDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.Product>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 供应商保存和修改
     * /its-web/rest/manufacturer/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.Manufacturer>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Manufacturer,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 产品型号保存和修改
     * /its-web/rest/manufacturer/saveProduct
     */
    export namespace saveProduct {
      export type ResponseType = Promise<api.ResultForm<Required<api.Product>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Product,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 机电运行专题
   */
  export namespace mechatronicsTopicRest {
    /**
     * 设备监测数据
     * /its-web/rest/mechatronicsTopic/deviceMeasureData
     */
    export namespace deviceMeasureData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceCategoryDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MechatronicsTopicVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 机电运行
     * /its-web/rest/mechatronicsTopic/electromechanicalOperation
     */
    export namespace electromechanicalOperation {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ElectromechanicalOperationDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MechatronicsTopicVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备类别
     * /its-web/rest/mechatronicsTopic/getDeviceCategory
     */
    export namespace getDeviceCategory {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceCategoryDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MechatronicsTopicVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备平均无故障时间
     * /its-web/rest/mechatronicsTopic/meanTimeBetweenFailuresOfEquipment
     */
    export namespace meanTimeBetweenFailuresOfEquipment {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ElectromechanicalStatusDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MechatronicsTopicVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 二维里程条设备
     * /its-web/rest/mechatronicsTopic/twoDimensionalMileageDevice
     */
    export namespace twoDimensionalMileageDevice {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DeviceQueryDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MechatronicsTopicVo,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 站内信接口
   */
  export namespace messageRest {
    /**
     * 逻辑删除站内消息
     * /its-web/rest/message/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 站内信分页列表查询
     * /its-web/rest/message/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysMessageText>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysMessageText>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 阅读消息
     * /its-web/rest/message/read
     */
    export namespace read {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysMessageText>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 发送系统消息，无接收用户列表标识对全体有效用户
     * /its-web/rest/message/sendSysMessage
     */
    export namespace sendSysMessage {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysMessageSendDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 未读消息数量
     * /its-web/rest/message/unreadNum
     */
    export namespace unreadNum {
      export type ResponseType = Promise<api.ResultForm<number>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 监测数据查询接口
   */
  export namespace monitorRest {
    /**
     * 批量发送设备控制指令
     * /its-web/rest/monitor/batchControlSendByLogId
     */
    export namespace batchControlSend {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Ids,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备控制通道历史执executeTheListOnline行记录
     * /its-web/rest/monitor/channelControlLog
     */
    export namespace channelControlLog {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ChannelControlLog>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ChannelControlLogReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取通道第一帧数据
     * /its-web/rest/monitor/channelFirstData
     */
    export namespace channelFirstData {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SingleChannelDataDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TimeDataQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单通道历史数据，兼容统计查询
     * /its-web/rest/monitor/channelHisData
     */
    export namespace channelHisData {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ArrayChannelDataDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DurantQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取通道历史数据，兼容统计查询
     * /its-web/rest/monitor/channelHisDataByCode
     */
    export namespace channelHisDataByCode {
      export type ResponseType = Promise<
        api.ResultForm<Array<ObjectMap<string, ObjectMap>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ChannelDataQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取通道最新一帧数据
     * /its-web/rest/monitor/channelLastData
     */
    export namespace channelLastData {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SingleChannelDataDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TimeDataQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取设备ID时间点前最新的一条数据
     * /its-web/rest/monitor/deviceLastData
     */
    export namespace deviceLastData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SingleChannelDataDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TimeDataQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取设备ID时间点前最新的一条数据包括
     * /its-web/rest/monitor/deviceLastOneData
     */
    export namespace deviceLastOneData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SingleChannelDataDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TimeDataQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 机电设备在线执行列表
     * /its-web/rest/monitor/executeTheListOnline
     */
    export namespace executeTheListOnline {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ExecuteTheListOnlineDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ChannelControlLogReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据事件id查询机电设备在线执行列表
     * /its-web/rest/monitor/executeTheListOnlineById
     */
    export namespace executeTheListOnlineById {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ExecuteTheListOnlineDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.Id>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 通过计算表达式来查询历史数据，需包含周期统计：(CH_1+CH_2)/2
     * /its-web/rest/monitor/expressionHisData
     */
    export namespace expressionHisData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.MonitorDataDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DurantExpressionQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据遥控/遥调通道Id获取对应遥信/遥测通道Id
     * /its-web/rest/monitor/getMonitorChannelId
     */
    export namespace getMonitorChannelId {
      export type ResponseType = Promise<api.ResultForm<number>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取多通道第一帧数据
     * /its-web/rest/monitor/multiChannelFirstData
     */
    export namespace multiChannelFirstData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SingleChannelDataDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TimeDataMultiQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取多通道历史数据，兼容统计查询
     * /its-web/rest/monitor/multiChannelHisData
     */
    export namespace multiChannelHisData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ArrayChannelDataDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DurantMultiQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取多通道最新一帧数据
     * /its-web/rest/monitor/multiChannelLastData
     */
    export namespace multiChannelLastData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SingleChannelDataDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TimeDataMultiQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 发送设备控制指令
     * /its-web/rest/monitor/sendControlCommand
     */
    export namespace sendControlCommand {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ControlMessageDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 异步加载项目空间设备树
     * /its-web/rest/monitor/treeData
     */
    export namespace treeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TreeNode<ObjectMap>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TreeCondition,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 监测数据统计相关接口
   */
  export namespace monitorStats {
    /**
     * 统计能源使用情况,返回单楼层数据
     * /its-web/rest/monitorStats/energyUse
     */
    export namespace energyUse {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.EnergyUseDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StatsQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计用能占比分析,单测点单月不同楼栋的用量
     * /its-web/rest/monitorStats/energyUseAnalyze
     */
    export namespace energyUseAnalyze {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.EnergyUseDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StatsQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 当天时间范围父级空间下设备监测量差值合计
     * /its-web/rest/monitorStats/energyUseToday
     */
    export namespace energyUseToday {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ArrayChannelDataDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StatsQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计能源使用情况,返回单条数据，楼栋或楼层
     * /its-web/rest/monitorStats/energyUses
     */
    export namespace energyUses {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.EnergyUseDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StatsQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计某个区域的环境监测数据
     * /its-web/rest/monitorStats/environmentalData
     */
    export namespace environmentalData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.EnvironmentalDataDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StatsQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 单设备传感日数据时间范围均值
     * /its-web/rest/monitorStats/environmentalDataAnalyze
     */
    export namespace environmentalDataAnalyze {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ArrayChannelDataDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StatsQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 运营报警opAlert CRUD数据管理
   */
  export namespace opAlertRest {
    /**
     * 获取隧道报警信息列表
     * /its-web/rest/opAlert/alertLargeScreenList
     */
    export namespace alertLargeScreenList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertLargeScreenListDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertSectionReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 关联已有事件/事件关联报警
     * /its-web/rest/opAlert/bindEvent
     */
    export namespace bindEvent {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertBindEventDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按设备类型统计报警次数
     * /its-web/rest/opAlert/countAlertByDeviceType
     */
    export namespace countAlertByDeviceType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按车辆类型统计报警次数
     * /its-web/rest/opAlert/countAlertByVehicleType
     */
    export namespace countAlertByVehicleType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按设备top5统计报警次数
     * /its-web/rest/opAlert/countAlertDeviceTop
     */
    export namespace countAlertDeviceTop {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按多级报警级别统计报警次数
     * /its-web/rest/opAlert/countAlertLevel
     */
    export namespace countAlertLevel {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpAlertLevelDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按空间top5统计报警次数
     * /its-web/rest/opAlert/countAlertStructureTop
     */
    export namespace countAlertStructureTop {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按报警来源类型统计报警次数
     * /its-web/rest/opAlert/countBySourceType
     */
    export namespace countBySourceType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertDealStatusDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertDealStatusDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按报警处置状态统计报警次数
     * /its-web/rest/opAlert/countDealStatus
     */
    export namespace countAlertStatus {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpAlertDealStatusDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 3D孪生大屏报警清单
     * /its-web/rest/opAlert/countLargeScreenList
     */
    export namespace countLargeScreenList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpAlertLargeScreenListDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpAlertLargeScreenVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 3D孪生大屏二维里程条统计
     * /its-web/rest/opAlert/countMileage
     */
    export namespace countMileage {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertCountMileageDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertLargeScreenVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 3D孪生大屏月度报警增减趋势
     * /its-web/rest/opAlert/countMonth
     */
    export namespace countMonth {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertCountMonthDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertLargeScreenVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 3D孪生大屏月度报警增减趋势对比
     * /its-web/rest/opAlert/countMonthContrast
     */
    export namespace countMonthContrast {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpAlertMonthContrastDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertLargeScreenVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计当日/昨天按特殊路段报警
     * /its-web/rest/opAlert/countSectionOpAlert
     */
    export namespace countSectionOpAlert {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertSectionResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertSectionReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 3D孪生大屏报警类型统计
     * /its-web/rest/opAlert/countSourceType
     */
    export namespace countSourceType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertCountSourceTypeDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertLargeScreenVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按车辆违法类型统计报警次数
     * /its-web/rest/opAlert/countVehicleViolationTop
     */
    export namespace countVehicleViolationTop {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 3D孪生大屏报警年度统计分析
     * /its-web/rest/opAlert/countYear
     */
    export namespace countYear {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpAlertCountYearDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertLargeScreenVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 报警处置
     * /its-web/rest/opAlert/deal
     */
    export namespace deal {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertDealDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条运营报警
     * /its-web/rest/opAlert/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpAlertDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 3D孪生大屏报警详情
     * /its-web/rest/opAlert/getAlertInfo
     */
    export namespace getAlertInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpAlertInfoDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 3D孪生大屏报警提醒
     * /its-web/rest/opAlert/getAlertRemind
     */
    export namespace getAlertRemind {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpAlertLargeScreenListDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertLargeScreenVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询事件相关报警数据
     * /its-web/rest/opAlert/getListByOpEmergencyId
     */
    export namespace getListByOpEmergencyId {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpAlertInfoDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.Id>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询运营报警列表
     * /its-web/rest/opAlert/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpAlertDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpAlertDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存报警数据
     * /its-web/rest/opAlert/saveAndBack
     */
    export namespace saveAndBack {
      export type ResponseType = Promise<api.ResultForm<Required<api.OpAlert>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlert,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障车统计 CRUD数据管理
   */
  export namespace opBreakdownCarStatisticsRest {
    /**
     * 删除单条故障车统计
     * /its-web/rest/opBreakdownCarStatistics/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 故障车统计列表
     * /its-web/rest/opBreakdownCarStatistics/export
     */
    export namespace exporting {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpBreakdownCarStatisticsListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障车统计
     * /its-web/rest/opBreakdownCarStatistics/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpBreakdownCarStatisticsDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障车统计列表
     * /its-web/rest/opBreakdownCarStatistics/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpBreakdownCarStatisticsDto>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpBreakdownCarStatisticsListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障车统计
     * /its-web/rest/opBreakdownCarStatistics/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpBreakdownCarStatistics>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpBreakdownCarStatistics,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 里程桩号表 CRUD数据管理
   */
  export namespace opBtMileageRest {
    /**
     * 删除单条里程桩号表
     * /its-web/rest/opBtMileage/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条里程桩号表
     * /its-web/rest/opBtMileage/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpBtMileage>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询里程桩号表列表
     * /its-web/rest/opBtMileage/getList
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpBtMileage>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpBtMileage,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询里程桩号表列表
     * /its-web/rest/opBtMileage/list
     */
    export namespace postList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpBtMileage>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpBtMileage>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存里程桩号表
     * /its-web/rest/opBtMileage/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpBtMileage>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpBtMileage,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 控制命令模版表 CRUD数据管理
   */
  export namespace opControlCommandTemplateRest {
    /**
     * 删除单条控制命令模版表
     * /its-web/rest/opControlCommandTemplate/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条控制命令模版表
     * /its-web/rest/opControlCommandTemplate/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlCommandTemplate>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条控制命令模版关联的测点
     * /its-web/rest/opControlCommandTemplate/getDetail
     */
    export namespace getDetail {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpControlCommandPoint>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询控制命令模版表列表
     * /its-web/rest/opControlCommandTemplate/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpControlCommandTemplate>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpControlCommandTemplate>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询所有控制命令模版表列表
     * /its-web/rest/opControlCommandTemplate/listAll
     */
    export namespace listAll {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpControlCommandTemplate>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlCommandTemplate,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存控制命令模版表
     * /its-web/rest/opControlCommandTemplate/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlCommandTemplate>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlCommandTemplateDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 控制策略组合表 CRUD数据管理
   */
  export namespace opControlGroupRest {
    /**
     * 删除单条控制策略组合表
     * /its-web/rest/opControlGroup/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 复制多类策略组合配置
     * /its-web/rest/opControlGroup/duplicate
     */
    export namespace duplicate {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlGroupDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlGroup,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条控制策略组合表
     * /its-web/rest/opControlGroup/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlGroup>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取多类策略组合配置
     * /its-web/rest/opControlGroup/getConfig
     */
    export namespace getConfig {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlGroupDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlGroup,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询控制策略组合表列表
     * /its-web/rest/opControlGroup/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpControlGroup>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpControlGroup>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存控制策略组合表
     * /its-web/rest/opControlGroup/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlGroup>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlGroup,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存多类策略组合配置
     * /its-web/rest/opControlGroup/saveConfig
     */
    export namespace saveConfig {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlGroupDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlGroupDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 机电管控设备配置表 CRUD数据管理
   */
  export namespace opControlNormalDeviceConfigRest {
    /**
     * 删除单条机电管控设备配置表
     * /its-web/rest/opControlNormalDeviceConfig/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条机电管控设备配置表
     * /its-web/rest/opControlNormalDeviceConfig/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlNormalDeviceConfig>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询机电管控设备配置表列表
     * /its-web/rest/opControlNormalDeviceConfig/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpControlNormalDeviceConfig>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpControlNormalDeviceConfig>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存机电管控设备配置表
     * /its-web/rest/opControlNormalDeviceConfig/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlNormalDeviceConfig>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlNormalDeviceConfig,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 机电管控设备表 CRUD数据管理
   */
  export namespace opControlNormalDeviceRest {
    /**
     * 控制管控设备开关
     * /its-web/rest/opControlNormalDevice/controlDeviceSwitch
     */
    export namespace controlDeviceSwitch {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlNormalDevice,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取机电管控设备及配置列表
     * /its-web/rest/opControlNormalDevice/controlNormalAndConfigList
     */
    export namespace controlNormalAndConfigList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpControlNormalDeviceDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlNormalDevice,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 复制机电管控配置到其他设备
     * /its-web/rest/opControlNormalDevice/copyConfigToDevice
     */
    export namespace copyConfigToDevice {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlCopyToDeviceReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条机电管控设备表
     * /its-web/rest/opControlNormalDevice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单个机电管控设备及配置
     * /its-web/rest/opControlNormalDevice/deleteControlNormalAndConfig
     */
    export namespace deleteControlNormalAndConfig {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条机电管控设备表
     * /its-web/rest/opControlNormalDevice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlNormalDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询机电管控设备表列表
     * /its-web/rest/opControlNormalDevice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.NormalDeviceResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.NormalDeviceReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存编辑机电管控设备及配置
     * /its-web/rest/opControlNormalDevice/saveControlNormalAndConfig
     */
    export namespace saveControlNormalAndConfig {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlNormalDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlNormalAndConfigDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 设备控制队列表 CRUD数据管理
   */
  export namespace opControlQueueRest {
    /**
     * 设备直接添加至设备控制队列
     * /its-web/rest/opControlQueue/addByDevice
     */
    export namespace addByDevice {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AddQueueDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 通过策略添加至设备控制队列
     * /its-web/rest/opControlQueue/addByStrategy
     */
    export namespace addByStrategy {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.AddQueueDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.AddQueueDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量获取设备的最新发布模板信息
     * /its-web/rest/opControlQueue/batchQueryDeviceLatestData
     */
    export namespace batchQueryDeviceLatestData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpControlQueueTemplateInfoDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 编辑单设备的命令配置
     * /its-web/rest/opControlQueue/editConfig
     */
    export namespace editConfig {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlQueueDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条设备控制队列表
     * /its-web/rest/opControlQueue/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlQueue>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单设备的命令配置
     * /its-web/rest/opControlQueue/getConfig
     */
    export namespace getConfig {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpControlRuCommand>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlQueue,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取设备操作日志
     * /its-web/rest/opControlQueue/getLogs
     */
    export namespace getLogs {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpControlQueue>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpControlQueueQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取策略使用统计次数
     * /its-web/rest/opControlQueue/getStrategyUsageCountByType
     */
    export namespace getStrategyUsageCountByType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.StrategyUsageCountByTypeResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StrategyUsageCountByTypeResDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询设备控制队列表列表
     * /its-web/rest/opControlQueue/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpControlQueue>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpControlQueue>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询所有在队列中的设备
     * /its-web/rest/opControlQueue/listAll
     */
    export namespace listAll {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpControlDeviceDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlQueue,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移出设备控制队列
     * /its-web/rest/opControlQueue/remove
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 机电实时管控 CRUD数据管理
   */
  export namespace opControlRealTimeDevice {
    /**
     * 批量发送设备复位指令
     * /its-web/rest/opControlRealTime/batchControlReset
     */
    export namespace batchControlReset {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.BatchControlMessageResDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BatchControlMessageReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量发送设备控制指令
     * /its-web/rest/opControlRealTime/batchControlSend
     */
    export namespace batchControlSend {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.BatchControlMessageResDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BatchControlMessageReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量发送设备复位指令
     * /its-web/rest/opControlRealTime/batchResetList
     */
    export namespace batchResetList {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.BatchControlMessageResDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ResetCountReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页控制记录
     * /its-web/rest/opControlRealTime/controlRecordList
     */
    export namespace controlRecordList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpControlRecordReqDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpControlRecordReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计报警数量By预设结构图
     * /its-web/rest/opControlRealTime/countAlertByPreset
     */
    export namespace countAlertByPreset {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.StructureAlertResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StructureAlertReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 待复位统计
     * /its-web/rest/opControlRealTime/resetCount
     */
    export namespace resetCount {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ResetCountResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ResetCountReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 待复位列表
     * /its-web/rest/opControlRealTime/resetList
     */
    export namespace resetList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ChannelControlLogDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ResetCountReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 控制策略表 CRUD数据管理
   */
  export namespace opControlStrategyRest {
    /**
     * 删除单条控制策略表
     * /its-web/rest/opControlStrategy/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlStrategyDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 复制单类设备策略配置
     * /its-web/rest/opControlStrategy/duplicate
     */
    export namespace duplicate {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlStrategyDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlStrategy,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条控制策略表
     * /its-web/rest/opControlStrategy/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlStrategy>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单类设备策略配置
     * /its-web/rest/opControlStrategy/getConfig
     */
    export namespace getConfig {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlStrategyDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询控制策略表列表
     * /its-web/rest/opControlStrategy/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpControlStrategy>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpControlStrategy>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存控制策略表
     * /its-web/rest/opControlStrategy/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlStrategy>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlStrategy,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存单类设备策略配置
     * /its-web/rest/opControlStrategy/saveConfig
     */
    export namespace saveConfig {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlStrategyDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlStrategyDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 设备控制任务表 CRUD数据管理
   */
  export namespace opControlTaskRest {
    /**
     * 设备控制通道历史执行记录
     * /its-web/rest/opControlTask/channelControlLogByTask
     */
    export namespace channelControlLogByTask {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ChannelControlLog>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ChannelControlLogByTaskReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条设备控制任务表
     * /its-web/rest/opControlTask/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条设备控制任务表
     * /its-web/rest/opControlTask/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlTask>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取设备控制任务详情
     * /its-web/rest/opControlTask/getDetail
     */
    export namespace getDetail {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpControlDeviceDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlTaskDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询设备控制任务表列表
     * /its-web/rest/opControlTask/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpControlTaskDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpControlTaskDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存设备控制任务表
     * /its-web/rest/opControlTask/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpControlTaskResDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpControlTaskDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 模板参数数据表 CRUD数据管理
   */
  export namespace opCtrlcmdTemplateParamRest {
    /**
     * 删除单条模板参数数据表
     * /its-web/rest/opCtrlcmdTemplateParam/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条模板参数数据表
     * /its-web/rest/opCtrlcmdTemplateParam/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpCtrlcmdTemplateParam>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询模板参数数据表列表
     * /its-web/rest/opCtrlcmdTemplateParam/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpCtrlcmdTemplateParam>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpCtrlcmdTemplateParam>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存模板参数数据表
     * /its-web/rest/opCtrlcmdTemplateParam/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpCtrlcmdTemplateParam>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpCtrlcmdTemplateParam,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 模板图片表 CRUD数据管理
   */
  export namespace opCtrlcmdTemplatePicRest {
    /**
     * 删除单条模板图片表
     * /its-web/rest/opCtrlcmdTemplatePic/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条模板图片表
     * /its-web/rest/opCtrlcmdTemplatePic/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpCtrlcmdTemplatePic>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取多条模板图片表
     * /its-web/rest/opCtrlcmdTemplatePic/getPics
     */
    export namespace getPics {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpCtrlcmdTemplatePic>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询模板图片表列表
     * /its-web/rest/opCtrlcmdTemplatePic/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpCtrlcmdTemplatePic>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpCtrlcmdTemplatePic>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存模板图片表
     * /its-web/rest/opCtrlcmdTemplatePic/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpCtrlcmdTemplatePic>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpCtrlcmdTemplatePic,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 发布模板表 CRUD数据管理
   */
  export namespace opCtrlcmdTemplatePublishRest {
    /**
     * 删除单条发布模板表
     * /its-web/rest/opCtrlcmdTemplatePublish/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条发布模板表
     * /its-web/rest/opCtrlcmdTemplatePublish/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpCtrlcmdTemplatePublish>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询发布模板表列表
     * /its-web/rest/opCtrlcmdTemplatePublish/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpCtrlcmdTemplatePublish>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpCtrlcmdTemplatePublish>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存发布模板表
     * /its-web/rest/opCtrlcmdTemplatePublish/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpCtrlcmdTemplatePublish>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpCtrlcmdTemplatePublish,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障原因故障类型关联表 CRUD数据管理
   */
  export namespace opDiseaseCauseDieaseTypeRest {
    /**
     * 删除单条故障原因故障类型关联表
     * /its-web/rest/opDiseaseCauseDieaseType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障原因故障类型关联表
     * /its-web/rest/opDiseaseCauseDieaseType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseCauseDieaseType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障原因故障类型关联表列表
     * /its-web/rest/opDiseaseCauseDieaseType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseCauseDieaseType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseCauseDieaseType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障原因故障类型关联表
     * /its-web/rest/opDiseaseCauseDieaseType/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseCauseDieaseType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseCauseDieaseType,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障原因表 CRUD数据管理
   */
  export namespace opDiseaseCauseRest {
    /**
     * 关联故障原因和处理方式
     * /its-web/rest/opDiseaseCause/bind
     */
    export namespace bind {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DiseaseCauseHandleBindDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条故障原因及关联
     * /its-web/rest/opDiseaseCause/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条故障原因及关联
     * /its-web/rest/opDiseaseCause/deleteLinks
     */
    export namespace deleteLinks {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除多条故障原因及关联
     * /its-web/rest/opDiseaseCause/deleteMany
     */
    export namespace deleteMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 故障原因分析
     * /its-web/rest/opDiseaseCause/diseaseCauseAnalysis
     */
    export namespace diseaseCauseAnalysis {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DiseaseCauseAnalysisDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DiseaseCauseAnalysisDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障原因表
     * /its-web/rest/opDiseaseCause/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseCause>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取故障原因关联的处理方式
     * /its-web/rest/opDiseaseCause/getLink
     */
    export namespace getLinks {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpDiseaseHandle>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障原因表列表
     * /its-web/rest/opDiseaseCause/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseCause>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseCause>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障原因表
     * /its-web/rest/opDiseaseCause/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseCause>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseCause,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障处理方式故障原因关联表 CRUD数据管理
   */
  export namespace opDiseaseHandleCauseRest {
    /**
     * 删除单条故障处理方式故障原因关联表
     * /its-web/rest/opDiseaseHandleCause/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障处理方式故障原因关联表
     * /its-web/rest/opDiseaseHandleCause/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseHandleCause>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障处理方式故障原因关联表列表
     * /its-web/rest/opDiseaseHandleCause/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseHandleCause>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseHandleCause>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障处理方式故障原因关联表
     * /its-web/rest/opDiseaseHandleCause/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseHandleCause>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseHandleCause,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障处理方式表 CRUD数据管理
   */
  export namespace opDiseaseHandleRest {
    /**
     * 删除单条故障处理方式
     * /its-web/rest/opDiseaseHandle/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条故障处理方式
     * /its-web/rest/opDiseaseHandle/deleteLinks
     */
    export namespace deleteLinks {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除多条故障处理方式及关联
     * /its-web/rest/opDiseaseHandle/deleteMany
     */
    export namespace deleteMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障处理方式表
     * /its-web/rest/opDiseaseHandle/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseHandle>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障处理方式表列表
     * /its-web/rest/opDiseaseHandle/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseHandle>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseHandle>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障处理方式表
     * /its-web/rest/opDiseaseHandle/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseHandle>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseHandle,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障工单设施设备表 CRUD数据管理
   */
  export namespace opDiseaseOrderDeviceRest {
    /**
     * 删除单条故障工单设施设备表
     * /its-web/rest/opDiseaseOrderDevice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障工单设施设备表
     * /its-web/rest/opDiseaseOrderDevice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrderDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障工单设施设备表列表
     * /its-web/rest/opDiseaseOrderDevice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseOrderDevice>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseOrderDevice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障工单设施设备表
     * /its-web/rest/opDiseaseOrderDevice/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrderDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseOrderDevice,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障工单处理日志表 CRUD数据管理
   */
  export namespace opDiseaseOrderLogsRest {
    /**
     * 删除单条故障工单处理日志表
     * /its-web/rest/opDiseaseOrderLogs/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障工单处理日志表
     * /its-web/rest/opDiseaseOrderLogs/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrderLogs>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取故障工单日志
     * /its-web/rest/opDiseaseOrderLogs/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseOrderLogs>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseOrderLogs>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障工单处理日志表
     * /its-web/rest/opDiseaseOrderLogs/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrderLogs>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseOrderLogs,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 设备故障/设施病害联系单 CRUD数据管理
   */
  export namespace opDiseaseOrderRelateRest {
    /**
     * 删除设备故障/设施病害联系单
     * /its-web/rest/opDiseaseOrderRelate/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按资产设备分类查询设备列表和关联故障工单
     * /its-web/rest/opDiseaseOrderRelate/deviceList
     */
    export namespace getDeviceList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.DeviceListResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DeviceListReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备故障/设施病害联系单中止结束
     * /its-web/rest/opDiseaseOrderRelate/discontinue
     */
    export namespace discontinue {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseOrder,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询设备故障/设施病害联系单可接单列表(小程序)
     * /its-web/rest/opDiseaseOrderRelate/getAcceptList
     */
    export namespace getAcceptList {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpDiseaseOrderRelateListDto>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ProjectIdDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备故障/设施病害联系单详情
     * /its-web/rest/opDiseaseOrderRelate/getInfo
     */
    export namespace getInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrderRelateListDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询小型维修工单列表
     * /its-web/rest/opDiseaseOrderRelate/getList
     */
    export namespace getList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseOrder>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseOrder>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备故障/设施病害联系单设备故障列表
     * /its-web/rest/opDiseaseOrderRelate/getListByDevice
     */
    export namespace getListByDevice {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpDiseaseOrderRelateListDto>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DiseaseDeviceDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询设备故障/设施病害联系单处理中列表(小程序)
     * /its-web/rest/opDiseaseOrderRelate/getProcessingList
     */
    export namespace getProcessingList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpDiseaseOrderRelateListDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询设备故障/设施病害联系单
     * /its-web/rest/opDiseaseOrderRelate/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpDiseaseOrderRelateListDto>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseOrderRelateListParamDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备故障/设施病害联系单接单
     * /its-web/rest/opDiseaseOrderRelate/receive
     */
    export namespace receive {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备故障/设施病害联系单维修
     * /its-web/rest/opDiseaseOrderRelate/repair
     */
    export namespace repair {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseOrderRelateRepairDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存设备故障/设施病害联系单
     * /its-web/rest/opDiseaseOrderRelate/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseOrderRelateSaveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 添加维修工单
     * /its-web/rest/opDiseaseOrderRelate/saveDiseaseOrder
     */
    export namespace saveDiseaseOrder {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseOrder,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备故障/设施病害联系单设备故障统计
     * /its-web/rest/opDiseaseOrderRelate/statisticsDeviceFault
     */
    export namespace statisticsDeviceFault {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.StatisticsDiseaseOrderDeviceDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StatisticsDeviceFaultDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备故障/设施病害联系单维修状态统计
     * /its-web/rest/opDiseaseOrderRelate/statisticsRepairStatus
     */
    export namespace statisticsRepairStatus {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.StatisticsRepairStatusDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DiseaseCountStatusDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备故障/设施病害联系单转单
     * /its-web/rest/opDiseaseOrderRelate/transfer
     */
    export namespace transfer {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseOrderRelateTransferDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障工单表 CRUD数据管理
   */
  export namespace opDiseaseOrderRest {
    /**
     * 验收单条故障工单
     * /its-web/rest/opDiseaseOrder/accept
     */
    export namespace accept {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseOrderAccDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 验收多条故障工单
     * /its-web/rest/opDiseaseOrder/acceptMany
     */
    export namespace acceptMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseOrderAccManyDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分配报修工单
     * /its-web/rest/opDiseaseOrder/assign
     */
    export namespace assign {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BXGDFPCLRST,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条故障工单表
     * /its-web/rest/opDiseaseOrder/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除多条故障工单表
     * /its-web/rest/opDiseaseOrder/deleteMany
     */
    export namespace deleteMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障工单表
     * /its-web/rest/opDiseaseOrder/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取报修工单概况
     * /its-web/rest/opDiseaseOrder/getDiseaseOrdersStatus
     */
    export namespace getDiseaseOrdersStatus {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DiseaseOrdersStatusDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.JHGDTJdto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取报修占比情况
     * /its-web/rest/opDiseaseOrder/getDiseaseRatio
     */
    export namespace getDiseaseRatio {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpDiseaseRatioRetDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OrderStatisticDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条工单相关信息
     * /its-web/rest/opDiseaseOrder/getOrder
     */
    export namespace getOrder {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpOrderGetReturnDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取工单变化趋势
     * /its-web/rest/opDiseaseOrder/getOrderVariation
     */
    export namespace getOrderVariation {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpOrderVariationRetDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OrderStatisticDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障工单表列表
     * /its-web/rest/opDiseaseOrder/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseOrder>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseOrder>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询工单
     * /its-web/rest/opDiseaseOrder/listOrder
     */
    export namespace listOrder {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpOrder>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseOrder>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障工单表
     * /its-web/rest/opDiseaseOrder/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseOrder,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存工单表
     * /its-web/rest/opDiseaseOrder/saveOrder
     */
    export namespace saveOrder {
      export type ResponseType = Promise<api.ResultForm<Required<api.OpOrder>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.GZGDBCST,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障工单，通过设备id保存，通过设备id创建故障再保存
     * /its-web/rest/opDiseaseOrder/saveOrderByDevices
     */
    export namespace saveOrderByDevices {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.GZGDBCST,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 开始处理工单
     * /its-web/rest/opDiseaseOrder/startHandle
     */
    export namespace startHandle {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BXGDFPCLRST,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 提交报修处理结果
     * /its-web/rest/opDiseaseOrder/submitDiseaseExecute
     */
    export namespace submitDiseaseExecute {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BXCLJGTJST,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障参数 CRUD数据管理
   */
  export namespace opDiseaseParamRest {
    /**
     * 删除单条故障参数
     * /its-web/rest/opDiseaseParam/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障参数
     * /its-web/rest/opDiseaseParam/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseParam>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障参数列表
     * /its-web/rest/opDiseaseParam/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseParam>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseParam>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障参数
     * /its-web/rest/opDiseaseParam/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseParam>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseParam,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障病害表 CRUD数据管理
   */
  export namespace opDiseaseRest {
    /**
     * 删除单条故障病害表
     * /its-web/rest/opDisease/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 故障病害批量误报
     * /its-web/rest/opDisease/diseaseFalsePositive
     */
    export namespace diseaseFalsePositive {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.WBCCdto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 故障率统计
     * /its-web/rest/opDisease/failureRateCount
     */
    export namespace failureRateCount {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.StatisticsCountDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StatisticsCountDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 频繁故障区域
     * /its-web/rest/opDisease/frequentFailureArea
     */
    export namespace frequentFailureArea {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.FailureAreaDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.FailureAreaDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障病害表
     * /its-web/rest/opDisease/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDisease>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障病害和故障设备信息
     * /its-web/rest/opDisease/getOpDisease
     */
    export namespace getOpDisease {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.DiseaseDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障病害及工单相关信息列表
     * /its-web/rest/opDisease/listDisease
     */
    export namespace listDisease {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.GZBHLBXXXX>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDisease>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 故障上报
     * /its-web/rest/opDisease/report
     */
    export namespace report {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDisease>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDisease01,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障病害表
     * /its-web/rest/opDisease/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDisease>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDisease01,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障类型设施设备类关联表 CRUD数据管理
   */
  export namespace opDiseaseTypeDeviceTypeRest {
    /**
     * 删除单条故障类型设施设备类关联表
     * /its-web/rest/opDiseaseTypeDeviceType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障类型设施设备类关联表
     * /its-web/rest/opDiseaseTypeDeviceType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseTypeDeviceType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障类型设施设备类关联表列表
     * /its-web/rest/opDiseaseTypeDeviceType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseTypeDeviceType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseTypeDeviceType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障类型设施设备类关联表
     * /its-web/rest/opDiseaseTypeDeviceType/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseTypeDeviceType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseTypeDeviceType,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障等级故障原因关联表 CRUD数据管理
   */
  export namespace opDiseaseTypeLevelDiseaseCauseRest {
    /**
     * 删除单条故障等级故障原因关联表
     * /its-web/rest/opDiseaseTypeLevelDiseaseCause/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障等级故障原因关联表
     * /its-web/rest/opDiseaseTypeLevelDiseaseCause/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseTypeLevelDiseaseCause>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障等级故障原因关联表列表
     * /its-web/rest/opDiseaseTypeLevelDiseaseCause/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpDiseaseTypeLevelDiseaseCause>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseTypeLevelDiseaseCause>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障等级故障原因关联表
     * /its-web/rest/opDiseaseTypeLevelDiseaseCause/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseTypeLevelDiseaseCause>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseTypeLevelDiseaseCause,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障类型级别表 CRUD数据管理
   */
  export namespace opDiseaseTypeLevelRest {
    /**
     * 故障类型级别绑定故障原因
     * /its-web/rest/opDiseaseTypeLevel/bind
     */
    export namespace bind {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DiseaseLevelCauseBindDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条故障类型级别表
     * /its-web/rest/opDiseaseTypeLevel/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条故障类型级别表
     * /its-web/rest/opDiseaseTypeLevel/deleteLinks
     */
    export namespace deleteLinks {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障类型级别表
     * /its-web/rest/opDiseaseTypeLevel/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseTypeLevel>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障类型级别关联故障原因
     * /its-web/rest/opDiseaseTypeLevel/getLinks
     */
    export namespace getLinks {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpDiseaseCause>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障类型级别表列表
     * /its-web/rest/opDiseaseTypeLevel/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseTypeLevel>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseTypeLevel>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障类型级别表
     * /its-web/rest/opDiseaseTypeLevel/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseTypeLevel>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseTypeLevel,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障类型表 CRUD数据管理
   */
  export namespace opDiseaseTypeRest {
    /**
     * 绑定单条故障类型表
     * /its-web/rest/opDiseaseType/bind
     */
    export namespace bind {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.DeviceTypeStructureTypeBindDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计故障类型根据资产分类Id
     * /its-web/rest/opDiseaseType/countDiseaseTypeByCategory
     */
    export namespace countDiseaseTypeByCategory {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.DiseaseTypeCountResDto>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 删除单条故障类型表
     * /its-web/rest/opDiseaseType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量删除故障类型及其关联
     * /its-web/rest/opDiseaseType/deleteMany
     */
    export namespace deleteMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障类型表
     * /its-web/rest/opDiseaseType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取设施设备的故障类型
     * /its-web/rest/opDiseaseType/getDiseaseTypes
     */
    export namespace getDiseaseTypes {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpDiseaseType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysCategory,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障类型表列表
     * /its-web/rest/opDiseaseType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障类型和关联关系表列表
     * /its-web/rest/opDiseaseType/listDiseaseTypesByCategoryId
     */
    export namespace listDiseaseTypesByCategoryId {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpDiseaseType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障类型和关联关系表列表
     * /its-web/rest/opDiseaseType/listLinks
     */
    export namespace listLinks {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障类型表
     * /its-web/rest/opDiseaseType/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseType1,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障类型、参数和等级
     * /its-web/rest/opDiseaseType/saveAll
     */
    export namespace saveAll {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseType,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 故障类型空间分类关联表 CRUD数据管理
   */
  export namespace opDiseaseTypeStructureTypeRest {
    /**
     * 删除单条故障类型空间分类关联表
     * /its-web/rest/opDiseaseTypeStructureType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条故障类型空间分类关联表
     * /its-web/rest/opDiseaseTypeStructureType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseTypeStructureType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询故障类型空间分类关联表列表
     * /its-web/rest/opDiseaseTypeStructureType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpDiseaseTypeStructureType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseTypeStructureType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存故障类型空间分类关联表
     * /its-web/rest/opDiseaseTypeStructureType/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseTypeStructureType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseTypeStructureType,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 应急事件大屏
   */
  export namespace opEmergencyEventScreenRest {
    /**
     * 应急事件大屏-资源调度-调用清单明细
     * /its-web/rest/opEmergencyEventScreen/callListDetails
     */
    export namespace callListDetails {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.CallListDetailsDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.CallListDetailsVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急事件大屏-资源调度-应急车辆
     * /its-web/rest/opEmergencyEventScreen/emergencyCarOrDevice
     */
    export namespace emergencyCarOrDevice {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEquipment>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.EmergencyCarVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急事件大屏-应急指挥-监控设备列表
     * /its-web/rest/opEmergencyEventScreen/getWatchdogList
     */
    export namespace getWatchdogList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.WatchdogListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急事件大屏-资源调度-应急队伍-根据应急组织统计人员
     * /its-web/rest/opEmergencyEventScreen/personnelStatistics
     */
    export namespace personnelStatistics {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.PersonnelStatisticsDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急事件大屏-资源调用
     * /its-web/rest/opEmergencyEventScreen/resourceInvocation
     */
    export namespace resourceInvocation {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, number>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 应急工单流转日志表 CRUD数据管理
   */
  export namespace opEmergencyOrderLogRest {
    /**
     * 删除单条应急工单流转日志表
     * /its-web/rest/opEmergencyOrderLog/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条应急工单流转日志表
     * /its-web/rest/opEmergencyOrderLog/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrderLog>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询应急工单流转日志表列表
     * /its-web/rest/opEmergencyOrderLog/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergencyOrderLogDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergencyOrderLog>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存应急工单流转日志表
     * /its-web/rest/opEmergencyOrderLog/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrderLog>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyOrderLog,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 应急工单人员关联 CRUD数据管理
   */
  export namespace opEmergencyOrderPersonRest {
    /**
     * 删除单条应急工单人员关联
     * /its-web/rest/opEmergencyOrderPerson/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条应急工单人员关联
     * /its-web/rest/opEmergencyOrderPerson/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrderPerson>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询应急工单人员关联列表
     * /its-web/rest/opEmergencyOrderPerson/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergencyOrderPerson>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergencyOrderPerson>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存应急工单人员关联
     * /its-web/rest/opEmergencyOrderPerson/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrderPerson>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyOrderPerson,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 应急工单表 CRUD数据管理
   */
  export namespace opEmergencyOrderRest {
    /**
     * 应急工单状态统计
     * /its-web/rest/opEmergencyOrder/countStatus
     */
    export namespace countStatus {
      export class Params {
        /** emergencyOrderClass */
        emergencyOrderClass: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpEmergencyCountStatusDto>>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        bodyParams: api.OpEmergencyStatistics,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条应急工单表
     * /its-web/rest/opEmergencyOrder/delete
     */
    export namespace remove {
      export class Params {
        /** emergencyOrderClass */
        emergencyOrderClass: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrder>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急工单中止结束
     * /its-web/rest/opEmergencyOrder/discontinue
     */
    export namespace discontinue {
      export class Params {
        /** emergencyOrderClass */
        emergencyOrderClass: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrder>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        bodyParams: api.OpEmergencyOrderDiscontinueVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急工单处置
     * /its-web/rest/opEmergencyOrder/dispose
     */
    export namespace dispose {
      export class Params {
        /** emergencyOrderClass */
        emergencyOrderClass: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrder>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        bodyParams: api.OpEmergencyOrderDisposeVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 导出应急工单
     * /its-web/rest/opEmergencyOrder/export
     */
    export namespace exporting {
      export class Params {
        /** emergencyOrderClass */
        emergencyOrderClass: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergencyOrderDto>>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        bodyParams: api.OpEmergencyOrderVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 导出病害/故障联系单
     * /its-web/rest/opEmergencyOrder/exportDisease
     */
    export namespace exportDisease {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpDiseaseOrderRelateListParamDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急工单可接单列表(小程序)
     * /its-web/rest/opEmergencyOrder/getAcceptableList
     */
    export namespace getAcceptableList {
      export class Params {
        /** emergencyOrderClass */
        emergencyOrderClass: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OrderAcceptableDto>>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        bodyParams: api.PageRequestBody<api.ProjectIdDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条应急工单表详情
     * /its-web/rest/opEmergencyOrder/getInfo
     */
    export namespace getInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrderDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急工单当前处置中列表(小程序)
     * /its-web/rest/opEmergencyOrder/getProcessingList
     */
    export namespace getProcessingList {
      export class Params {
        /** emergencyOrderClass */
        emergencyOrderClass: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OrderAcceptableDto>>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        bodyParams: api.PageRequestBody<api.ProjectIdDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取来源类型列表
     * /its-web/rest/opEmergencyOrder/getSourceList
     */
    export namespace getSourceList {
      export class Params {
        /** emergencyOrderClass */
        emergencyOrderClass: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpSourceListDto>>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        bodyParams: api.OpEmergencyOrderVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 工单列表(小程序)
     * /its-web/rest/opEmergencyOrder/getStatEmergencyOrderList
     */
    export namespace getStatEmergencyOrderList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.StatEmergencyOrderDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.StatEmergencyOrderVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询应急工单表列表
     * /its-web/rest/opEmergencyOrder/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergencyOrderDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergencyOrderVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急工单到达
     * /its-web/rest/opEmergencyOrder/reach
     */
    export namespace reach {
      export class Params {
        /** emergencyOrderClass */
        emergencyOrderClass: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrder>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        bodyParams: api.OpEmergencyOrderReachVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急工单接单
     * /its-web/rest/opEmergencyOrder/receive
     */
    export namespace receive {
      export class Params {
        /** emergencyOrderClass */
        emergencyOrderClass: string;
      }

      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrder>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        bodyParams: api.OpEmergencyOrderReceiveVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存应急工单表
     * /its-web/rest/opEmergencyOrder/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyOrderSaveVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 进行中工单状态统计(小程序)
     * /its-web/rest/opEmergencyOrder/statisticsOrder
     */
    export namespace statisticsOrder {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpEmergencyStatusStatDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyOrderStatVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急工单转单
     * /its-web/rest/opEmergencyOrder/transfer
     */
    export namespace transfer {
      export class Params {
        /** emergencyOrderClass */
        emergencyOrderClass: string;
      }

      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        params: any,
        bodyParams: api.OpEmergencyOrderTransferVo,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 应急预案告警类型关联表 CRUD数据管理
   */
  export namespace opEmergencyPlanEmergencyTypeRest {
    /**
     * 删除单条应急预案告警类型关联表
     * /its-web/rest/opEmergencyPlanEmergencyType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条应急预案告警类型关联表
     * /its-web/rest/opEmergencyPlanEmergencyType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyPlanEmergencyType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询应急预案告警类型关联表列表
     * /its-web/rest/opEmergencyPlanEmergencyType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpEmergencyPlanEmergencyType>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergencyPlanEmergencyType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存应急预案告警类型关联表
     * /its-web/rest/opEmergencyPlanEmergencyType/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyPlanEmergencyType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyPlanEmergencyType,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件预案表 CRUD数据管理
   */
  export namespace opEmergencyPlanRest {
    /**
     * 删除单条事件预案表
     * /its-web/rest/opEmergencyPlan/deletePlan
     */
    export namespace deletePlan {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除多条事件预案表数据
     * /its-web/rest/opEmergencyPlan/deletePlanBatch
     */
    export namespace deletePlanBatch {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件预案表
     * /its-web/rest/opEmergencyPlan/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyPlan>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询单条应急预案信息
     * /its-web/rest/opEmergencyPlan/getPlan
     */
    export namespace getPlan {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyPlan>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据设备id查询预案列表
     * /its-web/rest/opEmergencyPlan/getPlansByDevice
     */
    export namespace getPlansByDevice {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpEmergencyPlan>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件预案表列表
     * /its-web/rest/opEmergencyPlan/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergencyPlan>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergencyPlan>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询预案
     * /its-web/rest/opEmergencyPlan/listPlan
     */
    export namespace listPlan {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergencyPlan>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergencyPlan>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件预案表
     * /its-web/rest/opEmergencyPlan/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyPlan>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyPlan,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存应急预案项
     * /its-web/rest/opEmergencyPlan/savePlan
     */
    export namespace savePlan {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyPlan>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.YABCdto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件步骤关联设施设备表 CRUD数据管理
   */
  export namespace opEmergencyPlanStepDeviceRest {
    /**
     * 删除单条事件步骤关联设施设备表
     * /its-web/rest/opEmergencyPlanStepDevice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件步骤关联设施设备表
     * /its-web/rest/opEmergencyPlanStepDevice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyPlanStepDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件步骤关联设施设备表列表
     * /its-web/rest/opEmergencyPlanStepDevice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergencyPlanStepDevice>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergencyPlanStepDevice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件步骤关联设施设备表
     * /its-web/rest/opEmergencyPlanStepDevice/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyPlanStepDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyPlanStepDevice,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件步骤表 CRUD数据管理
   */
  export namespace opEmergencyPlanStepRest {
    /**
     * 删除单条事件步骤表
     * /its-web/rest/opEmergencyPlanStep/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件步骤表
     * /its-web/rest/opEmergencyPlanStep/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyPlanStep>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件步骤表列表
     * /its-web/rest/opEmergencyPlanStep/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergencyPlanStep>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergencyPlanStep>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件步骤表
     * /its-web/rest/opEmergencyPlanStep/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyPlanStep>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyPlanStep,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件表 CRUD数据管理
   */
  export namespace opEmergencyRest {
    /**
     * channelAlert告警误报
     * /its-web/rest/opEmergency/channelAlertFalsePositive
     */
    export namespace channelAlertFalsePositive {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.WBCCdto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 告警概况
     * /its-web/rest/opEmergency/channelAlertOverview
     */
    export namespace channelAlertOverview {
      export type ResponseType = Promise<api.ResultForm<Required<api.GJZL>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 月度事件量增减趋势对比
     * /its-web/rest/opEmergency/compareCountMonth
     */
    export namespace compareCountMonth {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.EmergencyCompareCountMonthDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EmergencyStatisticsCategoryParamDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按区域统计告警
     * /its-web/rest/opEmergency/countEmergencyByArea
     */
    export namespace countEmergencyByArea {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.CountEmergencyAreaDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EmergencyAreaDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按日期统计告警
     * /its-web/rest/opEmergency/countEmergencyByDate
     */
    export namespace countEmergencyByDate {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SJARQTJJS>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SJTJRQLX,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按空间统计告警类型
     * /its-web/rest/opEmergency/countEmergencyByStructureType
     */
    export namespace countEmergencyByStructureType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.AKJTJGJLXXX>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TJJJSJ,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 频繁告警设备类型统计
     * /its-web/rest/opEmergency/countEmergencyDeviceType
     */
    export namespace countEmergencyDeviceType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TJPFGJSB>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TJJJSJ,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 环境告警统计
     * /its-web/rest/opEmergency/countEnvironmentAlert
     */
    export namespace countEnvironmentAlert {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.EmergencyTypeRankingDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EmergencyAreaDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 二维里程条数量统计
     * /its-web/rest/opEmergency/countMileage
     */
    export namespace countMileage {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.EmergencyCountMileageDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EmergencyStatisticsCategoryParamDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 月度事件量增减趋势
     * /its-web/rest/opEmergency/countMonth
     */
    export namespace countMonth {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.EmergencyMonthStatisticsDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EmergencyStatisticsCategoryParamDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计当日/昨天按特殊路段查询事件
     * /its-web/rest/opEmergency/countSectionOpEmergency
     */
    export namespace countSectionOpEmergency {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.EmergencySectionResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EmergencySectionReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 未处理channelAlert告警数量查询
     * /its-web/rest/opEmergency/countUnprocessedChannelAlert
     */
    export namespace countUnprocessedChannelAlert {
      export type ResponseType = Promise<api.ResultForm<number>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 事件年度统计分析
     * /its-web/rest/opEmergency/countYear
     */
    export namespace countYear {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.EmergencyYearStatisticsDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EmergencyStatisticsCategoryParamDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条事件表
     * /its-web/rest/opEmergency/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 告警前5的类型统计
     * /its-web/rest/opEmergency/emergencyTypeCountRanking
     */
    export namespace emergencyTypeCountRanking {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.EmergencyTypeRankingDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 事件结束
     * /its-web/rest/opEmergency/end
     */
    export namespace end {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergency>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件表
     * /its-web/rest/opEmergency/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergency>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询摄像头列表
     * /its-web/rest/opEmergency/getCameraList
     */
    export namespace getCameraList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EmergencyStatisticsCategoryParamDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询摄像头列表(分页)
     * /its-web/rest/opEmergency/getCameraListPage
     */
    export namespace getCameraListPage {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.EmergencyStatisticsCategoryParamDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 从channelAlert获取单条详细信息
     * /its-web/rest/opEmergency/getChannelAlert
     */
    export namespace getChannelAlert {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.LZTDBJDSJdto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询事件单条数据详情
     * /its-web/rest/opEmergency/getInfo
     */
    export namespace getInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyPageListDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件的事件进展日志
     * /its-web/rest/opEmergency/getLogs
     */
    export namespace getLogs {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SJYABJCLRZCX>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SJYABJCLRZCX,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件表列表
     * /its-web/rest/opEmergency/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergency>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergency>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件表列表(加时间段)
     * /its-web/rest/opEmergency/listByLimitTime
     */
    export namespace listByLimitTime {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergency>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergency>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 从channelAlert获取信息
     * /its-web/rest/opEmergency/listChannelAlert
     */
    export namespace listChannelAlert {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.LZTDBJDSJdto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ChannelAlertQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询事件分页列表
     * /its-web/rest/opEmergency/pageList
     */
    export namespace pageList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergencyPageListDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergencyPageListParamDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件表
     * /its-web/rest/opEmergency/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergency>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencySaveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 事件类型统计
     * /its-web/rest/opEmergency/statisticsCategory
     */
    export namespace statisticsCategory {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.EmergencyStatisticsCategoryDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EmergencyStatisticsCategoryParamDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询统计列表
     * /its-web/rest/opEmergency/statisticsList
     */
    export namespace statisticsList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergency>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.EmergencyStatisticsListDto>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 应急队伍配置 CRUD数据管理
   */
  export namespace opEmergencyTeamAllocationRest {
    /**
     * 删除单条应急队伍配置
     * /its-web/rest/opEmergencyTeamAllocation/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条应急队伍配置
     * /its-web/rest/opEmergencyTeamAllocation/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyTeamAllocation>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询应急队伍配置列表
     * /its-web/rest/opEmergencyTeamAllocation/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergencyTeamAllocation>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergencyTeamAllocation>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存应急队伍配置
     * /its-web/rest/opEmergencyTeamAllocation/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyTeamAllocation>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyTeamAllocation,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急队伍配置异步树加载
     * /its-web/rest/opEmergencyTeamAllocation/treeData
     */
    export namespace treeData {
      export type ResponseType = Promise<
        api.ResultForm<
          Array<api.TreeNode<Required<api.OpEmergencyTeamAllocation>>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TreeCondition,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急队伍配置节点置底
     * /its-web/rest/opEmergencyTeamAllocation/updateToBottom
     */
    export namespace updateToBottom {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急队伍配置数据下移
     * /its-web/rest/opEmergencyTeamAllocation/updateToDown
     */
    export namespace updateToDown {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急队伍配置数据降级
     * /its-web/rest/opEmergencyTeamAllocation/updateToDownLevel
     */
    export namespace updateToDownLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急队伍配置节点置顶
     * /its-web/rest/opEmergencyTeamAllocation/updateToTop
     */
    export namespace updateToTop {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急队伍配置数据上移
     * /its-web/rest/opEmergencyTeamAllocation/updateToUp
     */
    export namespace updateToUp {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 应急队伍配置数据升级
     * /its-web/rest/opEmergencyTeamAllocation/updateToUpLevel
     */
    export namespace updateToUpLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件分类表 CRUD数据管理
   */
  export namespace opEmergencyTypeRest {
    /**
     * 删除单条事件分类表
     * /its-web/rest/opEmergencyType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件分类表
     * /its-web/rest/opEmergencyType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件分类表列表
     * /its-web/rest/opEmergencyType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmergencyType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmergencyType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件分类表
     * /its-web/rest/opEmergencyType/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyType,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 员工类别 CRUD数据管理
   */
  export namespace opEmployeeTypeRest {
    /**
     * 删除单条员工类别
     * /its-web/rest/opEmployeeType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条员工类别
     * /its-web/rest/opEmployeeType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmployeeType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询员工类别列表
     * /its-web/rest/opEmployeeType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEmployeeType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEmployeeType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存员工类别
     * /its-web/rest/opEmployeeType/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmployeeType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmployeeType,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件通知配置用户管理 CRUD数据管理
   */
  export namespace opEncAndUserRest {
    /**
     * 删除单条事件通知配置用户管理
     * /its-web/rest/opEncAndUser/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件通知配置用户管理
     * /its-web/rest/opEncAndUser/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEncAndUser>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件通知配置用户管理列表
     * /its-web/rest/opEncAndUser/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEncAndUser>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEncAndUser>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件通知配置用户管理
     * /its-web/rest/opEncAndUser/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEncAndUser>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEncAndUser,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 设备出库清单 CRUD数据管理
   */
  export namespace opEquipmentDeliveryListRest {
    /**
     * 删除单条设备出库清单
     * /its-web/rest/opEquipmentDeliveryList/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条设备出库清单
     * /its-web/rest/opEquipmentDeliveryList/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEquipmentDeliveryList>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询设备出库清单列表
     * /its-web/rest/opEquipmentDeliveryList/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEquipmentDeliveryList>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEquipmentDeliveryList>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存设备出库清单
     * /its-web/rest/opEquipmentDeliveryList/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEquipmentDeliveryList>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEquipmentDeliveryList,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 设备出库 CRUD数据管理
   */
  export namespace opEquipmentDeliveryRest {
    /**
     * 删除单条设备出库
     * /its-web/rest/opEquipmentDelivery/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备归还
     * /its-web/rest/opEquipmentDelivery/equipmentReturn
     */
    export namespace equipmentReturn {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEquipmentDelivery1,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条设备出库
     * /its-web/rest/opEquipmentDelivery/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEquipmentDelivery>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询设备出库列表
     * /its-web/rest/opEquipmentDelivery/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEquipmentDelivery>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEquipmentDelivery>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存设备出库
     * /its-web/rest/opEquipmentDelivery/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEquipmentDelivery>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEquipmentDelivery1,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 机械设备管理 CRUD数据管理
   */
  export namespace opEquipmentRest {
    /**
     * 批量迁移标段
     * /its-web/rest/opEquipment/batchMigration
     */
    export namespace batchMigration {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BatchMigrationVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条机械设备管理
     * /its-web/rest/opEquipment/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页设备/车辆库存列表
     * /its-web/rest/opEquipment/equipmentInventoryList
     */
    export namespace equipmentInventoryList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEquipment>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpWarehousingMaterialsVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 导出设备库存管理列表
     * /its-web/rest/opEquipment/export
     */
    export namespace exporting {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpWarehousingMaterialsVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 导出设备库存详情列表
     * /its-web/rest/opEquipment/exportEquipmentByTypeId
     */
    export namespace exportEquipmentByTypeId {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEquipment,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条机械设备管理
     * /its-web/rest/opEquipment/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEquipment>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据设备类型查询设备/车辆库存列表
     * /its-web/rest/opEquipment/getEquipmentByTypeId
     */
    export namespace getEquipmentByTypeId {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpEquipment>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEquipment,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询车辆列表
     * /its-web/rest/opEquipment/getVehicleList
     */
    export namespace getVehicleList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEquipment>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.EmergencyCarVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询机械设备管理列表
     * /its-web/rest/opEquipment/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEquipment>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEquipment>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存机械设备管理
     * /its-web/rest/opEquipment/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEquipment>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEquipment,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 设备车辆入库 CRUD数据管理
   */
  export namespace opEquipmentVehiclesRest {
    /**
     * 删除单条设备车辆入库
     * /its-web/rest/opEquipmentVehicles/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条设备车辆入库
     * /its-web/rest/opEquipmentVehicles/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEquipmentVehicles>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询设备车辆入库列表
     * /its-web/rest/opEquipmentVehicles/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEquipmentVehicles>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEquipmentVehicles>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存设备车辆入库
     * /its-web/rest/opEquipmentVehicles/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEquipmentVehicles>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEquipmentVehicles1,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存/撤销设备入库
     * /its-web/rest/opEquipmentVehicles/storageOfEquipment
     */
    export namespace storageOfEquipment {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEquipmentVehicles>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEquipmentVehicles1,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页设备入库/车辆入库管理列表
     * /its-web/rest/opEquipmentVehicles/storageOfEquipmentList
     */
    export namespace storageOfEquipmentList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEquipmentVehicles>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpWarehousingMaterialsVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存/撤销车辆入库
     * /its-web/rest/opEquipmentVehicles/vehicleStorage
     */
    export namespace vehicleStorage {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEquipmentVehicles>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEquipmentVehicles1,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件调用人员 CRUD数据管理
   */
  export namespace opEventCallerRest {
    /**
     * 删除单条事件调用人员
     * /its-web/rest/opEventCaller/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件调用人员
     * /its-web/rest/opEventCaller/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEventCaller>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件调用人员列表
     * /its-web/rest/opEventCaller/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEventCaller>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEventCaller>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件调用人员
     * /its-web/rest/opEventCaller/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.OpEventCaller>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件通知配置 CRUD数据管理
   */
  export namespace opEventNotificationConfigurationRest {
    /**
     * 删除单条事件通知配置
     * /its-web/rest/opEventNotificationConfiguration/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件通知配置
     * /its-web/rest/opEventNotificationConfiguration/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEventNotificationConfiguration>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件通知配置列表
     * /its-web/rest/opEventNotificationConfiguration/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpEventNotificationConfigurationListDto>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEventNotificationConfigurationListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件通知配置
     * /its-web/rest/opEventNotificationConfiguration/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEventNotificationConfiguration>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEventNotificationConfigurationListDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件通知记录 CRUD数据管理
   */
  export namespace opEventNotificationRecordsRest {
    /**
     * 删除单条事件通知记录
     * /its-web/rest/opEventNotificationRecords/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件通知记录
     * /its-web/rest/opEventNotificationRecords/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEventNotificationRecords>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件通知记录列表
     * /its-web/rest/opEventNotificationRecords/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEventNotificationRecords>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEventNotificationRecords>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件通知记录
     * /its-web/rest/opEventNotificationRecords/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEventNotificationRecords>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEventNotificationRecords,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 第三方信息发布 CRUD数据管理
   */
  export namespace opEventPublishRest {
    /**
     * 删除单条第三方信息发布
     * /its-web/rest/opEventPublish/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条第三方信息发布
     * /its-web/rest/opEventPublish/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEventPublish>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询第三方信息发布列表
     * /its-web/rest/opEventPublish/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpEventPublish>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEventPublishReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询第三方信息发布详情列表
     * /its-web/rest/opEventPublish/listDetail
     */
    export namespace listDetail {
      export type ResponseType = Promise<api.ResultForm<Array<JSONObject>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存第三方信息发布
     * /its-web/rest/opEventPublish/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEventPublish>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEventPublish,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 物资出库单清单 CRUD数据管理
   */
  export namespace opGoodsOutStorageListRest {
    /**
     * 删除单条物资出库单清单
     * /its-web/rest/opGoodsOutStorageList/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条物资出库单清单
     * /its-web/rest/opGoodsOutStorageList/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpGoodsOutStorageList>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询物资出库单清单列表
     * /its-web/rest/opGoodsOutStorageList/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpGoodsOutStorageList>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpGoodsOutStorageList>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存物资出库单清单
     * /its-web/rest/opGoodsOutStorageList/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpGoodsOutStorageList>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpGoodsOutStorageList,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 物资出库 CRUD数据管理
   */
  export namespace opGoodsOutStorageRest {
    /**
     * 删除单条物资出库
     * /its-web/rest/opGoodsOutStorage/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条物资出库
     * /its-web/rest/opGoodsOutStorage/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpGoodsOutStorage>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询物资出库列表
     * /its-web/rest/opGoodsOutStorage/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpGoodsOutStorage>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpGoodsOutStorageVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 物资归还
     * /its-web/rest/opGoodsOutStorage/materialRestitution
     */
    export namespace materialRestitution {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpGoodsOutStorage,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存物资出库
     * /its-web/rest/opGoodsOutStorage/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpGoodsOutStorage>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpGoodsOutStorage,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 人车绑定 CRUD数据管理
   */
  export namespace opHumanvehicleBindingRest {
    /**
     * 删除单条人车绑定
     * /its-web/rest/opHumanvehicleBinding/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条人车绑定
     * /its-web/rest/opHumanvehicleBinding/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpHumanvehicleBinding>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询人车绑定列表
     * /its-web/rest/opHumanvehicleBinding/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.HumanvehicleBindingListDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpEquipment>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存人车绑定
     * /its-web/rest/opHumanvehicleBinding/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.HumanvehicleBindingSaveVo,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检工单设施设备表 CRUD数据管理
   */
  export namespace opInspectOrderDeviceRest {
    /**
     * 删除单条巡检工单设施设备表
     * /its-web/rest/opInspectOrderDevice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检工单设施设备表
     * /its-web/rest/opInspectOrderDevice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectOrderDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检工单设施设备表列表
     * /its-web/rest/opInspectOrderDevice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectOrderDevice>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectOrderDevice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检工单设施设备表
     * /its-web/rest/opInspectOrderDevice/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectOrderDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectOrderDevice,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检工单设施设备完成情况表 CRUD数据管理
   */
  export namespace opInspectOrderDeviceResultRest {
    /**
     * 删除单条巡检工单设施设备完成情况表
     * /its-web/rest/opInspectOrderDeviceResult/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检工单设施设备完成情况表
     * /its-web/rest/opInspectOrderDeviceResult/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectOrderDeviceResult>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检工单设施设备完成情况表列表
     * /its-web/rest/opInspectOrderDeviceResult/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectOrderDeviceResult>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectOrderDeviceResult>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检工单设施设备完成情况表
     * /its-web/rest/opInspectOrderDeviceResult/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectOrderDeviceResult>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectOrderDeviceResult,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检工单表 CRUD数据管理
   */
  export namespace opInspectOrderRest {
    /**
     * 生成巡检工单
     * /its-web/rest/opInspectOrder/createOpInspectOrder
     */
    export namespace createOpInspectOrder {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条巡检工单表
     * /its-web/rest/opInspectOrder/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量删除养护工单表
     * /its-web/rest/opInspectOrder/deleteOpInspectOrderBatch
     */
    export namespace deleteBatch {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.Id>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检工单表
     * /its-web/rest/opInspectOrder/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取巡检工单巡检内容和结果列表
     * /its-web/rest/opInspectOrder/getInspectOrderResults
     */
    export namespace getInspectOrderResults {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.XJGDSBJGdto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取巡检工单详情
     * /its-web/rest/opInspectOrder/getOpInspectOrderInfo
     */
    export namespace getOpInspectOrderInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.GetOpInspectOrderInfoDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检工单表列表
     * /its-web/rest/opInspectOrder/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectOrder>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectOrder>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检工单
     * /its-web/rest/opInspectOrder/listOpInspectOrder
     */
    export namespace listOpInspectOrder {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ListOpInspectOrderDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpOrder>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检工单表
     * /its-web/rest/opInspectOrder/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectOrder,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检工单巡检结果
     * /its-web/rest/opInspectOrder/saveInspectOrderResults
     */
    export namespace saveInspectOrderResults {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.OpInspectOrderDeviceResult>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检工单空间表 CRUD数据管理
   */
  export namespace opInspectOrderStructureRest {
    /**
     * 删除单条巡检工单空间表
     * /its-web/rest/opInspectOrderStructure/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检工单空间表
     * /its-web/rest/opInspectOrderStructure/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectOrderStructure>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检工单空间表列表
     * /its-web/rest/opInspectOrderStructure/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectOrderStructure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectOrderStructure>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检工单空间表
     * /its-web/rest/opInspectOrderStructure/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectOrderStructure>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectOrderStructure,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检计划设施设备表 CRUD数据管理
   */
  export namespace opInspectPlanDeviceRest {
    /**
     * 删除单条巡检计划设施设备表
     * /its-web/rest/opInspectPlanDevice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检计划设施设备表
     * /its-web/rest/opInspectPlanDevice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectPlanDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检计划设施设备表列表
     * /its-web/rest/opInspectPlanDevice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectPlanDevice>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectPlanDevice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检计划设施设备表
     * /its-web/rest/opInspectPlanDevice/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectPlanDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectPlanDevice,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检计划表 CRUD数据管理
   */
  export namespace opInspectPlanRest {
    /**
     * 删除单条巡检计划表
     * /its-web/rest/opInspectPlan/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条巡检计划
     * /its-web/rest/opInspectPlan/deleteOpInspectPlan
     */
    export namespace deleteOpInspectPlan {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量删除巡检计划
     * /its-web/rest/opInspectPlan/deleteOpInspectPlanBatch
     */
    export namespace deleteOpInspectPlanBatch {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.Id>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检计划表
     * /its-web/rest/opInspectPlan/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectPlan>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询单条巡检计划详情
     * /its-web/rest/opInspectPlan/getOpInspectPlanInfo
     */
    export namespace getOpInspectPlanInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.GetOpInspectPlanInfoDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检计划表列表
     * /its-web/rest/opInspectPlan/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectPlan>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectPlan>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检计划表
     * /its-web/rest/opInspectPlan/listOpInspectPlan
     */
    export namespace listOpInspectPlan {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ListOpInspectPlanDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectPlan>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检计划表
     * /its-web/rest/opInspectPlan/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectPlan>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectPlan,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检计划
     * /its-web/rest/opInspectPlan/saveOpInspectPlan
     */
    export namespace saveOpInspectPlan {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SaveOpInspectPlanDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SaveOpInspectPlanDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计巡检计划状态
     * /its-web/rest/opInspectPlan/statisticsOpInspectPlanStatus
     */
    export namespace statisticsOpInspectPlanStatus {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.StatisticsPlanStatusDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: number,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 编辑单条巡检计划
     * /its-web/rest/opInspectPlan/updateOpInspectPlan
     */
    export namespace updateOpInspectPlan {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.UpdateOpInspectPlanDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UpdateOpInspectPlanDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 巡检计划状态变更
     * /its-web/rest/opInspectPlan/updatePlanStatus
     */
    export namespace updatePlanStatus {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectPlan>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.JHZTGX,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检计划空间表 CRUD数据管理
   */
  export namespace opInspectPlanStructureRest {
    /**
     * 删除单条巡检计划空间表
     * /its-web/rest/opInspectPlanStructure/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检计划空间表
     * /its-web/rest/opInspectPlanStructure/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectPlanStructure>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检计划空间表列表
     * /its-web/rest/opInspectPlanStructure/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectPlanStructure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectPlanStructure>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检计划空间表
     * /its-web/rest/opInspectPlanStructure/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectPlanStructure>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectPlanStructure,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 智能巡检设备 CRUD数据管理
   */
  export namespace opInspectSmartDeviceRest {
    /**
     * 删除单条智能巡检设备
     * /its-web/rest/opInspectSmartDevice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条智能巡检设备
     * /its-web/rest/opInspectSmartDevice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectSmartDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取隧道设备类型
     * /its-web/rest/opInspectSmartDevice/getBTDeviceType
     */
    export namespace getBTDeviceType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpInspectSmartDeviceResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EnvironmentalDeviceDirectionVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询智能巡检设备列表带视角参数
     * /its-web/rest/opInspectSmartDevice/getList
     */
    export namespace getList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectSmartDevice>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectSmartDevice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询智能巡检设备列表
     * /its-web/rest/opInspectSmartDevice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectSmartDeviceResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectSmartDevice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存智能巡检设备
     * /its-web/rest/opInspectSmartDevice/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectSmartDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectSmartDevice,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 智能巡检记录 CRUD数据管理
   */
  export namespace opInspectSmartRecordRest {
    /**
     * 删除单条智能巡检记录
     * /its-web/rest/opInspectSmartRecord/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备状态查询
     * /its-web/rest/opInspectSmartRecord/deviceStatusQuery
     */
    export namespace deviceStatusQuery {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectSmartDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectSmartDevice,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 环境监测数据
     * /its-web/rest/opInspectSmartRecord/environmentalMonitoringData
     */
    export namespace environmentalMonitoringData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.EnvironmentalDeviceDirectionDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EnvironmentalDeviceDirectionVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 环境监测设备
     * /its-web/rest/opInspectSmartRecord/environmentalMonitoringDevice
     */
    export namespace environmentalMonitoringDevice {
      export type ResponseType = Promise<api.ResultForm<Array<number>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EnvironmentalDeviceDirectionVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条智能巡检记录
     * /its-web/rest/opInspectSmartRecord/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectSmartRecord>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 智能巡检设备状态
     * /its-web/rest/opInspectSmartRecord/inspectSmart
     */
    export namespace inspectSmart {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectSmartRecord>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectSmartReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询智能巡检记录列表
     * /its-web/rest/opInspectSmartRecord/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectSmartRecord>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectSmartRecordReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取执行中的智能巡检
     * /its-web/rest/opInspectSmartRecord/performInProcessInspections
     */
    export namespace performInProcessInspections {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectSmartRecord>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectSmartRecord,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存智能巡检记录
     * /its-web/rest/opInspectSmartRecord/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectSmartRecord>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectSmartRecordVo,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检项设施设备类关联表 CRUD数据管理
   */
  export namespace opInspectTaskDeviceTypeRest {
    /**
     * 删除单条巡检项设施设备类关联表
     * /its-web/rest/opInspectTaskDeviceType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检项设施设备类关联表
     * /its-web/rest/opInspectTaskDeviceType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectTaskDeviceType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检项设施设备类关联表列表
     * /its-web/rest/opInspectTaskDeviceType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectTaskDeviceType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectTaskDeviceType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检项设施设备类关联表
     * /its-web/rest/opInspectTaskDeviceType/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectTaskDeviceType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectTaskDeviceType,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检项表 CRUD数据管理
   */
  export namespace opInspectTaskRest {
    /**
     * 更新巡检项设备和空间关系
     * /its-web/rest/opInspectTask/bind
     */
    export namespace bind {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.XJSBKJGXXX,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条巡检项表
     * /its-web/rest/opInspectTask/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除巡检项及关联关系
     * /its-web/rest/opInspectTask/deleteLink
     */
    export namespace deleteLink {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量删除巡检项及关联关系
     * /its-web/rest/opInspectTask/deleteMany
     */
    export namespace deleteMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检项表
     * /its-web/rest/opInspectTask/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectTask>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检项表列表
     * /its-web/rest/opInspectTask/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectTask>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectTask>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检项关联关系
     * /its-web/rest/opInspectTask/listLinks
     */
    export namespace listLinks {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectTask>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectTask>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检项表
     * /its-web/rest/opInspectTask/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectTask>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectTask,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据设备类型id查询巡检项内容，添加关联id-不为空查巡检结果
     * /its-web/rest/opInspectTask/selectTaskByDeviceTypeId
     */
    export namespace selectTaskByDeviceTypeId {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpInspectGetByDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectGetByDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据空间code查询巡检项内容，添加关联id-不为空查巡检结果
     * /its-web/rest/opInspectTask/selectTaskByStructure
     */
    export namespace selectTaskByStructure {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpInspectGetByDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectGetByDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检项判断标准选项表 CRUD数据管理
   */
  export namespace opInspectTaskStandardChoiceRest {
    /**
     * 删除单条巡检项判断标准选项表
     * /its-web/rest/opInspectTaskStandardChoice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检项判断标准选项表
     * /its-web/rest/opInspectTaskStandardChoice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectTaskStandardChoice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检项判断标准选项表列表
     * /its-web/rest/opInspectTaskStandardChoice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpInspectTaskStandardChoice>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectTaskStandardChoice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检项判断标准选项表
     * /its-web/rest/opInspectTaskStandardChoice/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectTaskStandardChoice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectTaskStandardChoice,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检项空间分类关联表 CRUD数据管理
   */
  export namespace opInspectTaskStructureTypeRest {
    /**
     * 删除单条巡检项空间分类关联表
     * /its-web/rest/opInspectTaskStructureType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检项空间分类关联表
     * /its-web/rest/opInspectTaskStructureType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectTaskStructureType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检项空间分类关联表列表
     * /its-web/rest/opInspectTaskStructureType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpInspectTaskStructureType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpInspectTaskStructureType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检项空间分类关联表
     * /its-web/rest/opInspectTaskStructureType/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpInspectTaskStructureType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpInspectTaskStructureType,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 岗位/工种 CRUD数据管理
   */
  export namespace opJobPositionsRest {
    /**
     * 删除单条岗位/工种
     * /its-web/rest/opJobPositions/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条岗位/工种
     * /its-web/rest/opJobPositions/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpJobPositions>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询岗位/工种列表
     * /its-web/rest/opJobPositions/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpJobPositions>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpJobPositions>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存岗位/工种
     * /its-web/rest/opJobPositions/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpJobPositions>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpJobPositions,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 养护工单设施设备表 CRUD数据管理
   */
  export namespace opMaintainOrderDeviceRest {
    /**
     * 删除单条养护工单设施设备表
     * /its-web/rest/opMaintainOrderDevice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条养护工单设施设备表
     * /its-web/rest/opMaintainOrderDevice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainOrderDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护工单设施设备表列表
     * /its-web/rest/opMaintainOrderDevice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpMaintainOrderDevice>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaintainOrderDevice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存养护工单设施设备表
     * /its-web/rest/opMaintainOrderDevice/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainOrderDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMaintainOrderDevice,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 养护工单表 CRUD数据管理
   */
  export namespace opMaintainOrderRest {
    /**
     * 生成养护工单
     * /its-web/rest/opMaintainOrder/createOpMaintainOrder
     */
    export namespace createOpMaintainOrder {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除养护工单表
     * /its-web/rest/opMaintainOrder/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量删除养护工单表
     * /its-web/rest/opMaintainOrder/deleteOpMaintainOrderBatch
     */
    export namespace deleteBatch {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.Id>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条养护工单表
     * /its-web/rest/opMaintainOrder/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取养护工单养护内容和结果列表
     * /its-web/rest/opMaintainOrder/getMaintainOrderResults
     */
    export namespace getMaintainOrderResults {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.YHGDJGdto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取养护工单详情
     * /its-web/rest/opMaintainOrder/getOpMaintainOrderInfo
     */
    export namespace getOpMaintainOrderInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.GetOpMaintainOrderInfoDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护工单表列表
     * /its-web/rest/opMaintainOrder/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpMaintainOrder>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaintainOrder>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护工单
     * /its-web/rest/opMaintainOrder/listOpMaintainOrder
     */
    export namespace listOpMaintainOrder {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ListOpMaintainOrderDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpOrder>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存养护工单养护结果
     * /its-web/rest/opMaintainOrder/saveMaintainOrderResults
     */
    export namespace saveMaintainOrderResults {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.OpMaintainOrderResult>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 养护工单设施设备完成情况表 CRUD数据管理
   */
  export namespace opMaintainOrderResultRest {
    /**
     * 删除单条养护工单设施设备完成情况表
     * /its-web/rest/opMaintainOrderResult/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条养护工单设施设备完成情况表
     * /its-web/rest/opMaintainOrderResult/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainOrderResult>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护工单设施设备完成情况表列表
     * /its-web/rest/opMaintainOrderResult/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpMaintainOrderResult>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaintainOrderResult>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存养护工单设施设备完成情况表
     * /its-web/rest/opMaintainOrderResult/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainOrderResult>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMaintainOrderResult,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 养护计划设施设备表 CRUD数据管理
   */
  export namespace opMaintainPlanDeviceRest {
    /**
     * 删除单条养护计划设施设备表
     * /its-web/rest/opMaintainPlanDevice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条养护计划设施设备表
     * /its-web/rest/opMaintainPlanDevice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainPlanDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护计划设施设备表列表
     * /its-web/rest/opMaintainPlanDevice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpMaintainPlanDevice>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaintainPlanDevice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存养护计划设施设备表
     * /its-web/rest/opMaintainPlanDevice/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainPlanDevice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMaintainPlanDevice,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 养护计划表 CRUD数据管理
   */
  export namespace opMaintainPlanRest {
    /**
     * 删除单条养护计划表
     * /its-web/rest/opMaintainPlan/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量删除养护计划表
     * /its-web/rest/opMaintainPlan/deleteOpMaintainPlanBatch
     */
    export namespace deleteBatch {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.Id>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条养护计划表
     * /its-web/rest/opMaintainPlan/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainPlan>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条计划详情
     * /its-web/rest/opMaintainPlan/getOpMaintainPlanInfo
     */
    export namespace getOpMaintainPlanInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.GetInfoOpMaintainPlanDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护计划表列表
     * /its-web/rest/opMaintainPlan/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpMaintainPlan>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaintainPlan>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护计划表
     * /its-web/rest/opMaintainPlan/listOpMaintainPlan
     */
    export namespace listOpMaintainPlan {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ListOpMaintainPlanDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaintainPlan>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存养护计划表
     * /its-web/rest/opMaintainPlan/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainPlan>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SaveOpMaintainPlanDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计养护计划状态
     * /its-web/rest/opMaintainPlan/statisticsOpMaintainPlanStatus
     */
    export namespace statisticsOpMaintainPlanStatus {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.StatisticsPlanStatusDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: number,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 更新养护计划表
     * /its-web/rest/opMaintainPlan/update
     */
    export namespace update {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.updateOpMaintainPlanDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.updateOpMaintainPlanDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 巡检计划状态变更
     * /its-web/rest/opMaintainPlan/updatePlanStatus
     */
    export namespace updatePlanStatus {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainPlan>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.JHZTGX,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 养护项设施设备类关联表 CRUD数据管理
   */
  export namespace opMaintainTaskDeviceTypeRest {
    /**
     * 删除单条养护项设施设备类关联表
     * /its-web/rest/opMaintainTaskDeviceType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条养护项设施设备类关联表
     * /its-web/rest/opMaintainTaskDeviceType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainTaskDeviceType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护项设施设备类关联表列表
     * /its-web/rest/opMaintainTaskDeviceType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpMaintainTaskDeviceType>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaintainTaskDeviceType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存养护项设施设备类关联表
     * /its-web/rest/opMaintainTaskDeviceType/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainTaskDeviceType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMaintainTaskDeviceType,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 养护项 CRUD数据管理
   */
  export namespace opMaintainTaskRest {
    /**
     * 绑定养护项设施设备类关联关系
     * /its-web/rest/opMaintainTask/bind
     */
    export namespace bind {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BindOpMaintainTaskDeviceTypeDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条养护项
     * /its-web/rest/opMaintainTask/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据养护项id删除单条养护项
     * /its-web/rest/opMaintainTask/deleteLink
     */
    export namespace deleteLink {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据养护项ids列表删除养护项
     * /its-web/rest/opMaintainTask/deleteMany
     */
    export namespace deleteMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条养护项
     * /its-web/rest/opMaintainTask/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainTask>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护项列表
     * /its-web/rest/opMaintainTask/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpMaintainTask>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaintainTask>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护项列表
     * /its-web/rest/opMaintainTask/listLinks
     */
    export namespace listLinks {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ListOpMaintainTaskDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaintainTask>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存养护项
     * /its-web/rest/opMaintainTask/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainTask>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMaintainTask11,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据设备类型id查询养护项内容
     * /its-web/rest/opMaintainTask/selectMaintainTaskByDeviceTypeId
     */
    export namespace selectTaskByDeviceTypeId {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpMaintainGetByDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMaintainGetByDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 养护项判断标准选项表 CRUD数据管理
   */
  export namespace opMaintainTaskStandardChoiceRest {
    /**
     * 删除单条养护项判断标准选项表
     * /its-web/rest/opMaintainTaskStandardChoice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条养护项判断标准选项表
     * /its-web/rest/opMaintainTaskStandardChoice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainTaskStandardChoice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护项判断标准选项表列表
     * /its-web/rest/opMaintainTaskStandardChoice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpMaintainTaskStandardChoice>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaintainTaskStandardChoice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存养护项判断标准选项表
     * /its-web/rest/opMaintainTaskStandardChoice/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainTaskStandardChoice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMaintainTaskStandardChoice,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 养护项空间分类关联表 CRUD数据管理
   */
  export namespace opMaintainTaskStructureTypeRest {
    /**
     * 删除单条养护项空间分类关联表
     * /its-web/rest/opMaintainTaskStructureType/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条养护项空间分类关联表
     * /its-web/rest/opMaintainTaskStructureType/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainTaskStructureType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询养护项空间分类关联表列表
     * /its-web/rest/opMaintainTaskStructureType/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpMaintainTaskStructureType>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaintainTaskStructureType>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存养护项空间分类关联表
     * /its-web/rest/opMaintainTaskStructureType/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaintainTaskStructureType>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMaintainTaskStructureType,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 物料材料管理 CRUD数据管理
   */
  export namespace opMaterialsRest {
    /**
     * 批量迁移标段
     * /its-web/rest/opMaterials/batchMigration
     */
    export namespace batchMigration {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BatchMigrationVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条物料材料管理
     * /its-web/rest/opMaterials/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 导出物资库存管理列表
     * /its-web/rest/opMaterials/export
     */
    export namespace exporting {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaterials>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条物料材料管理
     * /its-web/rest/opMaterials/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaterials>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 通过物资类型获取物资列表
     * /its-web/rest/opMaterials/getListByMaterialsTypeId
     */
    export namespace getListByDeviceTypeId {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpMaterials>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMaterials1,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 库存管理详情接口
     * /its-web/rest/opMaterials/getStock
     */
    export namespace getStock {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpMaterials>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMaterials1,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询物料材料管理列表
     * /its-web/rest/opMaterials/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpMaterials>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaterials>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存物料材料管理
     * /its-web/rest/opMaterials/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMaterials>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMaterials1,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询库存管理列表
     * /its-web/rest/opMaterials/stockList
     */
    export namespace stockList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpMaterials>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMaterials>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 监控值班记录表 CRUD数据管理
   */
  export namespace opMonitoringDutyRecordSheetsRest {
    /**
     * 删除单条监控值班记录表
     * /its-web/rest/opMonitoringDutyRecordSheets/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 导出监控值班记录列表
     * /its-web/rest/opMonitoringDutyRecordSheets/export
     */
    export namespace exporting {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMonitoringDutyRecordSheetsListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条监控值班记录表
     * /its-web/rest/opMonitoringDutyRecordSheets/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMonitoringDutyRecordSheetsDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询监控值班记录表列表
     * /its-web/rest/opMonitoringDutyRecordSheets/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpMonitoringDutyRecordSheetsListDto>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpMonitoringDutyRecordSheetsListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存监控值班记录表
     * /its-web/rest/opMonitoringDutyRecordSheets/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpMonitoringDutyRecordSheets>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpMonitoringDutyRecordSheetsVo,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件工单日志表 CRUD数据管理
   */
  export namespace opOrderEmergencyLogsRest {
    /**
     * 删除单条事件工单日志表
     * /its-web/rest/opOrderEmergencyLogs/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条事件工单日志表
     * /its-web/rest/opOrderEmergencyLogs/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpOrderEmergencyLogs>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取事件工单日志
     * /its-web/rest/opOrderEmergencyLogs/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpOrderEmergencyLogs>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpOrderEmergencyLogs>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件工单日志表
     * /its-web/rest/opOrderEmergencyLogs/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpOrderEmergencyLogs>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpOrderEmergencyLogs,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件工单表 CRUD数据管理
   */
  export namespace opOrderEmergencyRest {
    /**
     * 验收单条告警工单
     * /its-web/rest/opOrderEmergency/accept
     */
    export namespace accept {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpOrderEmergencyAccDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 验收多条告警工单
     * /its-web/rest/opOrderEmergency/acceptMany
     */
    export namespace acceptMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpOrderEmergencyAccManyDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分配报修工单
     * /its-web/rest/opOrderEmergency/assign
     */
    export namespace assign {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpOrder0,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * channelAlert上报工单处理
     * /its-web/rest/opOrderEmergency/channelAlertReport
     */
    export namespace channelAlertReport {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ChannelAlertReportDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计工单紧急程度
     * /its-web/rest/opOrderEmergency/countOrderUrgencyLevel
     */
    export namespace countOrderUrgencyLevel {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.EmergencyTypeRankingDto>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 删除单条事件工单表
     * /its-web/rest/opOrderEmergency/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除多条事件工单表
     * /its-web/rest/opOrderEmergency/deleteMany
     */
    export namespace deleteMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条告警工单详情
     * /its-web/rest/opOrderEmergency/getOrder
     */
    export namespace getOrder {
      export type ResponseType = Promise<api.ResultForm<Required<api.OpOrder>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件工单表列表
     * /its-web/rest/opOrderEmergency/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpOrder>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpOrder>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件工单表
     * /its-web/rest/opOrderEmergency/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpOrderEmergency>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpOrderEmergency,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 开始处理工单
     * /its-web/rest/opOrderEmergency/startHandle
     */
    export namespace startHandle {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpOrder0,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 提交应急处理结果
     * /its-web/rest/opOrderEmergency/submitResult
     */
    export namespace submitResult {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.GJGDCLJG,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 工单表 CRUD数据管理
   */
  export namespace opOrderRest {
    /**
     * 分配报修工单
     * /its-web/rest/opOrder/assign
     */
    export namespace assign {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.GDFPHKSCLXX,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条工单表
     * /its-web/rest/opOrder/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条工单表
     * /its-web/rest/opOrder/get
     */
    export namespace get {
      export type ResponseType = Promise<api.ResultForm<Required<api.OpOrder>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取设备关联的工单
     * /its-web/rest/opOrder/getOrdersByDeviceId
     */
    export namespace getOrdersByDeviceId {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpOrder>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.getOrdersByDeviceIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询工单表列表
     * /its-web/rest/opOrder/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpOrder>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpOrder>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询工单表列表
     * /its-web/rest/opOrder/listByLimitTime
     */
    export namespace lists {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpOrder>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpOrder>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取工单变化趋势
     * /its-web/rest/opOrder/orderTrends
     */
    export namespace orderTrends {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpOrderVariationRetDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OrderStatisticDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存工单表
     * /its-web/rest/opOrder/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<Required<api.OpOrder>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpOrder1,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 开始处理工单
     * /its-web/rest/opOrder/startHandle
     */
    export namespace startHandle {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.GDFPHKSCLXX,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 工单及时率统计
     * /its-web/rest/opOrder/statisticsOrderTimeRate
     */
    export namespace statisticsOrderTimeRate {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.StatisticsOrderTimeRateDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OrderStatisticDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 工单概况（可传计划id）
     * /its-web/rest/opOrder/statisticsPlanOrderStatus
     */
    export namespace statisticsPlanOrderStatus {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.StatisticsOrderStatusDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.JHGDTJdto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 计划概况
     * /its-web/rest/opOrder/statisticsPlanStatus
     */
    export namespace statisticsPlanStatus {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.StatisticsPlanStatusDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.JHGDTJdto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计用户工单完成情况
     * /its-web/rest/opOrder/statisticsUserOrderCount
     */
    export namespace statisticsUserOrderCount {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.StatisticsUserOrderCountDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.YHGDCLLTJ,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 工单紧急程度表 CRUD数据管理
   */
  export namespace opOrderUrgencyLevelRest {
    /**
     * 删除单条工单紧急程度表
     * /its-web/rest/opOrderUrgencyLevel/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除多条工单紧急程度表
     * /its-web/rest/opOrderUrgencyLevel/deleteMany
     */
    export namespace deleteMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条工单紧急程度表
     * /its-web/rest/opOrderUrgencyLevel/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpOrderUrgencyLevel>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询工单紧急程度表列表
     * /its-web/rest/opOrderUrgencyLevel/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpOrderUrgencyLevel>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpOrderUrgencyLevel>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存工单紧急程度表
     * /its-web/rest/opOrderUrgencyLevel/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpOrderUrgencyLevel>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpOrderUrgencyLevel,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 人员信息 CRUD数据管理
   */
  export namespace opPersonRest {
    /**
     * 删除单条人员信息
     * /its-web/rest/opPerson/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 导出人员实名制管理列表
     * /its-web/rest/opPerson/export
     */
    export namespace exporting {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.PersonListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条人员信息
     * /its-web/rest/opPerson/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.PersonDetailsDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询人员信息列表
     * /its-web/rest/opPerson/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.PersonListDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.PersonListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 人员统计表
     * /its-web/rest/opPerson/personCount
     */
    export namespace count {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.PersonCountDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PersonCountVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存人员信息
     * /its-web/rest/opPerson/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpPerson>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PersonSaveVo,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 资格证书 CRUD数据管理
   */
  export namespace opQualificationCertificatesRest {
    /**
     * 删除单条资格证书
     * /its-web/rest/opQualificationCertificates/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条资格证书
     * /its-web/rest/opQualificationCertificates/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpQualificationCertificates>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询资格证书列表
     * /its-web/rest/opQualificationCertificates/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpQualificationCertificates>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpQualificationCertificates>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存资格证书
     * /its-web/rest/opQualificationCertificates/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpQualificationCertificates>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpQualificationCertificates,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 风机使用登记 CRUD数据管理
   */
  export namespace opRegistrationUseFanRest {
    /**
     * 删除单条风机使用登记
     * /its-web/rest/opRegistrationUseFan/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 导出风机使用登记列表
     * /its-web/rest/opRegistrationUseFan/export
     */
    export namespace exporting {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpRegistrationUseFanListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条风机使用登记
     * /its-web/rest/opRegistrationUseFan/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpRegistrationUseFanDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询风机使用登记列表
     * /its-web/rest/opRegistrationUseFan/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpRegistrationUseFanDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpRegistrationUseFanListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存风机使用登记
     * /its-web/rest/opRegistrationUseFan/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpRegistrationUseFan>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpRegistrationUseFan,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 物资归还清单 CRUD数据管理
   */
  export namespace opRestitutionListRest {
    /**
     * 删除单条物资归还清单
     * /its-web/rest/opRestitutionList/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条物资归还清单
     * /its-web/rest/opRestitutionList/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpRestitutionList>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询物资归还清单列表
     * /its-web/rest/opRestitutionList/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpRestitutionList>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpRestitutionList>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存物资归还清单
     * /its-web/rest/opRestitutionList/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpRestitutionList>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpRestitutionList,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 巡检养护项判断标准 CRUD数据管理
   */
  export namespace opStandardRest {
    /**
     * 删除单条巡检养护项判断标准
     * /its-web/rest/opStandard/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除多条巡检养护项判断标准
     * /its-web/rest/opStandard/deleteMany
     */
    export namespace deleteMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条巡检养护项判断标准
     * /its-web/rest/opStandard/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpStandard>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询巡检养护项判断标准列表
     * /its-web/rest/opStandard/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpStandard>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpStandard>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存巡检养护项判断标准
     * /its-web/rest/opStandard/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpStandard>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpStandard,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 基地项目组织关系表 CRUD数据管理
   */
  export namespace opStationProjectOrgRest {
    /**
     * 删除单条基地项目组织关系表
     * /its-web/rest/opStationProjectOrg/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条基地项目组织关系表
     * /its-web/rest/opStationProjectOrg/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpStationProjectOrg>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询基地项目组织关系表列表
     * /its-web/rest/opStationProjectOrg/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpStationProjectOrg>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpStationProjectOrg>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存基地项目组织关系表
     * /its-web/rest/opStationProjectOrg/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpStationProjectOrg>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpStationProjectOrg,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 基地管理 CRUD数据管理
   */
  export namespace opStationRest {
    /**
     * 删除单条基地管理
     * /its-web/rest/opStation/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 导出基地站点管理列表
     * /its-web/rest/opStation/export
     */
    export namespace exporting {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.StationListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条基地管理
     * /its-web/rest/opStation/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpStation>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询基地管理列表
     * /its-web/rest/opStation/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpStation>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.StationListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存基地管理
     * /its-web/rest/opStation/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpStation>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StationVo,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 运营策略记录表 CRUD数据管理
   */
  export namespace opStrategyBodyRest {
    /**
     * 生成管控推荐
     * /its-web/rest/opStrategyBody/execute
     */
    export namespace execute {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, Array<Required<api.OpStrategyBody>>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EventStrategyDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询运营策略记录表列表
     * /its-web/rest/opStrategyBody/listAll
     */
    export namespace listAll {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, Array<Required<api.OpStrategyBody>>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpStrategyBody,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 完成策略
     * /its-web/rest/opStrategyBody/updateStatus
     */
    export namespace updateStatus {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.EventStrategyStatusDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 策略派发工单 CRUD数据管理
   */
  export namespace opStrategyOrderRest {
    /**
     * 保存事件策略中病害工单
     * /its-web/rest/opStrategyOrder/saveDiseaseOrder
     */
    export namespace saveDiseaseOrder {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpDiseaseOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpDiseaseOrderRelateSaveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存事件策略中应急工单
     * /its-web/rest/opStrategyOrder/saveEmergencyOrder
     */
    export namespace saveEmergencyOrder {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpEmergencyOrder>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyOrderSaveVo,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 队伍人员管理 CRUD数据管理
   */
  export namespace opTeamManagementRest {
    /**
     * 删除单条队伍人员管理
     * /its-web/rest/teamManagement/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条队伍人员管理
     * /its-web/rest/teamManagement/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpTeamManagement>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询队伍人员管理列表
     * /its-web/rest/teamManagement/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpPerson>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.TeamManagementListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存队伍人员管理
     * /its-web/rest/teamManagement/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.OpTeamManagement>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 运营预案表 CRUD数据管理
   */
  export namespace opTemplateRest {
    /**
     * 复制预案
     * /its-web/rest/opTemplate/copy
     */
    export namespace copy {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.CopyTemplateDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 启用预案
     * /its-web/rest/opTemplate/enable
     */
    export namespace enable {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpTemplate,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条运营预案表
     * /its-web/rest/opTemplate/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpTemplate>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询运营预案表列表
     * /its-web/rest/opTemplate/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpTemplate>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpTemplate>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按预案类型查询运营预案表列表
     * /its-web/rest/opTemplate/listByType
     */
    export namespace listByType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpTemplate>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpTemplate,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存运营预案表
     * /its-web/rest/opTemplate/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpTemplate>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpTemplate,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 运营预案策略表 CRUD数据管理
   */
  export namespace opTemplateStrategyRest {
    /**
     * 复制其他事件分类的全部策略
     * /its-web/rest/opTemplateStrategy/copy
     */
    export namespace copy {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.CopyTemplateStrategyDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条运营预案策略表
     * /its-web/rest/opTemplateStrategy/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条运营预案策略表
     * /its-web/rest/opTemplateStrategy/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpTemplateStrategy>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询运营预案策略表列表
     * /its-web/rest/opTemplateStrategy/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpTemplateStrategy>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpTemplateStrategy>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询运营预案策略按阶段分类
     * /its-web/rest/opTemplateStrategy/listByStage
     */
    export namespace listByStage {
      export type ResponseType = Promise<
        api.ResultForm<
          ObjectMap<string, Array<Required<api.OpTemplateStrategy>>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpTemplateStrategy,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存运营预案策略表
     * /its-web/rest/opTemplateStrategy/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpTemplateStrategy>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpTemplateStrategy,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 交通事故记录 CRUD数据管理
   */
  export namespace opTrafficAccidentRecordsRest {
    /**
     * 删除单条交通事故记录
     * /its-web/rest/opTrafficAccidentRecords/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 导出交通事故记录列表
     * /its-web/rest/opTrafficAccidentRecords/export
     */
    export namespace exporting {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpTrafficAccidentRecordsListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条交通事故记录
     * /its-web/rest/opTrafficAccidentRecords/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpTrafficAccidentRecordsDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询交通事故记录列表
     * /its-web/rest/opTrafficAccidentRecords/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.OpTrafficAccidentRecordsDto>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpTrafficAccidentRecordsListVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存交通事故记录
     * /its-web/rest/opTrafficAccidentRecords/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpTrafficAccidentRecords>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpTrafficAccidentRecords,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 交通管制表 CRUD数据管理
   */
  export namespace opTrafficRestrictionsRest {
    /**
     * 删除单条交通管制表
     * /its-web/rest/opTrafficRestrictions/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条交通管制表
     * /its-web/rest/opTrafficRestrictions/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpTrafficRestrictions>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询交通管制表列表
     * /its-web/rest/opTrafficRestrictions/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpTrafficRestrictions>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpTrafficRestrictions>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存交通管制表
     * /its-web/rest/opTrafficRestrictions/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpTrafficRestrictions>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpTrafficRestrictions,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 上传文件 CRUD数据管理
   */
  export namespace opUploadFileRest {
    /**
     * 删除单条上传文件
     * /its-web/rest/opUploadFile/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条上传文件
     * /its-web/rest/opUploadFile/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpUploadFile>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询上传文件列表
     * /its-web/rest/opUploadFile/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpUploadFile>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpUploadFile>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存上传文件
     * /its-web/rest/opUploadFile/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpUploadFile>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpUploadFile,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * RYBZB CRUD数据管理
   */
  export namespace opUserWorkingTeamRest {
    /**
     * 删除单条RYBZB
     * /its-web/rest/opUserWorkingTeam/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条RYBZB
     * /its-web/rest/opUserWorkingTeam/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpUserWorkingTeam>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询RYBZB列表
     * /its-web/rest/opUserWorkingTeam/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpUserWorkingTeam>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpUserWorkingTeam>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存RYBZB
     * /its-web/rest/opUserWorkingTeam/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpUserWorkingTeam>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpUserWorkingTeam,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 物资入库 CRUD数据管理
   */
  export namespace opWarehousingMaterialsRest {
    /**
     * 删除单条物资入库
     * /its-web/rest/opWarehousingMaterials/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条物资入库
     * /its-web/rest/opWarehousingMaterials/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpWarehousingMaterials>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询物资入库列表
     * /its-web/rest/opWarehousingMaterials/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpWarehousingMaterials>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpWarehousingMaterialsVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存物资入库
     * /its-web/rest/opWarehousingMaterials/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpWarehousingMaterials>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpWarehousingMaterials1,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 班组表 CRUD数据管理
   */
  export namespace opWorkingTeamRest {
    /**
     * 保存班组表
     * /its-web/rest/opWorkingTeam/bind
     */
    export namespace bind {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.WorkingTeamUserBindDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条班组表
     * /its-web/rest/opWorkingTeam/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除多条班组表
     * /its-web/rest/opWorkingTeam/deleteMany
     */
    export namespace deleteMany {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条班组表
     * /its-web/rest/opWorkingTeam/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpWorkingTeam>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条班组表
     * /its-web/rest/opWorkingTeam/getLinks
     */
    export namespace getLinks {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpWorkingTeam>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpWorkingTeam,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询用户关联的班组
     * /its-web/rest/opWorkingTeam/getUserWorkingTeam
     */
    export namespace getUserWorkingTeam {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.RYBZB>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询班组表列表
     * /its-web/rest/opWorkingTeam/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpWorkingTeam>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpWorkingTeam>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询班组关联的用户
     * /its-web/rest/opWorkingTeam/listBindUsers
     */
    export namespace listBindUsers {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.GroupUserReturnDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpWorkingTeam>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询班组列表，包含关联关系
     * /its-web/rest/opWorkingTeam/listLinks
     */
    export namespace listLinks {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpWorkingTeam>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpWorkingTeam>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存班组表
     * /its-web/rest/opWorkingTeam/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpWorkingTeam>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpWorkingTeam,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 零星业务类型标准 CRUD数据管理
   */
  export namespace opZeroBusinessRest {
    /**
     * 删除零星业务类型标准
     * /its-web/rest/opZeroBusiness/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条零星业务类型标准
     * /its-web/rest/opZeroBusiness/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.zero_business>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询零星业务类型标准列表
     * /its-web/rest/opZeroBusiness/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.zero_business>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.zero_business>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存零星业务类型标准
     * /its-web/rest/opZeroBusiness/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.zero_business>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.zero_business,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询子集数据
     * /its-web/rest/opZeroBusiness/selectChildList
     */
    export namespace selectChildList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.zero_business>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.zero_business,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 零星业务类型标准异步树加载
     * /its-web/rest/opZeroBusiness/treeData
     */
    export namespace treeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TreeNode<Required<api.zero_business>>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TreeCondition,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 零星业务类型标准节点置底
     * /its-web/rest/opZeroBusiness/updateToBottom
     */
    export namespace updateToBottom {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 零星业务类型标准数据下移
     * /its-web/rest/opZeroBusiness/updateToDown
     */
    export namespace updateToDown {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 零星业务类型标准数据降级
     * /its-web/rest/opZeroBusiness/updateToDownLevel
     */
    export namespace updateToDownLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 零星业务类型标准节点置顶
     * /its-web/rest/opZeroBusiness/updateToTop
     */
    export namespace updateToTop {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 零星业务类型标准数据上移
     * /its-web/rest/opZeroBusiness/updateToUp
     */
    export namespace updateToUp {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 零星业务类型标准数据升级
     * /its-web/rest/opZeroBusiness/updateToUpLevel
     */
    export namespace updateToUpLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 调用清单 CRUD数据管理
   */
  export namespace operationsManagementRest {
    /**
     * 删除单条调用清单
     * /its-web/rest/opCallList/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条调用清单
     * /its-web/rest/opCallList/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpCallList>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询调用清单列表
     * /its-web/rest/opCallList/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpCallList>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpCallList>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存调用清单
     * /its-web/rest/opCallList/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpCallList>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpCallList,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 调用物资统计
     * /its-web/rest/operationsManagement/callMaterialStatistics
     */
    export namespace callMaterialStatistics {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.CallMaterialStatisticsDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取运营人员相关工单信息
     * /its-web/rest/operationsManagement/getOpStaffOrders
     */
    export namespace getOpStaffOrders {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpStaffVehicleOrderResDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpStaffVehicleOrderReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取运营人员相关工单日历
     * /its-web/rest/operationsManagement/getOpStaffWorkOrderCalendar
     */
    export namespace getOpStaffWorkOrderCalendar {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpEmergencyOrderCalendarResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyOrderCalendarReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取运营车辆相关工单信息
     * /its-web/rest/operationsManagement/getVehicleOrders
     */
    export namespace getVehicleOrders {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpStaffVehicleOrderResDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpStaffVehicleOrderReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取运营车辆相关工单日历
     * /its-web/rest/operationsManagement/getVehicleWorkOrderCalendar
     */
    export namespace getVehicleWorkOrderCalendar {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpEmergencyOrderCalendarResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpEmergencyOrderCalendarReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件运营人员
     * /its-web/rest/operationsManagement/listEvenPersonnel
     */
    export namespace listEvenPersonnel {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.VehiclesDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OperationalVehiclesVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询事件运营车辆
     * /its-web/rest/operationsManagement/listEventVehicles
     */
    export namespace listEventVehicles {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.VehiclesDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OperationalVehiclesVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询运营人员
     * /its-web/rest/operationsManagement/listPersonnel
     */
    export namespace listPersonnel {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.VehiclesDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OperationalVehiclesVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询运营车辆
     * /its-web/rest/operationsManagement/listVehicles
     */
    export namespace listVehicles {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.VehiclesDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OperationalVehiclesVo>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 运营车辆
     * /its-web/rest/operationsManagement/operationalVehicles
     */
    export namespace operationalVehicles {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OperationalVehiclesVo>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OperationalVehiclesVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 运营人员
     * /its-web/rest/operationsManagement/operationsStaff
     */
    export namespace operationsStaff {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OperationalVehiclesVo>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OperationalVehiclesVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 运营人员类型
     * /its-web/rest/operationsManagement/typeOfOperationsPersonnel
     */
    export namespace typeOfOperationsPersonnel {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TypeOfVehicleToOperateDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OperationalVehiclesVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 运营车辆类型
     * /its-web/rest/operationsManagement/typeOfVehicleToOperate
     */
    export namespace typeOfVehicleToOperate {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TypeOfVehicleToOperateDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OperationalVehiclesVo,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 组织管理及组织权限相关配置
   */
  export namespace orgRest {
    /**
     * 组织权限配置
     * /its-web/rest/org/configPrivileges
     */
    export namespace configPrivileges {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OrgPrivilegeConfigDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除组织职责
     * /its-web/rest/org/delOrgDuty
     */
    export namespace delOrgDuty {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除组织
     * /its-web/rest/org/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取表的扩展字段定义
     * /its-web/rest/org/extAttrDefinitions
     */
    export namespace extAttrDefinitions {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableExt>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息列表
     * /its-web/rest/org/extListValues
     */
    export namespace extListValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息MAP
     * /its-web/rest/org/extMapValues
     */
    export namespace extMapValues {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, string>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取组织
     * /its-web/rest/org/get
     */
    export namespace get {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysOrg>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取当前用户所属单位
     * /its-web/rest/org/getCurrentUserSysOrg
     */
    export namespace getCurrentUserSysOrg {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysOrg>>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取组织职责
     * /its-web/rest/org/getOrgDuty
     */
    export namespace getOrgDuty {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysOrgDuty>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 组织结构树
     * /its-web/rest/org/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysOrg>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据父ID或者code查询组织信息
     * /its-web/rest/org/listByParent
     */
    export namespace listByParent {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysOrg>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysOrg,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 组织职责列表
     * /its-web/rest/org/orgDutyList
     */
    export namespace orgDutyList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysOrgDuty>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysOrgDuty>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取组织权限清单
     * /its-web/rest/org/privileges
     */
    export namespace privileges {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysPrivilege>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除扩展字段定义，编码作唯一性,不级联删除扩展属性值
     * /its-web/rest/org/removeExtDefinition
     */
    export namespace removeExtDefinition {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除记录扩展属性值，通过唯一编码
     * /its-web/rest/org/removeExtValue
     */
    export namespace removeExtValue {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExtRemoveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取组织角色清单
     * /its-web/rest/org/roles
     */
    export namespace roles {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysRole>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根组织清单
     * /its-web/rest/org/rootList
     */
    export namespace rootList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysOrg>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 保存或修改组织信息
     * /its-web/rest/org/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysOrg>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysOrg,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存扩展字段定义，编码作唯一性
     * /its-web/rest/org/saveExtDefinition
     */
    export namespace saveExtDefinition {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存记录扩展属性值
     * /its-web/rest/org/saveExtValue
     */
    export namespace saveExtValue {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableRecordExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量保存记录扩展属性值
     * /its-web/rest/org/saveExtValues
     */
    export namespace postSaveExtValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.TableRecordExt>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存用户组织职责
     * /its-web/rest/org/saveOrgDuty
     */
    export namespace saveOrgDuty {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysOrgDuty>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysOrgDuty,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 数据下移
     * /its-web/rest/org/updateToDown
     */
    export namespace updateToDown {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 数据降级
     * /its-web/rest/org/updateToDownLevel
     */
    export namespace updateToDownLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 数据上移
     * /its-web/rest/org/updateToUp
     */
    export namespace updateToUp {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 数据升级
     * /its-web/rest/org/updateToUpLevel
     */
    export namespace updateToUpLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 预设结构图管理
   */
  export namespace presetStructureRest {
    /**
     * 空间关联/取消预设结构图
     * /its-web/rest/presetStructure/bindStructure
     */
    export namespace bindStructure {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.BindStructureReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 设备某个channel的数据
     * /its-web/rest/presetStructure/channelDataAny
     */
    export namespace channelDataAny {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.PresetStructureDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.PresetStructureDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 多通道時程曲線
     * /its-web/rest/presetStructure/dataMoreChannel
     */
    export namespace dataMoreChannel {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<number, ObjectMap>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.PresetStructureDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 多通道時程曲線 同一类
     * /its-web/rest/presetStructure/dataMoreChannelSimilar
     */
    export namespace dataMoreChannelSimilar {
      export type ResponseType = Promise<
        api.ResultForm<Array<ObjectMap<string, ObjectMap>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.PresetStructureDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条记录
     * /its-web/rest/presetStructure/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询关键指标
     * /its-web/rest/presetStructure/deviceKeyIndex
     */
    export namespace deviceKeyIndex {
      export type ResponseType = Promise<
        api.ResultForm<Array<ObjectMap<string, ObjectMap>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PresetStructureDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询设备运行状态
     * /its-web/rest/presetStructure/deviceRunStatus
     */
    export namespace deviceRunStatus {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<Required<number, api.MeasurePointConfig>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.PresetStructureDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条记录
     * /its-web/rest/presetStructure/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.PresetStructure>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.PresetStructure>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取系统分类下预设结构图
     * /its-web/rest/presetStructure/getListByCategoryId
     */
    export namespace getListByCategoryId {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysCategoryResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysCategoryReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询列表
     * /its-web/rest/presetStructure/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.PresetStructure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.PresetStructure>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询空间列表
     * /its-web/rest/presetStructure/listByStructure
     */
    export namespace listByStructure {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.PresetStructureResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PresetStructureResDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据code查询下一级
     * /its-web/rest/presetStructure/queryNextByCode
     */
    export namespace queryNextByCode {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.PresetStructure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.PresetStructure>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存记录
     * /its-web/rest/presetStructure/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.PresetStructure>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PresetStructure,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 异步树加载
     * /its-web/rest/presetStructure/treeData
     */
    export namespace treeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TreeNode<Required<api.PresetStructure>>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.PresetStructureDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 取消关联PageCategoryId
     * /its-web/rest/presetStructure/unbindOfPageCategoryId
     */
    export namespace unbindOfPageCategoryId {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UnbindReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 权限管理
   */
  export namespace privilegeRest {
    /**
     * 删除权限
     * /its-web/rest/privilege/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据ID获取单个权限
     * /its-web/rest/privilege/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysPrivilege>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询权限清单
     * /its-web/rest/privilege/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysPrivilege>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysPrivilege,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存或修改权限
     * /its-web/rest/privilege/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysPrivilege>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysPrivilege,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 数据下移
     * /its-web/rest/privilege/updateToDown
     */
    export namespace updateToDown {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 数据降级
     * /its-web/rest/privilege/updateToDownLevel
     */
    export namespace updateToDownLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 数据上移
     * /its-web/rest/privilege/updateToUp
     */
    export namespace updateToUp {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 数据升级
     * /its-web/rest/privilege/updateToUpLevel
     */
    export namespace updateToUpLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 项目级认证接口
   */
  export namespace projectAuthRest {
    /**
     * 配置项目级用户权限
     * /its-web/rest/projectAuth/configProjectUserPrivileges
     */
    export namespace configProjectUserPrivileges {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectUserPrivilegeSaveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询当前用户下的所有设备
     * /its-web/rest/projectAuth/listByUser
     */
    export namespace listByUser {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.DeviceWrapDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.Device>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取当前用户参与的顶级项目列表
     * /its-web/rest/projectAuth/projectList
     */
    export namespace projectList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Project>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取用户的项目信息
     * /its-web/rest/projectAuth/projectUserInfo
     */
    export namespace projectUserInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ProjectUserInfoDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询项目用户拥有的项目级权限清单
     * /its-web/rest/projectAuth/projectUserPrivileges
     */
    export namespace projectUserPrivileges {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysPrivilege>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectUserIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取当前项目用户所有标段
     * /its-web/rest/projectAuth/projectUserTenders
     */
    export namespace projectUserTenders {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Project>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取当前项目用户所有工点
     * /its-web/rest/projectAuth/projectUserWorkPoints
     */
    export namespace projectUserWorkPoints {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.WorkPoint>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 项目编码方案管理接口
   */
  export namespace projectCodeRest {
    /**
     * 批量创建编码实例
     * /its-web/rest/projectCode/batchCreateItems
     */
    export namespace batchCreateItems {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectCodeItemBatchCreateDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除方案分解
     * /its-web/rest/projectCode/deleteBreakdown
     */
    export namespace deleteBreakdown {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除分解方案元素接口
     * /its-web/rest/projectCode/deleteElement
     */
    export namespace deleteElement {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除编码实例
     * /its-web/rest/projectCode/deleteItem
     */
    export namespace deleteItem {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询项目编码方案元素列表
     * /its-web/rest/projectCode/elementList
     */
    export namespace elementList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ProjectCodeElement>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 赋码设施或设备
     * /its-web/rest/projectCode/givingItem
     */
    export namespace givingItem {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectCodeItemGivingDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询项目方案分解结构列表
     * /its-web/rest/projectCode/queryBreakdownList
     */
    export namespace queryBreakdownList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ProjectCodeBreakdownDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询项目编码实例列表
     * /its-web/rest/projectCode/queryItemList
     */
    export namespace queryItemList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ProjectCodeItem>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectCodeItemQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量保存项目方案分解
     * /its-web/rest/projectCode/saveBreakdown
     */
    export namespace saveBreakdown {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectCodeBreakdownSaveListDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量保存项目编码方案元素
     * /its-web/rest/projectCode/saveElements
     */
    export namespace saveElements {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.ProjectCodeElement>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 项目组织管理
   */
  export namespace projectOrgRest {
    /**
     * 项目人员通讯录
     * /its-web/rest/projectOrg/addressBookList
     */
    export namespace addressBookList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ProjectUserWrapDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ProjectUserQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除项目组织
     * /its-web/rest/projectOrg/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除项目用户
     * /its-web/rest/projectOrg/deleteProjectUser
     */
    export namespace deleteProjectUser {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectUserIds,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取项目组织详细信息
     * /its-web/rest/projectOrg/detail
     */
    export namespace detail {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ProjectOrgWrapDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectOrgIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目组织复制
     * /its-web/rest/projectOrg/orgCopy
     */
    export namespace copyProjectOrg {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ProjectOrg>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectOrgCopyDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目组织列表
     * /its-web/rest/projectOrg/projectOrgList
     */
    export namespace projectOrgList {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ProjectWrapOrgDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据单位类型查询项目组织列表
     * /its-web/rest/projectOrg/projectOrgListByOrgType
     */
    export namespace projectOrgListByOrgType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ProjectOrg>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectOrgQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 异步的项目人员树数据，注意不同于同步，根节点type为project，id为项目ID
     * /its-web/rest/projectOrg/projectUserTreeData
     */
    export namespace projectUserTreeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TreeNode<ObjectMap>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TreeCondition,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存项目组织
     * /its-web/rest/projectOrg/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectOrgSaveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存项目组织-单独保存组织信息
     * /its-web/rest/projectOrg/saveOrg
     */
    export namespace saveOrg {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ProjectOrg>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectOrg,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存组织用户
     * /its-web/rest/projectOrg/saveProjectUser
     */
    export namespace saveProjectUser {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ProjectUser>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectUserSaveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 同步的项目人员树数据
     * /its-web/rest/projectOrg/syncProjectUserTreeData
     */
    export namespace syncProjectUserTreeData {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SyncProjectUserDataDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 同步的项目人员树数据，含组织部门
     * /its-web/rest/projectOrg/syncProjectUserTreeData2
     */
    export namespace syncProjectUserTreeData2 {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TreeNode>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 同步的项目人员树数据，含组织部门,除申铁投资公司
     * /its-web/rest/projectOrg/syncProjectUserTreeData3
     */
    export namespace syncProjectUserTreeData3 {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TreeNode>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 同步的项目人员树数据,除申铁投资公司
     * /its-web/rest/projectOrg/syncProjectUserTreeData4
     */
    export namespace syncProjectUserTreeData4 {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TreeNode>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目组织结构树，顶级项目ID
     * /its-web/rest/projectOrg/treeData
     */
    export namespace treeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.ProjectOrgsDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 项目权限管理
   */
  export namespace projectPrivilegeRest {
    /**
     * 批量新增系统角色权限
     * /its-web/rest/projectPrivilege/batchAddPrivileges
     */
    export namespace batchAddPrivileges {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.ProjectRolePrivilegeDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量删除系统角色权限
     * /its-web/rest/projectPrivilege/batchDelPrivileges
     */
    export namespace batchDelPrivileges {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.ProjectRolePrivilegeDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 配置项目权限
     * /its-web/rest/projectPrivilege/configProjectPrivileges
     */
    export namespace configProjectPrivileges {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectPrivilegeConfigDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目角色权限配置
     * /its-web/rest/projectPrivilege/configProjectRole
     */
    export namespace configProjectRole {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectRolePrivilegeConfigDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除项目角色
     * /its-web/rest/projectPrivilege/deleteProjectRole
     */
    export namespace deleteProjectRole {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectRoleIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目拥有的权限清单，结果为所传项目的顶级项目权限清单
     * /its-web/rest/projectPrivilege/projectPrivileges
     */
    export namespace projectPrivileges {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysPrivilege>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目角色分页查询
     * /its-web/rest/projectPrivilege/projectRoleList
     */
    export namespace projectRoleList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.ProjectRole>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.ProjectRole>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目权限对应的用户和角色清单
     * /its-web/rest/projectPrivilege/roleAndUserPrivileges
     */
    export namespace roleAndUserPrivileges {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.PrivilegeRelateObjectsDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectPrivilege,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目角色权限清单
     * /its-web/rest/projectPrivilege/rolePrivileges
     */
    export namespace rolePrivileges {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysPrivilege>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectRoleIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 维护项目角色
     * /its-web/rest/projectPrivilege/saveProjectRole
     */
    export namespace saveProjectRole {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.ProjectRole>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectRole,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 项目及项目结构管理
   */
  export namespace projectRest {
    /**
     * 配置设施结构视口
     * /its-web/rest/project/configStructureView
     */
    export namespace configStructureView {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Structure,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除项目
     * /its-web/rest/project/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除项目结构
     * /its-web/rest/project/deleteStructure
     */
    export namespace deleteStructure {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取表的扩展字段定义
     * /its-web/rest/project/extAttrDefinitions
     */
    export namespace extAttrDefinitions {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableExt>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息列表
     * /its-web/rest/project/extListValues
     */
    export namespace extListValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息MAP
     * /its-web/rest/project/extMapValues
     */
    export namespace extMapValues {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, string>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目异步结构树数据，异步树加载
     * /its-web/rest/project/getAsynTreeStructure
     */
    export namespace getAsynTreeStructure {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TreeNode>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TreeCondition,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取结构信息
     * /its-web/rest/project/getStructure
     */
    export namespace getStructure {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.Structure>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取结构以及结构下的设备信息
     * /its-web/rest/project/getStructureInfo
     */
    export namespace getStructureInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.StructureDevicesDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 通过CODE获取结构信息
     * /its-web/rest/project/getStructureWithCode
     */
    export namespace getStructureWithCode {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.Structure>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目列表，分页查询
     * /its-web/rest/project/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.Project>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.Project>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除扩展字段定义，编码作唯一性,不级联删除扩展属性值
     * /its-web/rest/project/removeExtDefinition
     */
    export namespace removeExtDefinition {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除记录扩展属性值，通过唯一编码
     * /its-web/rest/project/removeExtValue
     */
    export namespace removeExtValue {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExtRemoveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存项目
     * /its-web/rest/project/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<Required<api.Project>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Project1,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存扩展字段定义，编码作唯一性
     * /its-web/rest/project/saveExtDefinition
     */
    export namespace saveExtDefinition {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存记录扩展属性值
     * /its-web/rest/project/saveExtValue
     */
    export namespace saveExtValue {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableRecordExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量保存记录扩展属性值
     * /its-web/rest/project/saveExtValues
     */
    export namespace postSaveExtValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.TableRecordExt>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存项目,同时保存底座和模型服务项目
     * /its-web/rest/project/saveProjectWithBim
     */
    export namespace saveProjectWithBim {
      export type ResponseType = Promise<api.ResultForm<Required<api.Project>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Project,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存项目结构信息
     * /its-web/rest/project/saveStructure
     */
    export namespace saveStructure {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.Structure>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Structure,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目结构的文档新增/修改
     * /its-web/rest/project/saveStructureDoc
     */
    export namespace saveStructureDoc {
      export class Params {
        /** delIds */
        delIds?: Array<number>;
        /** docId */
        docId?: number;
        /** structureId */
        structureId?: number;
      }

      export type ResponseType = Promise<
        api.ResultForm<Required<api.Structure>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目结构的图片新增/修改
     * /its-web/rest/project/saveStructureImageDoc
     */
    export namespace saveStructureImageDoc {
      export class Params {
        /** delIds */
        delIds?: Array<number>;
        /** imageDocId */
        imageDocId?: number;
        /** structureId */
        structureId?: number;
      }

      export type ResponseType = Promise<
        api.ResultForm<Required<api.Structure>>
      >;

      export function getUrl(): string;
      export function request(
        params: any,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 单项目树查询
     * /its-web/rest/project/singleTreeData
     */
    export namespace singleTreeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Project>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目结构列表
     * /its-web/rest/project/structureList
     */
    export namespace structureList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Structure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 结构路径
     * /its-web/rest/project/structurePath
     */
    export namespace structurePath {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Structure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StructureIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目结构树数据，异步树加载
     * /its-web/rest/project/structureTreeData
     */
    export namespace structureTreeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TreeNode<Required<api.Structure>>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TreeCondition,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 同级向下移动设施节点 排序
     * /its-web/rest/project/updateToDown
     */
    export namespace updateToDown {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StructureIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 同级向上移动设施节点 排序
     * /its-web/rest/project/updateToUp
     */
    export namespace updateToUp {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StructureIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 快速开发 CRUD数据管理
   */
  export namespace rapidDevRest {
    /**
     * 删除单条快速开发
     * /its-web/rest/rapidDev/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条快速开发
     * /its-web/rest/rapidDev/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.RapidDev>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.RapidDev,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询快速开发列表
     * /its-web/rest/rapidDev/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.RapidDev>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.RapidDev>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存快速开发
     * /its-web/rest/rapidDev/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.RapidDev>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.RapidDev,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 角色管理
   */
  export namespace roleRest {
    /**
     * 批量新增系统角色权限
     * /its-web/rest/role/batchAddPrivileges
     */
    export namespace batchAddPrivileges {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.SysRolePrivilegeDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量删除系统角色权限
     * /its-web/rest/role/batchDelPrivileges
     */
    export namespace batchDelPrivileges {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.SysRolePrivilegeDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 角色权限配置
     * /its-web/rest/role/config
     */
    export namespace config {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.RolePrivilegeConfigDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 角色删除
     * /its-web/rest/role/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 角色列表，分页显示
     * /its-web/rest/role/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysRole>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysRole>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 角色权限清单
     * /its-web/rest/role/privileges
     */
    export namespace privileges {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysPrivilege>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.RoleIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存角色
     * /its-web/rest/role/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysRole>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysRole,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 规则引擎数据管理
   */
  export namespace ruleengineRest {
    /**
     * 删除规则链信息
     * /its-web/rest/ruleengine/deleteRuleChain
     */
    export namespace deleteRuleChain {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除规则脚本信息
     * /its-web/rest/ruleengine/deleteRuleScript
     */
    export namespace deleteRuleScript {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取规则链信息
     * /its-web/rest/ruleengine/getRuleChain
     */
    export namespace getRuleChain {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.RuleChain>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取规则脚本信息
     * /its-web/rest/ruleengine/getRuleScript
     */
    export namespace getRuleScript {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.RuleScript>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页获取规则链列表
     * /its-web/rest/ruleengine/ruleChainList
     */
    export namespace ruleChainList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.RuleChain>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.RuleChain>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取激活的规则节点列表，参数可以是节点类型
     * /its-web/rest/ruleengine/ruleNodeList
     */
    export namespace ruleNodeList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.RuleNodeDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页获取规则脚本列表
     * /its-web/rest/ruleengine/ruleScriptList
     */
    export namespace ruleScriptList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.RuleScript>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.RuleScript>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存规则链信息
     * /its-web/rest/ruleengine/saveRuleChain
     */
    export namespace saveRuleChain {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.RuleChain,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存规则脚本信息
     * /its-web/rest/ruleengine/saveRuleScript
     */
    export namespace saveRuleScript {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.RuleScript,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 规则链表达式校验
     * /its-web/rest/ruleengine/validateRuleChain
     */
    export namespace validateRuleChain {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.RuleChain,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 规则脚本校验
     * /its-web/rest/ruleengine/validateRuleScript
     */
    export namespace validateRuleScript {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.RuleScript,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * Sign In Rest Controller
   */
  export namespace signInRest {
    /**
     * 获取token
     * /its-web/oauth/accessToken
     */
    export namespace getAccessToken {
      export type ResponseType = Promise<object>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SignInDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 用户签入
     * /its-web/signin
     */
    export namespace signin {
      export type ResponseType = Promise<object>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SignInDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 项目结构表 CRUD数据管理
   */
  export namespace structureRest {
    /**
     * 按照空间类型统计空间数量
     * /its-web/rest/structure/countByStructureType
     */
    export namespace countByStructureType {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.KJFLXDKJSL>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条项目结构表
     * /its-web/rest/structure/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取表的扩展字段定义
     * /its-web/rest/structure/extAttrDefinitions
     */
    export namespace extAttrDefinitions {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableExt>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息列表
     * /its-web/rest/structure/extListValues
     */
    export namespace extListValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息MAP
     * /its-web/rest/structure/extMapValues
     */
    export namespace extMapValues {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, string>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查找上级空间ids根据类型
     * /its-web/rest/structure/findIdsByAncestorType
     */
    export namespace findIdsByAncestorType {
      export type ResponseType = Promise<api.ResultForm<Array<number>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StructureReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条项目结构表
     * /its-web/rest/structure/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.Structure>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取子空间ids
     * /its-web/rest/structure/getChildIds
     */
    export namespace getChildIds {
      export type ResponseType = Promise<api.ResultForm<Array<number>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.StructureReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询项目结构表列表
     * /its-web/rest/structure/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.Structure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.Structure>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取项目全部空间分解
     * /its-web/rest/structure/listAll
     */
    export namespace listAll {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Structure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Structure,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据条件查询空间列表及上层空间
     * /its-web/rest/structure/listAncestor
     */
    export namespace selectStructureAndAncestors {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Structure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Structure,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取多条项目结构表通过ids
     * /its-web/rest/structure/listByIds
     */
    export namespace listByIds {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Structure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Ids,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询项目结构表列表，编码模糊查询
     * /its-web/rest/structure/listStructure
     */
    export namespace listStructure {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.Structure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.Structure>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除扩展字段定义，编码作唯一性,不级联删除扩展属性值
     * /its-web/rest/structure/removeExtDefinition
     */
    export namespace removeExtDefinition {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除记录扩展属性值，通过唯一编码
     * /its-web/rest/structure/removeExtValue
     */
    export namespace removeExtValue {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExtRemoveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目下租赁状态统计
     * /its-web/rest/structure/rentCount
     */
    export namespace rentCount {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.RentCountDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存项目结构表
     * /its-web/rest/structure/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.Structure>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Structure,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存扩展字段定义，编码作唯一性
     * /its-web/rest/structure/saveExtDefinition
     */
    export namespace saveExtDefinition {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存记录扩展属性值
     * /its-web/rest/structure/saveExtValue
     */
    export namespace saveExtValue {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableRecordExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量保存记录扩展属性值
     * /its-web/rest/structure/saveExtValues
     */
    export namespace postSaveExtValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.TableRecordExt>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取项目空间结构树【不包含设施】
     * /its-web/rest/structure/spaceTree
     */
    export namespace spaceTree {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Structure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 按照空间类型统计空间数量
     * /its-web/rest/structure/structureIdAndCode
     */
    export namespace structureIdAndCode {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.StructureIdAndCodeDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目下空间数量统计
     * /its-web/rest/structure/structureNameCount
     */
    export namespace structureNameCount {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.StructureNameCount>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目结构表异步树加载
     * /its-web/rest/structure/treeData
     */
    export namespace treeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TreeNode<Required<api.Structure>>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TreeCondition,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取节点包含节点本身的tree-path
     * /its-web/rest/structure/treePath
     */
    export namespace treePath {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Structure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目结构表节点置底
     * /its-web/rest/structure/updateToBottom
     */
    export namespace updateToBottom {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目结构表数据下移
     * /its-web/rest/structure/updateToDown
     */
    export namespace updateToDown {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目结构表数据降级
     * /its-web/rest/structure/updateToDownLevel
     */
    export namespace updateToDownLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目结构表节点置顶
     * /its-web/rest/structure/updateToTop
     */
    export namespace updateToTop {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目结构表数据上移
     * /its-web/rest/structure/updateToUp
     */
    export namespace updateToUp {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 项目结构表数据升级
     * /its-web/rest/structure/updateToUpLevel
     */
    export namespace updateToUpLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 更新保存空间设施结构视口
     * /its-web/rest/structure/updateViewpoint
     */
    export namespace updateViewpoint {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ViewpointUpdateDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 系统应用 CRUD数据管理
   */
  export namespace sysAppRest {
    /**
     * 删除单条系统应用
     * /its-web/rest/sysApp/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取表的扩展字段定义
     * /its-web/rest/sysApp/extAttrDefinitions
     */
    export namespace extAttrDefinitions {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableExt>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息列表
     * /its-web/rest/sysApp/extListValues
     */
    export namespace extListValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息MAP
     * /its-web/rest/sysApp/extMapValues
     */
    export namespace extMapValues {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, string>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条系统应用
     * /its-web/rest/sysApp/get
     */
    export namespace get {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysApp>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据code获取应用跳转URL
     * /its-web/rest/sysApp/getAppUrl
     */
    export namespace getAppUrl {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询系统应用列表
     * /its-web/rest/sysApp/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysApp>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysApp>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除扩展字段定义，编码作唯一性,不级联删除扩展属性值
     * /its-web/rest/sysApp/removeExtDefinition
     */
    export namespace removeExtDefinition {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除记录扩展属性值，通过唯一编码
     * /its-web/rest/sysApp/removeExtValue
     */
    export namespace removeExtValue {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExtRemoveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存系统应用
     * /its-web/rest/sysApp/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysApp>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysApp,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存扩展字段定义，编码作唯一性
     * /its-web/rest/sysApp/saveExtDefinition
     */
    export namespace saveExtDefinition {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存记录扩展属性值
     * /its-web/rest/sysApp/saveExtValue
     */
    export namespace saveExtValue {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableRecordExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量保存记录扩展属性值
     * /its-web/rest/sysApp/saveExtValues
     */
    export namespace postSaveExtValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.TableRecordExt>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 系统分类表 CRUD数据管理
   */
  export namespace sysCategoryRest {
    /**
     * 删除单条系统分类表
     * /its-web/rest/sysCategory/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条系统分类表
     * /its-web/rest/sysCategory/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysCategory>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据code获取所有子集
     * /its-web/rest/sysCategory/getAllSubsetsBasedOnCode
     */
    export namespace getAllSubsetsBasedOnCode {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysCategory>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SubsetsBasedOnCodeVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询系统分类表列表
     * /its-web/rest/sysCategory/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysCategory>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysCategory>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询系统分类类型列表（根节点列表）
     * /its-web/rest/sysCategory/rootList
     */
    export namespace rootList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysCategory>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 保存系统分类表
     * /its-web/rest/sysCategory/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysCategory>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysCategory,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询分类子树接口
     * /its-web/rest/sysCategory/subTree
     */
    export namespace subTree {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysCategory>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 系统分类表异步树加载
     * /its-web/rest/sysCategory/treeData
     */
    export namespace treeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TreeNode<Required<api.SysCategory>>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TreeCondition,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 系统分类表节点置底
     * /its-web/rest/sysCategory/updateToBottom
     */
    export namespace updateToBottom {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 系统分类表数据下移
     * /its-web/rest/sysCategory/updateToDown
     */
    export namespace updateToDown {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 系统分类表数据降级
     * /its-web/rest/sysCategory/updateToDownLevel
     */
    export namespace updateToDownLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 系统分类表节点置顶
     * /its-web/rest/sysCategory/updateToTop
     */
    export namespace updateToTop {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 系统分类表数据上移
     * /its-web/rest/sysCategory/updateToUp
     */
    export namespace updateToUp {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 系统分类表数据升级
     * /its-web/rest/sysCategory/updateToUpLevel
     */
    export namespace updateToUpLevel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 系统图标表 CRUD数据管理
   */
  export namespace sysIconRest {
    /**
     * 删除单条系统图标表
     * /its-web/rest/sysIcon/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条系统图标表
     * /its-web/rest/sysIcon/get
     */
    export namespace get {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysIcon>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取上传图标表列表
     * /its-web/rest/sysIcon/getUploadedIcon
     */
    export namespace getUploadedIcon {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysIcon>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 分页查询系统图标表列表
     * /its-web/rest/sysIcon/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysIcon>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysIcon>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存系统图标表
     * /its-web/rest/sysIcon/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysIcon>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysIcon,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 授权管理
   */
  export namespace sysLicenseRest {
    /**
     * 查询证书详细信息
     * /its-web/rest/sysLicense/licenseInfo
     */
    export namespace licenseInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SuitLicenseDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 查询证书详细信息
     * /its-web/rest/sysLicense/licenseInfo
     */
    export namespace headLicenseInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SuitLicenseDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 查询证书详细信息
     * /its-web/rest/sysLicense/licenseInfo
     */
    export namespace postLicenseInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SuitLicenseDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 查询证书详细信息
     * /its-web/rest/sysLicense/licenseInfo
     */
    export namespace putLicenseInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SuitLicenseDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 查询证书详细信息
     * /its-web/rest/sysLicense/licenseInfo
     */
    export namespace deleteLicenseInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SuitLicenseDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 查询证书详细信息
     * /its-web/rest/sysLicense/licenseInfo
     */
    export namespace optionsLicenseInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SuitLicenseDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 查询证书详细信息
     * /its-web/rest/sysLicense/licenseInfo
     */
    export namespace patchLicenseInfo {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SuitLicenseDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 服务器环境信息
     * /its-web/rest/sysLicense/sysEnv
     */
    export namespace sysEnv {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysEnvDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 服务器环境信息
     * /its-web/rest/sysLicense/sysEnv
     */
    export namespace headSysEnv {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysEnvDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 服务器环境信息
     * /its-web/rest/sysLicense/sysEnv
     */
    export namespace postSysEnv {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysEnvDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 服务器环境信息
     * /its-web/rest/sysLicense/sysEnv
     */
    export namespace putSysEnv {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysEnvDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 服务器环境信息
     * /its-web/rest/sysLicense/sysEnv
     */
    export namespace deleteSysEnv {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysEnvDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 服务器环境信息
     * /its-web/rest/sysLicense/sysEnv
     */
    export namespace optionsSysEnv {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysEnvDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 服务器环境信息
     * /its-web/rest/sysLicense/sysEnv
     */
    export namespace patchSysEnv {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysEnvDto>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 下载服务器信息
     * /its-web/rest/sysLicense/sysInfo
     */
    export namespace sysInfo {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }
  }

  /**
   * 系统通知 CRUD数据管理
   */
  export namespace sysNoticeRest {
    /**
     * 删除单条系统通知
     * /its-web/rest/sysNotice/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条系统通知
     * /its-web/rest/sysNotice/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysNotice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询系统通知列表
     * /its-web/rest/sysNotice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysNotice>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysNotice>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存系统通知
     * /its-web/rest/sysNotice/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysNotice>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysNotice,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 系统参数表 CRUD数据管理
   */
  export namespace sysPropertyRest {
    /**
     * 删除单条系统参数表
     * /its-web/rest/sysProperty/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条系统参数表
     * /its-web/rest/sysProperty/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysProperty>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询系统参数表列表
     * /its-web/rest/sysProperty/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysProperty>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysProperty>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取系统配置参数MAP K-V
     * /its-web/rest/sysProperty/properties
     */
    export namespace properties {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, string>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 根据参数编码获取单条配置
     * /its-web/rest/sysProperty/property
     */
    export namespace property {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysProperty>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 刷新生效参数配置
     * /its-web/rest/sysProperty/refresh
     */
    export namespace refresh {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存系统参数表
     * /its-web/rest/sysProperty/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysProperty,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 系统调度任务表 CRUD数据管理
   */
  export namespace sysTaskRest {
    /**
     * 删除单条系统调度任务表
     * /its-web/rest/sysTask/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条系统调度任务表
     * /its-web/rest/sysTask/get
     */
    export namespace get {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysTask>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询系统调度任务表列表
     * /its-web/rest/sysTask/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysTask>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysTask>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存系统调度任务表
     * /its-web/rest/sysTask/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysTask>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysTask,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 用户组信息表 CRUD数据管理
   */
  export namespace sysUserGroupRest {
    /**
     * 删除单条用户组信息表
     * /its-web/rest/sysUserGroup/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 生成用户组验证码
     * /its-web/rest/sysUserGroup/generateValidateCode
     */
    export namespace generateValidateCode {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条用户组信息表
     * /its-web/rest/sysUserGroup/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysUserGroupDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询用户组信息表列表
     * /its-web/rest/sysUserGroup/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysUserGroupDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysUserGroup>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询待添加用户
     * /its-web/rest/sysUserGroup/listAddUsers
     */
    export namespace listAddUsers {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysUserDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysUser>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询所有用户组的用户
     * /its-web/rest/sysUserGroup/listGlobalGroupUsers
     */
    export namespace listGlobalGroupUsers {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysUserDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysUser>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询用户组的用户
     * /its-web/rest/sysUserGroup/listGroupUsers
     */
    export namespace listGroupUsers {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysUserDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysUser>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 验证码授权登录
     * /its-web/rest/sysUserGroup/login
     */
    export namespace login {
      export type ResponseType = Promise<object>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询当前用户是否拥有权限
     * /its-web/rest/sysUserGroup/queryUserSate
     */
    export namespace queryUserSate {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 保存用户组信息表
     * /its-web/rest/sysUserGroup/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SysUserGroup>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysUserGroupReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 平曲线表 CRUD数据管理
   */
  export namespace trafficAlignmentRest {
    /**
     * 删除单条平曲线表
     * /its-web/rest/trafficAlignment/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条平曲线表
     * /its-web/rest/trafficAlignment/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficAlignment>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询平曲线表列表
     * /its-web/rest/trafficAlignment/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.TrafficAlignment>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.TrafficAlignment>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存平曲线表
     * /its-web/rest/trafficAlignment/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficAlignment>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficAlignment,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 横断面表 CRUD数据管理
   */
  export namespace trafficCrossSectionRest {
    /**
     * 删除单条横断面表
     * /its-web/rest/trafficCrossSection/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条横断面表
     * /its-web/rest/trafficCrossSection/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficCrossSection>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询横断面表列表
     * /its-web/rest/trafficCrossSection/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.TrafficCrossSection>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.TrafficCrossSection>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存横断面表
     * /its-web/rest/trafficCrossSection/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficCrossSection>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficCrossSection,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 设备管理TrafficDevice CRUD数据管理
   */
  export namespace trafficDeviceRest {
    /**
     * 设备列表查询，分页查询
     * /its-web/rest/trafficDevice/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.Device>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.DeviceQueryDto>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 病害工单DiseaseOrder CRUD数据管理
   */
  export namespace trafficDiseaseOrderRest {
    /**
     * 病害/故障热力图
     * /its-web/rest/trafficDisease/countDiseaseOrderByStructure
     */
    export namespace countDiseaseOrderByStructure {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.StructureHeatmapResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.CountDiseaseOrderReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 事件DiseaseOrder CRUD数据管理
   */
  export namespace trafficEmergencyRest {
    /**
     * 统计路段热力图根据事件
     * /its-web/rest/trafficEmergency/countEmergencyByStructure
     */
    export namespace countEmergencyByStructure {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.StructureHeatmapResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.CountEmergencyReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 交通态势 trafficIndex
   */
  export namespace trafficIndexRest {
    /**
     * 统计交通态势路况
     * /its-web/rest/trafficIndex/countTrafficSituation
     */
    export namespace countTrafficSituation {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TrafficSituationResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficSituationReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取项目交通态势,绘制项目地图
     * /its-web/rest/trafficIndex/getProjectTrafficIndex
     */
    export namespace getProjectTrafficIndex {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TrafficIndexPath<Required<api.TrafficIndex>>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficConditionReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取空间里程路径,绘制空间地图
     * /its-web/rest/trafficIndex/getStructureTrafficIndex
     */
    export namespace getStructureTrafficIndex {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TrafficIndexPath<Required<api.TrafficIndex>>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficConditionReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取多个空间交通态势,绘制项目地图
     * /its-web/rest/trafficIndex/getStructuresTrafficIndex
     */
    export namespace getStructuresTrafficIndex {
      export type ResponseType = Promise<
        api.ResultForm<
          ObjectMap<
            string,
            Array<api.TrafficIndexPath<Required<api.TrafficIndex>>>
          >
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficConditionReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 交通路网 CRUD数据管理
   */
  export namespace trafficLinkRest {
    /**
     * 删除单条交通路网
     * /its-web/rest/trafficLink/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条交通路网
     * /its-web/rest/trafficLink/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficLink>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询交通路网列表
     * /its-web/rest/trafficLink/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.TrafficLink>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.TrafficLink>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存交通路网
     * /its-web/rest/trafficLink/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficLink>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficLink,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 设施定位表 CRUD数据管理
   */
  export namespace trafficLocateRest {
    /**
     * 删除单条设施定位表
     * /its-web/rest/trafficLocate/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条设施定位表
     * /its-web/rest/trafficLocate/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficLocate>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询设施定位表列表
     * /its-web/rest/trafficLocate/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.TrafficLocate>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.TrafficLocate>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存设施定位表
     * /its-web/rest/trafficLocate/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficLocate>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficLocate,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 交通里程表 CRUD数据管理
   */
  export namespace trafficMileageRest {
    /**
     * 删除单条交通里程表
     * /its-web/rest/trafficMileage/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条交通里程表
     * /its-web/rest/trafficMileage/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficMileage>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询交通里程表列表
     * /its-web/rest/trafficMileage/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.TrafficMileage>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.TrafficMileage>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量查询里称号
     * /its-web/rest/trafficMileage/listByIds
     */
    export namespace postListByIds {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TrafficMileage>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Ids,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存交通里程表
     * /its-web/rest/trafficMileage/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficMileage>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficMileage,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 监控
   */
  export namespace trafficMonitorRest {
    /**
     * 获取通道最新一帧数据
     * /its-web/rest/deviceMonitor/channelLastData
     */
    export namespace channelLastData {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.SingleChannelDataDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TimeDataQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 运营报警trafficOpAlert CRUD数据管理
   */
  export namespace trafficOpAlertRest {
    /**
     * 统计路段气象实时监测
     * /its-web/rest/trafficOpAlert/countAlertByCurrentWeather
     */
    export namespace countAlertByCurrentWeather {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertCurrentWeatherResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertWeatherReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计路段气象预警
     * /its-web/rest/trafficOpAlert/countAlertByFutureWeather
     */
    export namespace countAlertByFutureWeather {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpAlertFutureWeatherByLevelResDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertFutureWeatherReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 特殊道路下空间统计报警
     * /its-web/rest/trafficOpAlert/countAlertByStructure
     */
    export namespace countAlertByStructure {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpAlertTrafficSegmentResDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertStructureReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计所有设备类型下设备的状态
     * /its-web/rest/trafficOpAlert/countAlertsByDeviceType
     */
    export namespace countAlertsByDeviceType {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpAlertDeviceTypeResDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertDeviceTypeStatusReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计设备状态
     * /its-web/rest/trafficOpAlert/countDeviceStatusList
     */
    export namespace countDeviceStatusList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpAlertDeviceResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpAlertDeviceReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计设备历史故障数量
     * /its-web/rest/trafficOpAlert/countHistDeviceFaults
     */
    export namespace countHistDeviceFaults {
      export type ResponseType = Promise<api.ResultForm<number>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertDeviceHistoryFaultReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计路段热力图根据报警
     * /its-web/rest/trafficOpAlert/countOpAlertByStructure
     */
    export namespace countOpAlertByStructure {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.StructureHeatmapResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.CountDiseaseOrderReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 统计拥堵和风险路段的数量和长度
     * /its-web/rest/trafficOpAlert/countRiskyRoads
     */
    export namespace countRiskyCongestedRoads {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TrafficRiskyCongestedResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpAlertRiskyCongestedReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 纵曲线表 CRUD数据管理
   */
  export namespace trafficProfileRest {
    /**
     * 删除单条纵曲线表
     * /its-web/rest/trafficProfile/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条纵曲线表
     * /its-web/rest/trafficProfile/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficProfile>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询纵曲线表列表
     * /its-web/rest/trafficProfile/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.TrafficProfile>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.TrafficProfile>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存纵曲线表
     * /its-web/rest/trafficProfile/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficProfile>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficProfile,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 特殊路段 CRUD数据管理
   */
  export namespace trafficSegmentRest {
    /**
     * 删除单条特殊路段
     * /its-web/rest/trafficSegment/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 删除单条特殊路段子路段
     * /its-web/rest/trafficSegment/deleteTrafficSegmentStructure
     */
    export namespace deleteTrafficSegmentStructure {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条特殊路段
     * /its-web/rest/trafficSegment/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficSegment>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取特殊路段空间ID
     * /its-web/rest/trafficSegment/getTrafficStructureIds
     */
    export namespace getTrafficStructureIds {
      export type ResponseType = Promise<api.ResultForm<Array<number>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.MechatronicsTopicVo,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询特殊路段列表
     * /its-web/rest/trafficSegment/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.TrafficSegmentDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.QueryTrafficSegmentDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存特殊路段
     * /its-web/rest/trafficSegment/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficSegment>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficSegment,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 特殊路段空间保存
     * /its-web/rest/trafficSegment/saveTrafficSegmentStructure
     */
    export namespace saveTrafficSegmentStructure {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TrafficSegmentStructureDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SaveTrafficSegmentStructureDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 交通路段 trafficStructure CRUD数据管理
   */
  export namespace trafficStructureRest {
    /**
     * 统计空间总数以及总长
     * /its-web/rest/trafficStructure/countStructSize
     */
    export namespace countStructSize {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficStructureTotalResDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficStructureTotalReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查找里程号
     * /its-web/rest/trafficStructure/findTrafficMileage
     */
    export namespace findTrafficMileage {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TrafficMileage>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficFindMileageReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查找里程号
     * /its-web/rest/trafficStructure/findTrafficMileagePage
     */
    export namespace findTrafficMileagePage {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.TrafficMileage>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.TrafficFindMileageReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取项目里程路径，绘制项目地图
     * /its-web/rest/trafficStructure/getProjectMileagePath
     */
    export namespace getProjectMileagePath {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TrafficMileagePath>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ProjectIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取空间列表
     * /its-web/rest/trafficStructure/getStructByDisease
     */
    export namespace getStructByDisease {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.Structure>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficStructureReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据里程Id范围获取空间Ids
     * /its-web/rest/trafficStructure/getStructureByMileage
     */
    export namespace getStructureByMileage {
      export type ResponseType = Promise<api.ResultForm<Set<number>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficStructByMileageReq,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取空间里程路径，绘制空间地图
     * /its-web/rest/trafficStructure/getStructureMileagePath
     */
    export namespace getStructureMileagePath {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TrafficMileagePath>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取多个空间里程路径，绘制空间地图
     * /its-web/rest/trafficStructure/getStructureMileagePathByIds
     */
    export namespace getStructureMileagePathByIds {
      export type ResponseType = Promise<
        api.ResultForm<
          ObjectMap<string, Array<Required<api.TrafficMileagePath>>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<number>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询附近设备列表
     * /its-web/rest/trafficStructure/nearDeviceList
     */
    export namespace nearDeviceList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.TrafficDeviceResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.TrafficNearDeviceReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 交通车辆 trafficIndex
   */
  export namespace trafficVehicleRes {
    /**
     * 统计在途车辆
     * /its-web/rest/trafficVehicle/countVehicleTracking
     */
    export namespace countVehicleTracking {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.CountVehicleTrackingRes>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.CountVehicleTrackingReq,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 车辆报警列表
     * /its-web/rest/trafficVehicle/vehicleAlertList
     */
    export namespace vehicleAlertList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.OpAlertDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.VehicleAlertListReq,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 车辆历史轨迹推送
     * /its-web/rest/trafficVehicle/vehicleAnalysis
     */
    export namespace vehicleAnalysis {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficVehicleAnalysisReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 在途/历史车辆列表
     * /its-web/rest/trafficVehicle/vehicleTrackingList
     */
    export namespace vehicleTrackingList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.VehicleTrackingResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.VehicleTrackingReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 在途/历史车辆轨迹记录列表
     * /its-web/rest/trafficVehicle/vehicleTrackingRecordList
     */
    export namespace vehicleTrackingRecordList {
      export type ResponseType = Promise<
        api.ResultForm<
          api.DataPaging<Required<api.VehicleTrackingRecordResDto>>
        >
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.VehicleTrackingRecordReqDto>,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 交通车辆表 CRUD数据管理
   */
  export namespace trafficVehicleRest {
    /**
     * 删除单条交通车辆表
     * /its-web/rest/trafficVehicle/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条交通车辆表
     * /its-web/rest/trafficVehicle/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficVehicle>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 导入重点车辆库
     * /its-web/rest/trafficVehicle/importExcel
     */
    export namespace importExcel {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: string,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询交通车辆表列表
     * /its-web/rest/trafficVehicle/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.TrafficVehicle>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.TrafficVehicle>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询交通重点车辆表列表
     * /its-web/rest/trafficVehicle/riskVehicleList
     */
    export namespace riskVehicleList {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.TrafficVehicle>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.TrafficVehicle>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存交通车辆表
     * /its-web/rest/trafficVehicle/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficVehicle>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficVehicle,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 气象环境trafficWeather CRUD数据管理
   */
  export namespace trafficWeatherRest {
    /**
     * 统计气象站数据
     * /its-web/rest/trafficWeather/countWeatherData
     */
    export namespace countWeatherData {
      export type ResponseType = Promise<
        api.ResultForm<Array<ObjectMap<string, ObjectMap>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficCountWeatherReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取路段气象站当天统计的数据
     * /its-web/rest/trafficWeather/getWeatherStationData
     */
    export namespace getWeatherStationData {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TrafficWeatherResDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficWeatherReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 查询气象路段下设备psn
     * /its-web/rest/trafficWeather/psnList
     */
    export namespace psnList {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TrafficPsnListResDto>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TrafficPsnListReqDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 用户管理
   */
  export namespace userRest {
    /**
     * 检查用户名对应用户状态【存在与否or是否已设置密码】
     * /its-web/rest/user/checkUsername
     */
    export namespace checkUsername {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UsernameDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 用户权限配置，配合用户角色进行微调
     * /its-web/rest/user/configPrivileges
     */
    export namespace configPrivileges {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UserPrivilegeConfigDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 用户角色配置
     * /its-web/rest/user/configRoles
     */
    export namespace configRoles {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UserRoleConfigDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 用户状态修改
     * /its-web/rest/user/enabled
     */
    export namespace enabled {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UserEnabledDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取表的扩展字段定义
     * /its-web/rest/user/extAttrDefinitions
     */
    export namespace extAttrDefinitions {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableExt>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息列表
     * /its-web/rest/user/extListValues
     */
    export namespace extListValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取记录的扩展属性信息MAP
     * /its-web/rest/user/extMapValues
     */
    export namespace extMapValues {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, string>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 用户清单
     * /its-web/rest/user/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.SysUser>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.SysUser>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据组织结构查找直属成员
     * /its-web/rest/user/orgSelfUsers
     */
    export namespace orgSelfUsers {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysUser>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OrgIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据组织机构查子机构及成员
     * /its-web/rest/user/orgTreeUsers
     */
    export namespace orgTreeUsers {
      export type ResponseType = Promise<
        api.ResultForm<ObjectMap<string, ObjectMap>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OrgIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据组织机构查成员，包括子组织成功
     * /its-web/rest/user/orgUsers
     */
    export namespace orgUsers {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysUser>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OrgIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 用户拥有权限清单，包含从角色继承得到的权限
     * /its-web/rest/user/privileges
     */
    export namespace privileges {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysPrivilege>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UserIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除扩展字段定义，编码作唯一性,不级联删除扩展属性值
     * /its-web/rest/user/removeExtDefinition
     */
    export namespace removeExtDefinition {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Code,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 移除记录扩展属性值，通过唯一编码
     * /its-web/rest/user/removeExtValue
     */
    export namespace removeExtValue {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExtRemoveDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 重置密码
     * /its-web/rest/user/resetPassword
     */
    export namespace resetPassword {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UserPasswordResetDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 用户重置/设置个人密码
     * /its-web/rest/user/resetSelfPassword
     */
    export namespace resetSelfPassword {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.ResetPasswordDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 用户角色清单
     * /its-web/rest/user/roles
     */
    export namespace roles {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.SysRole>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UserIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 创建或更新用户信息
     * /its-web/rest/user/save
     */
    export namespace save {
      export type ResponseType = Promise<api.ResultForm<Required<api.SysUser>>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.SysUser,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存扩展字段定义，编码作唯一性
     * /its-web/rest/user/saveExtDefinition
     */
    export namespace saveExtDefinition {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存记录扩展属性值
     * /its-web/rest/user/saveExtValue
     */
    export namespace saveExtValue {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.TableRecordExt>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.TableRecordExt,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 批量保存记录扩展属性值
     * /its-web/rest/user/saveExtValues
     */
    export namespace postSaveExtValues {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.TableRecordExt>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: Array<api.TableRecordExt>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 修改密码
     * /its-web/rest/user/updatePassword
     */
    export namespace updatePassword {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PasswordResetDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 上传头像
     * /its-web/rest/user/uploadPhoto
     */
    export namespace uploadImg {
      export type ResponseType = Promise<api.ResultForm<string>>;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }

    /**
     * 组织人员选择树形结构
     * /its-web/rest/user/userTreeData
     */
    export namespace userTreeData {
      export type ResponseType = Promise<
        api.ResultForm<Array<api.TreeNode<ObjectMap>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OrgIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 组织人员选择树形结构,过滤禁用用户
     * /its-web/rest/user/userTreeEnableData
     */
    export namespace userTreeEnableData {
      export type ResponseType = Promise<api.ResultForm<ObjectMap>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OrgIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 用户解锁
     * /its-web/rest/user/userUnlock
     */
    export namespace userUnlock {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.UserIdDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 车辆出库清单 CRUD数据管理
   */
  export namespace vehicleCheckoutListRest {
    /**
     * 删除单条车辆出库清单
     * /its-web/rest/vehicleCheckoutList/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条车辆出库清单
     * /its-web/rest/vehicleCheckoutList/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpVehicleCheckoutList>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询车辆出库清单列表
     * /its-web/rest/vehicleCheckoutList/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpVehicleCheckoutList>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpVehicleCheckoutList>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存车辆出库清单
     * /its-web/rest/vehicleCheckoutList/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpVehicleCheckoutList>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpVehicleCheckoutList,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * 车辆出库 CRUD数据管理
   */
  export namespace vehicleDeliveryRest {
    /**
     * 删除单条车辆出库
     * /its-web/rest/vehicleDelivery/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取单条车辆出库
     * /its-web/rest/vehicleDelivery/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpVehicleDelivery>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 分页查询车辆出库列表
     * /its-web/rest/vehicleDelivery/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.OpVehicleDelivery>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.PageRequestBody<api.OpVehicleDelivery>,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存车辆出库
     * /its-web/rest/vehicleDelivery/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.OpVehicleDelivery>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpVehicleDelivery1,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 车辆归还
     * /its-web/rest/vehicleDelivery/vehicleReturn
     */
    export namespace vehicleReturn {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.OpVehicleDelivery1,
        options?: RequestConfig,
      ): ResponseType;
    }
  }

  /**
   * Web Mvc Links Handler
   */
  export namespace webMvcLinksHandler {
    /**
     * links
     * /its-web/actuator
     */
    export namespace links {
      export type ResponseType = Promise<
        ObjectMap<any, ObjectMap<Required<any, api.Link>>>
      >;

      export function getUrl(): string;
      export function request(options?: RequestConfig): ResponseType;
    }
  }

  /**
   * 项目工点管理
   */
  export namespace workPointRest {
    /**
     * 删除工点信息
     * /its-web/rest/workPoint/delete
     */
    export namespace remove {
      export type ResponseType = Promise<api.ResultForm<boolean>>;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 获取工点信息
     * /its-web/rest/workPoint/get
     */
    export namespace get {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.WorkPointWrapDto>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.Id,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 根据单个或多个标段查询工点
     * /its-web/rest/workPoint/getWorkPoints
     */
    export namespace getWorkPoints {
      export type ResponseType = Promise<
        api.ResultForm<Array<Required<api.WorkPoint>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.WorkPointDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 工点列表
     * /its-web/rest/workPoint/list
     */
    export namespace list {
      export type ResponseType = Promise<
        api.ResultForm<api.DataPaging<Required<api.WorkPoint>>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.WorkPointQueryDto,
        options?: RequestConfig,
      ): ResponseType;
    }

    /**
     * 保存或修改工点信息
     * /its-web/rest/workPoint/save
     */
    export namespace save {
      export type ResponseType = Promise<
        api.ResultForm<Required<api.WorkPoint>>
      >;

      export function getUrl(): string;
      export function request(
        bodyParams: api.WorkPointSaveDto,
        options?: RequestConfig,
      ): ResponseType;
    }
  }
}
