class AKJTJGJLXXX {
  /** 告警类型 */
  alertType = '';

  /** 告警类型Code */
  alertTypeCode = '';

  /** 数量 */
  count = undefined;

  /** 所占百分比 */
  proportion = undefined;
}

class AddQueueDto {
  /** 业务id */
  businessId = undefined;

  /** 单类设备策略列表id */
  controlStrategyIdList = [];

  /** 发布人id【】 */
  createUserId = undefined;

  /** 发布人名称【】 */
  createUserName = '';

  /** 是否有设备添加入队列 */
  deviceAdded = false;

  /** 空间方向（上行/下行） */
  direction = '';

  /** 重复设备列表 */
  duplicateDeviceList = [];

  /** 结束里称号 */
  endMileage = '';

  /** 所占车道字典列表 */
  laneCodeList = [];

  /** 里称号 */
  mileage = '';

  /** 里称号id */
  mileageId = undefined;

  /** projectId */
  projectId = undefined;

  /** 来源类型 */
  sourceType = '';
}

class AdjustTheTime {
  /** 控制通道id */
  channelId = undefined;

  /** 控制时间表达式 */
  cron = '';

  /** 操控描述信息 */
  description = '';

  /** 配置id */
  id = undefined;

  /** 控制时间点 */
  time = '';

  /** 数据值 */
  value = '';
}

class AdvEntity {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';
}

class AlertPointConfig {
  /** 报警颜色【报警颜色】 */
  alertColor = '';

  /** 报警等级【等级数值越大，等级越高】 */
  alertLevel = undefined;

  /** 报警遥信值【用于遥信量故障报警】 */
  alertStatus = '';

  /** 通用字段：编码 */
  code = '';

  /** 上限值【上限，为空表示大于下限值】 */
  maxLimit = undefined;

  /** 遥测参数ID【遥测参数ID，遥测参数并报警为true时配置】 */
  measurePointId = undefined;

  /** 下限值【下限值：为空表示小于小于上限值】 */
  minLimit = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class AlgorithmDto {
  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  description = '';

  /** 工作流定义编号【】 */
  dolphinProcessCode = '';

  /** 工作流定义id【】 */
  dolphinProcessId = undefined;

  /** 调度项目编号【与project_id一对一】 */
  dolphinProjectCode = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 用途【】 */
  purpose = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 工作流定义状态 */
  releaseState = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 算法类型【来自数据字典】 */
  type = '';
}

class AlgorithmProcess {
  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  description = '';

  /** 工作流定义编号【】 */
  dolphinProcessCode = '';

  /** 工作流定义id【】 */
  dolphinProcessId = undefined;

  /** 调度项目编号【与project_id一对一】 */
  dolphinProjectCode = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 用途【】 */
  purpose = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 算法类型【来自数据字典】 */
  type = '';
}

class AppKeyDto {
  /** appKey */
  appKey = '';
}

class ArrayChannelDataDto {
  /** 报警标志【报警标志】 */
  alert = false;

  /** 控制通道关联的监测通道ID【控制通道关联的监测通道ID】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 信号量数据对照配置 */
  configList = [];

  /** 监测数据列表 */
  datas = [];

  /** 设备ID【设备ID】 */
  deviceId = undefined;

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 上限值【上限值】 */
  maxLimit = undefined;

  /** 最大值【最大值】 */
  maxValue = undefined;

  /** 测点ID【测点ID】 */
  measurePointId = undefined;

  /** 下限值【下限值】 */
  minLimit = undefined;

  /** 最小值【最小值】 */
  minValue = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 周期【周期】 */
  period = '';

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 基准值【基准值】 */
  standard = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 通道类型【通道类型：遥测、遥信、遥控】 */
  type = '';

  /** 单位【单位】 */
  unit = '';

  /** 是否故障报警【】 */
  useFault = false;
}

class AssetBindDto {
  /** 资源ID */
  assetId = undefined;

  /** 资源类型 */
  assetType = '';

  /** 关联类型 */
  linkType = '';

  /** 需关联的主实体列表 */
  sourceList = [];
}

class AssetDefinition {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class AssetLink {
  /** 通用字段：编码 */
  code = '';

  /** 创建时间 */
  createDate = '';

  /** 连接类型 */
  linkType = '';

  /** 主资源CODE */
  masterCode = '';

  /** 主资源ID */
  masterId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 引用备注 */
  remark = '';

  /** 从资源CODE */
  slaveCode = '';

  /** 从资源ID */
  slaveId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class AssetLinkSaveDto {
  /** 资源实例关联类型扩展字段ID(TableRecordExt) */
  id = undefined;

  /** 关联的资源ID列表 */
  linkSlaveIds = [];
}

class AuditLog {
  /** 客户端 */
  client = '';

  /** 编码：用户账号 */
  code = '';

  /** 主键ID */
  id = undefined;

  /** ip */
  ip = '';

  /** 日志记录时间 */
  logDate = '';

  /** 消息 */
  message = '';

  /** 名称：用户姓名 */
  name = '';

  /** 参数 */
  param = '';

  /** 路径，页面等 */
  path = '';

  /** 平台 */
  platform = '';

  /** 记录创建时间 */
  recordCreateDate = '';

  /** 记录修改时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 记录状态 */
  state = undefined;

  /** 操作状态 */
  success = false;

  /** 用户ID */
  userId = undefined;
}

class AuditLogQueryDto {
  /** 客户端 */
  client = '';

  /** 查询结束时间 */
  endTime = '';

  /** 姓名 */
  name = '';

  /** 接口路径或页面路由 */
  path = '';

  /** 日志备注 */
  remark = '';

  /** 查询开始时间 */
  startTime = '';
}

class AuthAppResponseDto {
  /** appUrl */
  appUrl = '';

  /** loginCode */
  loginCode = '';

  /** loginWay */
  loginWay = '';
}

class AuthLoginUserRequestDto {
  /** loginCode */
  loginCode = '';

  /** securityKey */
  securityKey = '';
}

class AuthLoginWayRequestDto {
  /** loginCode */
  loginCode = '';

  /** loginWay */
  loginWay = '';
}

class AuthTokenResponseDto {
  /** code */
  code = undefined;

  /** token */
  token = '';
}

class AuthUserBindRequestDto {
  /** loginCode */
  loginCode = '';

  /** loginWay */
  loginWay = '';

  /** password */
  password = '';

  /** username */
  username = '';
}

class AuthUserResponseDto {
  /** code */
  code = undefined;

  /** user */
  user = new SysUser();
}

class BCSBGLGXDto {
  /** 设备关联关系 */
  deviceIds = [];

  /** 设备关联关系 */
  deviceLinkIds = [];
}

class BXCLJGTJST {
  /** 报修图片id */
  docInfoId = undefined;

  /** 报修故障原因id */
  opDiseaseCauseId = undefined;

  /** 报修故障原因 */
  opDiseaseCauseName = '';

  /** 报修处理方式id */
  opDiseaseHandleId = undefined;

  /** 报修处理方式 */
  opDiseaseHandleName = '';

  /** 报修故障id */
  opDiseaseId = undefined;

  /** 报修工单id */
  opDiseaseOrderId = undefined;

  /** 维修结果描述 */
  resultDetail = '';

  /** sysUserId */
  sysUserId = undefined;
}

class BXGDFPCLRST {
  /** diseaseOrderId */
  diseaseOrderId = undefined;

  /** nowUserId */
  nowUserId = undefined;

  /** sysUserId */
  sysUserId = undefined;
}

class BatchControlMessageReqDto {
  /** 业务id【】 */
  businessId = undefined;

  /** 业务类型【】 */
  businessType = '';

  /** 控制通道ids */
  channelIds = [];

  /** 任务ID */
  controlTaskId = undefined;

  /** 操控描述信息 */
  description = '';

  /** 设备ids */
  deviceIds = [];

  /** 控制通道id */
  measurePointId = undefined;

  /** 操作人名称 */
  opUser = '';

  /** 操作人id */
  opUserId = undefined;

  /** 项目id */
  projectId = undefined;

  /** 数据值 */
  value = '';
}

class BatchControlMessageResDto {
  /** 控制记录列表 */
  channelControlLogList = [];

  /** 错误发送日志 */
  errorControlLogList = [];
}

class BatchMigrationVo {
  /** 物料/设备id集合 */
  ids = [];

  /** 标段空间id */
  projectId = undefined;
}

class BimLocationDto {
  /** 项目高程 */
  height = undefined;

  /** 项目纬度 */
  latitude = undefined;

  /** 项目经度 */
  longitude = undefined;

  /** xdeg */
  xdeg = undefined;

  /** ydeg */
  ydeg = undefined;

  /** zdeg */
  zdeg = undefined;
}

class BindEntityDto {
  /** 资源ID */
  assetIds = [];

  /** 资源类型 */
  assetType = '';

  /** 关联类型 */
  linkType = '';

  /** 需关联的主实体列表 */
  source = new SourceDto();
}

class BindOpMaintainTaskDeviceTypeDto {
  /** 设备类型id列表【】 */
  deviceTypeIds = [];

  /** 养护项id列表【】 */
  opMaintainTaskIds = [];
}

class BindStructureReqDto {
  /** 预设结构图Ids */
  presetStructureIds = [];

  /** 空间Id */
  structureId = undefined;
}

class CallListDetailsDto {
  /** 数量【】 */
  amount = undefined;

  /** 到达状态（字典表）【】 */
  arrivalState = '';

  /** 姓名 */
  name = '';

  /** 类型 */
  parentTypeName = '';

  /** 联系方式 */
  personPhone = '';

  /** 单位 */
  plateNumber = '';

  /** 抢险角色 */
  rescueRole = '';

  /** 规格型号 */
  specificationModel = '';

  /** 名称 */
  typeName = '';

  /** 单位【】 */
  unit = '';
}

class CallListDetailsVo {
  /** 调用类型【】 */
  callType = '';

  /** 事件id */
  eventId = undefined;
}

class CallMaterialStatisticsDto {
  /** 人员数 */
  numberOfPersonnel = undefined;

  /** 工单数 */
  numberOfTickets = undefined;

  /** 车辆数 */
  numberOfVehicles = undefined;
}

class CameraInnerConfig {
  /** 通用字段：编码 */
  code = '';

  /** 内参参数【内参参数】 */
  innerParam = '';

  /** 通用字段：名称 */
  name = '';

  /** 摄像头型号ID【摄像头型号ID】 */
  productId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 视频分辨率【使用字典[resolution_ratio]】 */
  resolutionRatio = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class CameraMultiParamInfoDto {
  /** 摄像头设备信息 */
  camera = new Device();

  /** 多分辨率视频配置列表 */
  paramInfoDtoList = [];
}

class CameraOuterConfig {
  /** 是否ARCamera【是否ARCamera】 */
  arCamera = false;

  /** 摄像头内参[分辨率]ID【摄像头外参[分辨率]ID】 */
  cameraInnerConfigId = undefined;

  /** 视频平台【视频平台：如海康、萤石云、华为云等，使用字典camera_platform,与平台的provider_type对应】 */
  cameraPlatform = '';

  /** 通用字段：编码 */
  code = '';

  /** 摄像头ID【摄像头ID】 */
  deviceId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 外参参数【ARCamera外参参数配置】 */
  outerParam = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 码流参数【对应码流类型获取该码流的参数配置】 */
  streamParam = '';

  /** 码流类型【码流类型：使用字典stream_type:hls,rtsp,rtmp】 */
  streamType = '';
}

class CameraParamInfoDto {
  /** 关联摄像头设备信息 */
  camera = new Device();

  /** 摄像头视频信号地址 */
  cameraUrl = '';

  /** 对应分辨率的内参信息 */
  innerConfig = new CameraInnerConfig();

  /** 摄像头对应的外参信息 */
  outerConfig = new CameraOuterConfig();
}

class Channel {
  /** 报警标志【报警标志】 */
  alert = false;

  /** 控制通道关联的监测通道ID【控制通道关联的监测通道ID】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 设备ID【设备ID】 */
  deviceId = undefined;

  /** 记录ID */
  id = undefined;

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 上限值【上限值】 */
  maxLimit = undefined;

  /** 最大值【最大值】 */
  maxValue = undefined;

  /** 测点ID【测点ID】 */
  measurePointId = undefined;

  /** 下限值【下限值】 */
  minLimit = undefined;

  /** 最小值【最小值】 */
  minValue = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 周期【周期】 */
  period = '';

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 基准值【基准值】 */
  standard = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 通道类型【通道类型：遥测、遥信、遥控】 */
  type = '';

  /** 单位【单位】 */
  unit = '';

  /** 是否故障报警【】 */
  useFault = false;
}

class ChannelAlert {
  /** 警报判断【未处置/已处置（已消警）】 */
  alert = false;

  /** 报警级别【一般报警为二级报警，严重报警为二级报警】 */
  alertLevel = '';

  /** 报警级别（数字）【报警级别（数字）】 */
  alertLevelNo = undefined;

  /** 警报状态【是否属实】 */
  alertStatus = false;

  /** 报警类型【】 */
  alertType = '';

  /** 设备通道ID【设备通道ID】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处理时间【处理时间】 */
  dealDate = '';

  /** 处理状态【警报人工处理状态】 */
  dealStatus = '';

  /** 处理人姓名【处理人姓名】 */
  dealUser = '';

  /** 处理人ID【处理人ID】 */
  dealUserId = undefined;

  /** 设备ID【】 */
  deviceId = undefined;

  /** 结束时间【结束时间】 */
  endDate = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目ID【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 开始时间【设备通道ID】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施ID【】 */
  structureId = undefined;
}

class ChannelAlertConfig {
  /** 报警颜色【报警颜色】 */
  alertColor = '';

  /** 报警等级【等级数值越大，等级越高】 */
  alertLevel = undefined;

  /** 测点多级报警配置ID【测点多级报警配置ID】 */
  alertPointConfigId = undefined;

  /** 报警遥信值【】 */
  alertStatus = '';

  /** 遥测通道ID【遥测通道ID】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 上限值【上限，为空表示大于下限值】 */
  maxLimit = undefined;

  /** 下限值【下限值：为空表示小于小于上限值】 */
  minLimit = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class ChannelAlertCopyToDeviceDto {
  /** 当前设备Id */
  currentDeviceId = undefined;

  /** 目标设备Id集合 */
  targetDeviceIdList = [];
}

class ChannelAlertLevelDto {
  /** 五级报警 */
  alertLevelFive = undefined;

  /** 四级报警 */
  alertLevelFour = undefined;

  /** 一级报警 */
  alertLevelOne = undefined;

  /** 七级报警 */
  alertLevelSeven = undefined;

  /** 六级报警 */
  alertLevelSix = undefined;

  /** 三级报警 */
  alertLevelThree = undefined;

  /** 二级报警 */
  alertLevelTwo = undefined;
}

class ChannelAlertQueryDto {
  /** 是否已报警 */
  alert = false;

  /** 报警级别 */
  alertLevel = '';

  /** 报警级别（数字）【报警级别（数字）】 */
  alertLevelNo = undefined;

  /** 报警状态 */
  alertStatus = false;

  /** 报警类型【】 */
  alertType = '';

  /** 报警次数 */
  channelAlertCount = undefined;

  /** 指标ID */
  channelId = undefined;

  /** 指标名称 */
  channelName = '';

  /** 编码 */
  code = '';

  /** 处理日期 */
  dealDate = '';

  /** 处理状态 */
  dealStatus = '';

  /** 处理人名称 */
  dealUser = '';

  /** 处理人id */
  dealUserId = undefined;

  /** 设备编号 */
  deviceCode = '';

  /** 设备id */
  deviceId = undefined;

  /** 设备名称 */
  deviceName = '';

  /** 设备类型ID */
  deviceTypeId = undefined;

  /** 设备类型名称 */
  deviceTypeName = '';

  /** 结束日期 */
  endDate = '';

  /** 主键ID */
  id = undefined;

  /** 名称 */
  name = '';

  /** 名称或编码 */
  nameOrCode = '';

  /** 项目ID */
  projectId = undefined;

  /** 项目id集合 */
  projectIds = [];

  /** 项目名称 */
  projectName = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 开始日期 */
  startDate = '';

  /** state */
  state = undefined;

  /** 设施ID【】 */
  structureId = undefined;

  /** 视口 */
  viewpoint = '';
}

class ChannelAlertReportDto {
  /** 验收备注【】 */
  acceptDetail = '';

  /** 验收时间【】 */
  acceptTime = '';

  /** 验收意见 */
  acceptView = false;

  /** 验收人id【】 */
  accepterId = undefined;

  /** 通道报警id */
  channelAlertId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处理完成时间【】 */
  dealTime = '';

  /** 备注 */
  detail = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 归档日期【】 */
  finishDate = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 名称或code【模糊查询用】 */
  nameOrCode = '';

  /** 工单id【】 */
  opOrderId = undefined;

  /** 班组id */
  opWorkingTeamId = undefined;

  /** 处理人id */
  operatorId = undefined;

  /** 事件工单备注【】 */
  orderDetail = '';

  /** 工单名称 */
  orderName = '';

  /** 期望处理完成时间 */
  planFinishDate = '';

  /** 工单名称 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 创建人id */
  reporterId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型【】 */
  type = '';

  /** 应急事件等级 */
  urgencyLevel = undefined;
}

class ChannelAlertStatisticsDto {
  /** 一级报警数量 */
  alertLevelOne = undefined;

  /** 二级报警数量 */
  alertLevelTwo = undefined;

  /** 已处理的一级报警数量 */
  dealStatusDoAndLevelOne = undefined;

  /** 已处理的二级报警数量 */
  dealStatusDoAndLevelTwo = undefined;

  /** 已处理的报警数量 */
  dealStatusDoed = undefined;
}

class ChannelAlertStatusDto {
  /** 已处置 */
  processedCount = undefined;

  /** 未处置 */
  processingCount = undefined;
}

class ChannelAndChannelAlertConfigDto {
  /** 通道报警配置列表 */
  channelAlertConfigList = [];

  /** 测控通道Id */
  channelId = undefined;
}

class ChannelConfig {
  /** 通道ID */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 结束时间 */
  endDate = '';

  /** 上限值 */
  maxLimit = undefined;

  /** 最大值 */
  maxValue = undefined;

  /** 下限值 */
  minLimit = undefined;

  /** 最小值 */
  minValue = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 开始时间 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class ChannelControlLog {
  /** 控制通道ID【控制通道ID】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 控制值【下发的控制值】 */
  controlValue = '';

  /** 发布模板id【】 */
  ctrlcmdTemplatePublishId = undefined;

  /** 控制描述【操控的说明，业务使用】 */
  description = '';

  /** 设备编码【】 */
  deviceCode = '';

  /** 控制设备ID【操控设备ID】 */
  deviceId = undefined;

  /** 控制设备【控制设备】 */
  deviceName = '';

  /** 里程【】 */
  mileage = '';

  /** 通用字段：名称 */
  name = '';

  /** 控制操作时间【控制操作时间】 */
  opDate = '';

  /** 控制下发时间【控制执行时间】 */
  opDownDate = '';

  /** 控制反馈信息【控制反馈信息】 */
  opMsg = '';

  /** 执行状态【执行状态：未下发(un_down)、已下发(down)、执行成功(success)、执行失败(failure)】 */
  opStatus = '';

  /** 控制反馈时间【控制反馈时间】 */
  opUpDate = '';

  /** 操作用户【操作用户】 */
  opUser = '';

  /** 操作用户ID【操作用户ID】 */
  opUserId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 是否是复位操作【】 */
  useRestate = false;

  /** 控制值释义【状态控制类的解释：开/关，正转/反转等；】 */
  valueConfig = '';
}

class ChannelControlLogByTaskReqDto {
  /** 通道id */
  channelId = undefined;

  /** 任务ID */
  controlTaskId = undefined;

  /** 设备id */
  deviceId = undefined;

  /** 设备父类型id */
  deviceParentTypeId = undefined;

  /** 设备类型id */
  deviceTypeId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 记录Ids */
  ids = [];

  /** 项目Id */
  projectId = undefined;

  /** 开始时间 */
  startTime = '';

  /** 空间ids */
  structureIds = [];
}

class ChannelControlLogDto {
  /** 控制通道ID【控制通道ID】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 控制类型 */
  controlType = '';

  /** 控制值【下发的控制值】 */
  controlValue = '';

  /** 发布模板id【】 */
  ctrlcmdTemplatePublishId = undefined;

  /** 控制描述【操控的说明，业务使用】 */
  description = '';

  /** 设备编码 */
  deviceCode = '';

  /** 设备Id */
  deviceId = undefined;

  /** 控制设备【控制设备】 */
  deviceName = '';

  /** 设备类型编码【】 */
  deviceTypeCode = '';

  /** 设备类型Id */
  deviceTypeId = undefined;

  /** 设备类型Name */
  deviceTypeName = '';

  /** 设备方向 */
  direction = '';

  /** 控制配置Id */
  measurePointId = undefined;

  /** 里程【】 */
  mileage = '';

  /** 监测控制通道code */
  monitorChannelCode = '';

  /** 监测控制通道Id */
  monitorChannelId = undefined;

  /** 监测控制配置Id */
  monitorPointId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 控制操作时间【控制操作时间】 */
  opDate = '';

  /** 控制下发时间【控制执行时间】 */
  opDownDate = '';

  /** 控制反馈信息【控制反馈信息】 */
  opMsg = '';

  /** 执行状态【执行状态：未下发(un_down)、已下发(down)、执行成功(success)、执行失败(failure)】 */
  opStatus = '';

  /** 控制反馈时间【控制反馈时间】 */
  opUpDate = '';

  /** 操作用户【操作用户】 */
  opUser = '';

  /** 操作用户ID【操作用户ID】 */
  opUserId = undefined;

  /** 监测控制设备psn */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位状态 */
  resetState = false;

  /** 复位值 */
  resetValue = '';

  /** 起始里程号 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 是否是复位操作【】 */
  useRestate = false;

  /** 控制值释义【状态控制类的解释：开/关，正转/反转等；】 */
  valueConfig = '';
}

class ChannelControlLogReqDto {
  /** 通道id */
  channelId = undefined;

  /** 设备id */
  deviceId = undefined;

  /** 设备父类型id */
  deviceParentTypeId = undefined;

  /** 设备类型id */
  deviceTypeId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 记录Ids */
  ids = [];

  /** 项目Id */
  projectId = undefined;

  /** 开始时间 */
  startTime = '';

  /** 空间ids */
  structureIds = [];
}

class ChannelDataQueryDto {
  /** 查询开始时间，必填项 */
  beginTime = '';

  /** 测点列表 */
  codeList = [];

  /** 设备id */
  deviceId = undefined;

  /** 查询结束时间，必填项 */
  endTime = '';

  /** 统计时结果是否空值占位，默认空值抛弃 */
  full = false;

  /** 统计方法，非必填【MEAN、MAX、MIN、FIRST、SUM、COUNT等】 */
  method = '';

  /** 统计周期，配合统计方法【10M、1H等】 */
  period = '';
}

class ChannelIdDto {
  /** channelId */
  channelId = undefined;
}

class CheckedDto {
  /** checked */
  checked = undefined;
}

class Code {
  /** 编码 */
  code = '';
}

class ControlMessageDto {
  /** 控制通道id */
  channelId = undefined;

  /** 发布模板id【】 */
  ctrlcmdTemplatePublishId = undefined;

  /** 操控描述信息 */
  description = '';

  /** 数据值 */
  value = '';
}

class ControlPointConfig {
  /** 通用字段：编码 */
  code = '';

  /** 最大值域【】 */
  maxValue = undefined;

  /** 监测点配置id【关联监测点参数配置，与控制参数的关联监测参数关联】 */
  measurePointConfigId = undefined;

  /** 测点id【】 */
  measurePointId = undefined;

  /** 最小值域【】 */
  minValue = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位状态【】 */
  resetState = false;

  /** 复位值【】 */
  resetValue = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态值【】 */
  statusValue = '';

  /** 值域精度【】 */
  step = undefined;
}

class CopyTemplateDto {
  /** 通用字段：编码 */
  code = '';

  /** 控制策略实施次数【】 */
  controlCount = undefined;

  /** 预案描述【】 */
  description = '';

  /** 是否启用【】 */
  enabled = false;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 规则链code【】 */
  ruleChainCode = '';

  /** 规则链id【】 */
  ruleChainId = undefined;

  /** 源预案id */
  sourceId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 预案类型【事件/报警/预警】 */
  type = '';

  /** 有效操作次数【】 */
  validCount = undefined;

  /** 版本号【】 */
  version = '';
}

class CopyTemplateStrategyDto {
  /** 当前预案id */
  opTemplateId = undefined;

  /** 源事件分类id */
  sourceEventCategoryId = undefined;

  /** 当前/目标事件分类id */
  targetEventCategoryId = undefined;
}

class CountDiseaseOrderReqDto {
  /** 报警级别（数字）【】 */
  alertLevelNos = [];

  /** 统计指标:number数量 */
  countIndexType = '';

  /** 处置状态【】 */
  dealStatus = [];

  /** 结束日期 */
  endDate = '';

  /** 项目id */
  projectId = undefined;

  /** 报警类型【不同报警来源下的报警类型】 */
  sourceType = '';

  /** 开始日期 */
  startDate = '';

  /** 根据空间单元上层空间类型统计 */
  structureType = '';
}

class CountEmergencyAreaDto {
  /** count */
  count = undefined;

  /** 区域名称 */
  structureName = '';
}

class CountEmergencyReqDto {
  /** 统计指标:number数量 */
  countIndexType = '';

  /** 结束时间 */
  endDate = '';

  /** 事件类型 */
  eventCategoryIdList = [];

  /** 事件等级 */
  levelCode = '';

  /** 项目id */
  projectId = undefined;

  /** 1:0 2:<1000m 3:1000m-5000m 4:>5000m */
  queryBlockingLevelNoList = [];

  /** 1:0 2:1人 3:2-3人 4:>3人 */
  queryDeathLevelNoList = [];

  /** 开始时间 */
  startDate = '';

  /** 事件状态 */
  status = '';

  /** 根据空间单元上层空间类型统计 */
  structureType = '';
}

class CountExpirationStatusDto {
  /** 设备类型父类型id */
  deviceParentTypeId = undefined;

  /** 设备类型id */
  deviceTypeId = undefined;

  /** 在保设备（个） */
  expirationDevice = undefined;

  /** 过保设备（个） */
  expirationOverDevice = undefined;

  /** 临保设备（个） */
  expirationSoonDevice = undefined;

  /** 项目id */
  projectId = undefined;
}

class CountVehicleTrackingReq {
  /** 项目id */
  projectId = undefined;
}

class CountVehicleTrackingRes {
  /** 根据车辆类型统计数量 */
  vehicleTypeAlertCount = [];

  /** 根据车辆类型统计数量 */
  vehicleTypeCount = [];
}

class DataPaging {
  /** currPage */
  currPage = undefined;

  /** exp */
  exp = undefined;

  /** limit */
  limit = undefined;

  /** list */
  list = [];

  /** offset */
  offset = undefined;

  /** start */
  start = undefined;

  /** total */
  total = undefined;

  /** totalPage */
  totalPage = undefined;
}

class DataWayDorisDto {
  /** 返回数据是否为数组 */
  array = false;

  /** 调用方式 */
  method = '';

  /** 参数 */
  params = undefined;

  /** 地址 */
  path = '';
}

class DatawayDto {
  /** 返回数据是否为数组 */
  array = false;

  /** 调用方式 */
  method = '';

  /** 参数 */
  params = undefined;

  /** 地址 */
  path = '';
}

class Device {
  /** 基地ID【基地ID】 */
  baseId = undefined;

  /** 基地名称【基地名称】 */
  baseName = '';

  /** 品牌【】 */
  brand = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 完成日期【】 */
  completeDate = '';

  /** 组成编码【组成编码】 */
  componentCode = '';

  /** 是否是施工期数据【是否是施工期数据】 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 设备分类id【关联sys_category根节点code:device_category】 */
  deviceCategoryId = undefined;

  /** 设备分类名称【】 */
  deviceCategoryName = '';

  /** 设备分类类型【设备、设施】 */
  deviceCategoryType = '';

  /** 设备类型父节点名称【设备类型父节点名称】 */
  deviceParentType = '';

  /** 设备类型父节点编码【设备类型父节点编码】 */
  deviceParentTypeCode = '';

  /** 设备类型父节点ID【设备类型父节点ID】 */
  deviceParentTypeId = undefined;

  /** 设备状态【设备状态】 */
  deviceState = '';

  /** 机电系统id【】 */
  deviceSystemId = undefined;

  /** 设备类型名称【设备类型名称】 */
  deviceType = '';

  /** 设备类型code【设备类型code】 */
  deviceTypeCode = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 方位（仅指南线或北线）【】 */
  direction = '';

  /** 文件ID【文件ID】 */
  docId = undefined;

  /** 终点纬度【纬度】 */
  endLatitude = undefined;

  /** 终点经度【经度】 */
  endLongitude = undefined;

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【】 */
  ex4 = '';

  /** 附加字段5【】 */
  ex5 = '';

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 质保期【】 */
  expirationDate = '';

  /** 在保状态【】 */
  expirationStatus = '';

  /** 网关编码【网关编码】 */
  gatewayCode = '';

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 安装公司【安装公司】 */
  installCompany = '';

  /** 安装日期【安装日期】 */
  installDate = '';

  /** 安装位置【安装位置】 */
  installPosition = '';

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
  lifeHours = undefined;

  /** 使用年限【】 */
  lifespan = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 运维商名称【运维商名称】 */
  maintenance = '';

  /** 运维商ID【运维商ID】 */
  maintenanceId = undefined;

  /** 厂商名称【厂商名称】 */
  manufacturer = '';

  /** 厂商ID【厂商ID】 */
  manufacturerId = undefined;

  /** 里程【里程】 */
  mileage = '';

  /** 里程值（纯数字）【】 */
  mileageValue = undefined;

  /** 模型文件编码【模型文件编码】 */
  modelFileCode = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型尺寸【模型尺寸】 */
  modelSize = '';

  /** 监控【监控】 */
  monitor = false;

  /** 通用字段：名称 */
  name = '';

  /** 号码【号码】 */
  num = undefined;

  /** 所属单位id【】 */
  orgIds = '';

  /** 产品型号名称【产品型号名称】 */
  product = '';

  /** 产品型号ID【产品型号ID】 */
  productId = undefined;

  /** 项目名称【项目名称】 */
  project = '';

  /** 相关项目ID【相关项目ID】 */
  projectId = undefined;

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 协议序列号【协议序列号】 */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 运行状态【】 */
  runningStatus = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 设备来源【】 */
  source = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 项目结构ID【项目结构ID】 */
  structureId = undefined;

  /** 结构名称【结构名称】 */
  structureName = '';

  /** 单位【单位】 */
  unit = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 使用日期【使用日期】 */
  useDate = '';

  /** 设备使用率【设备使用率（0~1）】 */
  useRate = undefined;

  /** 使用状态【使用状态】 */
  useState = '';

  /** 使用类型【使用类型】 */
  useType = '';

  /** 视口【设备默认视口配置】 */
  viewpoint = '';

  /** 工点ID【工点ID】 */
  workPointId = undefined;
}

class DeviceAndStructureDto {
  /** 基地ID【基地ID】 */
  baseId = undefined;

  /** 基地名称【基地名称】 */
  baseName = '';

  /** 品牌【】 */
  brand = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 完成日期【】 */
  completeDate = '';

  /** 组成编码【组成编码】 */
  componentCode = '';

  /** 是否是施工期数据【是否是施工期数据】 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 设备分类id【关联sys_category根节点code:device_category】 */
  deviceCategoryId = undefined;

  /** 设备分类名称【】 */
  deviceCategoryName = '';

  /** 设备分类类型【设备、设施】 */
  deviceCategoryType = '';

  /** 设备类型父节点名称【设备类型父节点名称】 */
  deviceParentType = '';

  /** 设备类型父节点编码【设备类型父节点编码】 */
  deviceParentTypeCode = '';

  /** 设备类型父节点ID【设备类型父节点ID】 */
  deviceParentTypeId = undefined;

  /** 设备状态【设备状态】 */
  deviceState = '';

  /** 机电系统id【】 */
  deviceSystemId = undefined;

  /** 设备类型名称【设备类型名称】 */
  deviceType = '';

  /** 设备类型code【设备类型code】 */
  deviceTypeCode = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 方位（仅指南线或北线）【】 */
  direction = '';

  /** 文件ID【文件ID】 */
  docId = undefined;

  /** 终点纬度【纬度】 */
  endLatitude = undefined;

  /** 终点经度【经度】 */
  endLongitude = undefined;

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【】 */
  ex4 = '';

  /** 附加字段5【】 */
  ex5 = '';

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 质保期【】 */
  expirationDate = '';

  /** 在保状态【】 */
  expirationStatus = '';

  /** 网关编码【网关编码】 */
  gatewayCode = '';

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 安装公司【安装公司】 */
  installCompany = '';

  /** 安装日期【安装日期】 */
  installDate = '';

  /** 安装位置【安装位置】 */
  installPosition = '';

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
  lifeHours = undefined;

  /** 使用年限【】 */
  lifespan = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 运维商名称【运维商名称】 */
  maintenance = '';

  /** 运维商ID【运维商ID】 */
  maintenanceId = undefined;

  /** 厂商名称【厂商名称】 */
  manufacturer = '';

  /** 厂商ID【厂商ID】 */
  manufacturerId = undefined;

  /** 里程【里程】 */
  mileage = '';

  /** 里程值（纯数字）【】 */
  mileageValue = undefined;

  /** 模型文件编码【模型文件编码】 */
  modelFileCode = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型尺寸【模型尺寸】 */
  modelSize = '';

  /** 监控【监控】 */
  monitor = false;

  /** 通用字段：名称 */
  name = '';

  /** 号码【号码】 */
  num = undefined;

  /** 所属单位id【】 */
  orgIds = '';

  /** 产品型号名称【产品型号名称】 */
  product = '';

  /** 产品型号ID【产品型号ID】 */
  productId = undefined;

  /** 项目名称【项目名称】 */
  project = '';

  /** 相关项目ID【相关项目ID】 */
  projectId = undefined;

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 协议序列号【协议序列号】 */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 运行状态【】 */
  runningStatus = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 设备来源【】 */
  source = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间编码 */
  structureCode = '';

  /** 空间Id */
  structureId = undefined;

  /** 空间层级 */
  structureLevel = undefined;

  /** 空间名称 */
  structureName = '';

  /** 父级空间id */
  structureParentId = undefined;

  /** 单位【单位】 */
  unit = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 使用日期【使用日期】 */
  useDate = '';

  /** 设备使用率【设备使用率（0~1）】 */
  useRate = undefined;

  /** 使用状态【使用状态】 */
  useState = '';

  /** 使用类型【使用类型】 */
  useType = '';

  /** 视口【设备默认视口配置】 */
  viewpoint = '';

  /** 工点ID【工点ID】 */
  workPointId = undefined;
}

class DeviceCategoryDto {
  /** 设备类别编码 */
  code = '';

  /** 设备类别Id */
  id = undefined;

  /** 设备类别名称 */
  name = '';

  /** 设备父类别编码 */
  parentCode = '';

  /** 设备父类别Id */
  parentId = undefined;

  /** 设备父类别名称 */
  parentName = '';

  /** 路段Id */
  structureId = undefined;

  /** 路段Id集合 */
  structureIds = [];
}

class DeviceChannelDto {
  /** 通道Id */
  channelId = undefined;

  /** 通道编码 */
  code = '';

  /** 设备小类名称 */
  deviceCategoryName = '';

  /** 设备小类编码 */
  deviceTypeCode = '';

  /** ex7 */
  ex7 = '';

  /** ex8 */
  ex8 = '';

  /** 设备Id */
  id = undefined;

  /** 测点Id */
  measurePointId = undefined;

  /** 设备psn */
  psn = undefined;

  /** 隧道Id */
  structureId = undefined;
}

class DeviceIdDto {
  /** deviceId */
  deviceId = undefined;
}

class DeviceListReqDto {
  /** 设备类型编码列表 */
  deviceCategoryCodes = [];

  /** 设备名称 */
  deviceName = '';

  /** 设备状态【】 */
  deviceState = '';

  /** 结束里程号Id */
  endMileageId = undefined;

  /** 项目id */
  projectId = undefined;

  /** 开始里程号Id【开始里程】 */
  startMileageId = undefined;

  /** 空间ID */
  structureIds = [];
}

class DeviceListResDto {
  /** 基地ID【基地ID】 */
  baseId = undefined;

  /** 基地名称【基地名称】 */
  baseName = '';

  /** 品牌【】 */
  brand = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 完成日期【】 */
  completeDate = '';

  /** 组成编码【组成编码】 */
  componentCode = '';

  /** 是否是施工期数据【是否是施工期数据】 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 设备类型编码【】 */
  deviceCategoryCode = '';

  /** 设备分类id【关联sys_category根节点code:device_category】 */
  deviceCategoryId = undefined;

  /** 设备类型名称【】 */
  deviceCategoryName = '';

  /** 设备分类类型【设备、设施】 */
  deviceCategoryType = '';

  /** 设备类型父节点名称【设备类型父节点名称】 */
  deviceParentType = '';

  /** 设备类型父节点编码【设备类型父节点编码】 */
  deviceParentTypeCode = '';

  /** 设备类型父节点ID【设备类型父节点ID】 */
  deviceParentTypeId = undefined;

  /** 设备状态【设备状态】 */
  deviceState = '';

  /** 机电系统id【】 */
  deviceSystemId = undefined;

  /** 设备类型名称【设备类型名称】 */
  deviceType = '';

  /** 设备类型code【设备类型code】 */
  deviceTypeCode = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 方位（仅指南线或北线）【】 */
  direction = '';

  /** 维修状态【】 */
  diseaseRepairStatus = '';

  /** 文件ID【文件ID】 */
  docId = undefined;

  /** 终点纬度【纬度】 */
  endLatitude = undefined;

  /** 终点经度【经度】 */
  endLongitude = undefined;

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【】 */
  ex4 = '';

  /** 附加字段5【】 */
  ex5 = '';

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 质保期【】 */
  expirationDate = '';

  /** 在保状态【】 */
  expirationStatus = '';

  /** 网关编码【网关编码】 */
  gatewayCode = '';

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 安装公司【安装公司】 */
  installCompany = '';

  /** 安装日期【安装日期】 */
  installDate = '';

  /** 安装位置【安装位置】 */
  installPosition = '';

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
  lifeHours = undefined;

  /** 使用年限【】 */
  lifespan = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 运维商名称【运维商名称】 */
  maintenance = '';

  /** 运维商ID【运维商ID】 */
  maintenanceId = undefined;

  /** 厂商名称【厂商名称】 */
  manufacturer = '';

  /** 厂商ID【厂商ID】 */
  manufacturerId = undefined;

  /** 里程【里程】 */
  mileage = '';

  /** 里程值（纯数字）【】 */
  mileageValue = undefined;

  /** 模型文件编码【模型文件编码】 */
  modelFileCode = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型尺寸【模型尺寸】 */
  modelSize = '';

  /** 监控【监控】 */
  monitor = false;

  /** 通用字段：名称 */
  name = '';

  /** 号码【号码】 */
  num = undefined;

  /** 维修工单ids【】 */
  opDiseaseOrderIds = '';

  /** 所属单位id【】 */
  orgIds = '';

  /** 产品型号名称【产品型号名称】 */
  product = '';

  /** 产品型号ID【产品型号ID】 */
  productId = undefined;

  /** 项目名称【项目名称】 */
  project = '';

  /** 相关项目ID【相关项目ID】 */
  projectId = undefined;

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 协议序列号【协议序列号】 */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 运行状态【】 */
  runningStatus = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 设备来源【】 */
  source = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 项目结构ID【项目结构ID】 */
  structureId = undefined;

  /** 结构名称【结构名称】 */
  structureName = '';

  /** 单位【单位】 */
  unit = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 使用日期【使用日期】 */
  useDate = '';

  /** 设备使用率【设备使用率（0~1）】 */
  useRate = undefined;

  /** 使用状态【使用状态】 */
  useState = '';

  /** 使用类型【使用类型】 */
  useType = '';

  /** 视口【设备默认视口配置】 */
  viewpoint = '';

  /** 工点ID【工点ID】 */
  workPointId = undefined;
}

class DeviceMeasureVo {
  /** 通道编码 */
  codes = [];

  /** 设备psn */
  psn = undefined;
}

class DeviceQueryByNameDto {
  /** deviceName */
  deviceName = '';

  /** deviceTypeId */
  deviceTypeId = undefined;

  /** structureId */
  structureId = undefined;
}

class DeviceQueryDto {
  /** 基地ID【基地ID】 */
  baseId = undefined;

  /** 基地名称【基地名称】 */
  baseName = '';

  /** 品牌【】 */
  brand = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 完成日期【】 */
  completeDate = '';

  /** 组成编码【组成编码】 */
  componentCode = '';

  /** 是否是施工期数据【是否是施工期数据】 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 设备分类id【关联sys_category根节点code:device_category】 */
  deviceCategoryId = undefined;

  /** 设备分类id集合 */
  deviceCategoryIds = [];

  /** 设备分类名称 */
  deviceCategoryName = '';

  /** 设备分类类型【设备、设施】 */
  deviceCategoryType = '';

  /** 设备类型父节点名称【设备类型父节点名称】 */
  deviceParentType = '';

  /** 设备类型父节点编码【设备类型父节点编码】 */
  deviceParentTypeCode = '';

  /** 设备类型父节点ID【设备类型父节点ID】 */
  deviceParentTypeId = undefined;

  /** 父节点类型数组 */
  deviceParentTypeIds = [];

  /** 设备大类名称 */
  deviceParentTypeName = '';

  /** 设备状态【设备状态】 */
  deviceState = '';

  /** 机电系统id【】 */
  deviceSystemId = undefined;

  /** 设备类型名称【设备类型名称】 */
  deviceType = '';

  /** 设备类型编码 */
  deviceTypeCode = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 设备类型名称 */
  deviceTypeName = '';

  /** 方位（仅指南线或北线）【】 */
  direction = '';

  /** 文件ID【文件ID】 */
  docId = undefined;

  /** 终点纬度【纬度】 */
  endLatitude = undefined;

  /** 终点经度【经度】 */
  endLongitude = undefined;

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【】 */
  ex4 = '';

  /** 附加字段5【】 */
  ex5 = '';

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 质保期【】 */
  expirationDate = '';

  /** 在保状态【】 */
  expirationStatus = '';

  /** 根据code查找资产分类下的所有分类 */
  findDeviceCategoryCode = '';

  /** 网关编码【网关编码】 */
  gatewayCode = '';

  /** 记录ID */
  id = undefined;

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 安装公司【安装公司】 */
  installCompany = '';

  /** 安装日期【安装日期】 */
  installDate = '';

  /** 安装位置【安装位置】 */
  installPosition = '';

  /** 是否有物联网标识 */
  isGatewayCode = false;

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
  lifeHours = undefined;

  /** 使用年限【】 */
  lifespan = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 运维商名称【运维商名称】 */
  maintenance = '';

  /** 运维商ID【运维商ID】 */
  maintenanceId = undefined;

  /** 维护名称 */
  maintenanceName = '';

  /** 厂商名称【厂商名称】 */
  manufacturer = '';

  /** 厂商ID【厂商ID】 */
  manufacturerId = undefined;

  /** 生产商名称 */
  manufacturerName = '';

  /** 里程【里程】 */
  mileage = '';

  /** 里程值（纯数字）【】 */
  mileageValue = undefined;

  /** 模型文件编码【模型文件编码】 */
  modelFileCode = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型尺寸【模型尺寸】 */
  modelSize = '';

  /** 监控【监控】 */
  monitor = false;

  /** 通用字段：名称 */
  name = '';

  /** 设备名称或编码 */
  nameOrCode = '';

  /** 号码【号码】 */
  num = undefined;

  /** 所属单位id【】 */
  orgIds = '';

  /** 产品型号名称【产品型号名称】 */
  product = '';

  /** 产品型号ID【产品型号ID】 */
  productId = undefined;

  /** 产品名称 */
  productName = '';

  /** 项目名称【项目名称】 */
  project = '';

  /** 相关项目ID【相关项目ID】 */
  projectId = undefined;

  /** 使用时长 */
  projectIds = [];

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 协议序列号【协议序列号】 */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 运行状态【】 */
  runningStatus = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 设备来源【】 */
  source = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 项目结构ID【项目结构ID】 */
  structureId = undefined;

  /** 设施id数组 */
  structureIds = [];

  /** 管理单元名称 */
  structureName = '';

  /** 设备类型编码集合 */
  typeCodes = [];

  /** 单位【单位】 */
  unit = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 使用日期【使用日期】 */
  useDate = '';

  /** 设备使用率【设备使用率（0~1）】 */
  useRate = undefined;

  /** 使用状态【使用状态】 */
  useState = '';

  /** 使用类型【使用类型】 */
  useType = '';

  /** 使用时长 */
  usedDate = undefined;

  /** 视口【设备默认视口配置】 */
  viewpoint = '';

  /** 工点ID【工点ID】 */
  workPointId = undefined;
}

class DeviceSystem {
  /** 通用字段：编码 */
  code = '';

  /** 设备id */
  deviceId = undefined;

  /** 设备类型关联id */
  deviceTypeId = undefined;

  /** 图片id */
  docId = undefined;

  /** 记录ID */
  id = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** 通用字段：名称 */
  name = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 重要度 */
  priority = '';

  /** 项目id */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 描述 */
  remark = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 单位 */
  unit = '';
}

class DeviceType {
  /** 通用字段：编码 */
  code = '';

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 文档ID【文档ID】 */
  docId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【】 */
  ex2 = '';

  /** 是否叶子节点 */
  leaf = false;

  /** 监测设备【监测设备】 */
  monitorEquipment = '';

  /** 通用字段：名称 */
  name = '';

  /** 父节点编码【父节点编码】 */
  parentCode = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 父节点名称【父节点名称】 */
  parentName = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;
}

class DeviceTypeDevicesDto {
  /** deviceType */
  deviceType = new DeviceType();

  /** devices */
  devices = [];
}

class DeviceTypeIdDto {
  /** deviceTypeId */
  deviceTypeId = undefined;
}

class DeviceTypeQueryDto {
  /** 通用字段：编码 */
  code = '';

  /** 是否 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 设备类型父节点id */
  deviceParentTypeId = undefined;

  /** 设备类型id数组 */
  deviceTypeIds = [];

  /** 文档ID【文档ID】 */
  docId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【】 */
  ex2 = '';

  /** 设备质保状态 */
  expirationStatus = '';

  /** 记录ID */
  id = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** 类型 */
  listType = '';

  /** 监测设备【监测设备】 */
  monitorEquipment = '';

  /** 通用字段：名称 */
  name = '';

  /** 父亲类型 */
  parent = '';

  /** 父节点编码【父节点编码】 */
  parentCode = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 父节点名称【父节点名称】 */
  parentName = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 儿子类型 */
  son = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;
}

class DeviceTypeStructureTypeBindDto {
  /** 设备类型id列表 */
  deviceTypeIds = [];

  /** id */
  idList = [];

  /** 空间分类编码 */
  structureTypeCodes = [];
}

class DeviceWrapDto {
  /** 基地ID【基地ID】 */
  baseId = undefined;

  /** 基地名称【基地名称】 */
  baseName = '';

  /** 品牌【】 */
  brand = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 完成日期【】 */
  completeDate = '';

  /** 组成编码【组成编码】 */
  componentCode = '';

  /** 是否是施工期数据【是否是施工期数据】 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 设备分类id【关联sys_category根节点code:device_category】 */
  deviceCategoryId = undefined;

  /** 设备分类名称【】 */
  deviceCategoryName = '';

  /** 设备分类类型【设备、设施】 */
  deviceCategoryType = '';

  /** 设备类型父节点名称【设备类型父节点名称】 */
  deviceParentType = '';

  /** 设备类型父节点编码【设备类型父节点编码】 */
  deviceParentTypeCode = '';

  /** 设备类型父节点ID【设备类型父节点ID】 */
  deviceParentTypeId = undefined;

  /** 设备状态【设备状态】 */
  deviceState = '';

  /** 机电系统id【】 */
  deviceSystemId = undefined;

  /** deviceType */
  deviceType = '';

  /** 设备类型code【设备类型code】 */
  deviceTypeCode = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 方位（仅指南线或北线）【】 */
  direction = '';

  /** 文件ID【文件ID】 */
  docId = undefined;

  /** 终点纬度【纬度】 */
  endLatitude = undefined;

  /** 终点经度【经度】 */
  endLongitude = undefined;

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【】 */
  ex4 = '';

  /** 附加字段5【】 */
  ex5 = '';

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 质保期【】 */
  expirationDate = '';

  /** 在保状态【】 */
  expirationStatus = '';

  /** 网关编码【网关编码】 */
  gatewayCode = '';

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 安装公司【安装公司】 */
  installCompany = '';

  /** 安装日期【安装日期】 */
  installDate = '';

  /** 安装位置【安装位置】 */
  installPosition = '';

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
  lifeHours = undefined;

  /** 使用年限【】 */
  lifespan = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 运维商名称【运维商名称】 */
  maintenance = '';

  /** 运维商ID【运维商ID】 */
  maintenanceId = undefined;

  /** 厂商名称【厂商名称】 */
  manufacturer = '';

  /** 厂商ID【厂商ID】 */
  manufacturerId = undefined;

  /** 里程【里程】 */
  mileage = '';

  /** 里程值（纯数字）【】 */
  mileageValue = undefined;

  /** 模型文件编码【模型文件编码】 */
  modelFileCode = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型尺寸【模型尺寸】 */
  modelSize = '';

  /** 监控【监控】 */
  monitor = false;

  /** 通用字段：名称 */
  name = '';

  /** 号码【号码】 */
  num = undefined;

  /** 所属单位id【】 */
  orgIds = '';

  /** 产品型号名称【产品型号名称】 */
  product = '';

  /** 产品型号ID【产品型号ID】 */
  productId = undefined;

  /** project */
  project = '';

  /** 相关项目ID【相关项目ID】 */
  projectId = undefined;

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 协议序列号【协议序列号】 */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 运行状态【】 */
  runningStatus = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 设备来源【】 */
  source = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 项目结构ID【项目结构ID】 */
  structureId = undefined;

  /** 结构名称【结构名称】 */
  structureName = '';

  /** 单位【单位】 */
  unit = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 使用日期【使用日期】 */
  useDate = '';

  /** 设备使用率【设备使用率（0~1）】 */
  useRate = undefined;

  /** 使用状态【使用状态】 */
  useState = '';

  /** 使用类型【使用类型】 */
  useType = '';

  /** 视口【设备默认视口配置】 */
  viewpoint = '';

  /** 工点ID【工点ID】 */
  workPointId = undefined;
}

class DiseaseCauseAnalysisDto {
  /** 查询设备类型ID */
  deviceTypeId = undefined;

  /** 故障类型代码 */
  diseaseCauseTypeCode = '';

  /** 故障原因类型数量 */
  diseaseCauseTypeCount = undefined;

  /** 故障原因类型名称 */
  diseaseCauseTypeName = '';
}

class DiseaseCauseHandleBindDto {
  /** 故障处理方式id列表 */
  diseaseHandleridList = [];

  /** 故障原因id */
  id = undefined;
}

class DiseaseCountStatusDto {
  /** 空间分解属性类型 */
  attribute = '';

  /** 结束时间 */
  endTime = '';

  /** 项目id */
  projectId = undefined;

  /** 来源id */
  sourceId = undefined;

  /** 来源类型 */
  sourceType = '';

  /** 开始时间 */
  startTime = '';

  /** 类型【】 */
  type = '';
}

class DiseaseDeviceDto {
  /** 设备id */
  deviceId = undefined;

  /** 病害类型id */
  diseaseTypeId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 项目id */
  projectId = undefined;

  /** 来源类型 */
  sourceType = '';

  /** 开始时间 */
  startTime = '';
}

class DiseaseDto {
  /** 详细地址 */
  address = '';

  /** 面积【单位：平方米】 */
  area = undefined;

  /** 所属工区【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 审核意见【】 */
  auditOpinion = '';

  /** 验收意见【】 */
  checkDetail = '';

  /** 时钟方向 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 病害完成时间【】 */
  completeTime = '';

  /** 组织id【】 */
  departmentId = undefined;

  /** 描述【】 */
  detail = '';

  /** 检测长度【单位：m】 */
  detectionLength = '';

  /** 故障设备 */
  device = new Device();

  /** 设备编码 */
  deviceCode = '';

  /** 设施设备id【】 */
  deviceId = undefined;

  /** 设备名称 */
  deviceName = '';

  /** 故障发现时间【】 */
  diseaseDiscoverDate = '';

  /** 故障解决时间【】 */
  diseaseFinishTime = '';

  /** 处置方式【】 */
  diseaseRepairWay = '';

  /** 故障上报时间【】 */
  diseaseReportTime = '';

  /** 故障状态【】 */
  diseaseStatus = '';

  /** 检测距离【单位：m】 */
  distance = '';

  /** 维修结果附件【】 */
  docInfoId = undefined;

  /** 报修上报附件【】 */
  docReportId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 来源类型 */
  fromType = '';

  /** 处理状态【】 */
  handleStatus = '';

  /** 处理时间【】 */
  handleTime = '';

  /** 高度【单位：m】 */
  height = undefined;

  /** 是否下井【0否1是】 */
  isDownWell = '';

  /** 是否gis【】 */
  isGis = '';

  /** 是否为中点缺陷 */
  isPointDisease = '';

  /** 是否问题上报 */
  isProblem = '';

  /** 关键词 */
  keyword = '';

  /** 长度【单位：m】 */
  length = undefined;

  /** 病害等级【】 */
  level = '';

  /** 通用字段：名称 */
  name = '';

  /** 故障原因id【】 */
  opDiseaseCauseId = undefined;

  /** 故障处理方式id【】 */
  opDiseaseHandleId = undefined;

  /** 故障类型id【】 */
  opDiseaseTypeId = undefined;

  /** 故障等级项 */
  opDiseaseTypeLevel = new OpDiseaseTypeLevel();

  /** 故障等级id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 故障类型名称 */
  opDiseaseTypeName = '';

  /** 关联工单编号 */
  opOrderCode = '';

  /** 工单id【故障生成的工单id】 */
  opOrderId = undefined;

  /** 处理人【】 */
  operatorId = undefined;

  /** 处理人名称 */
  operatorName = '';

  /** 管段编码【】 */
  pipeCode = '';

  /** 管径【】 */
  pipeDiameter = undefined;

  /** 问题来源【】 */
  problemType = '';

  /** 流程定义id */
  processBodyId = undefined;

  /** 流程id */
  processId = '';

  /** 流程图模板id */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【】 */
  remark = '';

  /** 修复指数【单位：m】 */
  repairExponent = '';

  /** 维修工单编号【】 */
  repairOrderCode = '';

  /** 维修工单id【】 */
  repairOrderId = undefined;

  /** 上报人【】 */
  reportUser = '';

  /** 上报人id【】 */
  reporterId = undefined;

  /** 上报人名称 */
  reporterName = '';

  /** 维修结果描述【】 */
  resultDetail = '';

  /** 所在道路【】 */
  road = '';

  /** 终点迄端【】 */
  roadEnd = '';

  /** 路段id */
  roadId = undefined;

  /** 道路名称【】 */
  roadName = '';

  /** 道路安全附件id【】 */
  roadSafeImage = undefined;

  /** 道路起端【】 */
  roadStart = '';

  /** 标记时间 */
  signDate = '';

  /** 来源id【】 */
  sourceId = '';

  /** 来源工单编码 */
  sourceOrderCode = '';

  /** 来源工单id【】 */
  sourceOrderId = undefined;

  /** 视频缺陷起点位置（米） */
  startLocation = undefined;

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 街道id【】 */
  streetIds = undefined;

  /** 所在空间 */
  structure = new Structure();

  /** 资产分类 */
  sysCategory = new SysCategory();

  /** 登录用户 */
  sysUserId = undefined;

  /** 作业id【】 */
  taskId = undefined;

  /** 作业类型 */
  taskType = '';

  /** 作业井id【】 */
  taskWellId = undefined;

  /** 材质【】 */
  texture = '';

  /** 类型【】 */
  type = '';

  /** 病害类型描述【】 */
  typeDetail = '';

  /** 宽度【单位：m】 */
  width = undefined;
}

class DiseaseLevelCauseBindDto {
  /** 故障类型id */
  diseaseCauseIdList = [];

  /** 故障类型级别id */
  id = undefined;
}

class DiseaseOrdersStatusDto {
  /** 全部 */
  allCount = undefined;

  /** 已退回 */
  backedCount = undefined;

  /** 待验收 */
  checkingCount = undefined;

  /** 已超时 */
  delayedCount = undefined;

  /** 已完成 */
  finishedCount = undefined;

  /** 维修中 */
  processingCount = undefined;

  /** 待维修 */
  unprocessedCount = undefined;
}

class DiseaseTypeCountResDto {
  /** 设备分类id【】 */
  deviceCategoryId = undefined;

  /** 设备分类父级id【】 */
  deviceCategoryParentId = undefined;

  /** 故障类型数量【】 */
  diseaseTypeNum = undefined;

  /** 父级故障类型数量【】 */
  parentDiseaseTypeNum = undefined;
}

class DocAttach {
  /** 通用字段：编码 */
  code = '';

  /** 附件文件类型 */
  contentType = '';

  /** 文档目录code */
  docCategoryCode = '';

  /** 文档目录id */
  docCategoryId = undefined;

  /** 文档ID */
  docInfoId = undefined;

  /** 附件存储名称 */
  fileName = '';

  /** 纬度 */
  latitude = undefined;

  /** 附件大小（比特） */
  length = undefined;

  /** 经度 */
  longitude = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 附件原始名称 */
  originalFileName = '';

  /** 项目id */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 修改时间 */
  updateDate = '';

  /** 修改用户 */
  updateUser = '';

  /** 修改用户ID */
  updateUserId = undefined;

  /** 分片上传id */
  uploadId = '';

  /** 版本 */
  version = '';
}

class DocAttachDto {
  /** 分片数量 */
  chunkCount = undefined;

  /** 分片索引【从1开始】 */
  chunkIndex = undefined;

  /** 分片大小【>5M】 */
  chunkSize = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 附件文件类型 */
  contentType = '';

  /** 文档目录code */
  docCategoryCode = '';

  /** 文档目录id */
  docCategoryId = undefined;

  /** 文档ID */
  docInfoId = undefined;

  /** 失效时间【-1表示不失效】 */
  expiredTime = undefined;

  /** 附件存储名称 */
  fileName = '';

  /** 纬度 */
  latitude = undefined;

  /** 附件大小（比特） */
  length = undefined;

  /** 经度 */
  longitude = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 附件原始名称 */
  originalFileName = '';

  /** 文件原始路径 */
  originalPath = '';

  /** 项目id */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 修改时间 */
  updateDate = '';

  /** 修改用户 */
  updateUser = '';

  /** 修改用户ID */
  updateUserId = undefined;

  /** 分片上传id */
  uploadId = '';

  /** 已上传分片编号 */
  uploadedChunks = [];

  /** 版本 */
  version = '';
}

class DocCategory {
  /** 通用字段：编码 */
  code = '';

  /** 创建时间【创建时间】 */
  createDate = '';

  /** 创建用户ID【创建用户ID】 */
  createUserId = undefined;

  /** 创建用户【创建用户】 */
  createUserName = '';

  /** 是否叶子节点 */
  leaf = false;

  /** 通用字段：名称 */
  name = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 路径【路径】 */
  path = '';

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态【状态】 */
  status = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 类型【类型】 */
  type = '';

  /** 修改时间【修改时间】 */
  updateDate = '';

  /** 修改用户ID【修改用户ID】 */
  updateUserId = undefined;

  /** 更新人名称【】 */
  updateUserName = '';
}

class DocCodeDto {
  /** DocCode */
  docCode = '';
}

class DocDownloadDto {
  /** 文档目录ID列表 */
  docCategoryIds = [];

  /** 文档ID列表 */
  docInfoIds = [];
}

class DocIdDto {
  /** DocId */
  docId = undefined;
}

class DocInfo {
  /** 是否归档【是否归档】 */
  archived = false;

  /** 文档目录ID【】 */
  categoryId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 创建日期【创建日期】 */
  createDate = '';

  /** 创建用户ID【创建用户ID】 */
  createUserId = undefined;

  /** 创建用户【创建用户】 */
  createUserName = '';

  /** 结束时间【结束时间】 */
  endDate = '';

  /** 通用字段：名称 */
  name = '';

  /** 计划结束时间【计划结束时间】 */
  planEndDate = '';

  /** 计划开始时间【计划开始时间】 */
  planStartTime = '';

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 是否单文档（*）【是否单文档】 */
  single = false;

  /** 开始时间【开始时间】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态【状态】 */
  status = '';

  /** 更新日期【更新日期】 */
  updateDate = '';

  /** 更新用户ID【更新用户ID】 */
  updateUserId = undefined;

  /** 修改用户【修改用户】 */
  updateUserName = '';
}

class DocMoveDto {
  /** copy时是否包含子目录，移动时该参数不起作用 */
  containSub = false;

  /** 移动的文档ID列表，拷贝时忽略 */
  docInfoIds = [];

  /** 移动与否，true，表式移动，false标识copy */
  move = false;

  /** 源目录ID列表 */
  sourceIds = [];

  /** 目标目录ID，为空表式移动或copy为根节点 */
  targetId = undefined;
}

class DocQueryDto {
  /** 父目录的code */
  docCategoryCode = '';

  /** 要过滤的文件和目录的名字 */
  name = '';

  /** 父目录id */
  parentId = undefined;

  /** 项目id */
  projectId = undefined;

  /** 排序规则 */
  sortRule = '';
}

class DolphinProcessDto {
  /** 工作流定义编号 */
  code = '';

  /** 创建时间 */
  createTime = '';

  /** 工作流定义描述 */
  description = '';

  /** 执行类型 */
  executionType = '';

  /** 工作流定义id */
  id = undefined;

  /** 工作流定义名称 */
  name = '';

  /** 项目编号 */
  projectCode = '';

  /** 工作流定义状态 */
  releaseState = '';

  /** 定时信息 */
  schedule = new DolphinScheduleDto();

  /** 定时状态 */
  scheduleReleaseState = '';

  /** 超时时间 */
  timeout = '';

  /** 更新时间 */
  updateTime = '';

  /** 版本 */
  version = '';
}

class DolphinProcessInstanceDto {
  /** 运行类型 */
  commandType = '';

  /** 创建时间 */
  createTime = '';

  /** 运行时长 */
  duration = '';

  /** 执行类型 */
  executionType = '';

  /** 失败策略 */
  failureStrategy = '';

  /** 主机 */
  host = '';

  /** 工作流实例id */
  id = undefined;

  /** 工作流实例名称 */
  name = '';

  /** 工作流定义 */
  processDefinition = new DolphinProcessDto();

  /** 工作流定义编号 */
  processDefinitionCode = '';

  /** 工作流定义版本 */
  processDefinitionVersion = '';

  /** 流程优先级 */
  processInstancePriority = '';

  /** 项目编号 */
  projectCode = '';

  /** 运行次数 */
  runTimes = undefined;

  /** 定时时间 */
  scheduleTime = '';

  /** 运行状态 */
  state = '';

  /** 测试标志 */
  testFlag = '';

  /** 超时时间 */
  timeout = '';

  /** 更新时间 */
  updateTime = '';

  /** 通知策略 */
  warningType = '';
}

class DolphinScheduleDto {
  /** 创建时间 */
  createTime = '';

  /** cron表达式 */
  crontab = '';

  /** 结束时间 */
  endTime = '';

  /** 失败策略 */
  failureStrategy = '';

  /** 工作流定时id */
  id = undefined;

  /** 工作流定义编号 */
  processDefinitionCode = '';

  /** 流程优先级 */
  processInstancePriority = '';

  /** 项目编号 */
  projectCode = '';

  /** 发布状态 */
  releaseState = '';

  /** 定时时间 */
  scheduleTime = '';

  /** 开始时间 */
  startTime = '';

  /** 工作流定时状态 */
  status = '';

  /** 测试标志 */
  testFlag = '';

  /** 时区 */
  timezoneId = '';

  /** 更新时间 */
  updateTime = '';

  /** 通知策略 */
  warningType = '';
}

class DuplicateCommandDto {
  /** 命令内容 */
  commandName = '';

  /** 命令参数列表 */
  commandParamList = [];

  /** 控制测点名称【】 */
  controlName = '';

  /** 控制点 */
  controlPointId = undefined;

  /** 控制类型 */
  controlType = '';

  /** 控制值 */
  controlValue = '';

  /** 监测点 */
  measurePointId = undefined;

  /** 策略Id */
  opControlStrategyId = undefined;
}

class DuplicateDeviceDto {
  /** 是否自动复位【事件/作业结束后】 */
  autoRestate = false;

  /** 业务id【】 */
  businessId = undefined;

  /** 通道控制记录Id【】 */
  channelControlLogId = undefined;

  /** 通道id【】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 命令内容【】 */
  commandName = '';

  /** 控制命令id【】 */
  controlCommandTemplateId = undefined;

  /** 控制策略组合id【】 */
  controlGroupId = undefined;

  /** 控制测点名称【】 */
  controlName = '';

  /** 控制点id【】 */
  controlPointId = undefined;

  /** 控制策略id【】 */
  controlStrategyId = undefined;

  /** 控制任务id【发布后回填】 */
  controlTaskId = undefined;

  /** 控制时间【】 */
  controlTime = '';

  /** 控制测点类型【】 */
  controlType = '';

  /** 控制测点参数【】 */
  controlValue = '';

  /** 发布人id【】 */
  createUserId = undefined;

  /** 发布人名称【】 */
  createUserName = '';

  /** 发布模板id【】 */
  ctrlcmdTemplatePublishId = undefined;

  /** 是否发布【】 */
  deploy = false;

  /** 发布状态【成功/失败】 */
  deployStatus = false;

  /** 设备编码【】 */
  deviceCode = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设备名称【】 */
  deviceName = '';

  /** 设备类型编码【】 */
  deviceTypeCode = '';

  /** 设备分类id【】 */
  deviceTypeId = undefined;

  /** 设备类型名称【】 */
  deviceTypeName = '';

  /** 方向【】 */
  direction = '';

  /** 多条命令参数列表 */
  duplicateCommandList = [];

  /** 失败原因【】 */
  failureReason = '';

  /** 复位状态【】 */
  hasReset = false;

  /** 监测点id【】 */
  measurePointId = undefined;

  /** 里称号【】 */
  mileage = '';

  /** 里称号id【关联traffic_mileage】 */
  mileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位时长【固定时间分钟、小时、天】 */
  restateTime = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 当前监测工作状态释义 */
  workStatusDescription = '';
}

class DurantExpressionQueryDto {
  /** 查询开始时间，必填项 */
  beginTime = '';

  /** 查询结束时间，必填项 */
  endTime = '';

  /** 计算表达式 */
  expression = '';

  /** 统计时结果是否空值占位，默认空值抛弃 */
  full = false;

  /** 统计方法，非必填【MEAN、MAX、MIN、FIRST、SUM、COUNT等】 */
  method = '';

  /** 统计周期，配合统计方法【10M、1H等】 */
  period = '';
}

class DurantMultiQueryDto {
  /** 查询开始时间，必填项 */
  beginTime = '';

  /** 查询结束时间，必填项 */
  endTime = '';

  /** 统计时结果是否空值占位，默认空值抛弃 */
  full = false;

  /** 通道ID列表 */
  ids = [];

  /** 统计方法，非必填【MEAN、MAX、MIN、FIRST、SUM、COUNT等】 */
  method = '';

  /** 统计周期，配合统计方法【10M、1H等】 */
  period = '';
}

class DurantQueryDto {
  /** 查询开始时间，必填项 */
  beginTime = '';

  /** 查询结束时间，必填项 */
  endTime = '';

  /** 统计时结果是否空值占位，默认空值抛弃 */
  full = false;

  /** 主键ID */
  id = undefined;

  /** 统计方法，非必填【MEAN、MAX、MIN、FIRST、SUM、COUNT等】 */
  method = '';

  /** 统计周期，配合统计方法【10M、1H等】 */
  period = '';
}

class DutyPersonnelAssociation {
  /** 通用字段：编码 */
  code = '';

  /** 值班记录id【】 */
  mdId = undefined;

  /** 人员名称【】 */
  name = '';

  /** 人员id【】 */
  personId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 值班类型【】 */
  type = '';
}

class DynamicAuthUpdateDto {
  /** dynamicAuthId */
  dynamicAuthId = undefined;

  /** loginAuth */
  loginAuth = undefined;
}

class DynamicPrivilegesBindDto {
  /** dynamicAuthIds */
  dynamicAuthIds = [];

  /** privilegeId */
  privilegeId = undefined;
}

class ElectromechanicalOperationDto {
  /** 当前故障 */
  currentFailure = undefined;

  /** 分类集合 */
  list = [];

  /** 设备总数 */
  totalNumberOfDevices = undefined;

  /** 隧道总数 */
  totalNumberOfTunnels = undefined;
}

class ElectromechanicalStatusDto {
  /** 类型code */
  code = '';

  /** 类型id */
  id = undefined;

  /** 类型名 */
  name = '';

  /** 故障数 */
  numberOfFailures = undefined;

  /** 总数 */
  total = undefined;
}

class EmergencyAreaDto {
  /** 区域类型 */
  areaType = '';

  /** 项目ID */
  projectId = undefined;

  /** today */
  timeType = '';
}

class EmergencyCarVo {
  /** 物资标准ID【】 */
  categoryStandardsId = undefined;

  /** 物资标准ID(父级节点)【】 */
  categoryStandardsParentId = undefined;

  /** 事件id */
  eventId = undefined;

  /** 事件类型id */
  eventTypeId = undefined;

  /** id */
  id = undefined;

  /** 基地id列表 */
  stationIds = [];

  /** 设备类型（device或car或material） */
  type = '';
}

class EmergencyCompareCountMonthDto {
  /** 当前选中对比时间 */
  contrastTime = '';

  /** 数量 */
  count = undefined;

  /** 环比上月【正数为上升，负数为下降】 */
  ratioMonth = undefined;

  /** 同比去年【正数为上升，负数为下降】 */
  ratioYear = undefined;
}

class EmergencyCountMileageDto {
  /** 数量 */
  count = undefined;

  /** 里程 */
  mileage = '';

  /** 里程id */
  mileageId = undefined;

  /** 里程值 */
  mileageValue = undefined;
}

class EmergencyMonthStatisticsDto {
  /** 数量 */
  count = undefined;

  /** 月份 */
  month = undefined;

  /** 年份 */
  year = undefined;
}

class EmergencySectionReqDto {
  /** 时间 */
  date = '';

  /** 项目ID */
  projectId = undefined;

  /** 空间ID */
  structureIds = [];
}

class EmergencySectionResDto {
  /** 统计数量 */
  countNum = undefined;

  /** 时间 */
  date = '';

  /** 小时 */
  hour = undefined;
}

class EmergencyStatisticsCategoryDto {
  /** 事件数量 */
  count = undefined;

  /** 事件类型id */
  eventCategoryId = undefined;

  /** 事件类型名称 */
  eventCategoryName = '';
}

class EmergencyStatisticsCategoryParamDto {
  /** 空间分解属性类型 */
  attribute = '';

  /** 当前选中对比时间 */
  contrastTime = '';

  /** 设备名 */
  deviceName = '';

  /** 结束时间 */
  endTime = '';

  /** 项目id */
  projectId = undefined;

  /** 道路类型 */
  roadType = '';

  /** 开始时间 */
  startTime = '';

  /** 空间分解id列表 */
  tunnelStructureIds = [];
}

class EmergencyStatisticsListDto {
  /** 空间分解属性类型 */
  attribute = '';

  /** 结束时间 */
  endTime = '';

  /** 事件类型ids */
  eventCategoryIds = [];

  /** 项目id */
  projectId = undefined;

  /** 道路类型 */
  roadType = '';

  /** 开始时间 */
  startTime = '';

  /** 事件状态 */
  status = '';

  /** 隧道id列表 */
  tunnelStructureIds = [];

  /** 模糊查询参数 */
  vagueQuery = '';
}

class EmergencyTypeRankingDto {
  /** 事件数量 */
  count = undefined;

  /** 名称 */
  name = '';
}

class EmergencyYearStatisticsDto {
  /** 处置用时 */
  avgTime = undefined;

  /** 总事件数 */
  count = undefined;

  /** 事件类型统计列表 */
  emergencyTypeCountList = [];

  /** 未完成事件数 */
  notOverEventNumber = undefined;
}

class EnergyUseDto {
  /** 楼栋 */
  buildingCode = '';

  /** 楼栋名称 */
  buildingName = '';

  /** 用冷 */
  cold = undefined;

  /** 用电 */
  electricity = undefined;

  /** 楼层 */
  floorCode = '';

  /** 上月用冷 */
  lastCold = undefined;

  /** 上月用电 */
  lastElectricity = undefined;

  /** 上月用水 */
  lastWater = undefined;

  /** 时间 */
  time = '';

  /** 测点值/传入测点时使用 */
  value = undefined;

  /** 用水 */
  water = undefined;
}

class EnvironmentalDataDto {
  /** CO */
  co = undefined;

  /** CO2 */
  co2 = undefined;

  /** 楼层 */
  floorCode = '';

  /** 湿度 */
  humidity = undefined;

  /** PM2.5 */
  pm25 = undefined;

  /** 温度 */
  temperature = undefined;

  /** 时间 */
  time = '';

  /** TVOC */
  tvoc = undefined;
}

class EnvironmentalDeviceDirectionDto {
  /** 方向编码 */
  directionCode = '';

  /** 方向编码 */
  directionName = '';

  /** 设备故障状态 0-无故障 1-故障 */
  fault = '';

  /** 设备id */
  id = undefined;

  /** 里程 */
  mileage = '';

  /** 监测编码 */
  monitorCode = '';

  /** 监测名称 */
  monitorName = '';

  /** 设备名称 */
  name = '';

  /** 设备psn */
  psn = undefined;

  /** 设备在线状态 1-在线 0-离线 */
  state = '';

  /** 描述 */
  type = '';

  /** 监测值单位 */
  unit = '';

  /** 设备值 */
  value = '';
}

class EnvironmentalDeviceDirectionVo {
  /** 设备ID */
  deviceIds = [];

  /** 项目id */
  projectId = undefined;

  /** 设施id */
  structureId = undefined;

  /** 特殊路段空间 id */
  structureIds = [];
}

class EventRelatedLiveDevice {
  /** 通用字段：编码 */
  code = '';

  /** 设备ID【】 */
  deviceId = undefined;

  /** 事件关联ID【】 */
  eventId = undefined;

  /** isDelete */
  isDelete = false;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class EventStrategyDto {
  /** 事件编码 */
  code = '';

  /** 事件分类id */
  eventCategoryId = undefined;

  /** 事件id */
  id = undefined;

  /** 事件名称 */
  name = '';

  /** 事件参数 */
  params = undefined;

  /** 项目id */
  projectId = undefined;

  /** 测试标志 */
  testFlag = false;

  /** 事件类型 */
  type = '';
}

class EventStrategyStatusDto {
  /** 业务id */
  businessId = undefined;

  /** 业务类型 */
  businessType = '';

  /** 处置内容 */
  content = '';

  /** 处置人id */
  createUserId = undefined;

  /** 处置人 */
  createUserName = '';

  /** 图片 */
  docId = undefined;

  /** 事件策略实例id */
  id = undefined;

  /** 策略完成情况 */
  status = '';
}

class ExecuteTheListOnlineDto {
  /** channelId */
  channelId = undefined;

  /** 控制名称 */
  controlName = '';

  /** 控制编号 */
  controlValue = '';

  /** 设备code */
  deviceCode = '';

  /** 设备id */
  deviceId = undefined;

  /** 设备名称 */
  deviceName = '';

  /** 设备类型 */
  deviceType = '';

  /** 设备类型code */
  deviceTypeCode = '';

  /** ex7 */
  ex7 = '';

  /** ex8 */
  ex8 = '';

  /** 执行结果 */
  executionResult = '';

  /** 阶段 */
  stage = '';

  /** 目标状态 */
  targetStatus = '';
}

class FailureAreaDto {
  /** 设备大类id */
  deviceParentTypeId = undefined;

  /** 查询时间类型 */
  queryTimeType = '';

  /** 区域统计 */
  regionCount = undefined;

  /** 区域名称 */
  regionName = '';

  /** 空间类型 */
  structureType = '';
}

class GDFPHKSCLXX {
  /** 工单id */
  opOrderId = undefined;

  /** 用户id */
  sysUserId = undefined;
}

class GDGZXXSZLB {
  /** 故障描述 */
  detail = '';

  /** 设备id */
  deviceId = undefined;

  /** 故障id,传故障id代表已经生成了故障记录 */
  diseaseId = undefined;

  /** 维修结果附件 */
  docInfoId = undefined;

  /** 报修上报附件 */
  docReportId = undefined;

  /** 故障类型id */
  opDiseaseTypeId = undefined;

  /** 故障等级id */
  opDiseaseTypeLevelId = undefined;
}

class GJGDCLJG {
  /** 备注 */
  detail = '';

  /** 附件id */
  docInfoId = undefined;

  /** 告警工单id */
  orderEmergencyId = undefined;

  /** 处理人id */
  sysUserId = undefined;
}

class GJZL {
  /** 告警总数 */
  count = undefined;

  /** 今日告警总数 */
  todayCount = undefined;
}

class GZBHLBXXXX {
  /** 详细地址 */
  address = '';

  /** 面积【单位：平方米】 */
  area = undefined;

  /** 所属工区【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 审核意见【】 */
  auditOpinion = '';

  /** 验收意见【】 */
  checkDetail = '';

  /** 时钟方向 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 病害完成时间【】 */
  completeTime = '';

  /** 组织id【】 */
  departmentId = undefined;

  /** 描述【】 */
  detail = '';

  /** 检测长度【单位：m】 */
  detectionLength = '';

  /** 设备 */
  device = new Device();

  /** 设备编码 */
  deviceCode = '';

  /** 设施设备id【】 */
  deviceId = undefined;

  /** 设备名称 */
  deviceName = '';

  /** 故障发现时间【】 */
  diseaseDiscoverDate = '';

  /** 故障解决时间【】 */
  diseaseFinishTime = '';

  /** 处置方式【】 */
  diseaseRepairWay = '';

  /** 故障上报时间【】 */
  diseaseReportTime = '';

  /** 故障状态【】 */
  diseaseStatus = '';

  /** 检测距离【单位：m】 */
  distance = '';

  /** 维修结果附件【】 */
  docInfoId = undefined;

  /** 报修上报附件【】 */
  docReportId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 来源类型 */
  fromType = '';

  /** 处理状态【】 */
  handleStatus = '';

  /** 处理时间【】 */
  handleTime = '';

  /** 高度【单位：m】 */
  height = undefined;

  /** 是否下井【0否1是】 */
  isDownWell = '';

  /** 是否gis【】 */
  isGis = '';

  /** 是否为中点缺陷 */
  isPointDisease = '';

  /** 是否问题上报 */
  isProblem = '';

  /** 关键词 */
  keyword = '';

  /** 长度【单位：m】 */
  length = undefined;

  /** 病害等级【】 */
  level = '';

  /** 通用字段：名称 */
  name = '';

  /** 故障原因id【】 */
  opDiseaseCauseId = undefined;

  /** 故障处理方式id【】 */
  opDiseaseHandleId = undefined;

  /** 故障类型id【】 */
  opDiseaseTypeId = undefined;

  /** 故障等级id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 工单 */
  opOrder = new OpOrder();

  /** 工单id【故障生成的工单id】 */
  opOrderId = undefined;

  /** 处理人【】 */
  operatorId = undefined;

  /** 处理人【】 */
  operatorName = '';

  /** 管段编码【】 */
  pipeCode = '';

  /** 管径【】 */
  pipeDiameter = undefined;

  /** 问题来源【】 */
  problemType = '';

  /** 流程定义id */
  processBodyId = undefined;

  /** 流程id */
  processId = '';

  /** 流程图模板id */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【】 */
  remark = '';

  /** 修复指数【单位：m】 */
  repairExponent = '';

  /** 维修工单编号【】 */
  repairOrderCode = '';

  /** 维修工单id【】 */
  repairOrderId = undefined;

  /** 上报人【】 */
  reportUser = '';

  /** 上报人 */
  reporter = new SysUser();

  /** 上报人id【】 */
  reporterId = undefined;

  /** 维修结果描述【】 */
  resultDetail = '';

  /** 所在道路【】 */
  road = '';

  /** 终点迄端【】 */
  roadEnd = '';

  /** 路段id */
  roadId = undefined;

  /** 道路名称【】 */
  roadName = '';

  /** 道路安全附件id【】 */
  roadSafeImage = undefined;

  /** 道路起端【】 */
  roadStart = '';

  /** 标记时间 */
  signDate = '';

  /** 来源id【】 */
  sourceId = '';

  /** 来源工单编码 */
  sourceOrderCode = '';

  /** 来源工单id【】 */
  sourceOrderId = undefined;

  /** 视频缺陷起点位置（米） */
  startLocation = undefined;

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 街道id【】 */
  streetIds = undefined;

  /** 空间位置 */
  structure = new Structure();

  /** 登录用户 */
  sysUserId = undefined;

  /** 作业id【】 */
  taskId = undefined;

  /** 作业类型 */
  taskType = '';

  /** 作业井id【】 */
  taskWellId = undefined;

  /** 材质【】 */
  texture = '';

  /** 类型【】 */
  type = '';

  /** 病害类型描述【】 */
  typeDetail = '';

  /** 宽度【单位：m】 */
  width = undefined;
}

class GZGDBCST {
  /** 发起时间【】 */
  applyDate = '';

  /** 发起人ID【】 */
  applyUserId = undefined;

  /** 业务表单类型【业务表单类型】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 是否超时【】 */
  delay = false;

  /** 故障发现时间 */
  diseaseDiscoverDate = '';

  /** 紧急程度id */
  diseaseLevelId = undefined;

  /** 实际结束时间【】 */
  endDate = '';

  /** 记录ID */
  id = undefined;

  /** 大字符串【】 */
  metadata = '';

  /** 通用字段：名称 */
  name = '';

  /** GDGZXXSZLB */
  opOrderDiseaseSetDtoList = [];

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 班组名称【】 */
  opWorkingTeamName = '';

  /** 执行人id【】 */
  operatorId = undefined;

  /** 执行人名称【】 */
  operatorName = '';

  /** 工单类型【】 */
  orderType = '';

  /** 组织ID【】 */
  orgId = undefined;

  /** 计划结束时间【】 */
  planEndDate = '';

  /** 计划开始时间【】 */
  planStartDate = '';

  /** 流程体ID【】 */
  processBodyId = undefined;

  /** 流程ID【】 */
  processId = '';

  /** 流程模板ID【】 */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 上报人 */
  reporterId = undefined;

  /** 源code【】 */
  sourceCode = '';

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源类型【】 */
  sourceType = '';

  /** 实际开始时间【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态【】 */
  status = '';

  /** subId【】 */
  subId = undefined;

  /** 是否使用流程【】 */
  useProcess = false;
}

class GetInfoOpMaintainPlanDto {
  /** 通用字段：编码 */
  code = '';

  /** cron表达式【】 */
  cron = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 计划结束时间【】 */
  endDate = '';

  /** 养护周期名称【】 */
  maintainCycleName = '';

  /** 养护计划等级【】 */
  maintainLevel = '';

  /** 养护计划频次字典【】 */
  maintainTimesDic = '';

  /** 养护执行时间名称【】 */
  maintainTimesName = '';

  /** 养护类型【】 */
  maintainType = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或编码/只用作模糊查询 */
  nameOrCode = '';

  /** 养护设备列表【】 */
  opMaintainDeviceInfoDtos = [];

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 养护人id【】 */
  operatorId = undefined;

  /** 养护班组 */
  opworkingTeam = new OpWorkingTeam();

  /** 计划使用时间【】 */
  planUseTime = undefined;

  /** 计划使用时间单位【】 */
  planUseTimeUnit = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始时间【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护计划状态【】 */
  status = '';

  /** 设备类型【】 */
  sysCategoryId = undefined;

  /** 养护人 */
  sysUser = new SysUser();
}

class GetOpInspectDeviceInfoDto {
  /** 基地ID【基地ID】 */
  baseId = undefined;

  /** 基地名称【基地名称】 */
  baseName = '';

  /** 品牌【】 */
  brand = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 完成日期【】 */
  completeDate = '';

  /** 组成编码【组成编码】 */
  componentCode = '';

  /** 是否是施工期数据【是否是施工期数据】 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 设备分类id【关联sys_category根节点code:device_category】 */
  deviceCategoryId = undefined;

  /** 设备分类名称【】 */
  deviceCategoryName = '';

  /** 设备分类类型【设备、设施】 */
  deviceCategoryType = '';

  /** 设备类型父节点名称【设备类型父节点名称】 */
  deviceParentType = '';

  /** 设备类型父节点编码【设备类型父节点编码】 */
  deviceParentTypeCode = '';

  /** 设备类型父节点ID【设备类型父节点ID】 */
  deviceParentTypeId = undefined;

  /** 设备状态【设备状态】 */
  deviceState = '';

  /** 机电系统id【】 */
  deviceSystemId = undefined;

  /** 设备类型名称【设备类型名称】 */
  deviceType = '';

  /** 设备类型code【设备类型code】 */
  deviceTypeCode = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 方位（仅指南线或北线）【】 */
  direction = '';

  /** 文件ID【文件ID】 */
  docId = undefined;

  /** 终点纬度【纬度】 */
  endLatitude = undefined;

  /** 终点经度【经度】 */
  endLongitude = undefined;

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【】 */
  ex4 = '';

  /** 附加字段5【】 */
  ex5 = '';

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 质保期【】 */
  expirationDate = '';

  /** 在保状态【】 */
  expirationStatus = '';

  /** 网关编码【网关编码】 */
  gatewayCode = '';

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 安装公司【安装公司】 */
  installCompany = '';

  /** 安装日期【安装日期】 */
  installDate = '';

  /** 安装位置【安装位置】 */
  installPosition = '';

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
  lifeHours = undefined;

  /** 使用年限【】 */
  lifespan = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 运维商名称【运维商名称】 */
  maintenance = '';

  /** 运维商ID【运维商ID】 */
  maintenanceId = undefined;

  /** 厂商名称【厂商名称】 */
  manufacturer = '';

  /** 厂商ID【厂商ID】 */
  manufacturerId = undefined;

  /** 里程【里程】 */
  mileage = '';

  /** 里程值（纯数字）【】 */
  mileageValue = undefined;

  /** 模型文件编码【模型文件编码】 */
  modelFileCode = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型尺寸【模型尺寸】 */
  modelSize = '';

  /** 监控【监控】 */
  monitor = false;

  /** 通用字段：名称 */
  name = '';

  /** 号码【号码】 */
  num = undefined;

  /** 设备巡检内容列表【】 */
  opInspectTasks = [];

  /** 所属单位id【】 */
  orgIds = '';

  /** 产品型号名称【产品型号名称】 */
  product = '';

  /** 产品型号ID【产品型号ID】 */
  productId = undefined;

  /** 项目名称【项目名称】 */
  project = '';

  /** 相关项目ID【相关项目ID】 */
  projectId = undefined;

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 协议序列号【协议序列号】 */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 运行状态【】 */
  runningStatus = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 设备来源【】 */
  source = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 项目结构ID【项目结构ID】 */
  structureId = undefined;

  /** 结构名称【结构名称】 */
  structureName = '';

  /** 设备类型【】 */
  sysCategory = new SysCategory();

  /** 单位【单位】 */
  unit = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 使用日期【使用日期】 */
  useDate = '';

  /** 设备使用率【设备使用率（0~1）】 */
  useRate = undefined;

  /** 使用状态【使用状态】 */
  useState = '';

  /** 使用类型【使用类型】 */
  useType = '';

  /** 视口【设备默认视口配置】 */
  viewpoint = '';

  /** 工点ID【工点ID】 */
  workPointId = undefined;
}

class GetOpInspectOrderDeviceInfoDto {
  /** 通用字段：编码 */
  code = '';

  /** 问题反馈【】 */
  comments = '';

  /** 描述【描述】 */
  description = '';

  /** 设备【】 */
  device = new Device();

  /** 设备id【】 */
  deviceId = undefined;

  /** 设备打卡照片【】 */
  docId = undefined;

  /** 巡检结果【】 */
  getOpInspectOrderDeviceResultDtos = [];

  /** 通用字段：名称 */
  name = '';

  /** 巡检计划空间id【】 */
  opInspectOrderStructureId = undefined;

  /** 设备巡检内容列表【】 */
  opInspectTasks = [];

  /** 巡检工单id【】 */
  opOrderId = undefined;

  /** 设备所属点位【】 */
  pointId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检完成情况【】 */
  status = '';
}

class GetOpInspectOrderDeviceResultDto {
  /** 通用字段：编码 */
  code = '';

  /** 附件id【】 */
  docInfoId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检工单设施设备id【】 */
  opInspectOrderDeviceId = undefined;

  /** 巡检计划空间id【】 */
  opInspectOrderStructureId = undefined;

  /** 巡检项【】 */
  opInspectTask = new OpInspectTask();

  /** 巡检项id【】 */
  opInspectTaskId = undefined;

  /** 巡检项完成结果【】 */
  opInspectTaskResult = '';

  /** 巡检计划结果选项【】 */
  opInspectTaskStandardChoice = '';

  /** 巡检项完成结果id【】 */
  opInspectTaskStandardChoiceId = undefined;

  /** 巡检标准【】 */
  opInspectTaskStandards = [];

  /** 工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检项完成状态【】 */
  status = '';

  /** 类型【】 */
  type = '';
}

class GetOpInspectOrderInfoDto {
  /** 发起时间【】 */
  applyDate = '';

  /** 发起人ID【】 */
  applyUserId = undefined;

  /** 业务表单类型【业务表单类型】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 是否超时【】 */
  delay = false;

  /** 巡检计划附件id【】 */
  docInfoId = undefined;

  /** 实际结束时间【】 */
  endDate = '';

  /** 巡检路线详情列表【】 */
  getOpInspectOrderStructureDeviceInfoDtos = [];

  /** 记录ID */
  id = undefined;

  /** 巡检类型【】 */
  inspectType = '';

  /** 大字符串【】 */
  metadata = '';

  /** 通用字段：名称 */
  name = '';

  /** 巡检工单【】 */
  opInspectOrder = new OpInspectOrder();

  /** 巡检计划【】 */
  opInspectPlan = new OpInspectPlan();

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 班组名称【】 */
  opWorkingTeamName = '';

  /** 执行人id【】 */
  operatorId = undefined;

  /** 执行人名称【】 */
  operatorName = '';

  /** 工单类型【】 */
  orderType = '';

  /** 组织ID【】 */
  orgId = undefined;

  /** 计划结束时间【】 */
  planEndDate = '';

  /** 计划开始时间【】 */
  planStartDate = '';

  /** 流程体ID【】 */
  processBodyId = undefined;

  /** 流程ID【】 */
  processId = '';

  /** 流程模板ID【】 */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 源code【】 */
  sourceCode = '';

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源类型【】 */
  sourceType = '';

  /** 实际开始时间【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态【】 */
  status = '';

  /** subId【】 */
  subId = undefined;

  /** 巡检人【】 */
  sysUser = new SysUser();

  /** 是否使用流程【】 */
  useProcess = false;

  /** 巡检班组【】 */
  workingTeam = new OpWorkingTeam();
}

class GetOpInspectOrderStructureDeviceInfoDto {
  /** 通用字段：编码 */
  code = '';

  /** 巡检结果【】 */
  getOpInspectOrdeDevicerResultDtos = [];

  /** 巡检工单巡检设备列表【】 */
  getOpInspectOrderDeviceInfoDtos = [];

  /** 通用字段：名称 */
  name = '';

  /** 巡检内容【】 */
  opInspectTasks = [];

  /** 巡检工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检完成情况【】 */
  status = '';

  /** 巡检空间 */
  structure = new Structure();

  /** 空间id【】 */
  structureId = undefined;

  /** 巡检人id【】 */
  sysUserId = undefined;
}

class GetOpInspectPlanInfoDto {
  /** 工区id【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 审核人id【】 */
  auditUserId = undefined;

  /** 审核人员【】 */
  auditUserName = '';

  /** 通用字段：编码 */
  code = '';

  /** 创建人员 */
  createUserId = undefined;

  /** cron表达式【】 */
  cron = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 结束日期【】 */
  endDate = '';

  /** 结束日期时间戳 */
  endDateTimeStamp = undefined;

  /** 巡视周期【】 */
  inspectCycle = '';

  /** 巡检执行时间名称【】 */
  inspectCycleName = '';

  /** 巡视频次【】 */
  inspectTimes = undefined;

  /** 巡视频次字典【】 */
  inspectTimesDic = '';

  /** 巡检周期名称【】 */
  inspectTimesName = '';

  /** 巡检类型【】 */
  inspectType = '';

  /** 巡视方式【】 */
  inspectWay = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或编码/只用作模糊查询 */
  nameOrCode = '';

  /** 巡检路线详情列表【】 */
  opInspectStructureDeviceInfos = [];

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 执行人id【】 */
  operatorId = undefined;

  /** 计划使用时间【】 */
  planUseTime = undefined;

  /** 计划消耗时间单位【】 */
  planUseTimeUnit = '';

  /** 打开点数量【】 */
  pointCount = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 审核意见【】 */
  remark = '';

  /** 开始日期【】 */
  startDate = '';

  /** 开始日期时间戳 */
  startDateTimeStamp = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 计划状态【】 */
  status = '';

  /** 巡检人【】 */
  sysUser = new SysUser();

  /** 巡检班组【】 */
  workingTeam = new OpWorkingTeam();
}

class GetOpInspectStructureDeviceInfoDto {
  /** 面积【单位：平方米】 */
  area = undefined;

  /** 所属区域【】 */
  areas = '';

  /** 空间属性【针对特定空间类型】 */
  attribute = '';

  /** 建设单位【建设单位】 */
  buildCompany = '';

  /** 城市管理分类【】 */
  cityManageCategory = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 竣工日期【竣工日期】 */
  completeDate = '';

  /** 组件编码【组件编码】 */
  componentCode = '';

  /** 坐标【坐标】 */
  coordinate = '';

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 跨越类型【】 */
  crossType = '';

  /** 方向【方向】 */
  direction = '';

  /** 文档ID【文档ID】 */
  docId = undefined;

  /** 文档IDs【文档IDs】 */
  docIds = '';

  /** 终点【】 */
  endLocation = '';

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 结束里程值【】 */
  endMileageValue = undefined;

  /** 结束【结束】 */
  endPos = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【附加字段,项目自己维护】 */
  ex4 = '';

  /** 附加字段5【附加字段,项目自己维护】 */
  ex5 = '';

  /** 附加字段6【附加字段,项目自己维护】 */
  ex6 = '';

  /** 附加字段7【附加字段,项目自己维护】 */
  ex7 = '';

  /** 附加字段8【附加字段,项目自己维护】 */
  ex8 = '';

  /** 是否设施【是否设施：用于资产管理】 */
  facility = false;

  /** 高度【单位：m】 */
  height = undefined;

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** 长度【单位：m】 */
  length = undefined;

  /** 水平【水平】 */
  level = undefined;

  /** 位置【位置】 */
  location = '';

  /** 经度【经度】 */
  longitude = undefined;

  /** 养护等级分类【】 */
  maintainLevel = '';

  /** 维护单位id【】 */
  maintainOrgId = undefined;

  /** 养护类型【】 */
  maintainType = '';

  /** 管理单位id【】 */
  manageOrgIds = '';

  /** 管辖范围【】 */
  manageRange = '';

  /** 材质【】 */
  material = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型视图脚本【模型视图脚本】 */
  modelViewScript = '';

  /** 通用字段：名称 */
  name = '';

  /** 巡检设备列表【】 */
  opInspectDeviceInfoDtos = [];

  /** 巡检内容【】 */
  opInspectTasks = [];

  /** 运营单位【运营单位】 */
  operationCompany = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 方位【方向】 */
  position = '';

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 项目路段ID【项目路段ID】 */
  projectRoadId = undefined;

  /** 项目路段名称【项目路段名称】 */
  projectRoadName = '';

  /** 产权单位id【】 */
  propertyRightUnitId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 监管单位id【】 */
  regulatoryUnitId = undefined;

  /** 备注【】 */
  remark = '';

  /** 租赁状态【】 */
  rentType = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 房型【】 */
  roomType = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 起点【】 */
  startLocation = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 开始里程值【】 */
  startMileageValue = undefined;

  /** 开始【开始】 */
  startPos = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施状态【】 */
  status = '';

  /** 状态【】 */
  structureCondition = '';

  /** 结构类型【结构类型】 */
  structureType = '';

  /** 空间用途【】 */
  structureUsage = '';

  /** 技术规范分类【】 */
  techCategory = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 类型【类型】 */
  type = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 视口【空间结构默认视口】 */
  viewpoint = '';

  /** 宽度【单位：m】 */
  width = undefined;
}

class GetOpMaintainDeviceInfoDto {
  /** 基地ID【基地ID】 */
  baseId = undefined;

  /** 基地名称【基地名称】 */
  baseName = '';

  /** 品牌【】 */
  brand = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 完成日期【】 */
  completeDate = '';

  /** 组成编码【组成编码】 */
  componentCode = '';

  /** 是否是施工期数据【是否是施工期数据】 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 设备分类id【关联sys_category根节点code:device_category】 */
  deviceCategoryId = undefined;

  /** 设备分类名称【】 */
  deviceCategoryName = '';

  /** 设备分类类型【设备、设施】 */
  deviceCategoryType = '';

  /** 设备类型父节点名称【设备类型父节点名称】 */
  deviceParentType = '';

  /** 设备类型父节点编码【设备类型父节点编码】 */
  deviceParentTypeCode = '';

  /** 设备类型父节点ID【设备类型父节点ID】 */
  deviceParentTypeId = undefined;

  /** 设备状态【设备状态】 */
  deviceState = '';

  /** 机电系统id【】 */
  deviceSystemId = undefined;

  /** 设备类型名称【设备类型名称】 */
  deviceType = '';

  /** 设备类型code【设备类型code】 */
  deviceTypeCode = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 方位（仅指南线或北线）【】 */
  direction = '';

  /** 文件ID【文件ID】 */
  docId = undefined;

  /** 终点纬度【纬度】 */
  endLatitude = undefined;

  /** 终点经度【经度】 */
  endLongitude = undefined;

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【】 */
  ex4 = '';

  /** 附加字段5【】 */
  ex5 = '';

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 质保期【】 */
  expirationDate = '';

  /** 在保状态【】 */
  expirationStatus = '';

  /** 网关编码【网关编码】 */
  gatewayCode = '';

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 安装公司【安装公司】 */
  installCompany = '';

  /** 安装日期【安装日期】 */
  installDate = '';

  /** 安装位置【安装位置】 */
  installPosition = '';

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
  lifeHours = undefined;

  /** 使用年限【】 */
  lifespan = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 运维商名称【运维商名称】 */
  maintenance = '';

  /** 运维商ID【运维商ID】 */
  maintenanceId = undefined;

  /** 厂商名称【厂商名称】 */
  manufacturer = '';

  /** 厂商ID【厂商ID】 */
  manufacturerId = undefined;

  /** 里程【里程】 */
  mileage = '';

  /** 里程值（纯数字）【】 */
  mileageValue = undefined;

  /** 模型文件编码【模型文件编码】 */
  modelFileCode = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型尺寸【模型尺寸】 */
  modelSize = '';

  /** 监控【监控】 */
  monitor = false;

  /** 通用字段：名称 */
  name = '';

  /** 号码【号码】 */
  num = undefined;

  /** 养护项列表【】 */
  opMaintainTasks = [];

  /** 所属单位id【】 */
  orgIds = '';

  /** 产品型号名称【产品型号名称】 */
  product = '';

  /** 产品型号ID【产品型号ID】 */
  productId = undefined;

  /** 项目名称【项目名称】 */
  project = '';

  /** 相关项目ID【相关项目ID】 */
  projectId = undefined;

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 协议序列号【协议序列号】 */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 运行状态【】 */
  runningStatus = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 设备来源【】 */
  source = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 项目结构ID【项目结构ID】 */
  structureId = undefined;

  /** 结构名称【结构名称】 */
  structureName = '';

  /** 设备类型 */
  sysCategory = new SysCategory();

  /** 单位【单位】 */
  unit = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 使用日期【使用日期】 */
  useDate = '';

  /** 设备使用率【设备使用率（0~1）】 */
  useRate = undefined;

  /** 使用状态【使用状态】 */
  useState = '';

  /** 使用类型【使用类型】 */
  useType = '';

  /** 视口【设备默认视口配置】 */
  viewpoint = '';

  /** 工点ID【工点ID】 */
  workPointId = undefined;
}

class GetOpMaintainOrderDeviceInfoDto {
  /** 通用字段：编码 */
  code = '';

  /** 设备【】 */
  device = new Device();

  /** 设施设备id【】 */
  deviceId = undefined;

  /** 养护结果列表【】 */
  getOpMaintainOrderResultDtos = [];

  /** 养护设施设备完成时间【】 */
  maintainDeviceFinishTime = '';

  /** 通用字段：名称 */
  name = '';

  /** 养护项列表【】 */
  opMaintainTasks = [];

  /** 养护工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施设备养护完成情况【】 */
  status = '';

  /** 设备类型【】 */
  sysCategory = new SysCategory();
}

class GetOpMaintainOrderInfoDto {
  /** 发起时间【】 */
  applyDate = '';

  /** 发起人ID【】 */
  applyUserId = undefined;

  /** 业务表单类型【业务表单类型】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 是否超时【】 */
  delay = false;

  /** 实际结束时间【】 */
  endDate = '';

  /** 设备内容列表【】 */
  getOpMaintainOrderDeviceInfoDtos = [];

  /** 记录ID */
  id = undefined;

  /** 养护等级【】 */
  maintainLevel = '';

  /** 养护类型【】 */
  maintainType = '';

  /** 大字符串【】 */
  metadata = '';

  /** 通用字段：名称 */
  name = '';

  /** 养护计划【】 */
  opMaintainPlan = new OpMaintainPlan();

  /** 养护班组【】 */
  opWorkingTeam = new OpWorkingTeam();

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 班组名称【】 */
  opWorkingTeamName = '';

  /** 执行人id【】 */
  operatorId = undefined;

  /** 执行人名称【】 */
  operatorName = '';

  /** 工单类型【】 */
  orderType = '';

  /** 组织ID【】 */
  orgId = undefined;

  /** 计划结束时间【】 */
  planEndDate = '';

  /** 计划开始时间【】 */
  planStartDate = '';

  /** 流程体ID【】 */
  processBodyId = undefined;

  /** 流程ID【】 */
  processId = '';

  /** 流程模板ID【】 */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 源code【】 */
  sourceCode = '';

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源类型【】 */
  sourceType = '';

  /** 实际开始时间【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态【】 */
  status = '';

  /** subId【】 */
  subId = undefined;

  /** 养护人【】 */
  sysUser = new SysUser();

  /** 是否使用流程【】 */
  useProcess = false;
}

class GetOpMaintainOrderResultDto {
  /** 通用字段：编码 */
  code = '';

  /** 附件id【】 */
  docInfoId = undefined;

  /** 养护项【储存选择完成时的内容，防止id对应的巡检项更改】 */
  maintainTask = '';

  /** 养护项完成结果【直接储存选项结果】 */
  maintainTaskChoice = '';

  /** 养护项检查标准【直接储存结果字符串】 */
  maintainTaskStandard = '';

  /** 通用字段：名称 */
  name = '';

  /** 养护工单设施设备id【】 */
  opMaintainOrderDeviceId = undefined;

  /** 养护项id【】 */
  opMaintainTaskId = undefined;

  /** 养护项完成结果id【】 */
  opMaintainTaskStandardChoiceId = undefined;

  /** 工单【】 */
  opOrderId = undefined;

  /** 养护标准【】 */
  opStandards = [];

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护项完成状态【】 */
  status = '';

  /** 类型【】 */
  type = '';
}

class GroupUserReturnDto {
  /** 岗位 */
  duty = '';

  /** 用户班组关联表id */
  id = undefined;

  /** 是否为班组长 */
  isGroupLeader = false;

  /** 手机号 */
  mobile = '';

  /** 用户名 */
  name = '';

  /** 组织名称 */
  orgName = '';

  /** 头像 */
  photo = '';

  /** 用户id */
  userId = undefined;
}

class HumanvehicleBindingListDto {
  /** 设备名称 */
  equipmentName = '';

  /** 设备分类 */
  equipmentTypeName = '';

  /** id */
  id = undefined;

  /** 车牌 */
  licensePlate = '';

  /** 绑定用户 */
  userList = [];
}

class HumanvehicleBindingSaveVo {
  /** 设备id集合 */
  equipmentId = undefined;

  /** 人员id集合 */
  userIds = [];
}

class Id {
  /** 主键ID */
  id = undefined;
}

class Ids {
  /** ID列表 */
  ids = [];
}

class JHGDTJdto {
  /** 计划id */
  planId = undefined;

  /** 项目id */
  projectId = undefined;

  /** 时间类型 */
  timeType = '';

  /** 工单类型 */
  type = '';
}

class JHZTGX {
  /** 计划id */
  id = undefined;

  /** 工单类型 */
  orderType = '';

  /** 计划状态 */
  status = '';
}

class KJFLXDKJSL {
  /** 空间属性名称 */
  attribute = '';

  /** 空间分类下空间数 */
  count = undefined;

  /** 空间分类名称 */
  structureType = '';
}

class LZTDBJDSJdto {
  /** 警报判断【未处置/已处置（已消警）】 */
  alert = false;

  /** 报警级别【一般报警为二级报警，严重报警为二级报警】 */
  alertLevel = '';

  /** 报警级别（数字）【报警级别（数字）】 */
  alertLevelNo = undefined;

  /** 警报状态【是否属实】 */
  alertStatus = false;

  /** 报警类型【】 */
  alertType = '';

  /** 设备通道ID【设备通道ID】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处理时间【处理时间】 */
  dealDate = '';

  /** 处理状态【警报人工处理状态】 */
  dealStatus = '';

  /** 处理人姓名【处理人姓名】 */
  dealUser = '';

  /** 处理人ID【处理人ID】 */
  dealUserId = undefined;

  /** 设备 */
  device = new Device();

  /** 设备编码 */
  deviceCode = '';

  /** 设备ID【】 */
  deviceId = undefined;

  /** 设备关联关系 */
  deviceLinksDtoList = [];

  /** 设备名称 */
  deviceName = '';

  /** 设备类型名称 */
  deviceTypeName = '';

  /** 应急工单id */
  emergencyOrderId = undefined;

  /** 结束时间【结束时间】 */
  endDate = '';

  /** 通用字段：名称 */
  name = '';

  /** 设备类型id */
  opEmergencyPlanList = [];

  /** 工单 */
  opOrder = new OpOrder();

  /** 工单编码 */
  orderCode = '';

  /** 项目ID【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 开始时间【设备通道ID】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施ID【】 */
  structureId = undefined;

  /** 空间名称 */
  structureName = '';
}

class Link {
  /** href */
  href = '';

  /** templated */
  templated = false;
}

class ListOpInspectOrderDto {
  /** 工区id【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 到场截止时间【】 */
  arrivalEndTime = '';

  /** 到场时效【】 */
  arrivalPrescripte = '';

  /** 到场打卡时间【】 */
  arrivalTime = '';

  /** 到场人员id【】 */
  arrivalUserId = undefined;

  /** 到场人员名称【】 */
  arrivalUserName = '';

  /** 审核人id【】 */
  auditUserId = undefined;

  /** 审核人名称【】 */
  auditUserName = '';

  /** 通用字段：编码 */
  code = '';

  /** 描述【描述】 */
  description = '';

  /** 附件【】 */
  docId = undefined;

  /** 巡视计划结束时间【】 */
  endTime = '';

  /** 执行结束时间【】 */
  executeEndTime = '';

  /** 执行开始时间【】 */
  executeStartTime = '';

  /** 处理时效【】 */
  handlePrescripte = '';

  /** 巡视周期【】 */
  inspectCycle = '';

  /** 巡检频次【】 */
  inspectCycleName = '';

  /** 巡检类型【】 */
  inspectType = '';

  /** 巡视方式 */
  inspectWay = '';

  /** 通用字段：名称 */
  name = '';

  /** 工单【】 */
  opOrder = new OpOrder();

  /** 工单id【】 */
  opOrderId = undefined;

  /** 工单来源【】 */
  orderSource = '';

  /** 打卡点数量【】 */
  pointCount = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 工单来源id【】 */
  sourceId = undefined;

  /** 巡视计划开始时间【】 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态【】 */
  status = '';

  /** 巡检人【】 */
  sysUser = new SysUser();

  /** 巡检班组【】 */
  workingTeam = new OpWorkingTeam();
}

class ListOpInspectPlanDto {
  /** 工区id【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 审核人id【】 */
  auditUserId = undefined;

  /** 审核人员【】 */
  auditUserName = '';

  /** 通用字段：编码 */
  code = '';

  /** 创建人员 */
  createUserId = undefined;

  /** cron表达式【】 */
  cron = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 结束日期【】 */
  endDate = '';

  /** 结束日期时间戳 */
  endDateTimeStamp = undefined;

  /** 巡视周期【】 */
  inspectCycle = '';

  /** 巡检执行时间名称【】 */
  inspectCycleName = '';

  /** 巡视频次【】 */
  inspectTimes = undefined;

  /** 巡视频次字典【】 */
  inspectTimesDic = '';

  /** 巡检周期名称【】 */
  inspectTimesName = '';

  /** 巡检类型【】 */
  inspectType = '';

  /** 巡视方式【】 */
  inspectWay = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或编码/只用作模糊查询 */
  nameOrCode = '';

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 执行人id【】 */
  operatorId = undefined;

  /** 巡检人 */
  operatorName = '';

  /** 计划使用时间【】 */
  planUseTime = undefined;

  /** 计划消耗时间单位【】 */
  planUseTimeUnit = '';

  /** 打开点数量【】 */
  pointCount = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 审核意见【】 */
  remark = '';

  /** 开始日期【】 */
  startDate = '';

  /** 开始日期时间戳 */
  startDateTimeStamp = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 计划状态【】 */
  status = '';

  /** 养护班组 */
  workingTeam = new OpWorkingTeam();
}

class ListOpMaintainOrderDto {
  /** 通用字段：编码 */
  code = '';

  /** 养护频次【】 */
  inspectCycleName = '';

  /** 养护等级【】 */
  maintainLevel = '';

  /** 养护类型【】 */
  maintainType = '';

  /** 通用字段：名称 */
  name = '';

  /** 工单【】 */
  opOrder = new OpOrder();

  /** 工单id【】 */
  opOrderId = undefined;

  /** 工单来源【】 */
  orderSource = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 工单来源的计划id【】 */
  sourcePlanId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护人【】 */
  sysUser = new SysUser();

  /** 养护班组【】 */
  workingTeam = new OpWorkingTeam();
}

class ListOpMaintainPlanDto {
  /** 通用字段：编码 */
  code = '';

  /** cron表达式【】 */
  cron = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 计划结束时间【】 */
  endDate = '';

  /** 养护行时间名称【】 */
  maintainCycleName = '';

  /** 养护计划等级【】 */
  maintainLevel = '';

  /** 养护计划频次字典【】 */
  maintainTimesDic = '';

  /** 养护周期名称【】 */
  maintainTimesName = '';

  /** 养护类型【】 */
  maintainType = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或编码/只用作模糊查询 */
  nameOrCode = '';

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 养护人id【】 */
  operatorId = undefined;

  /** 养护人【】 */
  operatorName = '';

  /** 计划使用时间【】 */
  planUseTime = undefined;

  /** 计划使用时间单位【】 */
  planUseTimeUnit = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始时间【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护计划状态【】 */
  status = '';

  /** 设备类型【】 */
  sysCategoryId = undefined;

  /** 养护班组 */
  workingTeam = new OpWorkingTeam();
}

class ListOpMaintainTaskDto {
  /** 通用字段：编码 */
  code = '';

  /** 设备类型列表【】 */
  deviceTypeList = [];

  /** 是否必填【】 */
  forced = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 判断标准code【】 */
  standardCode = '';

  /** 判断标准描述【】 */
  standardDetail = '';

  /** 养护项判断标准列表 */
  standardList = [];

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护项类型【】 */
  taskType = '';

  /** 计量单位【】 */
  unit = '';

  /** 使用次数【】 */
  usedCount = undefined;
}

class LocalTime {
  /** hour */
  hour = '';

  /** minute */
  minute = '';

  /** nano */
  nano = undefined;

  /** second */
  second = '';
}

class Location {
  /** address */
  address = '';

  /** cityId */
  cityId = undefined;

  /** countyId */
  countyId = undefined;

  /** detailAddress */
  detailAddress = '';

  /** latitude */
  latitude = undefined;

  /** longitude */
  longitude = undefined;

  /** provinceId */
  provinceId = undefined;

  /** streetId */
  streetId = undefined;
}

class LoginCodeDto {
  /** loginCode */
  loginCode = '';
}

class Manufacturer {
  /** 全地址 */
  address = '';

  /** 城市ID */
  cityId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 联系人 */
  contact = '';

  /** 区县ID */
  countyId = undefined;

  /** 详细地址 */
  detailAddress = '';

  /** 纬度 */
  latitude = undefined;

  /** location */
  location = new Location();

  /** 经度 */
  longitude = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 联系电话 */
  phone = '';

  /** 省份ID */
  provinceId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 街道乡镇ID */
  streetId = undefined;
}

class MasterEntity {
  /** 通用字段：编码 */
  code = new Serializable();

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class MeasureAndAlertPointConfigDto {
  /** 多级报警配置列表 */
  alertConfigList = [];

  /** 测点 */
  measurePoint = new MeasurePoint();
}

class MeasureAndChannelDto {
  /** 通道名称 */
  channelName = '';

  /** 通道编码 */
  code = '';

  /** 测点id */
  measurePointId = undefined;

  /** 测点名称 */
  name = '';

  /** 测点值 */
  value = '';
}

class MeasureAndConfigDto {
  /** 多级报警配置列表 */
  alertConfigList = [];

  /** 测点配置列表 */
  configList = [];

  /** 控制配置列表 */
  controlConfigList = [];

  /** 测点 */
  measurePoint = new MeasurePoint();
}

class MeasurePoint {
  /** 报警标志【为测点增加报警标志】 */
  alert = false;

  /** 通用字段：编码 */
  code = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 记录ID */
  id = undefined;

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 最大限制【最大限制】 */
  maxLimit = undefined;

  /** 最大值【最大值】 */
  maxValue = undefined;

  /** 关联监测参数ID【用于控制参数作用的监测参数】 */
  measurePointId = undefined;

  /** 最小限制【最小限制】 */
  minLimit = undefined;

  /** 最小值【最小值】 */
  minValue = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 周期【周期】 */
  period = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 标准【标准】 */
  standard = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型【类型】 */
  type = '';

  /** 单位【单位】 */
  unit = '';

  /** 是否故障报警【】 */
  useFault = false;
}

class MeasurePointConfig {
  /** 通用字段：编码 */
  code = '';

  /** 图标编码【】 */
  iconCode = '';

  /** 图标颜色【】 */
  iconColor = '';

  /** 测点id【】 */
  measurePointId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位状态【】 */
  resetState = false;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 信号值【】 */
  value = '';

  /** 报警颜色【】 */
  warnColor = '';
}

class MeasurePointQueryDto {
  /** deviceTypeCode */
  deviceTypeCode = '';

  /** 主键ID */
  id = undefined;

  /** name */
  name = '';

  /** type */
  type = '';
}

class MechatronicsTopicVo {
  /** 设施 id */
  facilityID = undefined;

  /** 项目id */
  projectId = undefined;
}

class ModelAndView {
  /** empty */
  empty = false;

  /** model */
  model = undefined;

  /** modelMap */
  modelMap = undefined;

  /** reference */
  reference = false;

  /** status */
  status = 'ACCEPTED';

  /** view */
  view = new View();

  /** viewName */
  viewName = '';
}

class MonitorDataDto {
  /** 数据时间戳 */
  time = '';

  /** 数据值 */
  value = undefined;
}

class NormalDeviceReqDto {
  /** 目标设备类型id */
  deviceTypeId = undefined;

  /** 设备名称或code */
  nameOrCode = '';

  /** 项目id */
  projectId = undefined;

  /** 目标设备ids */
  structureIds = [];
}

class NormalDeviceResDto {
  /** 通用字段：编码 */
  code = '';

  /** 目标设备code */
  deviceCode = '';

  /** 目标设备Id */
  deviceId = undefined;

  /** 目标设备名称 */
  deviceName = '';

  /** 目标设备类型code */
  deviceTypeCode = '';

  /** 目标设备类型Id */
  deviceTypeId = '';

  /** 目标设备类型名称 */
  deviceTypeName = '';

  /** 是否启用【】 */
  enable = false;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 常规管控方式:定时管控:timed_control 监测数值管控:monitor_num_control【】 */
  regularControlType = '';

  /** 源设备id【】 */
  sourceDeviceId = undefined;

  /** 源设备测控设备类型id【】 */
  sourceDeviceTypeId = undefined;

  /** 源设备空间id【】 */
  sourceStructureId = undefined;

  /** 目标设备起始里程 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 目标设备空间Id */
  structureId = '';

  /** 目标设备空间名称 */
  structureName = '';

  /** 目标设备id【】 */
  targetDeviceId = undefined;

  /** 目标设备测控设备类型id【】 */
  targetDeviceTypeId = undefined;

  /** 目标设备空间id【】 */
  targetStructureId = undefined;
}

class OpAlert {
  /** 报警状态【】 */
  alert = false;

  /** 报警分类【】 */
  alertCategory = '';

  /** 报警颜色【】 */
  alertColor = '';

  /** 报警级别名称【】 */
  alertLevel = '';

  /** 报警级别（数字）【】 */
  alertLevelNo = undefined;

  /** 是否属实【】 */
  alertStatus = false;

  /** 报警类型【不同报警来源下的报警类型】 */
  alertType = '';

  /** 报警指数【】 */
  alertValue = undefined;

  /** 设备通道ID【】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处置时间【】 */
  dealDate = '';

  /** 处置状态【】 */
  dealStatus = '';

  /** 处置方式【】 */
  dealType = '';

  /** 设备ID【】 */
  deviceId = undefined;

  /** 文档id【图片/视频】 */
  docId = undefined;

  /** 结束时间【】 */
  endDate = '';

  /** 结束纬度【】 */
  endLatitude = undefined;

  /** 结束经度【】 */
  endLongitude = undefined;

  /** 结束里称号【】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 事件id【】 */
  opEmergencyId = undefined;

  /** 项目ID【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 来源id【】 */
  sourceId = '';

  /** 报警来源类型【】 */
  sourceType = '';

  /** 开始时间【】 */
  startDate = '';

  /** 开始纬度【】 */
  startLatitude = undefined;

  /** 开始经度【】 */
  startLongitude = undefined;

  /** 开始里称号【】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 开始方向路段Id【】 */
  startStructureId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 遥信报警释义【】 */
  strAlertValue = '';

  /** 空间ID【】 */
  structureId = undefined;

  /** 多空间Id【所占车道】 */
  structureIds = '';

  /** 空间名称【】 */
  structureName = '';

  /** 车辆id【】 */
  trafficVehicleId = undefined;
}

class OpAlertBindEventDto {
  /** 报警id */
  opAlertId = undefined;

  /** 事件id */
  opEmergencyId = false;
}

class OpAlertCountMileageDto {
  /** 里程 */
  code = '';

  /** 数量 */
  count = undefined;

  /** 里程id */
  id = undefined;

  /** 里程 */
  mileage = '';

  /** 里程值 */
  mileageValue = undefined;

  /** 类型 */
  type = '';
}

class OpAlertCountMonthDto {
  /** 数量 */
  count = undefined;

  /** 月份 */
  month = undefined;

  /** 年份 */
  year = undefined;
}

class OpAlertCountSourceTypeDto {
  /** 来源类型编码 */
  code = '';

  /** 数量 */
  count = undefined;

  /** 来源类型名称 */
  name = '';
}

class OpAlertCountYearDto {
  /** 处置用时 */
  avgTime = undefined;

  /** 数量 */
  count = undefined;

  /** 未完成数量 */
  notOverAlertNumber = undefined;

  /** 来源类型统计 */
  sourceTypeList = [];
}

class OpAlertCurrentWeatherResDto {
  /** 自建气象站设备列表 */
  awsDeviceList = [];

  /** 路段编码 */
  code = '';

  /** 结束里称号【】 */
  endMileage = '';

  /** 结束里程值【】 */
  endMileageValue = undefined;

  /** 路段Id */
  id = '';

  /** 路段名称 */
  name = '';

  /** 报警信息 */
  opAlertList = [];

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程值【】 */
  startMileageValue = undefined;

  /** 气象环境信息 */
  weatherData = undefined;

  /** 气象预警设备列表 */
  weatherDeviceList = [];
}

class OpAlertDealDto {
  /** 是否消警 */
  alert = false;

  /** 是否属实 */
  alertStatus = false;

  /** 业务id【】 */
  businessId = undefined;

  /** 业务类型【】 */
  businessType = '';

  /** 处置内容【】 */
  content = '';

  /** 处置人id【】 */
  createUserId = undefined;

  /** 处置人【】 */
  createUserName = '';

  /** 处置类型 */
  dealStatus = '';

  /** 处置方式 */
  dealType = '';

  /** id */
  id = undefined;
}

class OpAlertDealStatusDto {
  /** 已处置 */
  processedCount = undefined;

  /** 未处置 */
  unprocessedCount = undefined;
}

class OpAlertDeviceHistoryFaultReqDto {
  /** 设备Id */
  deviceId = undefined;

  /** 项目Id */
  projectId = undefined;
}

class OpAlertDeviceReqDto {
  /** 设备状态 */
  alertType = '';

  /** 设备名称 */
  deviceName = '';

  /** 设备类型编码 */
  deviceTypeCodes = [];

  /** 结束里程号Id */
  endMileageId = undefined;

  /** 排除设备类型编码 */
  exclDeviceTypeCodes = [];

  /** 项目ID */
  projectId = undefined;

  /** 开始里程号Id【开始里程】 */
  startMileageId = undefined;

  /** 空间ids */
  structureIds = [];
}

class OpAlertDeviceResDto {
  /** 报警类型 */
  alertType = '';

  /** 基地ID【基地ID】 */
  baseId = undefined;

  /** 基地名称【基地名称】 */
  baseName = '';

  /** 品牌【】 */
  brand = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 完成日期【】 */
  completeDate = '';

  /** 组成编码【组成编码】 */
  componentCode = '';

  /** 是否是施工期数据【是否是施工期数据】 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 设备分类id【关联sys_category根节点code:device_category】 */
  deviceCategoryId = undefined;

  /** 设备分类名称【】 */
  deviceCategoryName = '';

  /** 设备分类类型【设备、设施】 */
  deviceCategoryType = '';

  /** 设备类型父节点名称【设备类型父节点名称】 */
  deviceParentType = '';

  /** 设备类型父节点编码【设备类型父节点编码】 */
  deviceParentTypeCode = '';

  /** 设备类型父节点ID【设备类型父节点ID】 */
  deviceParentTypeId = undefined;

  /** 设备状态【设备状态】 */
  deviceState = '';

  /** 机电系统id【】 */
  deviceSystemId = undefined;

  /** 设备类型名称【设备类型名称】 */
  deviceType = '';

  /** 设备类型code【设备类型code】 */
  deviceTypeCode = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 方位（仅指南线或北线）【】 */
  direction = '';

  /** 文件ID【文件ID】 */
  docId = undefined;

  /** 终点纬度【纬度】 */
  endLatitude = undefined;

  /** 终点经度【经度】 */
  endLongitude = undefined;

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【】 */
  ex4 = '';

  /** 附加字段5【】 */
  ex5 = '';

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 质保期【】 */
  expirationDate = '';

  /** 在保状态【】 */
  expirationStatus = '';

  /** 网关编码【网关编码】 */
  gatewayCode = '';

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 安装公司【安装公司】 */
  installCompany = '';

  /** 安装日期【安装日期】 */
  installDate = '';

  /** 安装位置【安装位置】 */
  installPosition = '';

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
  lifeHours = undefined;

  /** 使用年限【】 */
  lifespan = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 运维商名称【运维商名称】 */
  maintenance = '';

  /** 运维商ID【运维商ID】 */
  maintenanceId = undefined;

  /** 厂商名称【厂商名称】 */
  manufacturer = '';

  /** 厂商ID【厂商ID】 */
  manufacturerId = undefined;

  /** 里程【里程】 */
  mileage = '';

  /** 里程值（纯数字）【】 */
  mileageValue = undefined;

  /** 模型文件编码【模型文件编码】 */
  modelFileCode = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型尺寸【模型尺寸】 */
  modelSize = '';

  /** 监控【监控】 */
  monitor = false;

  /** 通用字段：名称 */
  name = '';

  /** 号码【号码】 */
  num = undefined;

  /** 报警id【】 */
  opAlertId = undefined;

  /** 故障Ids */
  opDiseaseOrderIds = '';

  /** 所属单位id【】 */
  orgIds = '';

  /** 产品型号名称【产品型号名称】 */
  product = '';

  /** 产品型号ID【产品型号ID】 */
  productId = undefined;

  /** 项目名称【项目名称】 */
  project = '';

  /** 相关项目ID【相关项目ID】 */
  projectId = undefined;

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 协议序列号【协议序列号】 */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 运行状态【】 */
  runningStatus = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 设备来源【】 */
  source = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 项目结构ID【项目结构ID】 */
  structureId = undefined;

  /** 结构名称【结构名称】 */
  structureName = '';

  /** 单位【单位】 */
  unit = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 使用日期【使用日期】 */
  useDate = '';

  /** 设备使用率【设备使用率（0~1）】 */
  useRate = undefined;

  /** 使用状态【使用状态】 */
  useState = '';

  /** 使用类型【使用类型】 */
  useType = '';

  /** 视口【设备默认视口配置】 */
  viewpoint = '';

  /** 工点ID【工点ID】 */
  workPointId = undefined;
}

class OpAlertDeviceTypeDto {
  /** 设备类型code */
  deviceCode = '';

  /** 设备类型Id */
  deviceTypeId = undefined;

  /** 设备类型名称 */
  deviceTypeName = '';

  /** 设备故障数量 */
  faultCount = undefined;

  /** 设备正常数量 */
  normalCount = undefined;

  /** 设备离线数量 */
  offlineCount = undefined;
}

class OpAlertDeviceTypeResDto {
  /** 设备类型下状态统计List */
  deviceTypeStatusList = [];

  /** 所有设备故障数量 */
  faultCount = undefined;

  /** 所有设备正常数量 */
  normalCount = undefined;

  /** 所有设备离线数量 */
  offlineCount = undefined;
}

class OpAlertDeviceTypeStatusReqDto {
  /** 项目ID */
  projectId = undefined;

  /** 空间ids */
  structureIds = [];
}

class OpAlertDto {
  /** 报警状态【】 */
  alert = false;

  /** 报警分类【】 */
  alertCategory = '';

  /** 报警颜色【】 */
  alertColor = '';

  /** 报警次数 */
  alertCount = undefined;

  /** 报警级别名称【】 */
  alertLevel = '';

  /** 报警级别（数字）【】 */
  alertLevelNo = undefined;

  /** 报警信息 */
  alertMsg = '';

  /** 是否属实【】 */
  alertStatus = false;

  /** 报警类型【不同报警来源下的报警类型】 */
  alertType = '';

  /** 报警指数【】 */
  alertValue = undefined;

  /** 关联摄像头列表 */
  cameraList = [];

  /** 指标编码 */
  channelCode = '';

  /** 设备通道ID【】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 编码正则表达式 */
  codeRegexp = '';

  /** 处置时间【】 */
  dealDate = '';

  /** 处置状态【】 */
  dealStatus = '';

  /** 处置方式【】 */
  dealType = '';

  /** 设备编码 */
  deviceCode = '';

  /** 设备方向 */
  deviceDirection = '';

  /** 设备Id */
  deviceId = undefined;

  /** 设备里称号 */
  deviceMileage = '';

  /** 设备名称 */
  deviceName = '';

  /** 设备类型 */
  deviceTypeId = undefined;

  /** 设备类型名称 */
  deviceTypeName = '';

  /** 文档id【图片/视频】 */
  docId = undefined;

  /** 结束时间【】 */
  endDate = '';

  /** 结束纬度【】 */
  endLatitude = undefined;

  /** 结束经度【】 */
  endLongitude = undefined;

  /** 结束里称号【】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 排除来源类型 */
  exclSourceTypes = [];

  /** 图片地址 */
  imageUrl = '';

  /** 指标名称 */
  indexName = '';

  /** 通用字段：名称 */
  name = '';

  /** 同一类报警Ids */
  opAlertIds = [];

  /** 事件id【】 */
  opEmergencyId = undefined;

  /** 项目ID【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 路段类型 */
  sectionType = '';

  /** 来源id【】 */
  sourceId = '';

  /** 报警来源类型【】 */
  sourceType = '';

  /** 来源类型编码 */
  sourceTypeCode = '';

  /** 开始时间【】 */
  startDate = '';

  /** 开始纬度【】 */
  startLatitude = undefined;

  /** 开始经度【】 */
  startLongitude = undefined;

  /** 开始里称号【】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 开始方向路段Id【】 */
  startStructureId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 遥信报警释义【】 */
  strAlertValue = '';

  /** 空间编码 */
  structureCode = '';

  /** 空间结束里称号 */
  structureEndMileage = '';

  /** 空间ID【】 */
  structureId = undefined;

  /** 多空间Id列表查询 */
  structureIdList = [];

  /** 多空间Id【所占车道】 */
  structureIds = '';

  /** 空间名称 */
  structureName = '';

  /** 多个空间（所占车道）名称 */
  structureNames = '';

  /** 空间开始里称号 */
  structureStartMileage = '';

  /** 车辆id【】 */
  trafficVehicleId = undefined;

  /** 车辆标签 */
  vehicleLabel = '';

  /** 查询车辆标签列表 */
  vehicleLabelList = [];

  /** 关联车辆列表 */
  vehicleList = [];

  /** 车牌号 */
  vehiclePlate = '';

  /** 车辆类型 */
  vehicleType = '';

  /** 查询车辆类型列表 */
  vehicleTypeList = [];

  /** 视频地址 */
  videoUrl = '';
}

class OpAlertFutureWeatherByLevelResDto {
  /** 报警颜色【】 */
  alertColor = '';

  /** 报警级别名称【】 */
  alertLevel = '';

  /** 报警级别（数字）【】 */
  alertLevelNo = undefined;

  /** 统计数量 */
  countNum = undefined;
}

class OpAlertFutureWeatherReqDto {
  /** 预警等级 */
  alertLevelNoList = [];

  /** 预警类型 */
  alertTypeList = [];

  /** 项目ID */
  projectId = undefined;
}

class OpAlertFutureWeatherResDto {
  /** 报警标志【为测点增加报警标志】 */
  alert = false;

  /** 报警颜色【】 */
  alertColor = '';

  /** 预警Id */
  alertId = undefined;

  /** 报警级别【一般报警为二级报警，严重报警为二级报警】 */
  alertLevel = '';

  /** 报警级别（数字）【报警级别（数字）】 */
  alertLevelNo = undefined;

  /** 报警类型【不同报警来源下的报警类型】 */
  alertType = '';

  /** 路段编码 */
  code = '';

  /** 结束时间 */
  endDate = '';

  /** 结束里称号【】 */
  endMileage = '';

  /** 结束里程值【】 */
  endMileageValue = undefined;

  /** 路段Id */
  id = undefined;

  /** 路段名称 */
  name = '';

  /** 开始时间 */
  startDate = '';

  /** 开始纬度【】 */
  startLatitude = undefined;

  /** 开始经度【】 */
  startLongitude = undefined;

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程值【】 */
  startMileageValue = undefined;
}

class OpAlertInfoDto {
  /** 报警状态【】 */
  alert = false;

  /** 报警分类【】 */
  alertCategory = '';

  /** 报警颜色【】 */
  alertColor = '';

  /** 报警级别名称【】 */
  alertLevel = '';

  /** 报警级别（数字）【】 */
  alertLevelNo = undefined;

  /** 是否属实【】 */
  alertStatus = false;

  /** 报警类型【不同报警来源下的报警类型】 */
  alertType = '';

  /** 类型或等级名称 */
  alertTypeOrLevel = '';

  /** 报警指数【】 */
  alertValue = undefined;

  /** 摄像头ID */
  cameraId = undefined;

  /** 设备通道ID【】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处置时间【】 */
  dealDate = '';

  /** 处置状态【】 */
  dealStatus = '';

  /** 处置方式【】 */
  dealType = '';

  /** 设备ID */
  deviceId = undefined;

  /** 设备名称 */
  deviceName = '';

  /** 文档id【图片/视频】 */
  docId = undefined;

  /** 结束时间【】 */
  endDate = '';

  /** 结束纬度【】 */
  endLatitude = undefined;

  /** 结束经度【】 */
  endLongitude = undefined;

  /** 结束里称号【】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 车道名称 */
  laneName = '';

  /** 通用字段：名称 */
  name = '';

  /** 故障/病害工单信息 */
  opDiseaseOrderList = [];

  /** 事件id【】 */
  opEmergencyId = undefined;

  /** 事件信息 */
  opEmergencyList = [];

  /** 项目ID【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 路段方向名称 */
  roadDirection = '';

  /** 路段方向id */
  roadDirectionId = undefined;

  /** 路段id */
  roadId = undefined;

  /** 路段名称 */
  roadName = '';

  /** 来源id【】 */
  sourceId = '';

  /** 报警来源类型【】 */
  sourceType = '';

  /** 报警来源类型名称 */
  sourceTypeName = '';

  /** 开始时间【】 */
  startDate = '';

  /** 开始纬度【】 */
  startLatitude = undefined;

  /** 开始经度【】 */
  startLongitude = undefined;

  /** 开始里称号【】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 开始方向路段Id【】 */
  startStructureId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 遥信报警释义【】 */
  strAlertValue = '';

  /** 空间ID【】 */
  structureId = undefined;

  /** 多空间Id【所占车道】 */
  structureIds = '';

  /** 空间分解名称【位置】 */
  structureName = '';

  /** 车辆id【】 */
  trafficVehicleId = undefined;
}

class OpAlertLargeScreenListDto {
  /** 报警颜色 */
  alertColor = '';

  /** 类型或等级名称 */
  alertTypeOrLevel = '';

  /** 构建小类编码 */
  categoryCode = '';

  /** 构建小类ID */
  categoryId = '';

  /** 构建小类名称 */
  categoryName = '';

  /** 构建大类编码 */
  categoryParentCode = '';

  /** 构建大类ID */
  categoryParentId = '';

  /** 构建大类名称 */
  categoryParentName = '';

  /** 报警处置状态 */
  dealStatus = '';

  /** 处置类型 */
  dealType = '';

  /** 设备名 */
  deviceName = '';

  /** 结束里程号 */
  endMileage = '';

  /** 附加字段7 */
  ex7 = '';

  /** 附加字段8 */
  ex8 = '';

  /** 报警ID */
  id = undefined;

  /** 里程号 */
  mileage = '';

  /** 工单编码 */
  orderCode = '';

  /** 工单来源编码 */
  orderSourceType = '';

  /** 道路ID */
  roadId = undefined;

  /** 报警来源ID */
  sourceId = '';

  /** 报警来源类型 */
  sourceType = '';

  /** 报警来源类型名称 */
  sourceTypeName = '';

  /** 报警时间 */
  startDate = '';

  /** 开始里程号 */
  startMileage = '';

  /** 空间分解id */
  structureId = undefined;

  /** 空间分解名称【位置】 */
  structureName = '';
}

class OpAlertLargeScreenVo {
  /** 报警状态【】 */
  alert = false;

  /** 报警分类【】 */
  alertCategory = '';

  /** 报警颜色【】 */
  alertColor = '';

  /** 预警id */
  alertIds = [];

  /** 报警级别名称【】 */
  alertLevel = '';

  /** 报警级别（数字）【】 */
  alertLevelNo = undefined;

  /** 是否属实【】 */
  alertStatus = false;

  /** 报警类型【不同报警来源下的报警类型】 */
  alertType = '';

  /** 报警指数【】 */
  alertValue = undefined;

  /** 空间分解属性 */
  attribute = '';

  /** 设备通道ID【】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 构建小类 */
  constructionId = '';

  /** 构建大类 */
  constructionParentId = '';

  /** 对比时间【】 */
  contrastTime = '';

  /** 处置时间【】 */
  dealDate = '';

  /** 报警处置状态 */
  dealStatus = '';

  /** 处置方式【】 */
  dealType = '';

  /** 设备ID【】 */
  deviceId = undefined;

  /** 文档id【图片/视频】 */
  docId = undefined;

  /** 结束时间【】 */
  endDate = '';

  /** 结束纬度【】 */
  endLatitude = undefined;

  /** 结束经度【】 */
  endLongitude = undefined;

  /** 结束里称号【】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 结束时间【】 */
  endTime = '';

  /** 记录ID */
  id = undefined;

  /** 是否火灾监测报警 */
  isFireSourceType = false;

  /** 通用字段：名称 */
  name = '';

  /** 事件id【】 */
  opEmergencyId = undefined;

  /** 项目id */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 道路类型 */
  roadType = '';

  /** 来源id【】 */
  sourceId = '';

  /** 报警来源类型 */
  sourceType = '';

  /** 开始时间【】 */
  startDate = '';

  /** 开始纬度【】 */
  startLatitude = undefined;

  /** 开始经度【】 */
  startLongitude = undefined;

  /** 开始里称号【】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 开始方向路段Id【】 */
  startStructureId = undefined;

  /** 开始时间【】 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 遥信报警释义【】 */
  strAlertValue = '';

  /** 空间ID【】 */
  structureId = undefined;

  /** 多空间Id【所占车道】 */
  structureIds = '';

  /** 空间名称【】 */
  structureName = '';

  /** 车辆id【】 */
  trafficVehicleId = undefined;

  /** 隧道id列表 */
  tunnelStructureIds = [];
}

class OpAlertLevelDto {
  /** 五级报警 */
  alertLevelFive = undefined;

  /** 四级报警 */
  alertLevelFour = undefined;

  /** 一级报警 */
  alertLevelOne = undefined;

  /** 七级报警 */
  alertLevelSeven = undefined;

  /** 六级报警 */
  alertLevelSix = undefined;

  /** 三级报警 */
  alertLevelThree = undefined;

  /** 二级报警 */
  alertLevelTwo = undefined;
}

class OpAlertMonthContrastDto {
  /** 当前选中对比时间 */
  contrastTime = '';

  /** 数量 */
  count = undefined;

  /** 环比上月【正数为上升，负数为下降】 */
  ratioMonth = undefined;

  /** 同比去年【正数为上升，负数为下降】 */
  ratioYear = undefined;
}

class OpAlertRiskyCongestedReqDto {
  /** 项目ID */
  projectId = undefined;

  /** 来源类型 */
  sourceType = '';
}

class OpAlertSectionReqDto {
  /** 时间 */
  date = '';

  /** 报警处置状态 */
  dealStatus = '';

  /** 项目ID */
  projectId = undefined;

  /** 项目ID */
  structureIds = [];
}

class OpAlertSectionResDto {
  /** 统计数量 */
  countNum = undefined;

  /** 时间 */
  date = '';

  /** 小时 */
  hour = undefined;
}

class OpAlertStructureReqDto {
  /** 报警分类【】 */
  alertCategory = '';

  /** 处置类型 */
  dealStatus = '';

  /** 事件状态 */
  emergencyStatus = '';

  /** 项目ID */
  projectId = undefined;

  /** 报警来源类型【】 */
  sourceType = '';

  /** 空间ID */
  structureIds = [];

  /** 特殊空间ids */
  trafficSegmentIds = [];
}

class OpAlertStructureResDto {
  /** 报警总数 */
  alertNumber = undefined;

  /** 天气报警总数 */
  alertWeatherNumber = undefined;

  /** 事件总数 */
  emergencyNumber = undefined;

  /** 特殊路段Id */
  trafficSegmentId = undefined;
}

class OpAlertTrafficSegmentResDto {
  /** 异常路段数量 */
  abnormalSegmentNumber = undefined;

  /** 报警总数 */
  alertNumber = undefined;

  /** 路段相关统计信息 */
  alertSegmentList = [];

  /** 天气报警总数 */
  alertWeatherNumber = undefined;

  /** 事件总数 */
  emergencyNumber = undefined;

  /** 正常路段数量 */
  normalSegmentNumber = undefined;
}

class OpAlertWeatherDeviceResDto {
  /** 设备下channel的code */
  codeList = [];

  /** 设备Id */
  deviceId = undefined;

  /** 设备名 */
  deviceName = '';

  /** psn */
  psn = undefined;

  /** strPsn */
  strPsn = '';
}

class OpAlertWeatherDto {
  /** 报警标志【为测点增加报警标志】 */
  alert = false;

  /** 报警颜色【】 */
  alertColor = '';

  /** 预警Id */
  alertId = '';

  /** 报警级别【一般报警为二级报警，严重报警为二级报警】 */
  alertLevel = '';

  /** 报警级别（数字）【报警级别（数字）】 */
  alertLevelNo = undefined;

  /** 报警类型【不同报警来源下的报警类型】 */
  alertType = '';
}

class OpAlertWeatherReqDto {
  /** 项目ID */
  projectId = undefined;
}

class OpBreakdownCarStatistics {
  /** 登记时间【】 */
  checkInTime = '';

  /** 通用字段：编码 */
  code = '';

  /** 日期【】 */
  date = '';

  /** 摄像头桩号及故障描述【】 */
  descriptionFault = '';

  /** 线路方向【】 */
  lineDirection = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 拖车次数【】 */
  numberTrailers = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 登记人【】 */
  registrants = '';

  /** 登记人id【】 */
  registrantsId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施id【】 */
  structureId = undefined;

  /** 时间【】 */
  time = '';

  /** 拖车性质【】 */
  trailerNature = '';
}

class OpBreakdownCarStatisticsDto {
  /** 登记时间【】 */
  checkInTime = '';

  /** 日期【】 */
  date = '';

  /** 摄像头桩号及故障描述【】 */
  descriptionFault = '';

  /** 主键ID【】 */
  id = undefined;

  /** 线路方向【】 */
  lineDirection = undefined;

  /** 线路方向【】 */
  lineDirectionName = '';

  /** 拖车次数【】 */
  numberTrailers = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 登记人【】 */
  registrants = '';

  /** 登记人id【】 */
  registrantsId = undefined;

  /** 设施id【】 */
  structureId = undefined;

  /** 设施名 */
  structureName = '';

  /** 时间【】 */
  time = '';

  /** 拖车性质【】 */
  trailerNature = '';
}

class OpBreakdownCarStatisticsListVo {
  /** 结束日期 */
  endDate = '';

  /** 线路方向 */
  lineDirection = '';

  /** 项目id */
  projectId = undefined;

  /** 开始日期 */
  startDate = '';

  /** 设施id */
  structureId = undefined;

  /** 拖车性质【】 */
  trailerNature = '';
}

class OpBtMileage {
  /** 通用字段：编码 */
  code = '';

  /** 方向（关联字典表：direction）【】 */
  direction = '';

  /** 距离【】 */
  distance = undefined;

  /** 显示标识【】 */
  isShow = false;

  /** 桩号【】 */
  mileage = '';

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpCallList {
  /** 数量 */
  amount = undefined;

  /** 到达状态（字典表）【】 */
  arrivalState = '';

  /** 调用类型【】 */
  callType = '';

  /** 通用字段：编码 */
  code = '';

  /** 关联id【】 */
  correlationId = undefined;

  /** 创建人id【】 */
  createUserId = undefined;

  /** 创建人【】 */
  createUserName = '';

  /** 事件id */
  eventId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 车牌 */
  plateNumber = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设备小类id */
  subComponentId = undefined;
}

class OpControlCommandPoint {
  /** 通用字段：编码 */
  code = '';

  /** 控制命令模版id【】 */
  controlCommandTemplateId = undefined;

  /** 控制点id【关联measure_point<type:control>】 */
  controlPointId = undefined;

  /** 测控点类型【】 */
  controlType = '';

  /** 监测点id【关联measure_point<type:status>】 */
  measurePointId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpControlCommandTemplate {
  /** 模板业务类型【】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 模板json【】 */
  content = '';

  /** 监测设备类型id【】 */
  deviceTypeId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 参数数量【】 */
  paramSize = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 数据来源【】 */
  source = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpControlCommandTemplateDto {
  /** 模板业务类型【】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 模板json【】 */
  content = '';

  /** 监测设备类型id【】 */
  deviceTypeId = undefined;

  /** 记录ID */
  id = undefined;

  /** 测点列表 */
  measurePointList = [];

  /** 通用字段：名称 */
  name = '';

  /** 参数数量【】 */
  paramSize = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 数据来源【】 */
  source = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpControlCopyToDeviceReqDto {
  /** 当前设备Id */
  currentDeviceId = undefined;

  /** 目标设备Id集合 */
  targetDeviceIdList = [];
}

class OpControlDeviceDto {
  /** 是否自动复位【事件/作业结束后】 */
  autoRestate = false;

  /** 业务id【】 */
  businessId = undefined;

  /** 通道控制记录Id【】 */
  channelControlLogId = undefined;

  /** 监测数据 */
  channelData = new SingleChannelDataDto();

  /** 通道id【】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 命令内容【】 */
  commandName = '';

  /** 控制命令id【】 */
  controlCommandTemplateId = undefined;

  /** 控制策略组合id【】 */
  controlGroupId = undefined;

  /** 控制测点名称【】 */
  controlName = '';

  /** 控制点id【】 */
  controlPointId = undefined;

  /** 控制策略id【】 */
  controlStrategyId = undefined;

  /** 控制任务id【发布后回填】 */
  controlTaskId = undefined;

  /** 控制时间【】 */
  controlTime = '';

  /** 控制测点类型【】 */
  controlType = '';

  /** 控制测点参数【】 */
  controlValue = '';

  /** 发布人id【】 */
  createUserId = undefined;

  /** 发布人名称【】 */
  createUserName = '';

  /** 发布模板id【】 */
  ctrlcmdTemplatePublishId = undefined;

  /** 是否发布【】 */
  deploy = false;

  /** 发布状态【成功/失败】 */
  deployStatus = false;

  /** 设备编码【】 */
  deviceCode = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设备名称【】 */
  deviceName = '';

  /** 设备类型编码【】 */
  deviceTypeCode = '';

  /** 设备分类id【】 */
  deviceTypeId = undefined;

  /** 设备类型名称【】 */
  deviceTypeName = '';

  /** 方向【】 */
  direction = '';

  /** ex7 */
  ex7 = '';

  /** ex8 */
  ex8 = '';

  /** 失败原因【】 */
  failureReason = '';

  /** 复位状态【】 */
  hasReset = false;

  /** 监测点id【】 */
  measurePointId = undefined;

  /** 里称号【】 */
  mileage = '';

  /** 里称号id【关联traffic_mileage】 */
  mileageId = undefined;

  /** 监测通道编码 */
  monitorChannelCode = '';

  /** 监测通道名称 */
  monitorChannelName = '';

  /** 监测通道类型 */
  monitorChannelType = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 设备PSN */
  psn = undefined;

  /** 已发布模板信息内容 */
  publishedContent = '';

  /** 已发布模板信息名称 */
  publishedName = '';

  /** 已发布模板id */
  publishedTemplateId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位时长【固定时间分钟、小时、天】 */
  restateTime = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 当前监测工作状态释义 */
  workStatusDescription = '';
}

class OpControlGroup {
  /** 通用字段：编码 */
  code = '';

  /** 策略数量【】 */
  count = undefined;

  /** 描述【】 */
  description = '';

  /** 是否启用【】 */
  enable = false;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpControlGroupDto {
  /** 通用字段：编码 */
  code = '';

  /** 策略数量【】 */
  count = undefined;

  /** 描述【】 */
  description = '';

  /** 是否启用【】 */
  enable = false;

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 单类策略列表 */
  strategyList = [];
}

class OpControlNormalAndConfigDto {
  /** 常规机电管控配置列表 */
  configList = [];

  /** 常规机电管控设备 */
  controlNormalDevice = new OpControlNormalDevice();
}

class OpControlNormalDevice {
  /** 通用字段：编码 */
  code = '';

  /** 是否启用【】 */
  enable = false;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 常规管控方式:定时管控:timed_control 监测数值管控:monitor_num_control【】 */
  regularControlType = '';

  /** 源设备id【】 */
  sourceDeviceId = undefined;

  /** 源设备测控设备类型id【】 */
  sourceDeviceTypeId = undefined;

  /** 源设备空间id【】 */
  sourceStructureId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 目标设备id【】 */
  targetDeviceId = undefined;

  /** 目标设备测控设备类型id【】 */
  targetDeviceTypeId = undefined;

  /** 目标设备空间id【】 */
  targetStructureId = undefined;
}

class OpControlNormalDeviceConfig {
  /** 通用字段：编码 */
  code = '';

  /** 控制目标设备通道id【】 */
  controlChannelId = undefined;

  /** 控制测点命令内容【情报板】 */
  controlCommandName = '';

  /** 控制结束时间【】 */
  controlEndTime = new LocalTime();

  /** 控制测点名称【】 */
  controlName = '';

  /** 控制开始时间【】 */
  controlStartTime = new LocalTime();

  /** 控制测点类型【】 */
  controlType = '';

  /** 控制测点命令值【遥控】 */
  controlValue = '';

  /** 发布模板id【】 */
  ctrlcmdTemplatePublishId = undefined;

  /** 记录ID */
  id = undefined;

  /** 遥测最大值【】 */
  maxValue = undefined;

  /** 遥测最小值【】 */
  minValue = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 常规机电管控设备id【】 */
  opControlNormalDeviceId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 常规管控方式:定时管控 监测数值管控 (字典)【】 */
  regularControlType = '';

  /** 源设备通道id【】 */
  sourceChannelId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 系统调度任务Id【】 */
  sysTaskId = undefined;

  /** 遥信值【遥信】 */
  value = '';
}

class OpControlNormalDeviceConfigDto {
  /** 通用字段：编码 */
  code = '';

  /** 控制目标设备通道id【】 */
  controlChannelId = undefined;

  /** 控制测点命令内容【情报板】 */
  controlCommandName = '';

  /** 控制结束时间【】 */
  controlEndTime = new LocalTime();

  /** 控制测点名称【】 */
  controlName = '';

  /** 控制开始时间【】 */
  controlStartTime = new LocalTime();

  /** 控制测点类型【】 */
  controlType = '';

  /** 控制测点命令值【遥控】 */
  controlValue = '';

  /** 发布模板id【】 */
  ctrlcmdTemplatePublishId = undefined;

  /** 遥测最大值【】 */
  maxValue = undefined;

  /** 遥测最小值【】 */
  minValue = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 常规机电管控设备id【】 */
  opControlNormalDeviceId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 常规管控方式:定时管控 监测数值管控 (字典)【】 */
  regularControlType = '';

  /** 源设备通道id【】 */
  sourceChannelId = undefined;

  /** 源设备测控参数名 */
  sourceChannelName = '';

  /** 源设备测控参数类型 */
  sourceChannelType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 系统调度任务Id【】 */
  sysTaskId = undefined;

  /** 遥信值【遥信】 */
  value = '';
}

class OpControlNormalDeviceDto {
  /** 通用字段：编码 */
  code = '';

  /** 常规机电管控配置列表 */
  configList = [];

  /** 是否启用【】 */
  enable = false;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 常规管控方式:定时管控:timed_control 监测数值管控:monitor_num_control【】 */
  regularControlType = '';

  /** 源设备id【】 */
  sourceDeviceId = undefined;

  /** 源设备测控设备名称 */
  sourceDeviceName = '';

  /** 源设备测控设备类型id【】 */
  sourceDeviceTypeId = undefined;

  /** 源设备测控设备类型名称 */
  sourceDeviceTypeName = '';

  /** 源设备空间id【】 */
  sourceStructureId = undefined;

  /** 源设备空间名称 */
  sourceStructureName = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 目标设备id【】 */
  targetDeviceId = undefined;

  /** 目标设备测控设备类型id【】 */
  targetDeviceTypeId = undefined;

  /** 目标设备空间id【】 */
  targetStructureId = undefined;
}

class OpControlQueue {
  /** 是否自动复位【事件/作业结束后】 */
  autoRestate = false;

  /** 业务id【】 */
  businessId = undefined;

  /** 通道控制记录Id【】 */
  channelControlLogId = undefined;

  /** 通道id【】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 命令内容【】 */
  commandName = '';

  /** 控制命令id【】 */
  controlCommandTemplateId = undefined;

  /** 控制策略组合id【】 */
  controlGroupId = undefined;

  /** 控制测点名称【】 */
  controlName = '';

  /** 控制点id【】 */
  controlPointId = undefined;

  /** 控制策略id【】 */
  controlStrategyId = undefined;

  /** 控制任务id【发布后回填】 */
  controlTaskId = undefined;

  /** 控制时间【】 */
  controlTime = '';

  /** 控制测点类型【】 */
  controlType = '';

  /** 控制测点参数【】 */
  controlValue = '';

  /** 发布人id【】 */
  createUserId = undefined;

  /** 发布人名称【】 */
  createUserName = '';

  /** 发布模板id【】 */
  ctrlcmdTemplatePublishId = undefined;

  /** 是否发布【】 */
  deploy = false;

  /** 发布状态【成功/失败】 */
  deployStatus = false;

  /** 设备编码【】 */
  deviceCode = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设备名称【】 */
  deviceName = '';

  /** 设备类型编码【】 */
  deviceTypeCode = '';

  /** 设备分类id【】 */
  deviceTypeId = undefined;

  /** 设备类型名称【】 */
  deviceTypeName = '';

  /** 方向【】 */
  direction = '';

  /** 失败原因【】 */
  failureReason = '';

  /** 复位状态【】 */
  hasReset = false;

  /** 监测点id【】 */
  measurePointId = undefined;

  /** 里称号【】 */
  mileage = '';

  /** 里称号id【关联traffic_mileage】 */
  mileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位时长【固定时间分钟、小时、天】 */
  restateTime = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 当前监测工作状态释义 */
  workStatusDescription = '';
}

class OpControlQueueDto {
  /** 是否自动复位【事件/作业结束后】 */
  autoRestate = false;

  /** 业务id【】 */
  businessId = undefined;

  /** 通道控制记录Id【】 */
  channelControlLogId = undefined;

  /** 通道id【】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 命令参数列表 */
  commandList = [];

  /** 命令内容【】 */
  commandName = '';

  /** 控制命令id【】 */
  controlCommandTemplateId = undefined;

  /** 控制策略组合id【】 */
  controlGroupId = undefined;

  /** 控制测点名称【】 */
  controlName = '';

  /** 控制点id【】 */
  controlPointId = undefined;

  /** 控制策略id【】 */
  controlStrategyId = undefined;

  /** 控制任务id【发布后回填】 */
  controlTaskId = undefined;

  /** 控制时间【】 */
  controlTime = '';

  /** 控制测点类型【】 */
  controlType = '';

  /** 控制测点参数【】 */
  controlValue = '';

  /** 发布人id【】 */
  createUserId = undefined;

  /** 发布人名称【】 */
  createUserName = '';

  /** 发布模板id【】 */
  ctrlcmdTemplatePublishId = undefined;

  /** 是否发布【】 */
  deploy = false;

  /** 发布状态【成功/失败】 */
  deployStatus = false;

  /** 设备编码【】 */
  deviceCode = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设备名称【】 */
  deviceName = '';

  /** 设备类型编码【】 */
  deviceTypeCode = '';

  /** 设备分类id【】 */
  deviceTypeId = undefined;

  /** 设备类型名称【】 */
  deviceTypeName = '';

  /** 方向【】 */
  direction = '';

  /** 失败原因【】 */
  failureReason = '';

  /** 复位状态【】 */
  hasReset = false;

  /** 记录ID */
  id = undefined;

  /** 监测点id【】 */
  measurePointId = undefined;

  /** 里称号【】 */
  mileage = '';

  /** 里称号id【关联traffic_mileage】 */
  mileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位时长【固定时间分钟、小时、天】 */
  restateTime = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 当前监测工作状态释义 */
  workStatusDescription = '';
}

class OpControlQueueQueryDto {
  /** 是否自动复位【事件/作业结束后】 */
  autoRestate = false;

  /** 业务id【】 */
  businessId = undefined;

  /** 通道控制记录Id【】 */
  channelControlLogId = undefined;

  /** 通道id【】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 命令内容【】 */
  commandName = '';

  /** 控制命令id【】 */
  controlCommandTemplateId = undefined;

  /** 控制策略组合id【】 */
  controlGroupId = undefined;

  /** 控制测点名称【】 */
  controlName = '';

  /** 控制点id【】 */
  controlPointId = undefined;

  /** 控制策略id【】 */
  controlStrategyId = undefined;

  /** 控制任务id【发布后回填】 */
  controlTaskId = undefined;

  /** 控制时间【】 */
  controlTime = '';

  /** 控制测点类型【】 */
  controlType = '';

  /** 控制测点参数【】 */
  controlValue = '';

  /** 发布人id【】 */
  createUserId = undefined;

  /** 发布人名称【】 */
  createUserName = '';

  /** 发布模板id【】 */
  ctrlcmdTemplatePublishId = undefined;

  /** 是否发布【】 */
  deploy = false;

  /** 发布状态【成功/失败】 */
  deployStatus = false;

  /** 设备编码【】 */
  deviceCode = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设备名称【】 */
  deviceName = '';

  /** 设备类型编码【】 */
  deviceTypeCode = '';

  /** 设备分类id【】 */
  deviceTypeId = undefined;

  /** 设备类型名称【】 */
  deviceTypeName = '';

  /** 方向【】 */
  direction = '';

  /** 查询结束时间 */
  endTime = '';

  /** 失败原因【】 */
  failureReason = '';

  /** 复位状态【】 */
  hasReset = false;

  /** 记录ID */
  id = undefined;

  /** 监测点id【】 */
  measurePointId = undefined;

  /** 里称号【】 */
  mileage = '';

  /** 里称号id【关联traffic_mileage】 */
  mileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位时长【固定时间分钟、小时、天】 */
  restateTime = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 查询开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 当前监测工作状态释义 */
  workStatusDescription = '';
}

class OpControlQueueTemplateInfoDto {
  /** 是否自动复位【事件/作业结束后】 */
  autoRestate = false;

  /** 业务id【】 */
  businessId = undefined;

  /** 通道控制记录Id【】 */
  channelControlLogId = undefined;

  /** 通道id【】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 命令内容【】 */
  commandName = '';

  /** 控制命令id【】 */
  controlCommandTemplateId = undefined;

  /** 控制策略组合id【】 */
  controlGroupId = undefined;

  /** 控制测点名称【】 */
  controlName = '';

  /** 控制点id【】 */
  controlPointId = undefined;

  /** 控制策略id【】 */
  controlStrategyId = undefined;

  /** 控制任务id【发布后回填】 */
  controlTaskId = undefined;

  /** 控制时间【】 */
  controlTime = '';

  /** 控制测点类型【】 */
  controlType = '';

  /** 控制测点参数【】 */
  controlValue = '';

  /** 发布人id【】 */
  createUserId = undefined;

  /** 发布人名称【】 */
  createUserName = '';

  /** 发布模板id【】 */
  ctrlcmdTemplatePublishId = undefined;

  /** 是否发布【】 */
  deploy = false;

  /** 发布状态【成功/失败】 */
  deployStatus = false;

  /** 设备编码【】 */
  deviceCode = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设备名称【】 */
  deviceName = '';

  /** 设备类型编码【】 */
  deviceTypeCode = '';

  /** 设备分类id【】 */
  deviceTypeId = undefined;

  /** 设备类型名称【】 */
  deviceTypeName = '';

  /** 方向【】 */
  direction = '';

  /** 失败原因【】 */
  failureReason = '';

  /** 复位状态【】 */
  hasReset = false;

  /** 监测点id【】 */
  measurePointId = undefined;

  /** 里称号【】 */
  mileage = '';

  /** 里称号id【关联traffic_mileage】 */
  mileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 发布模板信息 */
  publishedTemplateInfo = new OpCtrlcmdTemplatePublish();

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位时长【固定时间分钟、小时、天】 */
  restateTime = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 当前监测工作状态释义 */
  workStatusDescription = '';
}

class OpControlReCommand {
  /** 通用字段：编码 */
  code = '';

  /** 控制点id【关联measure_point<type:control>】 */
  controlPointId = undefined;

  /** 控制规则id【】 */
  controlRuleId = undefined;

  /** 控制测点类型【状态值/值域】 */
  controlType = '';

  /** 控制测点参数【】 */
  controlValue = '';

  /** 图标编码【】 */
  iconCode = '';

  /** 图标颜色【】 */
  iconColor = '';

  /** 记录ID */
  id = undefined;

  /** 监测点id【关联measure_point<type:status>】 */
  measurePointId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpControlRecordReqDto {
  /** 业务id【】 */
  businessId = undefined;

  /** 业务类型【】 */
  businessType = '';

  /** 设备类型id */
  deviceTypeId = '';

  /** 查询结束时间 */
  endTime = '';

  /** 操作人id */
  opUserId = undefined;

  /** 项目ID */
  projectId = undefined;

  /** 来源类型【】 */
  sourceType = '';

  /** 查询开始时间 */
  startTime = '';
}

class OpControlRuCommand {
  /** 通用字段：编码 */
  code = '';

  /** 控制点id【关联measure_point<type:control>】 */
  controlPointId = undefined;

  /** 任务队列id【】 */
  controlQueueId = undefined;

  /** 控制测点参数配置id【】 */
  controlReCommandId = undefined;

  /** 控制测点类型【】 */
  controlType = '';

  /** 控制测点参数【】 */
  controlValue = '';

  /** 图标编码【】 */
  iconCode = '';

  /** 图标颜色【】 */
  iconColor = '';

  /** 记录ID */
  id = undefined;

  /** 监测点id【关联measure_point<type:status>】 */
  measurePointId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpControlRuleDto {
  /** 通用字段：编码 */
  code = '';

  /** 命令参数列表 */
  commandList = [];

  /** 控制命令内容【】 */
  controlCommandName = '';

  /** 控制命令id【】 */
  controlCommandTemplateId = undefined;

  /** 控制测点名称【】 */
  controlName = '';

  /** 控制点id【】 */
  controlPointId = undefined;

  /** 控制策略id【】 */
  controlStrategyId = undefined;

  /** 控制测点类型【】 */
  controlType = '';

  /** 控制测点参数【】 */
  controlValue = '';

  /** 结束里称号id【里称号定位】 */
  endMileageId = undefined;

  /** 结束里称号【】 */
  endMileageName = '';

  /** 记录ID */
  id = undefined;

  /** 最大距离【位置定位】 */
  maxDistance = undefined;

  /** 监测点id【】 */
  measurePointId = undefined;

  /** 最小距离【位置定位】 */
  minDistance = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始里称号id【里称号定位】 */
  startMileageId = undefined;

  /** 开始里称号【】 */
  startMileageName = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间id【空间定位】 */
  structureId = undefined;

  /** 空间ids【】 */
  structureIds = '';

  /** 空间名称【】 */
  structureName = '';

  /** 是否删除 */
  useDel = false;
}

class OpControlStrategy {
  /** 通用字段：编码 */
  code = '';

  /** 设备类型编码【】 */
  deviceTypeCode = '';

  /** 设备类型id【取设备小类id】 */
  deviceTypeId = undefined;

  /** 设备类型名称【】 */
  deviceTypeName = '';

  /** 方向【起点位置定位/里称号定位】 */
  direction = false;

  /** 是否启用【】 */
  enable = false;

  /** 场景1【】 */
  ex1 = '';

  /** 场景2【】 */
  ex2 = '';

  /** 场景3【】 */
  ex3 = '';

  /** 场景4【】 */
  ex4 = '';

  /** 场景5【】 */
  ex5 = '';

  /** 场景6【】 */
  ex6 = '';

  /** 定位类型【取数据字典】 */
  locationType = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 管控场景【】 */
  scene = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 管控类型【取数据字典】 */
  type = '';

  /** 是否车道级管控【】 */
  useLane = false;
}

class OpControlStrategyDto {
  /** 通用字段：编码 */
  code = '';

  /** 设备类型编码【】 */
  deviceTypeCode = '';

  /** 设备类型id【取设备小类id】 */
  deviceTypeId = undefined;

  /** 设备类型名称【】 */
  deviceTypeName = '';

  /** 方向【起点位置定位/里称号定位】 */
  direction = false;

  /** 是否启用【】 */
  enable = false;

  /** 场景1【】 */
  ex1 = '';

  /** 场景2【】 */
  ex2 = '';

  /** 场景3【】 */
  ex3 = '';

  /** 场景4【】 */
  ex4 = '';

  /** 场景5【】 */
  ex5 = '';

  /** 场景6【】 */
  ex6 = '';

  /** 强制删除 */
  forceDel = false;

  /** 记录ID */
  id = undefined;

  /** 定位类型【取数据字典】 */
  locationType = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 策略规则列表 */
  ruleList = [];

  /** 管控场景【】 */
  scene = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 管控类型【取数据字典】 */
  type = '';

  /** 是否删除 */
  useDel = false;

  /** 是否车道级管控【】 */
  useLane = false;
}

class OpControlTask {
  /** 是否自动复位【事件/作业结束后】 */
  autoRestate = false;

  /** 关联对象id【】 */
  businessId = undefined;

  /** 关联对象名称【】 */
  businessName = '';

  /** 关联对象类型【】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 管控对象分类【】 */
  controlObjectType = '';

  /** 控制时间【】 */
  controlTime = '';

  /** 发布人【】 */
  createUserId = undefined;

  /** 发布人名称【】 */
  createUserName = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位状态【true 已复位 false 未复位】 */
  resetStatus = false;

  /** 复位时长【】 */
  restateTime = '';

  /** 管控场景【取字典】 */
  scene = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 是否是复位操作【】 */
  useRestate = false;
}

class OpControlTaskDto {
  /** 是否自动复位【事件/作业结束后】 */
  autoRestate = false;

  /** 关联对象id【】 */
  businessId = undefined;

  /** 关联对象名称【】 */
  businessName = '';

  /** 关联对象类型【】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 管控对象分类【】 */
  controlObjectType = '';

  /** 控制时间【】 */
  controlTime = '';

  /** 发布人【】 */
  createUserId = undefined;

  /** 发布人名称【】 */
  createUserName = '';

  /** 控制设备列表 */
  deviceList = [];

  /** 结束时间 */
  endTime = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 发布进度 */
  progress = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位状态【true 已复位 false 未复位】 */
  resetStatus = false;

  /** 复位时长【】 */
  restateTime = '';

  /** 管控场景【取字典】 */
  scene = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 是否是复位操作【】 */
  useRestate = false;
}

class OpControlTaskResDto {
  /** 是否自动复位【事件/作业结束后】 */
  autoRestate = false;

  /** 关联对象id【】 */
  businessId = undefined;

  /** 关联对象名称【】 */
  businessName = '';

  /** 关联对象类型【】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 管控对象分类【】 */
  controlObjectType = '';

  /** 控制时间【】 */
  controlTime = '';

  /** 发布人【】 */
  createUserId = undefined;

  /** 发布人名称【】 */
  createUserName = '';

  /** 通用字段：名称 */
  name = '';

  /** 控制队列列表 */
  opControlQueueList = [];

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 复位状态【true 已复位 false 未复位】 */
  resetStatus = false;

  /** 复位时长【】 */
  restateTime = '';

  /** 管控场景【取字典】 */
  scene = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 是否是复位操作【】 */
  useRestate = false;
}

class OpCtrlcmdTemplateParam {
  /** 通用字段：编码 */
  code = '';

  /** 所属模板Id【】 */
  controlCommandTemplateId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 参数范围【】 */
  scope = '';

  /** 参数顺序【】 */
  sequence = undefined;

  /** 数据来源【】 */
  source = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 参数类型【】 */
  type = '';
}

class OpCtrlcmdTemplatePic {
  /** 通用字段：编码 */
  code = '';

  /** 图片含义【】 */
  mean = '';

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 数据来源【】 */
  source = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 图片类型【】 */
  type = '';
}

class OpCtrlcmdTemplatePublish {
  /** 模板业务类型【】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 填充后模板json【】 */
  content = '';

  /** 模板id【】 */
  controlCommandTemplateId = undefined;

  /** 设备类型id【】 */
  deviceTypeId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 模板参数值【】 */
  paramsValue = '';

  /** 父级发布模板【】 */
  parentId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpDisease {
  /** 详细地址 */
  address = '';

  /** 面积【单位：平方米】 */
  area = undefined;

  /** 所属工区【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 审核意见【】 */
  auditOpinion = '';

  /** 验收意见【】 */
  checkDetail = '';

  /** 时钟方向 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 病害完成时间【】 */
  completeTime = '';

  /** 组织id【】 */
  departmentId = undefined;

  /** 描述【】 */
  detail = '';

  /** 检测长度【单位：m】 */
  detectionLength = '';

  /** 设备编码 */
  deviceCode = '';

  /** 设施设备id【】 */
  deviceId = undefined;

  /** 设备名称 */
  deviceName = '';

  /** 故障发现时间【】 */
  diseaseDiscoverDate = '';

  /** 故障解决时间【】 */
  diseaseFinishTime = '';

  /** 处置方式【】 */
  diseaseRepairWay = '';

  /** 故障上报时间【】 */
  diseaseReportTime = '';

  /** 故障状态【】 */
  diseaseStatus = '';

  /** 检测距离【单位：m】 */
  distance = '';

  /** 维修结果附件【】 */
  docInfoId = undefined;

  /** 报修上报附件【】 */
  docReportId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 来源类型 */
  fromType = '';

  /** 处理状态【】 */
  handleStatus = '';

  /** 处理时间【】 */
  handleTime = '';

  /** 高度【单位：m】 */
  height = undefined;

  /** 是否下井【0否1是】 */
  isDownWell = '';

  /** 是否gis【】 */
  isGis = '';

  /** 是否为中点缺陷 */
  isPointDisease = '';

  /** 是否问题上报 */
  isProblem = '';

  /** 关键词 */
  keyword = '';

  /** 长度【单位：m】 */
  length = undefined;

  /** 病害等级【】 */
  level = '';

  /** 通用字段：名称 */
  name = '';

  /** 故障原因id【】 */
  opDiseaseCauseId = undefined;

  /** 故障处理方式id【】 */
  opDiseaseHandleId = undefined;

  /** 故障类型id【】 */
  opDiseaseTypeId = undefined;

  /** 故障等级id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 工单id【故障生成的工单id】 */
  opOrderId = undefined;

  /** 处理人【】 */
  operatorId = undefined;

  /** 处理人【】 */
  operatorName = '';

  /** 管段编码【】 */
  pipeCode = '';

  /** 管径【】 */
  pipeDiameter = undefined;

  /** 问题来源【】 */
  problemType = '';

  /** 流程定义id */
  processBodyId = undefined;

  /** 流程id */
  processId = '';

  /** 流程图模板id */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【】 */
  remark = '';

  /** 修复指数【单位：m】 */
  repairExponent = '';

  /** 维修工单编号【】 */
  repairOrderCode = '';

  /** 维修工单id【】 */
  repairOrderId = undefined;

  /** 上报人【】 */
  reportUser = '';

  /** 上报人id【】 */
  reporterId = undefined;

  /** 维修结果描述【】 */
  resultDetail = '';

  /** 所在道路【】 */
  road = '';

  /** 终点迄端【】 */
  roadEnd = '';

  /** 路段id */
  roadId = undefined;

  /** 道路名称【】 */
  roadName = '';

  /** 道路安全附件id【】 */
  roadSafeImage = undefined;

  /** 道路起端【】 */
  roadStart = '';

  /** 标记时间 */
  signDate = '';

  /** 来源id【】 */
  sourceId = '';

  /** 来源工单编码 */
  sourceOrderCode = '';

  /** 来源工单id【】 */
  sourceOrderId = undefined;

  /** 视频缺陷起点位置（米） */
  startLocation = undefined;

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 街道id【】 */
  streetIds = undefined;

  /** 登录用户 */
  sysUserId = undefined;

  /** 作业id【】 */
  taskId = undefined;

  /** 作业类型 */
  taskType = '';

  /** 作业井id【】 */
  taskWellId = undefined;

  /** 材质【】 */
  texture = '';

  /** 类型【】 */
  type = '';

  /** 病害类型描述【】 */
  typeDetail = '';

  /** 宽度【单位：m】 */
  width = undefined;
}

class OpDisease0 {
  /** 详细地址 */
  address = '';

  /** 面积【单位：平方米】 */
  area = undefined;

  /** 所属工区【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 审核意见【】 */
  auditOpinion = '';

  /** 验收意见【】 */
  checkDetail = '';

  /** 时钟方向 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 病害完成时间【】 */
  completeTime = '';

  /** 组织id【】 */
  departmentId = undefined;

  /** 描述【】 */
  detail = '';

  /** 检测长度【单位：m】 */
  detectionLength = '';

  /** 对应设施设备项 */
  device = new Device();

  /** 设备编码 */
  deviceCode = '';

  /** 设施设备id【】 */
  deviceId = undefined;

  /** 设备名称 */
  deviceName = '';

  /** 故障发现时间【】 */
  diseaseDiscoverDate = '';

  /** 故障解决时间【】 */
  diseaseFinishTime = '';

  /** 处置方式【】 */
  diseaseRepairWay = '';

  /** 故障上报时间【】 */
  diseaseReportTime = '';

  /** 故障状态【】 */
  diseaseStatus = '';

  /** 检测距离【单位：m】 */
  distance = '';

  /** 维修结果附件【】 */
  docInfoId = undefined;

  /** 报修上报附件【】 */
  docReportId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 来源类型 */
  fromType = '';

  /** 处理状态【】 */
  handleStatus = '';

  /** 处理时间【】 */
  handleTime = '';

  /** 高度【单位：m】 */
  height = undefined;

  /** 是否下井【0否1是】 */
  isDownWell = '';

  /** 是否gis【】 */
  isGis = '';

  /** 是否为中点缺陷 */
  isPointDisease = '';

  /** 是否问题上报 */
  isProblem = '';

  /** 关键词 */
  keyword = '';

  /** 长度【单位：m】 */
  length = undefined;

  /** 病害等级【】 */
  level = '';

  /** 通用字段：名称 */
  name = '';

  /** 故障原因 */
  opDiseaseCause = new OpDiseaseCause();

  /** 故障原因id【】 */
  opDiseaseCauseId = undefined;

  /** 故障处理方式 */
  opDiseaseHandle = new OpDiseaseHandle();

  /** 故障处理方式id【】 */
  opDiseaseHandleId = undefined;

  /** 故障类型项 */
  opDiseaseType = new OpDiseaseType();

  /** 故障类型id【】 */
  opDiseaseTypeId = undefined;

  /** 故障等级项 */
  opDiseaseTypeLevel = new OpDiseaseTypeLevel();

  /** 故障等级id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 工单id【故障生成的工单id】 */
  opOrderId = undefined;

  /** 处理人【】 */
  operatorId = undefined;

  /** 处理人【】 */
  operatorName = '';

  /** 管段编码【】 */
  pipeCode = '';

  /** 管径【】 */
  pipeDiameter = undefined;

  /** 问题来源【】 */
  problemType = '';

  /** 流程定义id */
  processBodyId = undefined;

  /** 流程id */
  processId = '';

  /** 流程图模板id */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【】 */
  remark = '';

  /** 修复指数【单位：m】 */
  repairExponent = '';

  /** 维修工单编号【】 */
  repairOrderCode = '';

  /** 维修工单id【】 */
  repairOrderId = undefined;

  /** 上报人【】 */
  reportUser = '';

  /** 上报人id【】 */
  reporterId = undefined;

  /** 维修结果描述【】 */
  resultDetail = '';

  /** 所在道路【】 */
  road = '';

  /** 终点迄端【】 */
  roadEnd = '';

  /** 路段id */
  roadId = undefined;

  /** 道路名称【】 */
  roadName = '';

  /** 道路安全附件id【】 */
  roadSafeImage = undefined;

  /** 道路起端【】 */
  roadStart = '';

  /** 标记时间 */
  signDate = '';

  /** 来源id【】 */
  sourceId = '';

  /** 来源工单编码 */
  sourceOrderCode = '';

  /** 来源工单id【】 */
  sourceOrderId = undefined;

  /** 视频缺陷起点位置（米） */
  startLocation = undefined;

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 街道id【】 */
  streetIds = undefined;

  /** 所在空间位置 */
  structure = new Structure();

  /** 设施设备分类项 */
  sysCategory = new SysCategory();

  /** 登录用户 */
  sysUserId = undefined;

  /** 作业id【】 */
  taskId = undefined;

  /** 作业类型 */
  taskType = '';

  /** 作业井id【】 */
  taskWellId = undefined;

  /** 材质【】 */
  texture = '';

  /** 报修对象类型 */
  type = '';

  /** 病害类型描述【】 */
  typeDetail = '';

  /** 宽度【单位：m】 */
  width = undefined;
}

class OpDisease00 {
  /** 详细地址 */
  address = '';

  /** 接口来源 */
  apiSource = '';

  /** 面积【单位：平方米】 */
  area = undefined;

  /** 所属工区【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 审核意见【】 */
  auditOpinion = '';

  /** 验收意见【】 */
  checkDetail = '';

  /** 时钟方向 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 病害完成时间【】 */
  completeTime = '';

  /** 组织id【】 */
  departmentId = undefined;

  /** 描述【】 */
  detail = '';

  /** 检测长度【单位：m】 */
  detectionLength = '';

  /** 设备编码 */
  deviceCode = '';

  /** 设施设备id【】 */
  deviceId = undefined;

  /** 设备名称 */
  deviceName = '';

  /** 故障发现时间【】 */
  diseaseDiscoverDate = '';

  /** 故障解决时间【】 */
  diseaseFinishTime = '';

  /** 处置方式【】 */
  diseaseRepairWay = '';

  /** 故障上报时间【】 */
  diseaseReportTime = '';

  /** 故障状态【】 */
  diseaseStatus = '';

  /** 检测距离【单位：m】 */
  distance = '';

  /** 维修结果附件【】 */
  docInfoId = undefined;

  /** 报修上报附件【】 */
  docReportId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 来源类型 */
  fromType = '';

  /** 处理状态【】 */
  handleStatus = '';

  /** 处理时间【】 */
  handleTime = '';

  /** 高度【单位：m】 */
  height = undefined;

  /** 记录ID */
  id = undefined;

  /** 是否下井【0否1是】 */
  isDownWell = '';

  /** 是否gis【】 */
  isGis = '';

  /** 是否为中点缺陷 */
  isPointDisease = '';

  /** 是否问题上报 */
  isProblem = '';

  /** 关键词 */
  keyword = '';

  /** 长度【单位：m】 */
  length = undefined;

  /** 病害等级【】 */
  level = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或code（模糊条件） */
  nameOrCode = '';

  /** 故障原因id【】 */
  opDiseaseCauseId = undefined;

  /** 故障处理方式id【】 */
  opDiseaseHandleId = undefined;

  /** 故障类型id【】 */
  opDiseaseTypeId = undefined;

  /** 故障等级id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 工单id【故障生成的工单id】 */
  opOrderId = undefined;

  /** 处理人【】 */
  operatorId = undefined;

  /** 处理人【】 */
  operatorName = '';

  /** 管段编码【】 */
  pipeCode = '';

  /** 管径【】 */
  pipeDiameter = undefined;

  /** 问题来源【】 */
  problemType = '';

  /** 流程定义id */
  processBodyId = undefined;

  /** 流程id */
  processId = '';

  /** 流程图模板id */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【】 */
  remark = '';

  /** 修复指数【单位：m】 */
  repairExponent = '';

  /** 维修工单编号【】 */
  repairOrderCode = '';

  /** 维修工单id【】 */
  repairOrderId = undefined;

  /** 上报人【】 */
  reportUser = '';

  /** 上报人id【】 */
  reporterId = undefined;

  /** 维修结果描述【】 */
  resultDetail = '';

  /** 所在道路【】 */
  road = '';

  /** 终点迄端【】 */
  roadEnd = '';

  /** 路段id */
  roadId = undefined;

  /** 道路名称【】 */
  roadName = '';

  /** 道路安全附件id【】 */
  roadSafeImage = undefined;

  /** 道路起端【】 */
  roadStart = '';

  /** 标记时间 */
  signDate = '';

  /** 来源id【】 */
  sourceId = '';

  /** 来源工单编码 */
  sourceOrderCode = '';

  /** 来源工单id【】 */
  sourceOrderId = undefined;

  /** 视频缺陷起点位置（米） */
  startLocation = undefined;

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 街道id【】 */
  streetIds = undefined;

  /** 登录用户 */
  sysUserId = undefined;

  /** 作业id【】 */
  taskId = undefined;

  /** 作业类型 */
  taskType = '';

  /** 作业井id【】 */
  taskWellId = undefined;

  /** 材质【】 */
  texture = '';

  /** 类型【】 */
  type = '';

  /** 病害类型描述【】 */
  typeDetail = '';

  /** 宽度【单位：m】 */
  width = undefined;
}

class OpDisease01 {
  /** 详细地址 */
  address = '';

  /** 面积【单位：平方米】 */
  area = undefined;

  /** 所属工区【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 审核意见【】 */
  auditOpinion = '';

  /** 验收意见【】 */
  checkDetail = '';

  /** 时钟方向 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 病害完成时间【】 */
  completeTime = '';

  /** 组织id【】 */
  departmentId = undefined;

  /** 描述【】 */
  detail = '';

  /** 检测长度【单位：m】 */
  detectionLength = '';

  /** 设备编码 */
  deviceCode = '';

  /** 设施设备id【】 */
  deviceId = undefined;

  /** 设备名称 */
  deviceName = '';

  /** 故障发现时间【】 */
  diseaseDiscoverDate = '';

  /** 故障解决时间【】 */
  diseaseFinishTime = '';

  /** 处置方式【】 */
  diseaseRepairWay = '';

  /** 故障上报时间【】 */
  diseaseReportTime = '';

  /** 故障状态【】 */
  diseaseStatus = '';

  /** 检测距离【单位：m】 */
  distance = '';

  /** 维修结果附件【】 */
  docInfoId = undefined;

  /** 报修上报附件【】 */
  docReportId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 来源类型 */
  fromType = '';

  /** 处理状态【】 */
  handleStatus = '';

  /** 处理时间【】 */
  handleTime = '';

  /** 高度【单位：m】 */
  height = undefined;

  /** 记录ID */
  id = undefined;

  /** 是否下井【0否1是】 */
  isDownWell = '';

  /** 是否gis【】 */
  isGis = '';

  /** 是否为中点缺陷 */
  isPointDisease = '';

  /** 是否问题上报 */
  isProblem = '';

  /** 关键词 */
  keyword = '';

  /** 长度【单位：m】 */
  length = undefined;

  /** 病害等级【】 */
  level = '';

  /** 通用字段：名称 */
  name = '';

  /** 故障原因id【】 */
  opDiseaseCauseId = undefined;

  /** 故障处理方式id【】 */
  opDiseaseHandleId = undefined;

  /** 故障类型id【】 */
  opDiseaseTypeId = undefined;

  /** 故障等级id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 工单id【故障生成的工单id】 */
  opOrderId = undefined;

  /** 处理人【】 */
  operatorId = undefined;

  /** 处理人【】 */
  operatorName = '';

  /** 管段编码【】 */
  pipeCode = '';

  /** 管径【】 */
  pipeDiameter = undefined;

  /** 问题来源【】 */
  problemType = '';

  /** 流程定义id */
  processBodyId = undefined;

  /** 流程id */
  processId = '';

  /** 流程图模板id */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【】 */
  remark = '';

  /** 修复指数【单位：m】 */
  repairExponent = '';

  /** 维修工单编号【】 */
  repairOrderCode = '';

  /** 维修工单id【】 */
  repairOrderId = undefined;

  /** 上报人【】 */
  reportUser = '';

  /** 上报人id【】 */
  reporterId = undefined;

  /** 维修结果描述【】 */
  resultDetail = '';

  /** 所在道路【】 */
  road = '';

  /** 终点迄端【】 */
  roadEnd = '';

  /** 路段id */
  roadId = undefined;

  /** 道路名称【】 */
  roadName = '';

  /** 道路安全附件id【】 */
  roadSafeImage = undefined;

  /** 道路起端【】 */
  roadStart = '';

  /** 标记时间 */
  signDate = '';

  /** 来源id【】 */
  sourceId = '';

  /** 来源工单编码 */
  sourceOrderCode = '';

  /** 来源工单id【】 */
  sourceOrderId = undefined;

  /** 视频缺陷起点位置（米） */
  startLocation = undefined;

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 街道id【】 */
  streetIds = undefined;

  /** 登录用户 */
  sysUserId = undefined;

  /** 作业id【】 */
  taskId = undefined;

  /** 作业类型 */
  taskType = '';

  /** 作业井id【】 */
  taskWellId = undefined;

  /** 材质【】 */
  texture = '';

  /** 类型【】 */
  type = '';

  /** 病害类型描述【】 */
  typeDetail = '';

  /** 宽度【单位：m】 */
  width = undefined;
}

class OpDiseaseCause {
  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  detail = '';

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpDiseaseCauseDieaseType {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 故障原因id【】 */
  opDiseaseCauseId = undefined;

  /** 故障类型id【】 */
  opDiseaseTypeId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpDiseaseHandle {
  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  detail = '';

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpDiseaseHandleCause {
  /** 通用字段：编码 */
  code = '';

  /** 故障处理方式id【】 */
  diseaseHandleId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 故障原因id【】 */
  opDiseaseCauseId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpDiseaseOrder {
  /** 验收备注【】 */
  acceptDetail = '';

  /** 验收时间【】 */
  acceptTime = '';

  /** 验收人id【】 */
  accepterId = undefined;

  /** 附件 */
  accessoryId = undefined;

  /** 地址 */
  address = '';

  /** 处理后文件 */
  afterDocId = undefined;

  /** 维修后照片【】 */
  afterRepairDocInfoId = undefined;

  /** 所属工区id	【】 */
  areaId = undefined;

  /** 所属工区	【】 */
  areaName = '';

  /** 到场时效	【】 */
  arrivalPrescripte = '';

  /** 处理前文件 */
  beforeDocId = undefined;

  /** 销单备注 */
  cancelRemark = '';

  /** 销单附件id */
  cancelReportId = undefined;

  /** 销单人 */
  cancelUser = '';

  /** 通用字段：编码 */
  code = '';

  /** 缺损范围【】 */
  defectRange = undefined;

  /** 缺损范围计量单位【从字典表获取】 */
  defectRangeUnit = '';

  /** 派单描述【描述】 */
  description = '';

  /** 上报备注【】 */
  detail = '';

  /** 设施编号【】 */
  deviceCode = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设施名称【】 */
  deviceName = '';

  /** 终止原因【】 */
  discontinueReason = '';

  /** 病害来源编号 */
  diseaseCode = '';

  /** 故障发现时间【】 */
  diseaseDiscoverDate = '';

  /** 病害照片/视频【】 */
  diseaseDocInfoId = undefined;

  /** 来源病害id【】 */
  diseaseId = undefined;

  /** 紧急程度【】 */
  diseaseLevel = '';

  /** 紧急程度【】 */
  diseaseLevelId = undefined;

  /** 维修结束时间【】 */
  diseaseRepairEndTime = '';

  /** 维修措施【】 */
  diseaseRepairMeasure = '';

  /** 维修单位【】 */
  diseaseRepairOrg = '';

  /** 维修单位id */
  diseaseRepairOrgId = '';

  /** 维修开始时间【】 */
  diseaseRepairStartTime = '';

  /** 维修状态【】 */
  diseaseRepairStatus = '';

  /** 维修方式【】 */
  diseaseRepairWay = '';

  /** 处理方式数组 */
  diseaseRepairWays = [];

  /** 派单人id	【】 */
  dispatchUserId = undefined;

  /** 派单人【】 */
  dispatchUserName = '';

  /** 处置结果 */
  disposeResult = '';

  /** 问题附件 */
  docReportId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 执行人	【】 */
  executor = undefined;

  /** 处理人名称【】 */
  executorName = '';

  /** 完成附件 */
  finishId = undefined;

  /** 完成时间 */
  finishTime = '';

  /** 来源类型 */
  fromType = '';

  /** 处理时效	【】 */
  handlePrescripte = '';

  /** 维修中照片【】 */
  inRepairDocInfoId = undefined;

  /** 是否下井【0否1是】 */
  isDownWell = '';

  /** 关键词 */
  keyword = '';

  /** 紧急程度【】 */
  level = '';

  /** 地图定位(经纬度)【】 */
  mapPosition = '';

  /** 地图定位详情【】 */
  mapPositionInfo = '';

  /** 通用字段：名称 */
  name = '';

  /** 病害类型【】 */
  opDiseaseTypeId = undefined;

  /** 等级评价id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 关联工单【】 */
  opOrderId = undefined;

  /** 处理人【】 */
  operatorId = undefined;

  /** 处理人名称【】 */
  operatorName = '';

  /** 工单地点名称	【】 */
  positionName = '';

  /** 到场时间 */
  presentTime = '';

  /** 到场人员 */
  presentUser = '';

  /** 问题来源【】 */
  problemType = '';

  /** 流程定义id */
  processBodyId = undefined;

  /** 流程id */
  processId = '';

  /** 流程图模板id */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 接单时间【】 */
  receiveTime = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 反映内容 */
  reflectingContent = '';

  /** 维修工单编码【】 */
  repairOrderCode = '';

  /** 上报人【】 */
  reportUser = '';

  /** 工单上报人【】 */
  reporterId = undefined;

  /** 道路安全图片【】 */
  roadSafeImage = undefined;

  /** 安全作业监管拍照 */
  safeDocId = undefined;

  /** 事前安全管理附件 */
  safeFileDocId = undefined;

  /** 安全作业等级【】 */
  safeLevel = '';

  /** 事前安全管理照片 */
  safePhotoDocId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态	【】 */
  status = '';

  /** 道路id */
  streetIds = undefined;

  /** 项目空间分解id【路段名称】 */
  structureId = undefined;

  /** 构件类型id【存构件小类id，构件大类id通过小类查出来】 */
  sysCategoryId = undefined;

  /** 问题来源【】 */
  sysUserId = undefined;

  /** 类型【】 */
  type = '';
}

class OpDiseaseOrder0 {
  /** 验收备注【】 */
  acceptDetail = '';

  /** 验收时间【】 */
  acceptTime = '';

  /** 验收人id【】 */
  accepterId = undefined;

  /** 附件 */
  accessoryId = undefined;

  /** 地址 */
  address = '';

  /** 处理后文件 */
  afterDocId = undefined;

  /** 维修后照片【】 */
  afterRepairDocInfoId = undefined;

  /** 接口来源 */
  apiSource = '';

  /** 所属工区id	【】 */
  areaId = undefined;

  /** 所属工区	【】 */
  areaName = '';

  /** 到场时效	【】 */
  arrivalPrescripte = '';

  /** 处理前文件 */
  beforeDocId = undefined;

  /** 销单备注 */
  cancelRemark = '';

  /** 销单附件id */
  cancelReportId = undefined;

  /** 销单人 */
  cancelUser = '';

  /** 通用字段：编码 */
  code = '';

  /** 缺损范围【】 */
  defectRange = undefined;

  /** 缺损范围计量单位【从字典表获取】 */
  defectRangeUnit = '';

  /** 派单描述【描述】 */
  description = '';

  /** 上报备注【】 */
  detail = '';

  /** 设施编号【】 */
  deviceCode = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设施名称【】 */
  deviceName = '';

  /** 终止原因【】 */
  discontinueReason = '';

  /** 病害来源编号 */
  diseaseCode = '';

  /** 故障发现时间【】 */
  diseaseDiscoverDate = '';

  /** 病害照片/视频【】 */
  diseaseDocInfoId = undefined;

  /** 来源病害id【】 */
  diseaseId = undefined;

  /** 紧急程度【】 */
  diseaseLevel = '';

  /** 紧急程度【】 */
  diseaseLevelId = undefined;

  /** 维修结束时间【】 */
  diseaseRepairEndTime = '';

  /** 维修措施【】 */
  diseaseRepairMeasure = '';

  /** 维修单位【】 */
  diseaseRepairOrg = '';

  /** 维修单位id */
  diseaseRepairOrgId = '';

  /** 维修开始时间【】 */
  diseaseRepairStartTime = '';

  /** 维修状态【】 */
  diseaseRepairStatus = '';

  /** 维修方式【】 */
  diseaseRepairWay = '';

  /** 处理方式数组 */
  diseaseRepairWays = [];

  /** 派单人id	【】 */
  dispatchUserId = undefined;

  /** 派单人【】 */
  dispatchUserName = '';

  /** 处置结果 */
  disposeResult = '';

  /** 问题附件 */
  docReportId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 执行人	【】 */
  executor = undefined;

  /** 处理人名称【】 */
  executorName = '';

  /** 完成附件 */
  finishId = undefined;

  /** 完成时间 */
  finishTime = '';

  /** 来源类型 */
  fromType = '';

  /** 处理时效	【】 */
  handlePrescripte = '';

  /** 记录ID */
  id = undefined;

  /** 维修中照片【】 */
  inRepairDocInfoId = undefined;

  /** 是否下井【0否1是】 */
  isDownWell = '';

  /** 关键词 */
  keyword = '';

  /** 紧急程度【】 */
  level = '';

  /** 地图定位(经纬度)【】 */
  mapPosition = '';

  /** 地图定位详情【】 */
  mapPositionInfo = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或code（模糊条件） */
  nameOrCode = '';

  /** 病害类型【】 */
  opDiseaseTypeId = undefined;

  /** 等级评价id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 关联工单【】 */
  opOrderId = undefined;

  /** 处理人【】 */
  operatorId = undefined;

  /** 处理人名称【】 */
  operatorName = '';

  /** 工单地点名称	【】 */
  positionName = '';

  /** 到场时间 */
  presentTime = '';

  /** 到场人员 */
  presentUser = '';

  /** 问题来源【】 */
  problemType = '';

  /** 流程定义id */
  processBodyId = undefined;

  /** 流程id */
  processId = '';

  /** 流程图模板id */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 接单时间【】 */
  receiveTime = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 反映内容 */
  reflectingContent = '';

  /** 维修工单编码【】 */
  repairOrderCode = '';

  /** 上报人【】 */
  reportUser = '';

  /** 工单上报人【】 */
  reporterId = undefined;

  /** 道路安全图片【】 */
  roadSafeImage = undefined;

  /** 安全作业监管拍照 */
  safeDocId = undefined;

  /** 事前安全管理附件 */
  safeFileDocId = undefined;

  /** 安全作业等级【】 */
  safeLevel = '';

  /** 事前安全管理照片 */
  safePhotoDocId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态	【】 */
  status = '';

  /** 道路id */
  streetIds = undefined;

  /** 项目空间分解id【路段名称】 */
  structureId = undefined;

  /** 构件类型id【存构件小类id，构件大类id通过小类查出来】 */
  sysCategoryId = undefined;

  /** 问题来源【】 */
  sysUserId = undefined;

  /** 类型【】 */
  type = '';
}

class OpDiseaseOrderAccDto {
  /** 验收备注 */
  acceptDetail = '';

  /** 验收时间 */
  acceptTime = '';

  /** 验收意见 */
  acceptView = false;

  /** 验收人id */
  accepterId = undefined;

  /** 故障工单id */
  opDiseaseOrderId = undefined;
}

class OpDiseaseOrderAccManyDto {
  /** 验收备注 */
  acceptDetail = '';

  /** 验收时间 */
  acceptTime = '';

  /** 验收意见 */
  acceptView = false;

  /** 验收人id */
  accepterId = undefined;

  /** 故障工单id列表 */
  opDiseaseOrderIdList = [];
}

class OpDiseaseOrderDevice {
  /** 通用字段：编码 */
  code = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 故障工单id【】 */
  opDiseaseOrderId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpDiseaseOrderLogs {
  /** 通用字段：编码 */
  code = '';

  /** 日志内容【】 */
  content = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 日志排序【】 */
  sortNo = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 日志相关用户id【】 */
  sysUserId = undefined;
}

class OpDiseaseOrderRelateListDto {
  /** 验收备注【】 */
  acceptDetail = '';

  /** 验收时间【】 */
  acceptTime = '';

  /** 验收人id【】 */
  accepterId = undefined;

  /** 附件 */
  accessoryId = undefined;

  /** 地址 */
  address = '';

  /** 处理后文件 */
  afterDocId = undefined;

  /** 维修后照片【】 */
  afterRepairDocInfoId = undefined;

  /** 所属工区id	【】 */
  areaId = undefined;

  /** 所属工区	【】 */
  areaName = '';

  /** 到场时效	【】 */
  arrivalPrescripte = '';

  /** 处理前文件 */
  beforeDocId = undefined;

  /** 销单备注 */
  cancelRemark = '';

  /** 销单附件id */
  cancelReportId = undefined;

  /** 销单人 */
  cancelUser = '';

  /** 通用字段：编码 */
  code = '';

  /** 缺损范围【】 */
  defectRange = undefined;

  /** 缺损范围计量单位【从字典表获取】 */
  defectRangeUnit = '';

  /** 派单描述【描述】 */
  description = '';

  /** 上报备注【】 */
  detail = '';

  /** 设施编号【】 */
  deviceCode = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 构件列表 */
  deviceList = [];

  /** 设施名称【】 */
  deviceName = '';

  /** 维修状态【】 */
  dicName = '';

  /** 终止原因【】 */
  discontinueReason = '';

  /** 病害来源编号 */
  diseaseCode = '';

  /** 故障发现时间【】 */
  diseaseDiscoverDate = '';

  /** 病害照片/视频【】 */
  diseaseDocInfoId = undefined;

  /** 来源病害id【】 */
  diseaseId = undefined;

  /** 紧急程度【】 */
  diseaseLevel = '';

  /** 紧急程度【】 */
  diseaseLevelId = undefined;

  /** 维修结束时间【】 */
  diseaseRepairEndTime = '';

  /** 维修措施【】 */
  diseaseRepairMeasure = '';

  /** 维修单位【】 */
  diseaseRepairOrg = '';

  /** 维修单位id */
  diseaseRepairOrgId = '';

  /** 维修开始时间【】 */
  diseaseRepairStartTime = '';

  /** 维修状态【】 */
  diseaseRepairStatus = '';

  /** 维修方式【】 */
  diseaseRepairWay = '';

  /** 处理方式数组 */
  diseaseRepairWays = [];

  /** 派单人id	【】 */
  dispatchUserId = undefined;

  /** 派单人【】 */
  dispatchUserName = '';

  /** 处置结果 */
  disposeResult = '';

  /** 问题附件 */
  docReportId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 执行人	【】 */
  executor = undefined;

  /** 处理人名称【】 */
  executorName = '';

  /** 完成附件 */
  finishId = undefined;

  /** 完成时间 */
  finishTime = '';

  /** 来源类型 */
  fromType = '';

  /** 处理时效	【】 */
  handlePrescripte = '';

  /** 维修中照片【】 */
  inRepairDocInfoId = undefined;

  /** 是否下井【0否1是】 */
  isDownWell = '';

  /** 关键词 */
  keyword = '';

  /** 紧急程度【】 */
  level = '';

  /** 等级评价名称 */
  levelName = '';

  /** 地图定位(经纬度)【】 */
  mapPosition = '';

  /** 地图定位详情【】 */
  mapPositionInfo = '';

  /** 里称号 */
  mileage = '';

  /** 通用字段：名称 */
  name = '';

  /** 病害类型【】 */
  opDiseaseTypeId = undefined;

  /** 等级评价id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 等级评价名称 */
  opDiseaseTypeLevelName = '';

  /** 病害类型名称 */
  opDiseaseTypeName = '';

  /** 作业位置【】 */
  opEmergencyPosition = '';

  /** 关联工单【】 */
  opOrderId = undefined;

  /** 实施班组id */
  opWorkingTeamId = '';

  /** 实施班组名称 */
  opWorkingTeamName = '';

  /** 处理人【】 */
  operatorId = undefined;

  /** 处理人名称【】 */
  operatorName = '';

  /** 要求结束时间【】 */
  planEndTime = '';

  /** 工单地点名称	【】 */
  positionName = '';

  /** 到场时间 */
  presentTime = '';

  /** 到场人员 */
  presentUser = '';

  /** 问题来源【】 */
  problemType = '';

  /** 流程定义id */
  processBodyId = undefined;

  /** 流程id */
  processId = '';

  /** 流程图模板id */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 接单时间【】 */
  receiveTime = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 反映内容 */
  reflectingContent = '';

  /** 维修工单编码【】 */
  repairOrderCode = '';

  /** 上报人【】 */
  reportUser = '';

  /** 工单上报人【】 */
  reporterId = undefined;

  /** 上报人名称 */
  reporterName = '';

  /** 道路安全图片【】 */
  roadSafeImage = undefined;

  /** 安全作业监管拍照 */
  safeDocId = undefined;

  /** 事前安全管理附件 */
  safeFileDocId = undefined;

  /** 安全作业等级【】 */
  safeLevel = '';

  /** 事前安全管理照片 */
  safePhotoDocId = undefined;

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态	【】 */
  status = '';

  /** 道路id */
  streetIds = undefined;

  /** 项目空间分解id【路段名称】 */
  structureId = undefined;

  /** 路段名称 */
  structureName = '';

  /** 构件大类id */
  sysBigCategoryId = undefined;

  /** 构件大类名称 */
  sysBigCategoryName = '';

  /** 构件类型id【存构件小类id，构件大类id通过小类查出来】 */
  sysCategoryId = undefined;

  /** 构件类型名称 */
  sysCategoryName = '';

  /** 问题来源【】 */
  sysUserId = undefined;

  /** 类型【】 */
  type = '';
}

class OpDiseaseOrderRelateListParamDto {
  /** 空间分解属性类型 */
  attribute = '';

  /** 维修状态 */
  diseaseRepairStatus = [];

  /** 缺陷类型id */
  diseaseTypeId = '';

  /** 结束时间 */
  endTime = '';

  /** 是否闭环 */
  isClose = false;

  /** 工单id */
  opOrderId = undefined;

  /** 实施班组id */
  opWorkingTeamId = undefined;

  /** 项目id */
  projectId = undefined;

  /** 来源id */
  sourceId = undefined;

  /** 病害来源 */
  sourceType = '';

  /** 开始时间 */
  startTime = '';

  /** 空间分解id【路段名称】 */
  structureId = undefined;

  /** 类型 */
  type = [];

  /** 模糊查询病害名称、单号 */
  vague = '';
}

class OpDiseaseOrderRelateRepairDto {
  /** 维修后照片【】 */
  afterRepairDocInfoId = undefined;

  /** 维修结束时间【】 */
  diseaseRepairEndTime = '';

  /** 维修措施【】 */
  diseaseRepairMeasure = '';

  /** 维修单位【】 */
  diseaseRepairOrg = '';

  /** 维修单位id */
  diseaseRepairOrgId = '';

  /** 维修开始时间【】 */
  diseaseRepairStartTime = '';

  /** 维修状态【】 */
  diseaseRepairStatus = '';

  /** 维修方式【】 */
  diseaseRepairWay = '';

  /** 联系单id【】 */
  id = undefined;

  /** 维修中照片【】 */
  inRepairDocInfoId = undefined;
}

class OpDiseaseOrderRelateSaveDto {
  /** 验收备注【】 */
  acceptDetail = '';

  /** 验收时间【】 */
  acceptTime = '';

  /** 验收人id【】 */
  accepterId = undefined;

  /** 附件 */
  accessoryId = undefined;

  /** 地址 */
  address = '';

  /** 处理后文件 */
  afterDocId = undefined;

  /** 维修后照片【】 */
  afterRepairDocInfoId = undefined;

  /** 所属工区id	【】 */
  areaId = undefined;

  /** 所属工区	【】 */
  areaName = '';

  /** 到场时效	【】 */
  arrivalPrescripte = '';

  /** 处理前文件 */
  beforeDocId = undefined;

  /** 销单备注 */
  cancelRemark = '';

  /** 销单附件id */
  cancelReportId = undefined;

  /** 销单人 */
  cancelUser = '';

  /** 通用字段：编码 */
  code = '';

  /** 缺损范围【】 */
  defectRange = undefined;

  /** 缺损范围计量单位【从字典表获取】 */
  defectRangeUnit = '';

  /** 删除构件id列表 */
  delDeviceIds = [];

  /** 派单描述【描述】 */
  description = '';

  /** 上报备注【】 */
  detail = '';

  /** 设施编号【】 */
  deviceCode = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 构件id列表 */
  deviceIds = [];

  /** 设施名称【】 */
  deviceName = '';

  /** 终止原因【】 */
  discontinueReason = '';

  /** 病害来源编号 */
  diseaseCode = '';

  /** 故障发现时间【】 */
  diseaseDiscoverDate = '';

  /** 病害照片/视频【】 */
  diseaseDocInfoId = undefined;

  /** 来源病害id【】 */
  diseaseId = undefined;

  /** 紧急程度【】 */
  diseaseLevel = '';

  /** 紧急程度【】 */
  diseaseLevelId = undefined;

  /** 维修结束时间【】 */
  diseaseRepairEndTime = '';

  /** 维修措施【】 */
  diseaseRepairMeasure = '';

  /** 维修单位【】 */
  diseaseRepairOrg = '';

  /** 维修单位id */
  diseaseRepairOrgId = '';

  /** 维修开始时间【】 */
  diseaseRepairStartTime = '';

  /** 维修状态【】 */
  diseaseRepairStatus = '';

  /** 维修方式【】 */
  diseaseRepairWay = '';

  /** 处理方式数组 */
  diseaseRepairWays = [];

  /** 派单人id	【】 */
  dispatchUserId = undefined;

  /** 派单人【】 */
  dispatchUserName = '';

  /** 处置结果 */
  disposeResult = '';

  /** 问题附件 */
  docReportId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 执行人	【】 */
  executor = undefined;

  /** 处理人名称【】 */
  executorName = '';

  /** 完成附件 */
  finishId = undefined;

  /** 完成时间 */
  finishTime = '';

  /** 来源类型 */
  fromType = '';

  /** 处理时效	【】 */
  handlePrescripte = '';

  /** 记录ID */
  id = undefined;

  /** 维修中照片【】 */
  inRepairDocInfoId = undefined;

  /** 是否下井【0否1是】 */
  isDownWell = '';

  /** 关键词 */
  keyword = '';

  /** 紧急程度【】 */
  level = '';

  /** 地图定位(经纬度)【】 */
  mapPosition = '';

  /** 地图定位详情【】 */
  mapPositionInfo = '';

  /** 通用字段：名称 */
  name = '';

  /** 病害类型【】 */
  opDiseaseTypeId = undefined;

  /** 等级评价id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 关联工单【】 */
  opOrderId = undefined;

  /** 预案策略id */
  opStrategyBodyId = undefined;

  /** 班组id */
  opWorkingTeamId = undefined;

  /** 处理人【】 */
  operatorId = undefined;

  /** 处理人名称【】 */
  operatorName = '';

  /** 工单地点名称	【】 */
  positionName = '';

  /** 到场时间 */
  presentTime = '';

  /** 到场人员 */
  presentUser = '';

  /** 问题来源【】 */
  problemType = '';

  /** 流程定义id */
  processBodyId = undefined;

  /** 流程id */
  processId = '';

  /** 流程图模板id */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 接单时间【】 */
  receiveTime = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 反映内容 */
  reflectingContent = '';

  /** 维修工单编码【】 */
  repairOrderCode = '';

  /** 上报人【】 */
  reportUser = '';

  /** 上报人名称 */
  reportUserName = '';

  /** 工单上报人【】 */
  reporterId = undefined;

  /** 道路安全图片【】 */
  roadSafeImage = undefined;

  /** 安全作业监管拍照 */
  safeDocId = undefined;

  /** 事前安全管理附件 */
  safeFileDocId = undefined;

  /** 安全作业等级【】 */
  safeLevel = '';

  /** 事前安全管理照片 */
  safePhotoDocId = undefined;

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态	【】 */
  status = '';

  /** 道路id */
  streetIds = undefined;

  /** 项目空间分解id【路段名称】 */
  structureId = undefined;

  /** 构件类型id【存构件小类id，构件大类id通过小类查出来】 */
  sysCategoryId = undefined;

  /** 问题来源【】 */
  sysUserId = undefined;

  /** 类型【】 */
  type = '';
}

class OpDiseaseOrderRelateTransferDto {
  /** 联系单id */
  ids = [];

  /** 目标班组id */
  opWorkingTeamId = undefined;
}

class OpDiseaseParam {
  /** 属性【】 */
  attribute = '';

  /** 通用字段：编码 */
  code = '';

  /** 故障类型id【】 */
  diseaseTypeId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 单位【】 */
  unit = '';
}

class OpDiseaseRatioRetDto {
  /** 条目数量 */
  count = undefined;

  /** 条目名称 */
  name = '';
}

class OpDiseaseType {
  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  detail = '';

  /** 设备分类id【】 */
  deviceCategoryId = undefined;

  /** 关联设备列表 */
  deviceTypeList = [];

  /** 故障等级列表 */
  diseaseTypeLevelList = [];

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 关联空间列表 */
  structureList = [];

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpDiseaseType0 {
  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  detail = '';

  /** 设备分类id【】 */
  deviceCategoryId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpDiseaseType1 {
  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  detail = '';

  /** 设备分类id【】 */
  deviceCategoryId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpDiseaseTypeDeviceType {
  /** 通用字段：编码 */
  code = '';

  /** 设施设备类id【】 */
  deviceTypeId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 故障类型id【】 */
  opDiseaseTypeId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpDiseaseTypeLevel {
  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  detail = '';

  /** 附件id【】 */
  docInfoId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 故障类型id【】 */
  opDiseaseTypeId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpDiseaseTypeLevelDiseaseCause {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 故障原因id【】 */
  opDiseaseCauseId = undefined;

  /** 故障类型等级id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpDiseaseTypeStructureType {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 故障类型id【】 */
  opDiseaseTypeId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间分类【】 */
  structureTypes = '';
}

class OpEmergency {
  /** 事故原因【】 */
  accidentReason = '';

  /** 事故车数【】 */
  accidentVehicle = undefined;

  /** 事件因素【多选以,相隔】 */
  attachedFactor = '';

  /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
  cameraId = '';

  /** 造成拥堵【】 */
  causeBlocking = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处理完成时间【】 */
  dealTime = '';

  /** 死亡人数【】 */
  deathToll = undefined;

  /** 事件描述【】 */
  detail = '';

  /** 告警设备id【】 */
  deviceId = undefined;

  /** 空间方向【】 */
  direction = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 是否影响对向车道【】 */
  effectOppositeLane = false;

  /** 事件结束时间【】 */
  emergencyEndTime = '';

  /** 事件解除时间【】 */
  emergencyFinishTime = '';

  /** 事件开始时间【】 */
  emergencyStartTime = '';

  /** 事件类型编码【】 */
  emergencyTypeCode = '';

  /** 结束里程号id【】 */
  endMileageId = undefined;

  /** 结束里程号名称【】 */
  endMileageName = '';

  /** 事件分类id【取事件小类】 */
  eventCategoryId = undefined;

  /** 事件分类名称【】 */
  eventCategoryName = '';

  /** 归档时间【】 */
  finishDate = '';

  /** 受伤人数【】 */
  injuriesToll = undefined;

  /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
  laneStructureId = '';

  /** 事件等级【】 */
  levelCode = '';

  /** 涉事车牌【】 */
  licensePlateInvolved = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 里称号【】 */
  mileage = '';

  /** 里程号id【】 */
  mileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 占用车道【】 */
  occupiedLane = undefined;

  /** 发生时间【】 */
  occurTime = '';

  /** 事件类型id【】 */
  opEmergencyTypeId = undefined;

  /** 事件工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 上报用户id【】 */
  reporterId = undefined;

  /** 现场情况【】 */
  sceneSituation = '';

  /** 事件来源id【】 */
  sourceId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 事件来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 事件状态【】 */
  status = '';

  /** 空间id【】 */
  structureId = undefined;

  /** 空间名称【】 */
  structureName = '';

  /** 空间上级id【】 */
  structureParentId = undefined;

  /** 特殊空间id【】 */
  structureSpecialId = undefined;

  /** 有无边坡【】 */
  useSide = false;

  /** 视频文件id【】 */
  videoDocInfoId = undefined;
}

class OpEmergency0 {
  /** 事故原因【】 */
  accidentReason = '';

  /** 事故车数【】 */
  accidentVehicle = undefined;

  /** 事件因素【多选以,相隔】 */
  attachedFactor = '';

  /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
  cameraId = '';

  /** 造成拥堵【】 */
  causeBlocking = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处理完成时间【】 */
  dealTime = '';

  /** 死亡人数【】 */
  deathToll = undefined;

  /** 事件描述【】 */
  detail = '';

  /** 告警设备id【】 */
  deviceId = undefined;

  /** 空间方向【】 */
  direction = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 是否影响对向车道【】 */
  effectOppositeLane = false;

  /** 事件结束时间【】 */
  emergencyEndTime = '';

  /** 事件解除时间【】 */
  emergencyFinishTime = '';

  /** 事件开始时间【】 */
  emergencyStartTime = '';

  /** 事件类型编码【】 */
  emergencyTypeCode = '';

  /** 结束里程号id【】 */
  endMileageId = undefined;

  /** 结束里程号名称【】 */
  endMileageName = '';

  /** 结束时间 */
  endTime = '';

  /** 事件分类id【取事件小类】 */
  eventCategoryId = undefined;

  /** 事件分类名称【】 */
  eventCategoryName = '';

  /** 归档时间【】 */
  finishDate = '';

  /** 记录ID */
  id = undefined;

  /** 受伤人数【】 */
  injuriesToll = undefined;

  /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
  laneStructureId = '';

  /** 事件等级【】 */
  levelCode = '';

  /** 涉事车牌【】 */
  licensePlateInvolved = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 里称号【】 */
  mileage = '';

  /** 里程号id【】 */
  mileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 占用车道【】 */
  occupiedLane = undefined;

  /** 发生时间【】 */
  occurTime = '';

  /** 事件类型id【】 */
  opEmergencyTypeId = undefined;

  /** 事件工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 上报用户id【】 */
  reporterId = undefined;

  /** 现场情况【】 */
  sceneSituation = '';

  /** 事件来源id【】 */
  sourceId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 事件来源类型【】 */
  sourceType = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 事件状态【】 */
  status = '';

  /** 空间id【】 */
  structureId = undefined;

  /** 空间名称【】 */
  structureName = '';

  /** 空间上级id【】 */
  structureParentId = undefined;

  /** 特殊空间id【】 */
  structureSpecialId = undefined;

  /** 有无边坡【】 */
  useSide = false;

  /** 视频文件id【】 */
  videoDocInfoId = undefined;
}

class OpEmergency1 {
  /** 事故原因【】 */
  accidentReason = '';

  /** 事故车数【】 */
  accidentVehicle = undefined;

  /** 事件因素【多选以,相隔】 */
  attachedFactor = '';

  /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
  cameraId = '';

  /** 造成拥堵【】 */
  causeBlocking = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处理完成时间【】 */
  dealTime = '';

  /** 死亡人数【】 */
  deathToll = undefined;

  /** 事件描述【】 */
  detail = '';

  /** 告警设备id【】 */
  deviceId = undefined;

  /** 空间方向【】 */
  direction = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 是否影响对向车道【】 */
  effectOppositeLane = false;

  /** 事件结束时间【】 */
  emergencyEndTime = '';

  /** 事件解除时间【】 */
  emergencyFinishTime = '';

  /** 事件开始时间【】 */
  emergencyStartTime = '';

  /** 事件类型编码【】 */
  emergencyTypeCode = '';

  /** 结束里程号id【】 */
  endMileageId = undefined;

  /** 结束里程号名称【】 */
  endMileageName = '';

  /** 事件分类id【取事件小类】 */
  eventCategoryId = undefined;

  /** 事件分类名称【】 */
  eventCategoryName = '';

  /** 归档时间【】 */
  finishDate = '';

  /** 受伤人数【】 */
  injuriesToll = undefined;

  /** 线路名称 */
  laneName = '';

  /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
  laneStructureId = '';

  /** 事件等级【】 */
  levelCode = '';

  /** 涉事车牌【】 */
  licensePlateInvolved = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 里称号【】 */
  mileage = '';

  /** 里程号id【】 */
  mileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 占用车道【】 */
  occupiedLane = undefined;

  /** 发生时间【】 */
  occurTime = '';

  /** 事件类型id【】 */
  opEmergencyTypeId = undefined;

  /** 事件工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 上报用户id【】 */
  reporterId = undefined;

  /** 道路方向 */
  roadDirection = '';

  /** 道路名称 */
  roadName = '';

  /** 现场情况【】 */
  sceneSituation = '';

  /** 事件来源id【】 */
  sourceId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 事件来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 事件状态【】 */
  status = '';

  /** 空间id【】 */
  structureId = undefined;

  /** 空间名称【】 */
  structureName = '';

  /** 空间上级id【】 */
  structureParentId = undefined;

  /** 特殊空间id【】 */
  structureSpecialId = undefined;

  /** 有无边坡【】 */
  useSide = false;

  /** 视频文件id【】 */
  videoDocInfoId = undefined;
}

class OpEmergency2 {
  /** 事故原因【】 */
  accidentReason = '';

  /** 事故车数【】 */
  accidentVehicle = undefined;

  /** 事件因素【多选以,相隔】 */
  attachedFactor = '';

  /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
  cameraId = '';

  /** 造成拥堵【】 */
  causeBlocking = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处理完成时间【】 */
  dealTime = '';

  /** 死亡人数【】 */
  deathToll = undefined;

  /** 事件描述【】 */
  detail = '';

  /** 告警设备id【】 */
  deviceId = undefined;

  /** 空间方向【】 */
  direction = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 是否影响对向车道【】 */
  effectOppositeLane = false;

  /** 事件结束时间【】 */
  emergencyEndTime = '';

  /** 事件解除时间【】 */
  emergencyFinishTime = '';

  /** 事件开始时间【】 */
  emergencyStartTime = '';

  /** 事件类型编码【】 */
  emergencyTypeCode = '';

  /** 结束里程号id【】 */
  endMileageId = undefined;

  /** 结束里程号名称【】 */
  endMileageName = '';

  /** 事件分类id【取事件小类】 */
  eventCategoryId = undefined;

  /** 事件分类名称【】 */
  eventCategoryName = '';

  /** 归档时间【】 */
  finishDate = '';

  /** 受伤人数【】 */
  injuriesToll = undefined;

  /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
  laneStructureId = '';

  /** 事件等级【】 */
  levelCode = '';

  /** 涉事车牌【】 */
  licensePlateInvolved = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 里称号【】 */
  mileage = '';

  /** 里程号id【】 */
  mileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 占用车道【】 */
  occupiedLane = undefined;

  /** 发生时间【】 */
  occurTime = '';

  /** 事件类型id【】 */
  opEmergencyTypeId = undefined;

  /** 事件工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 上报用户id【】 */
  reporterId = undefined;

  /** 现场情况【】 */
  sceneSituation = '';

  /** 事件来源id【】 */
  sourceId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 事件来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 事件状态【】 */
  status = '';

  /** 空间id【】 */
  structureId = undefined;

  /** 空间名称【】 */
  structureName = '';

  /** 空间上级id【】 */
  structureParentId = undefined;

  /** 特殊空间id【】 */
  structureSpecialId = undefined;

  /** 有无边坡【】 */
  useSide = false;

  /** 视频文件id【】 */
  videoDocInfoId = undefined;
}

class OpEmergencyCountStatusDto {
  /** 工单数量 */
  count = undefined;

  /** 工单状态 */
  opEmergencyStatus = '';

  /** 工单状态名称 */
  opEmergencyStatusName = '';
}

class OpEmergencyOrder {
  /** 通用字段：编码 */
  code = '';

  /** 派单时间【】 */
  dispatchTime = '';

  /** 派单人id【】 */
  dispatchUserId = undefined;

  /** 应急工单分类【救援、巡视、养护、外协】 */
  emergencyOrderClass = '';

  /** 结束里程名称【】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 结束时间【】 */
  endTime = '';

  /** 作业车辆id【】 */
  equipmentId = undefined;

  /** 处置照片/视频【】 */
  handleDocId = undefined;

  /** 处置描述【】 */
  handleRemark = '';

  /** 作业车辆车牌号【】 */
  licensePlate = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 通用字段：名称 */
  name = '';

  /** 现场照片/视频【】 */
  opEmergencyDocId = undefined;

  /** 作业进度节点【】 */
  opEmergencyNode = undefined;

  /** 作业位置【】 */
  opEmergencyPosition = '';

  /** 作业状态【】 */
  opEmergencyStatus = '';

  /** 作业类型【】 */
  opEmergencyType = '';

  /** 工单编号【】 */
  opOrderId = undefined;

  /** 同行人员【】 */
  personId = undefined;

  /** 要求结束时间【】 */
  planEndTime = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 到达照片/视频【】 */
  reachDocId = undefined;

  /** 到达时间【】 */
  reachTime = '';

  /** 接单备注【】 */
  receiveRemark = '';

  /** 接单时间【】 */
  receiveTime = '';

  /** 接单人id【】 */
  receiveUserId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注说明【】 */
  remark = '';

  /** 来源单号【】 */
  sourceNum = '';

  /** 开始里程名称【】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间分解id【】 */
  structureId = undefined;

  /** 空间分解名称【路段名称】 */
  structureName = '';
}

class OpEmergencyOrderCalendarReqDto {
  /** 结束时间 */
  endTime = '';

  /** 项目id */
  projectId = undefined;

  /** 开始时间 */
  startTime = '';
}

class OpEmergencyOrderCalendarResDto {
  /** 运营车辆Id */
  equipmentId = undefined;

  /** 车牌号 */
  licensePlate = '';

  /** 工单列表 */
  opEmergencyOrderList = [];

  /** 接单人Id */
  receiveUserId = undefined;

  /** 接单人员名称 */
  receiveUserName = '';
}

class OpEmergencyOrderDiscontinueVo {
  /** 应急工单id */
  id = undefined;

  /** 原因说明 */
  remark = '';
}

class OpEmergencyOrderDisposeVo {
  /** 结束时间【】 */
  endTime = '';

  /** 处置照片/视频【】 */
  handleDocId = undefined;

  /** 处置描述【】 */
  handleRemark = '';

  /** 应急工单id */
  id = undefined;
}

class OpEmergencyOrderDto {
  /** 通用字段：编码 */
  code = '';

  /** 中止节点【】 */
  discontinueNode = undefined;

  /** 中止节点名称【】 */
  discontinueNodeName = '';

  /** 中止原因说明【】 */
  discontinueReason = '';

  /** 中止时间【】 */
  discontinueTime = '';

  /** 中止操作人id【】 */
  discontinueUserId = undefined;

  /** 中止操作人名称【】 */
  discontinueUserName = '';

  /** 派单时间【】 */
  dispatchTime = '';

  /** 派单人id【】 */
  dispatchUserId = undefined;

  /** 派单人名称【】 */
  dispatchUserName = '';

  /** 应急工单分类【救援、巡视、养护、外协】 */
  emergencyOrderClass = '';

  /** 结束里程桩号 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 结束时间【】 */
  endTime = '';

  /** 作业车辆id【】 */
  equipmentId = undefined;

  /** 处置照片/视频【】 */
  handleDocId = undefined;

  /** 处置描述【】 */
  handleRemark = '';

  /** 作业车辆车牌号【】 */
  licensePlate = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 通用字段：名称 */
  name = '';

  /** 现场照片/视频【】 */
  opEmergencyDocId = undefined;

  /** 作业进度节点【】 */
  opEmergencyNode = undefined;

  /** 作业节点名称【】 */
  opEmergencyNodeName = '';

  /** 作业位置【】 */
  opEmergencyPosition = '';

  /** 作业状态【】 */
  opEmergencyStatus = '';

  /** 作业状态名称【】 */
  opEmergencyStatusName = '';

  /** 作业类型【】 */
  opEmergencyType = '';

  /** 作业类型名称【】 */
  opEmergencyTypeName = '';

  /** 工单编号【】 */
  opOrderId = undefined;

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 班组名称【】 */
  opWorkingTeamName = '';

  /** 执行人id【】 */
  operatorId = undefined;

  /** 执行人名称【当前责任人】 */
  operatorName = '';

  /** 同行人员【】 */
  personId = undefined;

  /** 同行人员 */
  personList = [];

  /** 要求结束时间【】 */
  planEndTime = '';

  /** 作业进度节点 */
  processNode = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 到达照片/视频【】 */
  reachDocId = undefined;

  /** 到达时间【】 */
  reachTime = '';

  /** 接单备注【】 */
  receiveRemark = '';

  /** 接单时间【】 */
  receiveTime = '';

  /** 接单人id【】 */
  receiveUserId = undefined;

  /** 接单人名称 */
  receiveUserName = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注说明【】 */
  remark = '';

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源类型名称 */
  sourceName = '';

  /** 来源单号【】 */
  sourceNum = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 开始里程桩号 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间分解id【】 */
  structureId = undefined;

  /** 空间分解名称【路段名称】 */
  structureName = '';
}

class OpEmergencyOrderLog {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 应急工单id【】 */
  opEmergencyOrderId = undefined;

  /** 操作【】 */
  operate = '';

  /** 操作节点【】 */
  operateNode = undefined;

  /** 操作时间【】 */
  operateTime = '';

  /** 操作人id【】 */
  operateUserId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注说明【】 */
  remark = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEmergencyOrderLogDto {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 应急工单id【】 */
  opEmergencyOrderId = undefined;

  /** 操作【】 */
  operate = '';

  /** 操作节点【】 */
  operateNode = undefined;

  /** 操作节点名称 */
  operateNodeName = '';

  /** 操作时间【】 */
  operateTime = '';

  /** 操作人id【】 */
  operateUserId = undefined;

  /** 操作人名称 */
  operateUserName = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注说明【】 */
  remark = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEmergencyOrderPerson {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 应急工单id【】 */
  oeoId = undefined;

  /** 人员id【】 */
  personId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEmergencyOrderReachVo {
  /** 应急工单id */
  id = undefined;

  /** 到达照片/视频【】 */
  reachDocId = undefined;

  /** 到达时间【】 */
  reachTime = '';
}

class OpEmergencyOrderReceiveVo {
  /** 作业车辆id【】 */
  equipmentId = undefined;

  /** 应急工单id */
  id = undefined;

  /** 作业车辆车牌号【】 */
  licensePlate = '';

  /** 同行人员id【】 */
  personIds = [];

  /** 接单备注【】 */
  receiveRemark = '';
}

class OpEmergencyOrderSaveVo {
  /** 发起时间【】 */
  applyDate = '';

  /** 发起人ID【】 */
  applyUserId = undefined;

  /** 业务表单类型【业务表单类型】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 是否超时【】 */
  delay = false;

  /** 派单时间【】 */
  dispatchTime = '';

  /** 派单人id【】 */
  dispatchUserId = undefined;

  /** 应急工单分类【救援、巡视、养护、外协】 */
  emergencyOrderClass = '';

  /** 实际结束时间【】 */
  endDate = '';

  /** 结束里程名称【】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 结束时间【】 */
  endTime = '';

  /** 作业车辆id【】 */
  equipmentId = undefined;

  /** 处置照片/视频【】 */
  handleDocId = undefined;

  /** 处置描述【】 */
  handleRemark = '';

  /** 记录ID */
  id = undefined;

  /** 作业车辆车牌号【】 */
  licensePlate = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 大字符串【】 */
  metadata = '';

  /** 通用字段：名称 */
  name = '';

  /** 现场照片/视频【】 */
  opEmergencyDocId = undefined;

  /** 作业进度节点【】 */
  opEmergencyNode = undefined;

  /** 作业位置【】 */
  opEmergencyPosition = '';

  /** 作业状态【】 */
  opEmergencyStatus = '';

  /** 作业类型【】 */
  opEmergencyType = '';

  /** 工单编号【】 */
  opOrderId = undefined;

  /** 预案策略id */
  opStrategyBodyId = undefined;

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 执行人id【】 */
  operatorId = undefined;

  /** 工单类型【】 */
  orderType = '';

  /** 组织ID【】 */
  orgId = undefined;

  /** 同行人员【】 */
  personId = undefined;

  /** 计划结束时间【】 */
  planEndDate = '';

  /** 要求结束时间【】 */
  planEndTime = '';

  /** 计划开始时间【】 */
  planStartDate = '';

  /** 流程体ID【】 */
  processBodyId = undefined;

  /** 流程ID【】 */
  processId = '';

  /** 流程模板ID【】 */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 到达照片/视频【】 */
  reachDocId = undefined;

  /** 到达时间【】 */
  reachTime = '';

  /** 接单备注【】 */
  receiveRemark = '';

  /** 接单时间【】 */
  receiveTime = '';

  /** 接单人id【】 */
  receiveUserId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注说明【】 */
  remark = '';

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 来源类型【】 */
  sourceType = '';

  /** 实际开始时间【】 */
  startDate = '';

  /** 开始里程名称【】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态【】 */
  status = '';

  /** 空间分解id【】 */
  structureId = undefined;

  /** 空间分解名称【路段名称】 */
  structureName = '';

  /** 是否使用流程【】 */
  useProcess = false;
}

class OpEmergencyOrderStatVo {
  /** 项目Id【】 */
  projectId = undefined;

  /** 道路类型【】 */
  roadType = '';
}

class OpEmergencyOrderTransferVo {
  /** 应急工单id */
  ids = [];

  /** 目标班组id【】 */
  opWorkingTeamId = undefined;

  /** 目标执行人id【】 */
  operatorId = undefined;
}

class OpEmergencyOrderVo {
  /** 空间分解属性类型 */
  attribute = '';

  /** 结束时间 */
  endTime = '';

  /** 是否闭环【】 */
  isClose = undefined;

  /** 作业状态【】 */
  opEmergencyStatus = [];

  /** 作业类型【】 */
  opEmergencyType = '';

  /** 实施班组【】 */
  opWorkingTeamId = undefined;

  /** 执行人id【】 */
  operatorId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源类型【】 */
  sourceType = '';

  /** 开始时间 */
  startTime = '';

  /** 空间分解id【路段名称】 */
  structureId = undefined;

  /** 模糊查询【作业单名称、当前责任人、来源单号】 */
  vague = '';
}

class OpEmergencyPageListDto {
  /** 事故原因【】 */
  accidentReason = '';

  /** 事故车数【】 */
  accidentVehicle = undefined;

  /** 事件因素【多选以,相隔】 */
  attachedFactor = '';

  /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
  cameraId = '';

  /** 摄像头id列表 */
  cameraIds = [];

  /** 摄像头列表 */
  cameraList = [];

  /** 事件分类ids */
  categoryId = '';

  /** 事件分类id列表 */
  categoryIds = [];

  /** 造成拥堵【】 */
  causeBlocking = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处理工单 */
  dealOrderCount = undefined;

  /** 处理完成时间【】 */
  dealTime = '';

  /** 死亡人数【】 */
  deathToll = undefined;

  /** 事件描述【】 */
  detail = '';

  /** 告警设备 */
  device = new Device();

  /** 告警设备id【】 */
  deviceId = undefined;

  /** 空间方向【】 */
  direction = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 文件名 */
  docName = '';

  /** 是否影响对向车道【】 */
  effectOppositeLane = false;

  /** 事件结束时间【】 */
  emergencyEndTime = '';

  /** 事件解除时间【】 */
  emergencyFinishTime = '';

  /** 事件开始时间【】 */
  emergencyStartTime = '';

  /** 事件类型编码【】 */
  emergencyTypeCode = '';

  /** 结束里程号id【】 */
  endMileageId = undefined;

  /** 结束里程号名称【】 */
  endMileageName = '';

  /** 事件分类id【取事件小类】 */
  eventCategoryId = undefined;

  /** 事件分类名称【】 */
  eventCategoryName = '';

  /** 归档时间【】 */
  finishDate = '';

  /** 受伤人数【】 */
  injuriesToll = undefined;

  /** 所在车道名称 */
  laneName = '';

  /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
  laneStructureId = '';

  /** 车道id列表 */
  laneStructureIds = [];

  /** 事件等级【】 */
  levelCode = '';

  /** 涉事车牌【】 */
  licensePlateInvolved = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 里称号【】 */
  mileage = '';

  /** 里程号id【】 */
  mileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 占用车道【】 */
  occupiedLane = undefined;

  /** 发生时间【】 */
  occurTime = '';

  /** 告警信息 */
  opAlertInfoDto = new OpAlertInfoDto();

  /** 事件类型id【】 */
  opEmergencyTypeId = undefined;

  /** 事件工单id【】 */
  opOrderId = undefined;

  /** 工单类型统计 */
  orderTypeStatisticsList = [];

  /** 调度人员 */
  personCount = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 上报用户id【】 */
  reporterId = undefined;

  /** 上报人名称 */
  reporterName = '';

  /** 路段方向名称 */
  roadDirection = '';

  /** 路段方向id */
  roadDirectionId = undefined;

  /** 路段id */
  roadId = undefined;

  /** 路段名称 */
  roadName = '';

  /** 现场环境 */
  sceneAmbience = new OpEmergencySceneAmbienceDto();

  /** 现场情况【】 */
  sceneSituation = '';

  /** 事件来源id【】 */
  sourceId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 事件来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 事件状态【】 */
  status = '';

  /** 空间id【】 */
  structureId = undefined;

  /** 空间名称【】 */
  structureName = '';

  /** 空间上级id【】 */
  structureParentId = undefined;

  /** 特殊空间id【】 */
  structureSpecialId = undefined;

  /** 有无边坡【】 */
  useSide = false;

  /** 调度车辆 */
  vehicleCount = undefined;

  /** 视频文件id【】 */
  videoDocInfoId = undefined;
}

class OpEmergencyPageListParamDto {
  /** 空间分解属性类型 */
  attribute = '';

  /** 伤亡情况 */
  casualties = false;

  /** 结束时间 */
  endTime = '';

  /** 事故分类ID */
  eventCategoryId = undefined;

  /** 事件等级 */
  levelCode = '';

  /** 项目ID */
  projectId = undefined;

  /** 路段id */
  roadId = undefined;

  /** 来源类型 */
  roadType = '';

  /** 来源id */
  sourceId = undefined;

  /** 来源类型 */
  sourceType = '';

  /** 开始时间 */
  startTime = '';

  /** 状态 */
  status = '';

  /** 空间分解id列表 */
  structureIds = [];

  /** 模糊查询 */
  vagueQuery = '';
}

class OpEmergencyPlan {
  /** 通用字段：编码 */
  code = '';

  /** 备注【】 */
  detail = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 预案类型【】 */
  emergencyPlanType = '';

  /** 通用字段：名称 */
  name = '';

  /** 关联事件类型id【】 */
  opEmergencyTypeId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 预案目的【】 */
  purpose = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 适用范围【】 */
  scope = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 创建人【】 */
  sysUserId = undefined;
}

class OpEmergencyPlan0 {
  /** 通用字段：编码 */
  code = '';

  /** 创建人 */
  creator = new SysUser();

  /** 备注【】 */
  detail = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 预案类型【】 */
  emergencyPlanType = '';

  /** 通用字段：名称 */
  name = '';

  /** 关联事件类型id【】 */
  opEmergencyTypeId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 预案目的【】 */
  purpose = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 适用范围【】 */
  scope = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 创建人【】 */
  sysUserId = undefined;
}

class OpEmergencyPlan1 {
  /** 通用字段：编码 */
  code = '';

  /** 备注【】 */
  detail = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 预案类型【】 */
  emergencyPlanType = '';

  /** 通用字段：名称 */
  name = '';

  /** 关联事件类型id【】 */
  opEmergencyTypeId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 预案目的【】 */
  purpose = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 适用范围【】 */
  scope = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 创建人【】 */
  sysUserId = undefined;
}

class OpEmergencyPlanEmergencyType {
  /** 通用字段：编码 */
  code = '';

  /** 告警类型编码（字典）【关联告警的字典】 */
  emergencyTypeCode = '';

  /** 通用字段：名称 */
  name = '';

  /** 应急预案id【】 */
  opEmergencyPlanId = undefined;

  /** 事件分类id【】 */
  opEmergencyTypeId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEmergencyPlanGetStepDto {
  /** 预案内容 */
  content = '';

  /** 关联设备列表 */
  deviceList = [];
}

class OpEmergencyPlanStep {
  /** 通用字段：编码 */
  code = '';

  /** 步骤内容【】 */
  content = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 事件预案id【】 */
  opEmergencyPlanId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEmergencyPlanStepDevice {
  /** 通用字段：编码 */
  code = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 事件预案步骤id【】 */
  opEmergencyPlanStepId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEmergencyPlanStepDto {
  /** 预案内容 */
  content = '';

  /** 关联设备id列表 */
  deviceIdList = [];
}

class OpEmergencySaveDto {
  /** 事故原因【】 */
  accidentReason = '';

  /** 事故车数【】 */
  accidentVehicle = undefined;

  /** 事件因素【多选以,相隔】 */
  attachedFactor = '';

  /** 关联摄像头【存储多个摄像头id，通过逗号分隔】 */
  cameraId = '';

  /** 摄像头id列表 */
  cameraIds = [];

  /** 造成拥堵【】 */
  causeBlocking = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处理完成时间【】 */
  dealTime = '';

  /** 死亡人数【】 */
  deathToll = undefined;

  /** 事件描述【】 */
  detail = '';

  /** 告警设备id【】 */
  deviceId = undefined;

  /** 空间方向【】 */
  direction = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 是否影响对向车道【】 */
  effectOppositeLane = false;

  /** 事件结束时间【】 */
  emergencyEndTime = '';

  /** 事件解除时间【】 */
  emergencyFinishTime = '';

  /** 事件开始时间【】 */
  emergencyStartTime = '';

  /** 事件类型编码【】 */
  emergencyTypeCode = '';

  /** 结束里程号id【】 */
  endMileageId = undefined;

  /** 结束里程号名称【】 */
  endMileageName = '';

  /** 事件分类id【取事件小类】 */
  eventCategoryId = undefined;

  /** 事件分类名称【】 */
  eventCategoryName = '';

  /** 归档时间【】 */
  finishDate = '';

  /** 记录ID */
  id = undefined;

  /** 受伤人数【】 */
  injuriesToll = undefined;

  /** 所在车道【多个空间分解5级节点id，用逗号分隔】 */
  laneStructureId = '';

  /** 车道id列表 */
  laneStructureIds = [];

  /** 事件等级【】 */
  levelCode = '';

  /** 涉事车牌【】 */
  licensePlateInvolved = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 里称号【】 */
  mileage = '';

  /** 里程号id【】 */
  mileageId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 占用车道【】 */
  occupiedLane = undefined;

  /** 发生时间【】 */
  occurTime = '';

  /** 事件类型id【】 */
  opEmergencyTypeId = undefined;

  /** 事件工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 上报人名称 */
  reportUserName = '';

  /** 上报用户id【】 */
  reporterId = undefined;

  /** 现场情况【】 */
  sceneSituation = '';

  /** 事件来源id【】 */
  sourceId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 事件来源类型【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 事件状态【】 */
  status = '';

  /** 空间id【】 */
  structureId = undefined;

  /** 空间名称【】 */
  structureName = '';

  /** 空间上级id【】 */
  structureParentId = undefined;

  /** 特殊空间id【】 */
  structureSpecialId = undefined;

  /** 有无边坡【】 */
  useSide = false;

  /** 视频文件id【】 */
  videoDocInfoId = undefined;
}

class OpEmergencySceneAmbienceDto {
  /** 一氧化碳浓度 */
  co = undefined;

  /** 湿度 */
  humidity = undefined;

  /** 温度 */
  temperature = undefined;

  /** 可见度 */
  vi = undefined;

  /** 风向 */
  windDirection = undefined;

  /** 风速 */
  windSpeed = undefined;
}

class OpEmergencyStatistics {
  /** 空间属性 */
  attribute = '';

  /** 应急工单分类【救援、巡视、养护、外协】 */
  emergencyOrderClass = '';

  /** 结束时间 */
  endTime = '';

  /** 项目id */
  projectId = undefined;

  /** 来源id */
  sourceId = undefined;

  /** 来源类型 */
  sourceType = '';

  /** 开始时间 */
  startTime = '';
}

class OpEmergencyStatusStatDto {
  /** 进行中工单数量 */
  count = undefined;

  /** 工单类型 */
  orderType = '';

  /** 工单类型名称 */
  orderTypeName = '';
}

class OpEmergencyTeamAllocation {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** 通用字段：名称 */
  name = '';

  /** 组织编码【】 */
  orgCode = '';

  /** 组织名称【】 */
  orgName = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;
}

class OpEmergencyType {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEmployeeType {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 人员id【】 */
  personId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEncAndUser {
  /** 通用字段：编码 */
  code = '';

  /** 通知配置id【】 */
  encId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 用户id【】 */
  userId = undefined;
}

class OpEquipment {
  /** 撤销人id【】 */
  abatorId = undefined;

  /** 入账日期【】 */
  accountingDate = '';

  /** 资产编号【】 */
  assetNumber = '';

  /** 资产归属(字典code)【】 */
  assetOwnership = '';

  /** 品牌【】 */
  brand = '';

  /** 物资标准ID【】 */
  categoryStandardsId = undefined;

  /** 物资标准ID(父级节点)【】 */
  categoryStandardsParentId = undefined;

  /** 类型id */
  categoryStandardsTopId = '';

  /** 车架识别号【】 */
  chassisIdentificationNumber = '';

  /** 通用字段：编码 */
  code = '';

  /** 逻辑删除标识【逻辑删除标识】 */
  deleteFlag = undefined;

  /** 设备图片【】 */
  docId = undefined;

  /** 发动机号码【】 */
  engineNumber = '';

  /** 燃油类型（字典code）【】 */
  fuelType = '';

  /** 是否绿本【】 */
  greenOrNot = undefined;

  /** 记录ID */
  id = undefined;

  /** 入库单号 */
  inWarehouseCode = '';

  /** 租期结束【】 */
  leaseEnd = '';

  /** 租期开始【】 */
  leaseStart = '';

  /** 车牌【】 */
  licensePlate = '';

  /** 生产厂家【】 */
  manufacturer = '';

  /** 通用字段：名称 */
  name = '';

  /** 净值【】 */
  netValue = undefined;

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 所属平台组织【】 */
  orgId = undefined;

  /** 原值【】 */
  originalValue = undefined;

  /** 产地【】 */
  placeOfOrigin = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 注册日期【】 */
  registrationDate = '';

  /** 备注【】 */
  remarks = '';

  /** 完好状态【】 */
  soundCondition = '';

  /** 规格型号【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【】 */
  stationId = undefined;

  /** 库存数量【】 */
  stockQuantity = undefined;

  /** 状态【】 */
  storageStatus = '';

  /** 单位【】 */
  unit = '';
}

class OpEquipment0 {
  /** 撤销人id【】 */
  abatorId = undefined;

  /** 入账日期【】 */
  accountingDate = '';

  /** 资产编号【】 */
  assetNumber = '';

  /** 资产归属(字典code)【】 */
  assetOwnership = '';

  /** 品牌【】 */
  brand = '';

  /** 物资标准ID【】 */
  categoryStandardsId = undefined;

  /** 物资标准 */
  categoryStandardsName = '';

  /** 物资标准ID(父级节点)【】 */
  categoryStandardsParentId = undefined;

  /** 物资标准(父级节点) */
  categoryStandardsParentName = '';

  /** 类型id */
  categoryStandardsTopId = '';

  /** 车架识别号【】 */
  chassisIdentificationNumber = '';

  /** 通用字段：编码 */
  code = '';

  /** 逻辑删除标识【逻辑删除标识】 */
  deleteFlag = undefined;

  /** 设备图片【】 */
  docId = undefined;

  /** 发动机号码【】 */
  engineNumber = '';

  /** 燃油类型（字典code）【】 */
  fuelType = '';

  /** 是否绿本【】 */
  greenOrNot = undefined;

  /** 入库单号 */
  inWarehouseCode = '';

  /** 是否调入 */
  isTransferred = false;

  /** 纬度 */
  latitude = '';

  /** 租期结束【】 */
  leaseEnd = '';

  /** 租期开始【】 */
  leaseStart = '';

  /** 车牌【】 */
  licensePlate = '';

  /** 经度 */
  longitude = '';

  /** 生产厂家【】 */
  manufacturer = '';

  /** 通用字段：名称 */
  name = '';

  /** 净值【】 */
  netValue = undefined;

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 所属平台组织【】 */
  orgId = undefined;

  /** 原值【】 */
  originalValue = undefined;

  /** 图片列表 */
  pictureList = [];

  /** 产地【】 */
  placeOfOrigin = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 注册日期【】 */
  registrationDate = '';

  /** 备注【】 */
  remarks = '';

  /** 完好状态【】 */
  soundCondition = '';

  /** 规格型号【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【】 */
  stationId = undefined;

  /** 库存数量【】 */
  stockQuantity = undefined;

  /** 状态【】 */
  storageStatus = '';

  /** 设备类型（device或car或material） */
  type = '';

  /** 单位【】 */
  unit = '';

  /** 用户 */
  userList = [];
}

class OpEquipment1 {
  /** 撤销人id【】 */
  abatorId = undefined;

  /** 入账日期【】 */
  accountingDate = '';

  /** 资产编号【】 */
  assetNumber = '';

  /** 资产归属(字典code)【】 */
  assetOwnership = '';

  /** 品牌【】 */
  brand = '';

  /** 物资标准ID【】 */
  categoryStandardsId = undefined;

  /** 物资标准ID(父级节点)【】 */
  categoryStandardsParentId = undefined;

  /** 类型id */
  categoryStandardsTopId = '';

  /** 车架识别号【】 */
  chassisIdentificationNumber = '';

  /** 通用字段：编码 */
  code = '';

  /** 逻辑删除标识【逻辑删除标识】 */
  deleteFlag = undefined;

  /** 设备图片【】 */
  docId = undefined;

  /** 发动机号码【】 */
  engineNumber = '';

  /** 燃油类型（字典code）【】 */
  fuelType = '';

  /** 是否绿本【】 */
  greenOrNot = undefined;

  /** 入库单号 */
  inWarehouseCode = '';

  /** 租期结束【】 */
  leaseEnd = '';

  /** 租期开始【】 */
  leaseStart = '';

  /** 车牌【】 */
  licensePlate = '';

  /** 生产厂家【】 */
  manufacturer = '';

  /** 通用字段：名称 */
  name = '';

  /** 净值【】 */
  netValue = undefined;

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 所属平台组织【】 */
  orgId = undefined;

  /** 原值【】 */
  originalValue = undefined;

  /** 产地【】 */
  placeOfOrigin = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 注册日期【】 */
  registrationDate = '';

  /** 备注【】 */
  remarks = '';

  /** 完好状态【】 */
  soundCondition = '';

  /** 规格型号【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【】 */
  stationId = undefined;

  /** 库存数量【】 */
  stockQuantity = undefined;

  /** 状态【】 */
  storageStatus = '';

  /** 单位【】 */
  unit = '';
}

class OpEquipmentDelivery {
  /** 材料名称id【】 */
  categoryStandardsId = undefined;

  /** 设备类型id【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 结束时间 */
  endTime = '';

  /** 模糊搜索字段【】 */
  fuzzySearchField = '';

  /** 通用字段：名称 */
  name = '';

  /** 出库清单【】 */
  opEquipmentDeliveryLists = [];

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 出库编号【】 */
  outboundNumber = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 用途【】 */
  purpose = '';

  /** 领取人【】 */
  receiver = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地id【】 */
  stationId = undefined;
}

class OpEquipmentDelivery0 {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 出库清单 */
  opEquipmentDeliveryLists = [];

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 出库编号【】 */
  outboundNumber = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 用途【】 */
  purpose = '';

  /** 领取人【】 */
  receiver = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEquipmentDelivery1 {
  /** 材料名称id【】 */
  categoryStandardsId = undefined;

  /** 设备类型id【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 结束时间 */
  endTime = '';

  /** 模糊搜索字段【】 */
  fuzzySearchField = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 出库清单【】 */
  opEquipmentDeliveryLists = [];

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 出库编号【】 */
  outboundNumber = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 用途【】 */
  purpose = '';

  /** 领取人【】 */
  receiver = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地id【】 */
  stationId = undefined;
}

class OpEquipmentDeliveryList {
  /** 资产编号【】 */
  assetNumber = '';

  /** 设备名称 */
  categoryStandards = '';

  /** 设备名称id【】 */
  categoryStandardsId = undefined;

  /** 设备类型 */
  categoryStandardsParent = '';

  /** 设备类型id【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 出库id【】 */
  opEquipmentDeliveryId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 规格型号【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地id【】 */
  stationId = undefined;

  /** 基地名称 */
  stationName = '';
}

class OpEquipmentVehicles {
  /** 撤销人id【】 */
  abatorId = undefined;

  /** 入账日期【】 */
  accountingDate = '';

  /** 资产编号【】 */
  assetNumber = '';

  /** 资产归属(字典code)【】 */
  assetOwnership = '';

  /** 资产归属导出 */
  assetOwnershipName = '';

  /** 品牌【】 */
  brand = '';

  /** 物资标准ID【】 */
  categoryStandardsId = undefined;

  /** 物资标准ID(父级节点)【】 */
  categoryStandardsParentId = undefined;

  /** 类型id */
  categoryStandardsTopId = '';

  /** 车架识别号【】 */
  chassisIdentificationNumber = '';

  /** 通用字段：编码 */
  code = '';

  /** 逻辑删除标识【逻辑删除标识】 */
  deleteFlag = undefined;

  /** 设备图片【】 */
  docId = undefined;

  /** 发动机号码【】 */
  engineNumber = '';

  /** 物资名称 */
  equipmentName = '';

  /** 物资类型 */
  equipmentTypeName = '';

  /** 燃油类型（字典code）【】 */
  fuelType = '';

  /** 是否绿本【】 */
  greenOrNot = undefined;

  /** 是否绿本【】 */
  greenOrNotName = '';

  /** 入库单号 */
  inWarehouseCode = '';

  /** 租期结束【】 */
  leaseEnd = '';

  /** 租期开始【】 */
  leaseStart = '';

  /** 车牌【】 */
  licensePlate = '';

  /** 生产厂家【】 */
  manufacturer = '';

  /** 通用字段：名称 */
  name = '';

  /** 净值【】 */
  netValue = undefined;

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 所属平台组织【】 */
  orgId = undefined;

  /** 平台组织 */
  orgName = '';

  /** 原值【】 */
  originalValue = undefined;

  /** 产地【】 */
  placeOfOrigin = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 所属标段名称 */
  projectName = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 注册日期【】 */
  registrationDate = '';

  /** 备注【】 */
  remarks = '';

  /** 完好状态【】 */
  soundCondition = '';

  /** 规格型号【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【附件】 */
  stationId = undefined;

  /** 基地名称 */
  stationName = '';

  /** 库存数量【】 */
  stockQuantity = undefined;

  /** 状态【】 */
  storageStatus = '';

  /** 单位【】 */
  unit = '';
}

class OpEquipmentVehicles0 {
  /** 撤销人id【】 */
  abatorId = undefined;

  /** 入账日期【】 */
  accountingDate = '';

  /** 资产编号【】 */
  assetNumber = '';

  /** 资产归属(字典code)【】 */
  assetOwnership = '';

  /** 品牌【】 */
  brand = '';

  /** 物资标准ID【】 */
  categoryStandardsId = undefined;

  /** 物资标准ID(父级节点)【】 */
  categoryStandardsParentId = undefined;

  /** 类型id */
  categoryStandardsTopId = '';

  /** 车架识别号【】 */
  chassisIdentificationNumber = '';

  /** 通用字段：编码 */
  code = '';

  /** 逻辑删除标识【逻辑删除标识】 */
  deleteFlag = undefined;

  /** 设备图片【】 */
  docId = undefined;

  /** 发动机号码【】 */
  engineNumber = '';

  /** 燃油类型（字典code）【】 */
  fuelType = '';

  /** 是否绿本【】 */
  greenOrNot = undefined;

  /** 入库单号 */
  inWarehouseCode = '';

  /** 租期结束【】 */
  leaseEnd = '';

  /** 租期开始【】 */
  leaseStart = '';

  /** 车牌【】 */
  licensePlate = '';

  /** 生产厂家【】 */
  manufacturer = '';

  /** 通用字段：名称 */
  name = '';

  /** 净值【】 */
  netValue = undefined;

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 所属平台组织【】 */
  orgId = undefined;

  /** 原值【】 */
  originalValue = undefined;

  /** 产地【】 */
  placeOfOrigin = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 注册日期【】 */
  registrationDate = '';

  /** 备注【】 */
  remarks = '';

  /** 完好状态【】 */
  soundCondition = '';

  /** 规格型号【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【附件】 */
  stationId = undefined;

  /** 库存数量【】 */
  stockQuantity = undefined;

  /** 状态【】 */
  storageStatus = '';

  /** 单位【】 */
  unit = '';
}

class OpEquipmentVehicles1 {
  /** 撤销人id【】 */
  abatorId = undefined;

  /** 入账日期【】 */
  accountingDate = '';

  /** 资产编号【】 */
  assetNumber = '';

  /** 资产归属(字典code)【】 */
  assetOwnership = '';

  /** 品牌【】 */
  brand = '';

  /** 物资标准ID【】 */
  categoryStandardsId = undefined;

  /** 物资标准ID(父级节点)【】 */
  categoryStandardsParentId = undefined;

  /** 类型id */
  categoryStandardsTopId = '';

  /** 车架识别号【】 */
  chassisIdentificationNumber = '';

  /** 通用字段：编码 */
  code = '';

  /** 逻辑删除标识【逻辑删除标识】 */
  deleteFlag = undefined;

  /** 设备图片【】 */
  docId = undefined;

  /** 发动机号码【】 */
  engineNumber = '';

  /** 燃油类型（字典code）【】 */
  fuelType = '';

  /** 是否绿本【】 */
  greenOrNot = undefined;

  /** 记录ID */
  id = undefined;

  /** 入库单号 */
  inWarehouseCode = '';

  /** 租期结束【】 */
  leaseEnd = '';

  /** 租期开始【】 */
  leaseStart = '';

  /** 车牌【】 */
  licensePlate = '';

  /** 生产厂家【】 */
  manufacturer = '';

  /** 通用字段：名称 */
  name = '';

  /** 净值【】 */
  netValue = undefined;

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 所属平台组织【】 */
  orgId = undefined;

  /** 原值【】 */
  originalValue = undefined;

  /** 产地【】 */
  placeOfOrigin = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 注册日期【】 */
  registrationDate = '';

  /** 备注【】 */
  remarks = '';

  /** 完好状态【】 */
  soundCondition = '';

  /** 规格型号【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【附件】 */
  stationId = undefined;

  /** 库存数量【】 */
  stockQuantity = undefined;

  /** 状态【】 */
  storageStatus = '';

  /** 单位【】 */
  unit = '';
}

class OpEventCaller {
  /** 到达状态（字典表）【】 */
  arrivalState = '';

  /** 通用字段：编码 */
  code = '';

  /** 事件id【】 */
  eventId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 人员id【】 */
  personId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEventNotificationConfiguration {
  /** 通用字段：编码 */
  code = '';

  /** 事件等级code【】 */
  eventLevelCode = '';

  /** 事件类型id【】 */
  eventTypeId = undefined;

  /** 事件类型父类id【】 */
  eventTypeParentId = undefined;

  /** 影响因素【】 */
  influencingFactors = '';

  /** 通知方式（字典）【】 */
  methodNotification = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEventNotificationConfigurationListDto {
  /** 通用字段：编码 */
  code = '';

  /** 事件等级code【】 */
  eventLevelCode = '';

  /** 事件类型id【】 */
  eventTypeId = undefined;

  /** 事件类型名 */
  eventTypeName = '';

  /** 事件类型父类id【】 */
  eventTypeParentId = undefined;

  /** 事件类型父类名 */
  eventTypeParentName = '';

  /** 记录ID */
  id = undefined;

  /** 影响因素【】 */
  influencingFactors = '';

  /** 通知用户 */
  list = [];

  /** 通知方式（字典）【】 */
  methodNotification = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEventNotificationConfigurationListVo {
  /** 事件等级code【】 */
  eventLevelCode = '';

  /** 事件类型id【】 */
  eventTypeId = undefined;

  /** 影响因素【】 */
  influencingFactors = '';

  /** 用户名【】 */
  name = '';

  /** 项目id【】 */
  projectId = '';

  /** 查询 类型 0 类型 1 因素【】 */
  type = '';
}

class OpEventNotificationRecords {
  /** 通知类容【】 */
  classCapacity = '';

  /** 通用字段：编码 */
  code = '';

  /** 通知配置id【】 */
  encId = undefined;

  /** 事件id【】 */
  eventId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 通知用户【】 */
  userId = undefined;
}

class OpEventPublish {
  /** 通用字段：编码 */
  code = '';

  /** 推送描述【】 */
  description = '';

  /** 推送详情列表 */
  detailList = [];

  /** 发布失败原因【】 */
  failReason = '';

  /** 推送简介【】 */
  introduction = '';

  /** 通用字段：名称 */
  name = '';

  /** 推送状态【】 */
  opStatus = '';

  /** 操作用户【】 */
  opUser = '';

  /** 操作用户ID【】 */
  opUserId = undefined;

  /** 项目Id【】 */
  projectId = undefined;

  /** 推送时间【】 */
  publishDate = '';

  /** 推送平台唯一标识【】 */
  publishKey = '';

  /** 推送平台类型【】 */
  publishType = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEventPublishDetail {
  /** 通用字段：编码 */
  code = '';

  /** 发布内容【】 */
  content = '';

  /** 通用字段：名称 */
  name = '';

  /** 推送id【】 */
  opEventPublishId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 来源id（关联报警或事件的 id）【】 */
  sourceId = undefined;

  /** 来源类型（报警或事件）【】 */
  sourceType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpEventPublishReqDto {
  /** 通用字段：编码 */
  code = '';

  /** 推送描述【】 */
  description = '';

  /** 推送详情列表 */
  detailList = [];

  /** 发布失败原因【】 */
  failReason = '';

  /** 记录ID */
  id = undefined;

  /** 推送简介【】 */
  introduction = '';

  /** 通用字段：名称 */
  name = '';

  /** 推送名称或编号 */
  nameOrCode = '';

  /** 推送状态【】 */
  opStatus = '';

  /** 操作用户【】 */
  opUser = '';

  /** 操作用户ID【】 */
  opUserId = undefined;

  /** 项目Id【】 */
  projectId = undefined;

  /** 推送时间【】 */
  publishDate = '';

  /** 推送平台唯一标识【】 */
  publishKey = '';

  /** 推送平台类型【】 */
  publishType = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpGoodsOutStorage {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 出库清单 */
  opGoodsOutStorageLists = [];

  /** 归还清单 */
  opRestitutionLists = [];

  /** 操作人员【】 */
  operator = '';

  /** 操作人员id【】 */
  operatorId = undefined;

  /** 出库编号【】 */
  outboundNumber = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 用途【】 */
  purpose = '';

  /** 领取人【】 */
  receiver = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpGoodsOutStorageList {
  /** 材料名称 */
  categoryStandards = '';

  /** 材料名称id【】 */
  categoryStandardsId = undefined;

  /** 材料类型 */
  categoryStandardsParent = '';

  /** 材料类型id【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 保质期【】 */
  expirationDate = undefined;

  /** 过保日期 */
  expirationDateDay = '';

  /** 通用字段：名称 */
  name = '';

  /** 出库id【】 */
  opGoodsOutStorageId = undefined;

  /** 出库数量【】 */
  outboundQuantity = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 归还数量【】 */
  returnQuantity = undefined;

  /** 规格型号id【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 基地id【】 */
  stationId = undefined;

  /** 基地名称 */
  stationName = '';

  /** 计量单位【】 */
  unit = '';

  /** 生产时间【】 */
  warehouseEntryTime = '';
}

class OpGoodsOutStorageVo {
  /** 材料名称id【】 */
  categoryStandardsId = undefined;

  /** 物资类型id【】 */
  categoryStandardsParentId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 模糊搜索字段【】 */
  fuzzySearchField = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 开始时间 */
  startTime = '';

  /** 所属基地【】 */
  stationId = undefined;
}

class OpHumanvehicleBinding {
  /** 通用字段：编码 */
  code = '';

  /** 设备id【】 */
  equipmentId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 绑定用户id【】 */
  userId = undefined;
}

class OpInspectGetByDto {
  /** 通用字段：编码 */
  code = '';

  /** 是否必填【】 */
  forced = undefined;

  /** 记录ID */
  id = undefined;

  /** 巡检工单关联id */
  inspectOrderDeviceId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检计划结果 */
  opInspectOrderDeviceResult = new OpInspectOrderDeviceResult();

  /** 类型 */
  orderType = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 判断标准描述【】 */
  standardDetail = '';

  /** 巡检项包含的标准列表 */
  standardList = [];

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检项类型【】 */
  taskType = '';

  /** 计量单位【】 */
  unit = '';

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpInspectOrder {
  /** 工区id【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 到场截止时间【】 */
  arrivalEndTime = '';

  /** 到场时效【】 */
  arrivalPrescripte = '';

  /** 到场打卡时间【】 */
  arrivalTime = '';

  /** 到场人员id【】 */
  arrivalUserId = undefined;

  /** 到场人员名称【】 */
  arrivalUserName = '';

  /** 审核人id【】 */
  auditUserId = undefined;

  /** 审核人名称【】 */
  auditUserName = '';

  /** 通用字段：编码 */
  code = '';

  /** 描述【描述】 */
  description = '';

  /** 附件【】 */
  docId = undefined;

  /** 巡视计划结束时间【】 */
  endTime = '';

  /** 执行结束时间【】 */
  executeEndTime = '';

  /** 执行开始时间【】 */
  executeStartTime = '';

  /** 处理时效【】 */
  handlePrescripte = '';

  /** 记录ID */
  id = undefined;

  /** 巡视周期【】 */
  inspectCycle = '';

  /** 巡检类型【】 */
  inspectType = '';

  /** 巡视方式 */
  inspectWay = '';

  /** 通用字段：名称 */
  name = '';

  /** 工单id【】 */
  opOrderId = undefined;

  /** 工单来源【】 */
  orderSource = '';

  /** 打卡点数量【】 */
  pointCount = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 工单来源id【】 */
  sourceId = undefined;

  /** 巡视计划开始时间【】 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态【】 */
  status = '';
}

class OpInspectOrderDevice {
  /** 通用字段：编码 */
  code = '';

  /** 问题反馈【】 */
  comments = '';

  /** 描述【描述】 */
  description = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设备打卡照片【】 */
  docId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检计划空间id【】 */
  opInspectOrderStructureId = undefined;

  /** 巡检工单id【】 */
  opOrderId = undefined;

  /** 设备所属点位【】 */
  pointId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检完成情况【】 */
  status = '';
}

class OpInspectOrderDeviceResult {
  /** 通用字段：编码 */
  code = '';

  /** 附件id【】 */
  docInfoId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检工单设施设备id【】 */
  opInspectOrderDeviceId = undefined;

  /** 巡检计划空间id【】 */
  opInspectOrderStructureId = undefined;

  /** 巡检项id【】 */
  opInspectTaskId = undefined;

  /** 巡检项完成结果【】 */
  opInspectTaskResult = '';

  /** 巡检计划结果选项【】 */
  opInspectTaskStandardChoice = '';

  /** 巡检项完成结果id【】 */
  opInspectTaskStandardChoiceId = undefined;

  /** 工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检项完成状态【】 */
  status = '';

  /** 类型【】 */
  type = '';
}

class OpInspectOrderStructure {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检完成情况【】 */
  status = '';

  /** 空间id【】 */
  structureId = undefined;

  /** 巡检人id【】 */
  sysUserId = undefined;
}

class OpInspectPlan {
  /** 工区id【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 审核人id【】 */
  auditUserId = undefined;

  /** 审核人员【】 */
  auditUserName = '';

  /** 通用字段：编码 */
  code = '';

  /** 创建人员 */
  createUserId = undefined;

  /** cron表达式【】 */
  cron = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 结束日期【】 */
  endDate = '';

  /** 巡视周期【】 */
  inspectCycle = '';

  /** 巡视频次【】 */
  inspectTimes = undefined;

  /** 巡视频次字典【】 */
  inspectTimesDic = '';

  /** 巡检类型【】 */
  inspectType = '';

  /** 巡视方式【】 */
  inspectWay = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或编码/只用作模糊查询 */
  nameOrCode = '';

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 执行人id【】 */
  operatorId = undefined;

  /** 计划使用时间【】 */
  planUseTime = undefined;

  /** 计划消耗时间单位【】 */
  planUseTimeUnit = '';

  /** 打开点数量【】 */
  pointCount = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 审核意见【】 */
  remark = '';

  /** 开始日期【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 计划状态【】 */
  status = '';
}

class OpInspectPlanDevice {
  /** 通用字段：编码 */
  code = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检计划id【】 */
  opInspectPlanId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 排序【】 */
  sortNo = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检计划空间id【】 */
  structureId = undefined;
}

class OpInspectPlanStructure {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 巡检计划id【】 */
  opInspectPlanId = undefined;

  /** 巡检人id【】 */
  operatorId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 排序【】 */
  sortNo = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间id【】 */
  structureId = undefined;
}

class OpInspectSmartDevice {
  /** 报警等级【】 */
  alertLevel = '';

  /** 报警级别（数字）【】【】 */
  alertLevelNo = undefined;

  /** 报警参数【】 */
  alertParam = '';

  /** 报警类型【】 */
  alertType = '';

  /** 通用字段：编码 */
  code = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设备状态【】 */
  deviceState = '';

  /** 测控设备类型【】 */
  deviceTypeId = undefined;

  /** 测控设备类型名称【】 */
  deviceTypeName = '';

  /** 设备大类【】 */
  deviceTypeParentId = undefined;

  /** 设备大类名称【】 */
  deviceTypeParentName = '';

  /** ex7 */
  ex7 = '';

  /** ex8 */
  ex8 = '';

  /** 记录ID */
  id = undefined;

  /** 智能巡检id【】 */
  inspectSmartId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 通用报警id【】 */
  opAlertId = undefined;

  /** 项目于Id【】 */
  projectId = undefined;

  /** psn */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 报警来源类型【】 */
  sourceType = '';

  /** 开始里程号【】 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间id【】 */
  structureId = undefined;

  /** 空间名称【】 */
  structureName = '';
}

class OpInspectSmartDeviceResDto {
  /** 报警状态【】 */
  alert = false;

  /** 报警等级【】 */
  alertLevel = '';

  /** 报警级别（数字）【】【】 */
  alertLevelNo = undefined;

  /** 报警参数【】 */
  alertParam = '';

  /** 报警类型【】 */
  alertType = '';

  /** 通用字段：编码 */
  code = '';

  /** 处置类型 */
  dealStatus = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设备状态【】 */
  deviceState = '';

  /** 测控设备类型【】 */
  deviceTypeId = undefined;

  /** 测控设备类型名称【】 */
  deviceTypeName = '';

  /** 设备大类【】 */
  deviceTypeParentId = undefined;

  /** 设备大类名称【】 */
  deviceTypeParentName = '';

  /** ex7 */
  ex7 = '';

  /** ex8 */
  ex8 = '';

  /** 智能巡检id【】 */
  inspectSmartId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 报警Id */
  opAlertId = undefined;

  /** 项目于Id【】 */
  projectId = undefined;

  /** psn */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 报警来源类型【】 */
  sourceType = '';

  /** 开始里程号【】 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间id【】 */
  structureId = undefined;

  /** 空间名称【】 */
  structureName = '';
}

class OpInspectSmartRecord {
  /** 指标报警设备数【】 */
  alertCount = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 测控设备类型【】 */
  deviceTypeId = undefined;

  /** 测控设备类型名称【】 */
  deviceTypeName = '';

  /** 故障设备数【】 */
  faultCount = undefined;

  /** 记录ID */
  id = undefined;

  /** 巡检状态【】 */
  inspectState = '';

  /** 通用字段：名称 */
  name = '';

  /** 正常设备数【】 */
  normalCount = undefined;

  /** 离线设备数【】 */
  offlineCount = undefined;

  /** 待执行数【】 */
  pendingExecutionCount = undefined;

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间ids【】 */
  structureIds = '';

  /** 设备总数【】 */
  totalCount = undefined;
}

class OpInspectSmartRecordReqDto {
  /** 指标报警设备数【】 */
  alertCount = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 测控设备类型【】 */
  deviceTypeId = undefined;

  /** 测控设备类型名称【】 */
  deviceTypeName = '';

  /** 查询结束时间 */
  endTime = '';

  /** 故障设备数【】 */
  faultCount = undefined;

  /** 记录ID */
  id = undefined;

  /** 巡检状态【】 */
  inspectState = '';

  /** 通用字段：名称 */
  name = '';

  /** 正常设备数【】 */
  normalCount = undefined;

  /** 离线设备数【】 */
  offlineCount = undefined;

  /** 待执行数【】 */
  pendingExecutionCount = undefined;

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 查询开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间ids【】 */
  structureIds = '';

  /** 设备总数【】 */
  totalCount = undefined;
}

class OpInspectSmartRecordVo {
  /** 指标报警设备数【】 */
  alertCount = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 测控设备类型【】 */
  deviceTypeId = undefined;

  /** 测控设备类型名称【】 */
  deviceTypeName = '';

  /** 故障设备数【】 */
  faultCount = undefined;

  /** 记录ID */
  id = undefined;

  /** 巡检状态【】 */
  inspectState = '';

  /** 通用字段：名称 */
  name = '';

  /** 正常设备数【】 */
  normalCount = undefined;

  /** 离线设备数【】 */
  offlineCount = undefined;

  /** 设备信息 */
  opInspectSmartDevices = [];

  /** 待执行数【】 */
  pendingExecutionCount = undefined;

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间ids【】 */
  structureIds = '';

  /** 设备总数【】 */
  totalCount = undefined;
}

class OpInspectSmartReqDto {
  /** 测控设备类型【】 */
  deviceTypeId = undefined;

  /** 测控设备类型【】 */
  deviceTypeIds = [];

  /** 测控设备类型名称【】 */
  deviceTypeName = '';

  /** 项目ID */
  projectId = undefined;

  /** 巡检空间ids【】 */
  structureIds = [];
}

class OpInspectStructureDeviceDto {
  /** 设备id列表【】 */
  deviceIds = [];

  /** 路线id */
  structureId = undefined;
}

class OpInspectTask {
  /** 通用字段：编码 */
  code = '';

  /** 巡检项关联的设备类型列表 */
  deviceTypeList = [];

  /** 是否必填【】 */
  forced = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 判断标准描述【】 */
  standardDetail = '';

  /** 巡检项判断标准列表 */
  standardList = [];

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检项关联的空间列表 */
  structureList = [];

  /** 巡检项类型【】 */
  taskType = '';

  /** 计量单位【】 */
  unit = '';

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpInspectTask0 {
  /** 通用字段：编码 */
  code = '';

  /** 是否必填【】 */
  forced = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 判断标准描述【】 */
  standardDetail = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检项类型【】 */
  taskType = '';

  /** 计量单位【】 */
  unit = '';

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpInspectTask1 {
  /** 通用字段：编码 */
  code = '';

  /** 是否必填【】 */
  forced = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 判断标准描述【】 */
  standardDetail = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检项类型【】 */
  taskType = '';

  /** 计量单位【】 */
  unit = '';

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpInspectTaskDeviceType {
  /** 通用字段：编码 */
  code = '';

  /** 设施设备类id【】 */
  deviceTypeId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检项id【】 */
  opInspectTaskId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施设备分类id【】 */
  sysCategoryId = undefined;
}

class OpInspectTaskStandardChoice {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检项id【】 */
  opInspectTaskId = undefined;

  /** 巡检项判断标准【】 */
  opInspectTaskStandardId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpInspectTaskStructureType {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检项id【】 */
  opInspectTaskId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间分类code【】 */
  structureType = '';
}

class OpJobPositions {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 人员id【】 */
  personId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型id【】 */
  sysCategoryId = undefined;
}

class OpMaintainGetByDto {
  /** 通用字段：编码 */
  code = '';

  /** 是否必填【】 */
  forced = undefined;

  /** 养护工单关联id */
  maintainOrderDeviceId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 养护计划结果 */
  opMaintainOrderResult = new OpMaintainOrderResult();

  /** 类型 */
  orderType = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 判断标准code【】 */
  standardCode = '';

  /** 判断标准描述【】 */
  standardDetail = '';

  /** 养护项包含的标准列表 */
  standardList = [];

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护项类型【】 */
  taskType = '';

  /** 计量单位【】 */
  unit = '';

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpMaintainOrder {
  /** 通用字段：编码 */
  code = '';

  /** 养护等级【】 */
  maintainLevel = '';

  /** 养护类型【】 */
  maintainType = '';

  /** 通用字段：名称 */
  name = '';

  /** 工单id【】 */
  opOrderId = undefined;

  /** 工单来源【】 */
  orderSource = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 工单来源的计划id【】 */
  sourcePlanId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpMaintainOrderDevice {
  /** 通用字段：编码 */
  code = '';

  /** 设施设备id【】 */
  deviceId = undefined;

  /** 养护设施设备完成时间【】 */
  maintainDeviceFinishTime = '';

  /** 通用字段：名称 */
  name = '';

  /** 养护工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施设备养护完成情况【】 */
  status = '';
}

class OpMaintainOrderResult {
  /** 通用字段：编码 */
  code = '';

  /** 附件id【】 */
  docInfoId = undefined;

  /** 养护项【储存选择完成时的内容，防止id对应的巡检项更改】 */
  maintainTask = '';

  /** 养护项完成结果【直接储存选项结果】 */
  maintainTaskChoice = '';

  /** 养护项检查标准【直接储存结果字符串】 */
  maintainTaskStandard = '';

  /** 通用字段：名称 */
  name = '';

  /** 养护工单设施设备id【】 */
  opMaintainOrderDeviceId = undefined;

  /** 养护项id【】 */
  opMaintainTaskId = undefined;

  /** 养护项完成结果id【】 */
  opMaintainTaskStandardChoiceId = undefined;

  /** 工单【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护项完成状态【】 */
  status = '';

  /** 类型【】 */
  type = '';
}

class OpMaintainPlan {
  /** 通用字段：编码 */
  code = '';

  /** cron表达式【】 */
  cron = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 计划结束时间【】 */
  endDate = '';

  /** 养护计划等级【】 */
  maintainLevel = '';

  /** 养护计划频次字典【】 */
  maintainTimesDic = '';

  /** 养护类型【】 */
  maintainType = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或编码/只用作模糊查询 */
  nameOrCode = '';

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 养护人id【】 */
  operatorId = undefined;

  /** 计划使用时间【】 */
  planUseTime = undefined;

  /** 计划使用时间单位【】 */
  planUseTimeUnit = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始时间【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护计划状态【】 */
  status = '';

  /** 设备类型【】 */
  sysCategoryId = undefined;
}

class OpMaintainPlanDevice {
  /** 通用字段：编码 */
  code = '';

  /** 设施设备id【】 */
  deviceId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 养护计划id【】 */
  opInspectOrderStructureId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpMaintainTask {
  /** 通用字段：编码 */
  code = '';

  /** 是否必填【】 */
  forced = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检项关联的判断标准配置项id列表 */
  opStandardIdList = [];

  /** 巡检项关联的判断标准配置项 */
  opStandardList = [];

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 判断标准code【】 */
  standardCode = '';

  /** 判断标准描述【】 */
  standardDetail = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护项类型【】 */
  taskType = '';

  /** 计量单位【】 */
  unit = '';

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpMaintainTask0 {
  /** 通用字段：编码 */
  code = '';

  /** 是否必填【】 */
  forced = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 判断标准code【】 */
  standardCode = '';

  /** 判断标准描述【】 */
  standardDetail = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护项类型【】 */
  taskType = '';

  /** 计量单位【】 */
  unit = '';

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpMaintainTask10 {
  /** 通用字段：编码 */
  code = '';

  /** 是否必填【】 */
  forced = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 判断标准code【】 */
  standardCode = '';

  /** 判断标准描述【】 */
  standardDetail = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护项类型【】 */
  taskType = '';

  /** 计量单位【】 */
  unit = '';

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpMaintainTask11 {
  /** 通用字段：编码 */
  code = '';

  /** 是否必填【】 */
  forced = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检项关联的判断标准配置项id列表 */
  opStandardIdList = [];

  /** 巡检项关联的判断标准配置项 */
  opStandardList = [];

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 判断标准code【】 */
  standardCode = '';

  /** 判断标准描述【】 */
  standardDetail = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护项类型【】 */
  taskType = '';

  /** 计量单位【】 */
  unit = '';

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpMaintainTaskDeviceType {
  /** 通用字段：编码 */
  code = '';

  /** 设施设备类id【】 */
  deviceTypeId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 养护项id【】 */
  opMaintainTaskId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpMaintainTaskStandardChoice {
  /** 通用字段：编码 */
  code = '';

  /** 备注 */
  detail = '';

  /** 通用字段：名称 */
  name = '';

  /** 养护项id【】 */
  opMaintainTaskId = undefined;

  /** 养护项判断标准【】 */
  opMaintainTaskStandardId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpMaintainTaskStructureType {
  /** 通用字段：编码 */
  code = '';

  /** 设施设备类id【】 */
  deviceTypeId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 养护项id【】 */
  opMaintainTaskId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpMaterials {
  /** 物资标准ID【】 */
  categoryStandardsId = undefined;

  /** 物资标准ID(父级节点)【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 逻辑删除标识【逻辑删除标识】 */
  deleteFlag = undefined;

  /** 设备图片【】 */
  docId = undefined;

  /** 保质期【】 */
  expirationDate = undefined;

  /** 过保日期 */
  expirationDateDay = '';

  /** 物资名称 */
  materialName = '';

  /** 物资类型 */
  materialTypeName = '';

  /** 通用字段：名称 */
  name = '';

  /** 所属平台层组织【】 */
  orgId = undefined;

  /** 平台组织 */
  orgName = '';

  /** 出库数量【】 */
  outboundQuantity = undefined;

  /** 单价【】 */
  price = undefined;

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 所属标段名称 */
  projectName = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【】 */
  remarks = '';

  /** 搜索字段 */
  searchField = '';

  /** 规格型号【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【】 */
  stationId = undefined;

  /** 基地id列表 */
  stationIds = [];

  /** 基地名称 */
  stationName = '';

  /** 库存数量【】 */
  stockQuantity = undefined;

  /** 单位【】 */
  unit = '';

  /** 生产时间【】 */
  warehouseEntryTime = '';
}

class OpMaterials0 {
  /** 物资标准ID【】 */
  categoryStandardsId = undefined;

  /** 物资标准ID(父级节点)【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 逻辑删除标识【逻辑删除标识】 */
  deleteFlag = undefined;

  /** 设备图片【】 */
  docId = undefined;

  /** 保质期【】 */
  expirationDate = undefined;

  /** 过保日期 */
  expirationDateDay = '';

  /** 物资名称 */
  materialName = '';

  /** 通用字段：名称 */
  name = '';

  /** 所属平台层组织【】 */
  orgId = undefined;

  /** 单价【】 */
  price = undefined;

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【】 */
  remarks = '';

  /** 搜索字段 */
  searchField = '';

  /** 规格型号【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【】 */
  stationId = undefined;

  /** 基地id列表 */
  stationIds = [];

  /** 库存数量【】 */
  stockQuantity = undefined;

  /** 单位【】 */
  unit = '';

  /** 生产时间【】 */
  warehouseEntryTime = '';
}

class OpMaterials1 {
  /** 物资标准ID【】 */
  categoryStandardsId = undefined;

  /** 物资标准ID(父级节点)【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 逻辑删除标识【逻辑删除标识】 */
  deleteFlag = undefined;

  /** 设备图片【】 */
  docId = undefined;

  /** 保质期【】 */
  expirationDate = undefined;

  /** 过保日期 */
  expirationDateDay = '';

  /** 记录ID */
  id = undefined;

  /** 物资名称 */
  materialName = '';

  /** 通用字段：名称 */
  name = '';

  /** 所属平台层组织【】 */
  orgId = undefined;

  /** 单价【】 */
  price = undefined;

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【】 */
  remarks = '';

  /** 搜索字段 */
  searchField = '';

  /** 规格型号【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【】 */
  stationId = undefined;

  /** 基地id列表 */
  stationIds = [];

  /** 库存数量【】 */
  stockQuantity = undefined;

  /** 单位【】 */
  unit = '';

  /** 生产时间【】 */
  warehouseEntryTime = '';
}

class OpMonitoringDutyRecordSheets {
  /** 班次（字典）【】 */
  classes = '';

  /** 通用字段：编码 */
  code = '';

  /** 日期【】 */
  date = '';

  /** 值班记录【】 */
  dutyRecords = '';

  /** 带班班组长id【】 */
  leaderPersonId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 监控设备运行情况【】 */
  operationEquipment = '';

  /** 值班人员id【】 */
  personId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 交班班次（字典）【】 */
  shiftShifts = '';

  /** 交班时间【】 */
  shiftTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态【】 */
  status = '';

  /** 设施id【】 */
  structureId = undefined;

  /** 接班班次（班次）【】 */
  successionShifts = '';

  /** 接班时间【】 */
  successionTime = '';

  /** 接班人id【】 */
  successorId = undefined;
}

class OpMonitoringDutyRecordSheetsDto {
  /** 班次 */
  classes = '';

  /** 日期 */
  date = '';

  /** 值班人员 */
  dutyOfficer = [];

  /** 值班记录【】 */
  dutyRecords = '';

  /** 设施名 */
  facilityName = '';

  /** id */
  id = undefined;

  /** 监控设备运行情况【】 */
  operationEquipment = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 交班班次（字典）【】 */
  shiftShifts = '';

  /** 值班组长 */
  shiftTeamLeader = [];

  /** 交班时间【】 */
  shiftTime = '';

  /** 设施id */
  structureId = undefined;

  /** 接班班次（班次）【】 */
  successionShifts = '';

  /** 接班时间【】 */
  successionTime = '';

  /** 接班人【】 */
  successor = '';

  /** 接班人id【】 */
  successorId = undefined;

  /** 接班组长 */
  successorShiftLeader = [];

  /** 接班人员 */
  successors = [];
}

class OpMonitoringDutyRecordSheetsListDto {
  /** 班次 */
  classes = '';

  /** 日期 */
  date = '';

  /** 值班人员 */
  dutyOfficer = [];

  /** 设施名 */
  facilityName = '';

  /** 是否填报 */
  fill = false;

  /** id */
  id = undefined;

  /** 值班组长 */
  shiftTeamLeader = [];

  /** 状态 */
  status = '';

  /** 设施id */
  structureId = undefined;
}

class OpMonitoringDutyRecordSheetsListVo {
  /** 班次 */
  classes = '';

  /** 结束日期 */
  endDate = '';

  /** 班长id */
  leaderPersonId = undefined;

  /** 人员id */
  personId = undefined;

  /** 电话号码 */
  phone = '';

  /** 项目id */
  projectId = undefined;

  /** 开始日期 */
  startDate = '';

  /** 设施id */
  structureId = undefined;
}

class OpMonitoringDutyRecordSheetsVo {
  /** 班次（字典）【】 */
  classes = '';

  /** 通用字段：编码 */
  code = '';

  /** 日期【】 */
  date = '';

  /** 值班人员 */
  dutyOfficer = [];

  /** 值班记录【】 */
  dutyRecords = '';

  /** 记录ID */
  id = undefined;

  /** 带班班组长id【】 */
  leaderPersonId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 监控设备运行情况【】 */
  operationEquipment = '';

  /** 值班人员id【】 */
  personId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 交班班次（字典）【】 */
  shiftShifts = '';

  /** 值班组长 */
  shiftTeamLeader = [];

  /** 交班时间【】 */
  shiftTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态【】 */
  status = '';

  /** 设施id【】 */
  structureId = undefined;

  /** 接班班次（班次）【】 */
  successionShifts = '';

  /** 接班时间【】 */
  successionTime = '';

  /** 接班人id【】 */
  successorId = undefined;

  /** 接班组长 */
  successorShiftLeader = [];

  /** 接班人员 */
  successors = [];
}

class OpOrder {
  /** 发起时间【】 */
  applyDate = '';

  /** 发起人ID【】 */
  applyUserId = undefined;

  /** 业务表单类型【业务表单类型】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 是否超时【】 */
  delay = false;

  /** 实际结束时间【】 */
  endDate = '';

  /** 记录ID */
  id = undefined;

  /** 大字符串【】 */
  metadata = '';

  /** 通用字段：名称 */
  name = '';

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 班组名称【】 */
  opWorkingTeamName = '';

  /** 执行人id【】 */
  operatorId = undefined;

  /** 执行人名称【】 */
  operatorName = '';

  /** 工单类型【】 */
  orderType = '';

  /** 组织ID【】 */
  orgId = undefined;

  /** 计划结束时间【】 */
  planEndDate = '';

  /** 计划开始时间【】 */
  planStartDate = '';

  /** 流程体ID【】 */
  processBodyId = undefined;

  /** 流程ID【】 */
  processId = '';

  /** 流程模板ID【】 */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 源code【】 */
  sourceCode = '';

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源类型【】 */
  sourceType = '';

  /** 实际开始时间【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态【】 */
  status = '';

  /** subId【】 */
  subId = undefined;

  /** 是否使用流程【】 */
  useProcess = false;
}

class OpOrder0 {
  /** 发起时间【】 */
  applyDate = '';

  /** 发起人ID【】 */
  applyUserId = undefined;

  /** 业务表单类型【业务表单类型】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 是否超时【】 */
  delay = false;

  /** 实际结束时间【】 */
  endDate = '';

  /** 结束时间 */
  endTime = '';

  /** 记录ID */
  id = undefined;

  /** 大字符串【】 */
  metadata = '';

  /** 通用字段：名称 */
  name = '';

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 班组名称【】 */
  opWorkingTeamName = '';

  /** 执行人id【】 */
  operatorId = undefined;

  /** 执行人名称【】 */
  operatorName = '';

  /** 工单类型【】 */
  orderType = '';

  /** 组织ID【】 */
  orgId = undefined;

  /** 计划结束时间【】 */
  planEndDate = '';

  /** 计划开始时间【】 */
  planStartDate = '';

  /** 流程体ID【】 */
  processBodyId = undefined;

  /** 流程ID【】 */
  processId = '';

  /** 流程模板ID【】 */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 源code【】 */
  sourceCode = '';

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源类型【】 */
  sourceType = '';

  /** 实际开始时间【】 */
  startDate = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态【】 */
  status = '';

  /** subId【】 */
  subId = undefined;

  /** 是否使用流程【】 */
  useProcess = false;
}

class OpOrder1 {
  /** 发起时间【】 */
  applyDate = '';

  /** 发起人ID【】 */
  applyUserId = undefined;

  /** 业务表单类型【业务表单类型】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 是否超时【】 */
  delay = false;

  /** 实际结束时间【】 */
  endDate = '';

  /** 记录ID */
  id = undefined;

  /** 大字符串【】 */
  metadata = '';

  /** 通用字段：名称 */
  name = '';

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 班组名称【】 */
  opWorkingTeamName = '';

  /** 执行人id【】 */
  operatorId = undefined;

  /** 执行人名称【】 */
  operatorName = '';

  /** 工单类型【】 */
  orderType = '';

  /** 组织ID【】 */
  orgId = undefined;

  /** 计划结束时间【】 */
  planEndDate = '';

  /** 计划开始时间【】 */
  planStartDate = '';

  /** 流程体ID【】 */
  processBodyId = undefined;

  /** 流程ID【】 */
  processId = '';

  /** 流程模板ID【】 */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 源code【】 */
  sourceCode = '';

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源类型【】 */
  sourceType = '';

  /** 实际开始时间【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态【】 */
  status = '';

  /** subId【】 */
  subId = undefined;

  /** 是否使用流程【】 */
  useProcess = false;
}

class OpOrderEmergency {
  /** 验收备注【】 */
  acceptDetail = '';

  /** 验收时间【】 */
  acceptTime = '';

  /** 验收意见 */
  acceptView = false;

  /** 验收人id【】 */
  accepterId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 处理完成时间【】 */
  dealTime = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 归档日期【】 */
  finishDate = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 名称或code【模糊查询用】 */
  nameOrCode = '';

  /** 工单id【】 */
  opOrderId = undefined;

  /** 事件工单备注【】 */
  orderDetail = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 上报用户id【】 */
  reporterId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型【】 */
  type = '';

  /** 紧急程度【】 */
  urgencyLevel = undefined;
}

class OpOrderEmergencyAccDto {
  /** 验收备注 */
  acceptDetail = '';

  /** 验收时间 */
  acceptTime = '';

  /** 验收意见 */
  acceptView = false;

  /** 验收人id */
  accepterId = undefined;

  /** 告警工单id */
  opOrderEmergencyId = undefined;
}

class OpOrderEmergencyAccManyDto {
  /** 验收备注 */
  acceptDetail = '';

  /** 验收时间 */
  acceptTime = '';

  /** 验收意见 */
  acceptView = false;

  /** 验收人id */
  accepterId = undefined;

  /** 告警工单id */
  opOrderEmergencyIdList = [];
}

class OpOrderEmergencyLogs {
  /** 通用字段：编码 */
  code = '';

  /** 日志内容【】 */
  content = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 日志排序【】 */
  sortNo = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 日志相关用户id【】 */
  sysUserId = undefined;
}

class OpOrderGetReturnDto {
  /** 验收人信息 */
  accepter = new SysUser();

  /** 发起时间【】 */
  applyDate = '';

  /** 发起人ID【】 */
  applyUserId = undefined;

  /** 业务表单类型【业务表单类型】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 是否超时【】 */
  delay = false;

  /** 实际结束时间【】 */
  endDate = '';

  /** 记录ID */
  id = undefined;

  /** 大字符串【】 */
  metadata = '';

  /** 通用字段：名称 */
  name = '';

  /** 故障工单信息 */
  opDiseaseOrder = new OpDiseaseOrder();

  /** 故障信息 */
  opOrderDiseaseReturnDtoList = [];

  /** 紧急程度信息 */
  opOrderUrgencyLevel = new OpOrderUrgencyLevel();

  /** 班组信息 */
  opWorkingTeam = new OpWorkingTeam();

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 班组名称【】 */
  opWorkingTeamName = '';

  /** 维修人信息 */
  operator = new SysUser();

  /** 执行人id【】 */
  operatorId = undefined;

  /** 执行人名称【】 */
  operatorName = '';

  /** 工单类型【】 */
  orderType = '';

  /** 组织ID【】 */
  orgId = undefined;

  /** 计划结束时间【】 */
  planEndDate = '';

  /** 计划开始时间【】 */
  planStartDate = '';

  /** 流程体ID【】 */
  processBodyId = undefined;

  /** 流程ID【】 */
  processId = '';

  /** 流程模板ID【】 */
  processTemplateId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 报修人信息 */
  reporter = new SysUser();

  /** 源code【】 */
  sourceCode = '';

  /** 来源id【】 */
  sourceId = undefined;

  /** 来源类型【】 */
  sourceType = '';

  /** 实际开始时间【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态【】 */
  status = '';

  /** subId【】 */
  subId = undefined;

  /** 是否使用流程【】 */
  useProcess = false;
}

class OpOrderUrgencyLevel {
  /** 通用字段：编码 */
  code = '';

  /** 颜色【】 */
  color = '';

  /** 描述【】 */
  detail = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 建议完成时间【】 */
  suggestFinishTime = undefined;

  /** 单位【】 */
  unit = '';

  /** 使用次数【】 */
  usedCount = undefined;
}

class OpOrderVariationDto {
  /** 新增工单数 */
  count = undefined;

  /** 日期点 */
  date = '';

  /** 完成工单数 */
  finishCount = undefined;
}

class OpOrderVariationRetDto {
  /** 统计点列表 */
  opOrderVariationDtoList = [];

  /** 统计类型 */
  type = '';
}

class OpPerson {
  /** 所属单位【】 */
  affiliatedUnit = '';

  /** 年龄【】 */
  age = undefined;

  /** 出生日期【】 */
  birthDate = '';

  /** 身份证【】 */
  cardNumber = '';

  /** 身份证类型(字典表code)【】 */
  cardType = '';

  /** 通用字段：编码 */
  code = '';

  /** 联系地址【】 */
  contactAddress = '';

  /** 紧急联络人【】 */
  emergencyContact = '';

  /** 紧急联系方式【】 */
  emergencyPhone = '';

  /** 姓名英文【】 */
  englishName = '';

  /** 通用字段：名称 */
  name = '';

  /** 籍贯【】 */
  nativePlace = '';

  /** 所属平台组织【】 */
  orgId = undefined;

  /** 人员编号【】 */
  personCode = '';

  /** 个人照片【】 */
  personPhoto = undefined;

  /** 人员类型(字典表code)【】 */
  personType = '';

  /** 联系电话【】 */
  phoneNumber = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 性别（1：男 0：女）【】 */
  sex = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【】 */
  stationId = undefined;
}

class OpQualificationCertificates {
  /** 证书code【】 */
  certificateCode = '';

  /** 证书编号【】 */
  certificateNumber = '';

  /** 通用字段：编码 */
  code = '';

  /** 附件【】 */
  docId = '';

  /** 记录ID */
  id = undefined;

  /** 发证机关【】 */
  issuingAuthority = '';

  /** 通用字段：名称 */
  name = '';

  /** 人员信息Id【】 */
  personId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型id【】 */
  sysCategoryId = undefined;

  /** 有效日期【】 */
  validDate = '';
}

class OpRegistrationUseFan {
  /** 登记时间【】 */
  checkInTime = '';

  /** 关闭时间【】 */
  closingTime = '';

  /** 通用字段：编码 */
  code = '';

  /** 日期【】 */
  date = '';

  /** 记录ID */
  id = undefined;

  /** 线路方向【】 */
  lineDirection = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 备注说明【】 */
  noteDescription = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 原因【】 */
  reason = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 登记人【】 */
  registrants = '';

  /** 登记人id【】 */
  registrantsId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施id【】 */
  structureId = undefined;

  /** 开启时间【】 */
  turnOnTime = '';
}

class OpRegistrationUseFanDto {
  /** 登记时间【】 */
  checkInTime = '';

  /** 关闭时间【】 */
  closingTime = '';

  /** 日期【】 */
  date = '';

  /** 主键ID【】 */
  id = undefined;

  /** 线路id【】 */
  lineDirection = undefined;

  /** 线路方向【】 */
  lineDirectionName = '';

  /** 备注说明【】 */
  noteDescription = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 原因【】 */
  reason = '';

  /** 登记人【】 */
  registrants = '';

  /** 登记人id【】 */
  registrantsId = undefined;

  /** 设施id */
  structureId = undefined;

  /** 设施名 */
  structureName = '';

  /** 开启时间【】 */
  turnOnTime = '';
}

class OpRegistrationUseFanListVo {
  /** 结束日期 */
  endDate = '';

  /** 线路方向 */
  lineDirection = '';

  /** 项目id */
  projectId = undefined;

  /** 原因 */
  reason = '';

  /** 开始日期 */
  startDate = '';

  /** 设施id */
  structureId = undefined;
}

class OpRestitutionList {
  /** 材料名称id【】 */
  categoryStandardsId = undefined;

  /** 材料类型id【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 保质期【】 */
  expirationDate = undefined;

  /** 过保日期 */
  expirationDateDay = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 归还数量【】 */
  returnQuantity = undefined;

  /** 规格型号id【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 基地id【】 */
  stationId = undefined;

  /** 计量单位【】 */
  unit = '';

  /** 生产时间【】 */
  warehouseEntryTime = '';
}

class OpSourceListDto {
  /** 来源类型id */
  sourceId = undefined;

  /** 来源类型单号/名称 */
  sourceNum = '';
}

class OpStaffVehicleOrderReqDto {
  /** 通用字段：编码 */
  code = '';

  /** 派单时间【】 */
  dispatchTime = '';

  /** 派单人id【】 */
  dispatchUserId = undefined;

  /** 应急工单分类【救援、巡视、养护、外协】 */
  emergencyOrderClass = '';

  /** 结束里程名称【】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 结束时间【】 */
  endTime = '';

  /** 作业车辆id【】 */
  equipmentId = undefined;

  /** 处置照片/视频【】 */
  handleDocId = undefined;

  /** 处置描述【】 */
  handleRemark = '';

  /** 记录ID */
  id = undefined;

  /** 作业车辆车牌号【】 */
  licensePlate = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 通用字段：名称 */
  name = '';

  /** 现场照片/视频【】 */
  opEmergencyDocId = undefined;

  /** 作业进度节点【】 */
  opEmergencyNode = undefined;

  /** 作业位置【】 */
  opEmergencyPosition = '';

  /** 作业状态【】 */
  opEmergencyStatus = '';

  /** 作业类型【】 */
  opEmergencyType = '';

  /** 工单编号【】 */
  opOrderId = undefined;

  /** 同行人员【】 */
  personId = undefined;

  /** 要求结束时间【】 */
  planEndTime = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 到达照片/视频【】 */
  reachDocId = undefined;

  /** 到达时间【】 */
  reachTime = '';

  /** 接单结束时间 */
  receiveEndTime = '';

  /** 接单备注【】 */
  receiveRemark = '';

  /** 接单开始时间 */
  receiveStartTime = '';

  /** 接单时间【】 */
  receiveTime = '';

  /** 接单人id【】 */
  receiveUserId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注说明【】 */
  remark = '';

  /** 来源单号【】 */
  sourceNum = '';

  /** 开始里程名称【】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间分解id【】 */
  structureId = undefined;

  /** 空间分解名称【路段名称】 */
  structureName = '';

  /** 是否工作中:true工作中,false非工作中 */
  working = false;
}

class OpStaffVehicleOrderResDto {
  /** 通用字段：编码 */
  code = '';

  /** 派单时间【】 */
  dispatchTime = '';

  /** 派单人id【】 */
  dispatchUserId = undefined;

  /** 应急工单分类【救援、巡视、养护、外协】 */
  emergencyOrderClass = '';

  /** 结束里程名称【】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 结束时间【】 */
  endTime = '';

  /** 作业车辆id【】 */
  equipmentId = undefined;

  /** 处置照片/视频【】 */
  handleDocId = undefined;

  /** 处置描述【】 */
  handleRemark = '';

  /** 作业车辆车牌号【】 */
  licensePlate = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 通用字段：名称 */
  name = '';

  /** 现场照片/视频【】 */
  opEmergencyDocId = undefined;

  /** 作业进度节点【】 */
  opEmergencyNode = undefined;

  /** 作业位置【】 */
  opEmergencyPosition = '';

  /** 作业状态【】 */
  opEmergencyStatus = '';

  /** 作业类型【】 */
  opEmergencyType = '';

  /** 工单编号【】 */
  opOrderId = undefined;

  /** 同行人员【】 */
  personId = undefined;

  /** 要求结束时间【】 */
  planEndTime = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 到达照片/视频【】 */
  reachDocId = undefined;

  /** 到达时间【】 */
  reachTime = '';

  /** 接工单数量 */
  receiveOrderCount = undefined;

  /** 接单备注【】 */
  receiveRemark = '';

  /** 接单时间【】 */
  receiveTime = '';

  /** 接单人id【】 */
  receiveUserId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注说明【】 */
  remark = '';

  /** 来源单号【】 */
  sourceNum = '';

  /** 开始里程名称【】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间分解id【】 */
  structureId = undefined;

  /** 空间分解名称【路段名称】 */
  structureName = '';

  /** 工作工单列表 */
  workOrderList = [];
}

class OpStandard {
  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  detail = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpStation {
  /** 地址说明【】 */
  address = '';

  /** 通用字段：编码 */
  code = '';

  /** 逻辑删除标识【逻辑删除标识】 */
  deleteFlag = undefined;

  /** 基地图片【】 */
  docId = undefined;

  /** 纬度【】 */
  latitude = '';

  /** 经度【】 */
  longitude = '';

  /** 通用字段：名称 */
  name = '';

  /** 组织id【】 */
  orgId = undefined;

  /** 联系人【】 */
  personName = '';

  /** 联系方式【】 */
  personPhone = '';

  /** 业主id */
  projectId = undefined;

  /** 业主id */
  projectName = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注说明【】 */
  remark = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 站点类型【】 */
  typeCode = '';
}

class OpStationProjectOrg {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 标段空间ID【】 */
  projectId = undefined;

  /** 项目组织ID【】 */
  projectOrgId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 基地管理id【】 */
  stationId = undefined;
}

class OpStrategyBody {
  /** 业务实体id【】 */
  businessId = undefined;

  /** 业务类型【】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 策略内容【】 */
  content = '';

  /** 事件类型【】 */
  eventCategoryId = undefined;

  /** 事件id【关联channel_alert/op_emergency】 */
  eventId = undefined;

  /** 事件阶段【取字典】 */
  eventStage = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 预案id【】 */
  opTemplateId = undefined;

  /** 推荐状态【策略】 */
  recommendStatus = false;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 规则参数配置【】 */
  ruleConfig = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态【】 */
  status = '';

  /** 策略小类【】 */
  strategyCategoryId = undefined;

  /** 策略小类名称【】 */
  strategyCategoryName = '';

  /** 策略大类【】 */
  strategyParentCategoryId = undefined;

  /** 策略大类名称【】 */
  strategyParentCategoryName = '';

  /** 预案策略id【】 */
  templateStrategyId = undefined;
}

class OpTeamManagement {
  /** 通用字段：编码 */
  code = '';

  /** 应急队伍配置id【】 */
  emergencyTeamAllocationId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 人员id【】 */
  personId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 抢险角色(字典code)【】 */
  rescueRole = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpTemplate {
  /** 通用字段：编码 */
  code = '';

  /** 控制策略实施次数【】 */
  controlCount = undefined;

  /** 预案描述【】 */
  description = '';

  /** 是否启用【】 */
  enabled = false;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 规则链code【】 */
  ruleChainCode = '';

  /** 规则链id【】 */
  ruleChainId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 预案类型【事件/报警/预警】 */
  type = '';

  /** 有效操作次数【】 */
  validCount = undefined;

  /** 版本号【】 */
  version = '';
}

class OpTemplateStrategy {
  /** 附加因素【】 */
  attachedFactor = '';

  /** 通用字段：编码 */
  code = '';

  /** 策略内容【】 */
  content = '';

  /** 事件小类【】 */
  eventCategoryId = undefined;

  /** 事件阶段【事件核实/派遣/处置/结束】 */
  eventStage = '';

  /** 通用字段：名称 */
  name = '';

  /** 运营预案id【】 */
  opTemplateId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【】 */
  remark = '';

  /** 规则参数配置【】 */
  ruleConfig = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 策略小类【】 */
  strategyCategoryId = undefined;

  /** 策略小类名称【】 */
  strategyCategoryName = '';

  /** 策略大类【】 */
  strategyParentCategoryId = undefined;

  /** 策略大类名称【】 */
  strategyParentCategoryName = '';

  /** 执行时限【】 */
  timeLimit = undefined;

  /** 有无条件【】 */
  useRule = false;

  /** 有效操作次数【】 */
  validCount = undefined;
}

class OpTrafficAccidentRecords {
  /** 事故综数【】 */
  accidentTotal = '';

  /** 伤亡情况【】 */
  casualties = '';

  /** 登记时间【】 */
  checkInTime = '';

  /** 通用字段：编码 */
  code = '';

  /** 日期【】 */
  date = '';

  /** 记录ID */
  id = undefined;

  /** 线路方向【】 */
  lineDirection = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 车数【】 */
  numberCars = '';

  /** 位置【】 */
  position = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 原因【】 */
  reason = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 登记人【】 */
  registrants = '';

  /** 登记人id【】 */
  registrantsId = undefined;

  /** 备注【】 */
  remarks = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施id【】 */
  structureId = undefined;

  /** 时间【】 */
  time = '';
}

class OpTrafficAccidentRecordsDto {
  /** 事故综数【】 */
  accidentTotal = '';

  /** 伤亡情况【】 */
  casualties = '';

  /** 登记时间【】 */
  checkInTime = '';

  /** 日期【】 */
  date = '';

  /** 设施名 */
  facilityName = '';

  /** 主键ID【】 */
  id = undefined;

  /** 线路方向【】 */
  lineDirection = undefined;

  /** 线路方向【】 */
  lineDirectionName = '';

  /** 车数【】 */
  numberCars = '';

  /** 位置【】 */
  position = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 原因【】 */
  reason = '';

  /** 登记人【】 */
  registrants = '';

  /** 登记人id【】 */
  registrantsId = undefined;

  /** 备注【】 */
  remarks = '';

  /** 设施id【】 */
  structureId = undefined;

  /** 时间【】 */
  time = '';
}

class OpTrafficAccidentRecordsListVo {
  /** 结束日期 */
  endDate = '';

  /** 线路方向 */
  lineDirection = '';

  /** 项目id */
  projectId = undefined;

  /** 开始日期 */
  startDate = '';

  /** 设施id */
  structureId = undefined;
}

class OpTrafficRestrictions {
  /** 通用字段：编码 */
  code = '';

  /** 拥堵里程【】 */
  congestionMileage = undefined;

  /** 管制措施【】 */
  controlMeasure = '';

  /** 缓行里程【】 */
  creepMileage = undefined;

  /** 管制措施说明【】 */
  description = '';

  /** 结束里程【】 */
  endMileage = '';

  /** 结束时间【】 */
  endTime = '';

  /** 通用字段：名称 */
  name = '';

  /** 事件id【】 */
  opEmergencyId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 占道【】 */
  roadOccupation = '';

  /** 限速【】 */
  speedLimit = undefined;

  /** 开始里程【】 */
  startMileage = '';

  /** 开始时间【】 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间Id【】 */
  structureId = undefined;

  /** 空间名称【】 */
  structureName = '';
}

class OpUploadFile {
  /** 通用字段：编码 */
  code = '';

  /** 文件id【】 */
  docAttachId = undefined;

  /** docId【】 */
  docId = undefined;

  /** 文件名称【】 */
  fileName = '';

  /** 文件类型（字典表code）【】 */
  fileType = '';

  /** 通用字段：名称 */
  name = '';

  /** 附件名称【】 */
  originalFileName = '';

  /** 人员id【】 */
  personId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpUserWorkingTeam {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 是否班组负责人【】 */
  isGroupLeader = false;

  /** 通用字段：名称 */
  name = '';

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 用户id【】 */
  sysUserId = undefined;
}

class OpVehicleCheckoutList {
  /** 资产编号【】 */
  assetNumber = '';

  /** 车辆名称 */
  categoryStandards = '';

  /** 车辆名称id【】 */
  categoryStandardsId = undefined;

  /** 车辆类型 */
  categoryStandardsParent = '';

  /** 车辆类型id【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 车牌号【】 */
  licensePlate = '';

  /** 通用字段：名称 */
  name = '';

  /** opVehicleDeliveryId */
  opVehicleDeliveryId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 规格型号【】 */
  specificationModel = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地id【】 */
  stationId = undefined;

  /** 基地名称 */
  stationName = '';
}

class OpVehicleDelivery {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 出库编号【】 */
  outboundNumber = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 用途【】 */
  purpose = '';

  /** 领取人【】 */
  receiver = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 出库清单 */
  vehicleCheckoutLists = [];
}

class OpVehicleDelivery0 {
  /** 材料名称id【】 */
  categoryStandardsId = undefined;

  /** 车辆类型id【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 结束时间 */
  endTime = '';

  /** 模糊搜索字段【】 */
  fuzzySearchField = '';

  /** 通用字段：名称 */
  name = '';

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 出库编号【】 */
  outboundNumber = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 用途【】 */
  purpose = '';

  /** 领取人【】 */
  receiver = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地id【】 */
  stationId = undefined;

  /** 出库清单 */
  vehicleCheckoutLists = [];
}

class OpVehicleDelivery1 {
  /** 材料名称id【】 */
  categoryStandardsId = undefined;

  /** 车辆类型id【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 结束时间 */
  endTime = '';

  /** 模糊搜索字段【】 */
  fuzzySearchField = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 出库编号【】 */
  outboundNumber = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 用途【】 */
  purpose = '';

  /** 领取人【】 */
  receiver = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地id【】 */
  stationId = undefined;

  /** 出库清单 */
  vehicleCheckoutLists = [];
}

class OpWarehousingMaterials {
  /** 撤销人id【】 */
  abatorId = undefined;

  /** 物资名称id【】 */
  categoryStandardsId = undefined;

  /** 物资类型id【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 设备图片【】 */
  docId = undefined;

  /** 保质期【】 */
  expirationDate = undefined;

  /** 过保日期 */
  expirationDateDay = '';

  /** 通用字段：名称 */
  name = '';

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 单价【】 */
  price = undefined;

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 入库数量【】 */
  selectSum = undefined;

  /** 规格型号id【】 */
  specificationModelId = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【】 */
  stationId = undefined;

  /** 状态【】 */
  storageStatus = '';

  /** 供应商【】 */
  supplier = '';

  /** 计量单位【】 */
  unit = '';

  /** 生产时间【】 */
  warehouseEntryTime = '';

  /** 入库编号【】 */
  warehousingNumber = '';
}

class OpWarehousingMaterials0 {
  /** 撤销人id【】 */
  abatorId = undefined;

  /** 物资名称【】 */
  categoryStandards = '';

  /** 物资名称id【】 */
  categoryStandardsId = undefined;

  /** 物资类型【】 */
  categoryStandardsParent = '';

  /** 物资类型id【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 入库时间【】 */
  creationTime = '';

  /** 设备图片【】 */
  docId = undefined;

  /** 保质期【】 */
  expirationDate = undefined;

  /** 过保日期 */
  expirationDateDay = '';

  /** 通用字段：名称 */
  name = '';

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 单价【】 */
  price = undefined;

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 入库数量【】 */
  selectSum = undefined;

  /** 规格型号id【】 */
  specificationModelId = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【】 */
  stationId = undefined;

  /** 基地名称【】 */
  stationName = '';

  /** 状态【】 */
  storageStatus = '';

  /** 供应商【】 */
  supplier = '';

  /** 计量单位【】 */
  unit = '';

  /** 生产时间【】 */
  warehouseEntryTime = '';

  /** 入库编号【】 */
  warehousingNumber = '';
}

class OpWarehousingMaterials1 {
  /** 撤销人id【】 */
  abatorId = undefined;

  /** 物资名称id【】 */
  categoryStandardsId = undefined;

  /** 物资类型id【】 */
  categoryStandardsParentId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 设备图片【】 */
  docId = undefined;

  /** 保质期【】 */
  expirationDate = undefined;

  /** 过保日期 */
  expirationDateDay = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 操作人【】 */
  operator = '';

  /** 操作人id【】 */
  operatorId = undefined;

  /** 单价【】 */
  price = undefined;

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 入库数量【】 */
  selectSum = undefined;

  /** 规格型号id【】 */
  specificationModelId = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【】 */
  stationId = undefined;

  /** 状态【】 */
  storageStatus = '';

  /** 供应商【】 */
  supplier = '';

  /** 计量单位【】 */
  unit = '';

  /** 生产时间【】 */
  warehouseEntryTime = '';

  /** 入库编号【】 */
  warehousingNumber = '';
}

class OpWarehousingMaterialsVo {
  /** 资产归属(字典code)【】 */
  assetOwnership = '';

  /** 材料名称id【】 */
  categoryStandardsId = undefined;

  /** 物资类型id【】 */
  categoryStandardsParentId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 模糊搜索字段【】 */
  fuzzySearchField = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 开始时间 */
  startTime = '';

  /** 所属基地【】 */
  stationId = undefined;

  /** 类型（设备/车辆） */
  stockType = '';

  /** 状态【】 */
  storageStatus = '';
}

class OpWorkingTeam {
  /** 通用字段：编码 */
  code = '';

  /** 班组人数【】 */
  count = undefined;

  /** 描述【】 */
  detail = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 所属组织id【】 */
  orgId = undefined;

  /** 班组名称【】 */
  orgName = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpWorkingTeam0 {
  /** 通用字段：编码 */
  code = '';

  /** 班组人数【】 */
  count = undefined;

  /** 描述【】 */
  detail = '';

  /** 班组负责人 */
  groupLeaders = [];

  /** 班组成员 */
  groupUsers = [];

  /** 通用字段：名称 */
  name = '';

  /** 所属组织id【】 */
  orgId = undefined;

  /** 班组名称【】 */
  orgName = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OpWorkingTeam1 {
  /** 通用字段：编码 */
  code = '';

  /** 班组人数【】 */
  count = undefined;

  /** 描述【】 */
  detail = '';

  /** 通用字段：名称 */
  name = '';

  /** 所属组织id【】 */
  orgId = undefined;

  /** 班组名称【】 */
  orgName = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class OperationalVehiclesVo {
  /** 事件id */
  opEmergencyId = undefined;

  /** 人员状态 0空闲 1工作中 */
  personnelStatus = '';

  /** 人员类型集合 */
  personnelTypeIds = [];

  /** 项目id */
  projectId = undefined;

  /** 查询排序 0空闲在前 1工作中在前 */
  querySort = undefined;

  /** 所属单位/人员名称模糊查询 */
  strObj = '';
}

class OperationalVehiclesVo0 {
  /** 空闲 */
  idle = undefined;

  /** 工作中 */
  work = undefined;
}

class OpsStaffVehicleOrderDto {
  /** 通用字段：编码 */
  code = '';

  /** 同行人名称 */
  companionName = '';

  /** 派单时间【】 */
  dispatchTime = '';

  /** 派单人id【】 */
  dispatchUserId = undefined;

  /** 应急工单分类【救援、巡视、养护、外协】 */
  emergencyOrderClass = '';

  /** 事件所在空间名称 */
  emergencyStructureName = '';

  /** 结束里程名称【】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 结束时间【】 */
  endTime = '';

  /** 作业车辆id【】 */
  equipmentId = undefined;

  /** 事件分类名称 */
  eventCategoryName = '';

  /** 处置照片/视频【】 */
  handleDocId = undefined;

  /** 处置描述【】 */
  handleRemark = '';

  /** 作业车辆车牌号【】 */
  licensePlate = '';

  /** 地图位置(经纬度)【】 */
  mapPosition = '';

  /** 地图位置详情【】 */
  mapPositionInfo = '';

  /** 通用字段：名称 */
  name = '';

  /** 现场照片/视频【】 */
  opEmergencyDocId = undefined;

  /** 事件id */
  opEmergencyId = undefined;

  /** 作业进度节点【】 */
  opEmergencyNode = undefined;

  /** 作业位置【】 */
  opEmergencyPosition = '';

  /** 作业状态【】 */
  opEmergencyStatus = '';

  /** 作业类型【】 */
  opEmergencyType = '';

  /** 工单编号【】 */
  opOrderId = undefined;

  /** 同行人员【】 */
  personId = undefined;

  /** 要求结束时间【】 */
  planEndTime = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 到达照片/视频【】 */
  reachDocId = undefined;

  /** 到达时间【】 */
  reachTime = '';

  /** 接单备注【】 */
  receiveRemark = '';

  /** 接单时间【】 */
  receiveTime = '';

  /** 接单人id【】 */
  receiveUserId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注说明【】 */
  remark = '';

  /** 源ID */
  sourceId = '';

  /** 来源单号【】 */
  sourceNum = '';

  /** 源类型 */
  sourceType = '';

  /** 开始里程名称【】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间分解id【】 */
  structureId = undefined;

  /** 空间分解名称【路段名称】 */
  structureName = '';
}

class OrderAcceptableDto {
  /** 工单地址 */
  address = '';

  /** 工单id */
  id = undefined;

  /** 工单地图经纬度 */
  mapPosition = '';

  /** 工单地图位置详情 */
  mapPositionInfo = '';

  /** 工单名称 */
  name = '';

  /** 工单类型 */
  orderType = '';

  /** 工单上报时间 */
  reportTime = '';

  /** 工单要求处置时间(故障/病害单无此字段) */
  requireEndTime = '';

  /** 工单来源id */
  sourceId = undefined;

  /** 工单来源单号 */
  sourceNum = '';

  /** 工单来源类型 */
  sourceType = '';
}

class OrderStatisticDto {
  /** 工单类型 */
  orderType = '';

  /** 项目id */
  projectId = undefined;

  /** 日期类型 */
  type = '';
}

class OrgIdDto {
  /** 组织ID */
  orgId = undefined;
}

class OrgPrivilegeConfigDto {
  /** orgId */
  orgId = undefined;

  /** privilegeIds */
  privilegeIds = [];
}

class PageRequestBody {
  /** 当前页 */
  currPage = undefined;

  /** 分页大小 */
  pageSize = undefined;

  /** 查询条件对象 */
  params = new AlgorithmProcess();

  /** 排序规则 */
  sortRule = '';
}

class ParamInfoDto {
  /** 摄像头视频信号地址 */
  cameraUrl = '';

  /** 对应分辨率的内参信息 */
  innerConfig = new CameraInnerConfig();

  /** 摄像头对应的外参信息 */
  outerConfig = new CameraOuterConfig();
}

class PasswordResetDto {
  /** currentPassword */
  currentPassword = '';

  /** originPassword */
  originPassword = '';

  /** username */
  username = '';
}

class PersonCountDto {
  /** 数量 */
  count = undefined;

  /** 统计模块code */
  moduleCode = '';

  /** 统计模块 */
  statisticalModule = '';

  /** 类型 */
  type = '';

  /** 类型code */
  typeCode = [];
}

class PersonCountVo {
  /** 统计模块 */
  statisticalModule = '';

  /** 类型 */
  type = '';
}

class PersonDetailsDto {
  /** 所属单位【】 */
  affiliatedUnit = '';

  /** 年龄【】 */
  age = undefined;

  /** 出生日期【】 */
  birthDate = '';

  /** 身份证【】 */
  cardNumber = '';

  /** 身份证类型(字典表code)【】 */
  cardType = '';

  /** 联系地址【】 */
  contactAddress = '';

  /** 紧急联络人【】 */
  emergencyContact = '';

  /** 紧急联系方式【】 */
  emergencyPhone = '';

  /** 姓名英文【】 */
  englishName = '';

  /** id */
  id = undefined;

  /** 姓名 */
  name = '';

  /** 籍贯【】 */
  nativePlace = '';

  /** 人员类别 */
  opEmployeeTypeList = [];

  /** 岗位工种 */
  opJobPositionsList = [];

  /** 证书列表 */
  opQualificationCertificatesList = [];

  /** 其他人事资料文件列表 */
  opUploadFileList = [];

  /** 所属平台组织【】 */
  orgId = undefined;

  /** 人员编号【】 */
  personCode = '';

  /** 个人照片【】 */
  personPhoto = undefined;

  /** 人员类型(字典表code)【】 */
  personType = '';

  /** 联系电话【】 */
  phoneNumber = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 性别（1：男 0：女）【】 */
  sex = undefined;

  /** 所属基地【】 */
  stationId = undefined;
}

class PersonListDto {
  /** 所属单位【】 */
  affiliatedUnit = '';

  /** 年龄 */
  age = undefined;

  /** 出生日期 */
  birthDate = '';

  /** 员工类别 */
  employeeTypeList = [];

  /** id */
  id = undefined;

  /** 工种/岗位 */
  jobPositionsList = [];

  /** 姓名 */
  name = '';

  /** 籍贯 */
  nativePlace = '';

  /** 证书列表 */
  opQualificationCertificatesList = [];

  /** 所属平台组织 */
  orgName = '';

  /** 人员编号 */
  personCode = '';

  /** 人员类型(字典表code) */
  personType = '';

  /** 联系电话 */
  phoneNumber = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 所属项目标段空间名称 */
  projectName = '';

  /** 性别（1：男 0：女） */
  sex = undefined;

  /** 所属基地【】 */
  stationId = undefined;

  /** 所属基地名称 */
  stationName = '';
}

class PersonListVo {
  /** 人员类别Code */
  employeeTypeCode = '';

  /** 是否查询都持有 */
  isHoldAll = false;

  /** 是否查询标段空间位空 */
  isProjetcIdEmpty = false;

  /** 岗位工种code */
  jobPositionsCode = '';

  /** 关键字 */
  keyword = '';

  /** 所属平台组织 */
  orgId = undefined;

  /** 人员id(前端无需传) */
  personIds = [];

  /** 人员类型(字典表code) */
  personType = '';

  /** 所属标段空间 */
  projectId = undefined;

  /** 证书类别Code */
  qualificationCertificatesCode = [];

  /** 所属基地 */
  stationId = undefined;
}

class PersonSaveVo {
  /** 所属单位 */
  affiliatedUnit = '';

  /** 年龄 */
  age = undefined;

  /** 出生日期 */
  birthDate = '';

  /** 身份证 */
  cardNumber = '';

  /** 身份证类型(字典表code) */
  cardType = '';

  /** 联系地址 */
  contactAddress = '';

  /** 删除证书列表 */
  deleteCertificatesIdList = [];

  /** 删除其他人事资料文件列表 */
  deleteFileIdList = [];

  /** 紧急联络人 */
  emergencyContact = '';

  /** 紧急联系方式 */
  emergencyPhone = '';

  /** 姓名英文 */
  englishName = '';

  /** id */
  id = undefined;

  /** 姓名 */
  name = '';

  /** 籍贯 */
  nativePlace = '';

  /** 人员类别 */
  opEmployeeTypeList = [];

  /** 岗位工种 */
  opJobPositionsList = [];

  /** 证书列表 */
  opQualificationCertificatesList = [];

  /** 其他人事资料文件列表 */
  opUploadFileList = [];

  /** 所属平台组织 */
  orgId = undefined;

  /** 人员编号 */
  personCode = '';

  /** 个人照片 */
  personPhoto = undefined;

  /** 人员类型(字典表code) */
  personType = '';

  /** 联系电话 */
  phoneNumber = '';

  /** 所属标段空间 */
  projectId = undefined;

  /** 性别（1：男 0：女） */
  sex = undefined;

  /** 所属基地 */
  stationId = undefined;
}

class PersonnelStatisticsDto {
  /** 员工数量 */
  count = undefined;

  /** 员工类型 */
  type = '';
}

class PresetStructure {
  /** 通用字段：编码 */
  code = '';

  /** 配置脚本【】 */
  configScript = '';

  /** 描述 */
  description = '';

  /** 是否叶子节点 */
  leaf = false;

  /** 通用字段：名称 */
  name = '';

  /** 页面分类id【】 */
  pageCategoryId = undefined;

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 缩略图【】 */
  pic = '';

  /** 栏目分类【】 */
  presetCategoryId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;
}

class PresetStructureDto {
  /** 指标id */
  channelId = undefined;

  /** 指标id数组 */
  channelIds = [];

  /** 通用字段：编码 */
  code = '';

  /** color */
  color = '';

  /** 配置脚本【】 */
  configScript = '';

  /** 描述 */
  description = '';

  /** 测点id数组 */
  deviceIds = [];

  /** 结束日期 */
  end = '';

  /** 是否叶子节点 */
  leaf = false;

  /** 通用字段：名称 */
  name = '';

  /** 页面分类id【】 */
  pageCategoryId = undefined;

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 缩略图【】 */
  pic = '';

  /** 栏目分类【】 */
  presetCategoryId = undefined;

  /** 项目id */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始日期 */
  start = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 日期 */
  time = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 类型 */
  type = '';

  /** unit */
  unit = '';

  /** value */
  value = undefined;
}

class PresetStructureResDto {
  /** 空间属性 */
  attribute = '';

  /** 通用字段：编码 */
  code = '';

  /** 配置脚本【】 */
  configScript = '';

  /** 描述 */
  description = '';

  /** 是否叶子节点 */
  leaf = false;

  /** 通用字段：名称 */
  name = '';

  /** 页面分类id【】 */
  pageCategoryId = undefined;

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 缩略图【】 */
  pic = '';

  /** 栏目分类【】 */
  presetCategoryId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 空间Id */
  structureId = undefined;

  /** 空间Id列表 */
  structureIdList = [];

  /** 空间名称 */
  structureName = '';

  /** 空间类型 */
  structureType = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;
}

class PrivilegeIdDto {
  /** privilegeId */
  privilegeId = undefined;
}

class PrivilegeRelateObjectsDto {
  /** projectRoleList */
  projectRoleList = [];

  /** projectUserList */
  projectUserList = [];

  /** sysOrgList */
  sysOrgList = [];

  /** sysRoleList */
  sysRoleList = [];

  /** sysUserList */
  sysUserList = [];
}

class Product {
  /** 通用字段：编码 */
  code = '';

  /** 设备类型父节点ID */
  deviceParentTypeId = undefined;

  /** 设备类型名称 */
  deviceType = '';

  /** 设备类型ID */
  deviceTypeId = undefined;

  /** 文档ID */
  docId = undefined;

  /** 厂商名称 */
  manufacturer = '';

  /** 厂商ID */
  manufacturerId = undefined;

  /** 模型尺寸 */
  modelSize = '';

  /** 通用字段：名称 */
  name = '';

  /** 价格 */
  price = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 运营物资分类【sys_category:<resource_category>】 */
  resourceCategoryId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 单位 */
  unit = '';

  /** 保修期 */
  warrantyPeriod = '';
}

class ProductWrapDto {
  /** 通用字段：编码 */
  code = '';

  /** 设备类型父节点ID */
  deviceParentTypeId = undefined;

  /** deviceParentTypeName */
  deviceParentTypeName = '';

  /** 设备类型名称 */
  deviceType = '';

  /** 设备类型ID */
  deviceTypeId = undefined;

  /** deviceTypeName */
  deviceTypeName = '';

  /** 文档ID */
  docId = undefined;

  /** 厂商名称 */
  manufacturer = '';

  /** 厂商ID */
  manufacturerId = undefined;

  /** 模型尺寸 */
  modelSize = '';

  /** 通用字段：名称 */
  name = '';

  /** 价格 */
  price = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 运营物资分类【sys_category:<resource_category>】 */
  resourceCategoryId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 单位 */
  unit = '';

  /** 保修期 */
  warrantyPeriod = '';
}

class Project {
  /** 全地址 */
  address = '';

  /** 区域 */
  area = '';

  /** 城市ID */
  cityId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 完成日期 */
  completeDate = '';

  /** 坐标 */
  coordinate = '';

  /** 区县ID */
  countyId = undefined;

  /** 创建日期 */
  createDate = '';

  /** 创建日期 */
  createTime = '';

  /** 创建用户 */
  createUser = undefined;

  /** 创建用户ID */
  createUserId = undefined;

  /** 详细地址 */
  detailAddress = '';

  /** 方向类型 */
  directionType = '';

  /** 附件 */
  docId = undefined;

  /** 竣工日期 */
  endDate = '';

  /** 结束里程 */
  endMileage = '';

  /** 线路数量 */
  laneNum = undefined;

  /** 纬度 */
  latitude = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** location */
  location = new Location();

  /** 经度 */
  longitude = undefined;

  /** 里程 */
  mileage = '';

  /** 模型路径 */
  modelUrl = '';

  /** 通用字段：名称 */
  name = '';

  /** 组织名称 */
  org = '';

  /** 组织ID */
  orgId = undefined;

  /** 维护组织 */
  orgMaintain = undefined;

  /** 经营组织 */
  orgOperation = undefined;

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 计划完成时间 */
  planEndDate = '';

  /** 计划开始时间 */
  planStartDate = '';

  /** 过程 */
  process = '';

  /** 项目类型 */
  projectType = '';

  /** 省份ID */
  provinceId = undefined;

  /** 工程量 */
  quantities = undefined;

  /** 工程量单位 */
  quantitiesUnit = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 相同组织 */
  sameOrg = undefined;

  /** 简称 */
  shortName = '';

  /** 开工日期 */
  startDate = '';

  /** 开始里程 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态 */
  status = '';

  /** 街道乡镇ID */
  streetId = undefined;

  /** 标段类型 */
  tendersType = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 修改日期 */
  updateTime = '';

  /** 修改用户 */
  updateUser = undefined;
}

class Project0 {
  /** 全地址 */
  address = '';

  /** 区域 */
  area = '';

  /** 城市ID */
  cityId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 完成日期 */
  completeDate = '';

  /** 坐标 */
  coordinate = '';

  /** 区县ID */
  countyId = undefined;

  /** 创建日期 */
  createDate = '';

  /** 创建日期 */
  createTime = '';

  /** 创建用户 */
  createUser = undefined;

  /** 创建用户ID */
  createUserId = undefined;

  /** 详细地址 */
  detailAddress = '';

  /** 方向类型 */
  directionType = '';

  /** 附件 */
  docId = undefined;

  /** 竣工日期 */
  endDate = '';

  /** 结束里程 */
  endMileage = '';

  /** 线路数量 */
  laneNum = undefined;

  /** 纬度 */
  latitude = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** location */
  location = new Location();

  /** 经度 */
  longitude = undefined;

  /** 里程 */
  mileage = '';

  /** 模型路径 */
  modelUrl = '';

  /** 通用字段：名称 */
  name = '';

  /** 组织名称 */
  org = '';

  /** 组织ID */
  orgId = undefined;

  /** 维护组织 */
  orgMaintain = undefined;

  /** 经营组织 */
  orgOperation = undefined;

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 计划完成时间 */
  planEndDate = '';

  /** 计划开始时间 */
  planStartDate = '';

  /** 过程 */
  process = '';

  /** 项目类型 */
  projectType = '';

  /** 省份ID */
  provinceId = undefined;

  /** 工程量 */
  quantities = undefined;

  /** 工程量单位 */
  quantitiesUnit = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 相同组织 */
  sameOrg = undefined;

  /** 简称 */
  shortName = '';

  /** 开工日期 */
  startDate = '';

  /** 开始里程 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态 */
  status = '';

  /** 街道乡镇ID */
  streetId = undefined;

  /** 标段类型 */
  tendersType = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 修改日期 */
  updateTime = '';

  /** 修改用户 */
  updateUser = undefined;
}

class Project1 {
  /** 全地址 */
  address = '';

  /** 区域 */
  area = '';

  /** 城市ID */
  cityId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 完成日期 */
  completeDate = '';

  /** 坐标 */
  coordinate = '';

  /** 区县ID */
  countyId = undefined;

  /** 创建日期 */
  createDate = '';

  /** 创建日期 */
  createTime = '';

  /** 创建用户 */
  createUser = undefined;

  /** 创建用户ID */
  createUserId = undefined;

  /** 详细地址 */
  detailAddress = '';

  /** 方向类型 */
  directionType = '';

  /** 附件 */
  docId = undefined;

  /** 竣工日期 */
  endDate = '';

  /** 结束里程 */
  endMileage = '';

  /** 记录ID */
  id = undefined;

  /** 线路数量 */
  laneNum = undefined;

  /** 纬度 */
  latitude = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** location */
  location = new Location();

  /** 经度 */
  longitude = undefined;

  /** 里程 */
  mileage = '';

  /** 模型路径 */
  modelUrl = '';

  /** 通用字段：名称 */
  name = '';

  /** 组织名称 */
  org = '';

  /** 组织ID */
  orgId = undefined;

  /** 维护组织 */
  orgMaintain = undefined;

  /** 经营组织 */
  orgOperation = undefined;

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 计划完成时间 */
  planEndDate = '';

  /** 计划开始时间 */
  planStartDate = '';

  /** 过程 */
  process = '';

  /** 项目类型 */
  projectType = '';

  /** 省份ID */
  provinceId = undefined;

  /** 工程量 */
  quantities = undefined;

  /** 工程量单位 */
  quantitiesUnit = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 相同组织 */
  sameOrg = undefined;

  /** 简称 */
  shortName = '';

  /** 开工日期 */
  startDate = '';

  /** 开始里程 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态 */
  status = '';

  /** 街道乡镇ID */
  streetId = undefined;

  /** 标段类型 */
  tendersType = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 修改日期 */
  updateTime = '';

  /** 修改用户 */
  updateUser = undefined;
}

class ProjectCodeBreakdown {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目ID【分解所属项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class ProjectCodeBreakdownDto {
  /** 方案分解 */
  breakdown = new ProjectCodeBreakdown();

  /** 方案分解元素关联列表 */
  relations = [];
}

class ProjectCodeBreakdownElementSaveDto {
  /** 分解方案元素ID */
  elementId = undefined;

  /** 分解对应元素的关联类型【空间 or 系统分类】ID */
  typeId = undefined;
}

class ProjectCodeBreakdownSaveDto {
  /** 一组元素实例保存列表，列表长度与项目分解方案不包括顺序码的元素数量相等 */
  elementSaveList = [];
}

class ProjectCodeBreakdownSaveListDto {
  /** 多组方案分解数据 */
  breakdownSaveList = [];

  /** 项目ID */
  projectId = undefined;
}

class ProjectCodeElement {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 顺序码格式【顺序码模式，date（选填）：日期，index：序号（必填），示例为天，三位数字】 */
  indexPattern = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 排序号【排序号】 */
  sortNo = undefined;

  /** 顺序码起始值【顺序码起始值】 */
  startNo = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 顺序码自增步长【顺序码自增步长】 */
  stepLength = undefined;

  /** 系统分类ID【分类的根节点ID，类型为分类时设置值】 */
  sysCategoryId = undefined;

  /** 类型【元素类型：空间、分类、顺序码】 */
  type = '';
}

class ProjectCodeElementQueryDto {
  /** 编码元素实例ID列表（空间、分类等） */
  elementIds = [];

  /** 编码元素ID */
  id = undefined;

  /** 序列编码，类型为顺序码时生效 */
  indexCode = '';
}

class ProjectCodeItem {
  /** 通用字段：编码 */
  code = '';

  /** 完整编码【完整编码】 */
  fullCode = '';

  /** 实例关联ID【实例关联ID】 */
  itemId = undefined;

  /** 实例类型【实例类型：设施or设备】 */
  itemType = '';

  /** 通用字段：名称 */
  name = '';

  /** 编码分解ID【编码分解ID】 */
  projectCodeBreakdownId = undefined;

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class ProjectCodeItemBatchCreateDto {
  /** 方案分解ID */
  breakdownId = undefined;

  /** 创建数目 */
  num = undefined;

  /** 项目ID */
  projectId = undefined;
}

class ProjectCodeItemGivingDto {
  /** 项目编码实例ID */
  id = undefined;

  /** 赋码对象ID */
  itemId = undefined;

  /** 赋码对象类型【设施（structure）or设备（device） */
  itemType = '';

  /** 项目ID */
  projectId = undefined;
}

class ProjectCodeItemQueryDto {
  /** 方案分解ID，可以为空 */
  breakdownId = undefined;

  /** 项目ID */
  projectId = undefined;
}

class ProjectCodeQueryDto {
  /** 编码元素查询条件列表 */
  elementQueryDtoList = [];

  /** 项目ID */
  projectId = undefined;
}

class ProjectCodeRelation {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 编码分解ID【编码分解ID】 */
  projectCodeBreakdownId = undefined;

  /** 编码元素ID【编码元素ID】 */
  projectCodeElementId = undefined;

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型【继承自元素的类型】 */
  type = '';

  /** 类型关联ID【类型关联ID】 */
  typeId = undefined;
}

class ProjectDeviceTypeQueryDto {
  /** parentId */
  parentId = undefined;

  /** 项目ID */
  projectId = undefined;

  /** projectIds */
  projectIds = [];
}

class ProjectIdDto {
  /** 项目ID */
  projectId = undefined;
}

class ProjectOrg {
  /** 通用字段：编码 */
  code = '';

  /** 入场时间 */
  enterDate = '';

  /** 离场时间 */
  exitDate = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 简称 */
  nickName = '';

  /** 组织ID */
  orgId = undefined;

  /** 项目ID */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 签章 */
  signature = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型 */
  type = '';
}

class ProjectOrgCopyDto {
  /** 冲突覆盖原则 */
  clashEnum = 'APPEND';

  /** 是否复制权限 */
  includePrivilege = false;

  /** 复制源项目组织id列表 */
  sourceProjectOrgIdList = [];

  /** 复制的目标项目或标段id */
  targetProjectId = undefined;
}

class ProjectOrgIdDto {
  /** projectOrgId */
  projectOrgId = undefined;
}

class ProjectOrgQueryDto {
  /** 单位类型 */
  orgTypeList = [];

  /** 项目ID */
  projectId = undefined;

  /** 标段ID */
  projectIds = [];
}

class ProjectOrgSaveDto {
  /** 通用字段：编码 */
  code = '';

  /** 入场时间 */
  enterDate = '';

  /** 离场时间 */
  exitDate = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 简称 */
  nickName = '';

  /** 组织ID */
  orgId = undefined;

  /** 项目ID */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** roleIds */
  roleIds = [];

  /** 签章 */
  signature = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型 */
  type = '';

  /** users */
  users = [];
}

class ProjectOrgWrapDto {
  /** 通用字段：编码 */
  code = '';

  /** 入场时间 */
  enterDate = '';

  /** 离场时间 */
  exitDate = '';

  /** 通用字段：名称 */
  name = '';

  /** 简称 */
  nickName = '';

  /** 组织ID */
  orgId = undefined;

  /** 项目ID */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 签章 */
  signature = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型 */
  type = '';

  /** users */
  users = [];
}

class ProjectOrgsDto {
  /** 全地址 */
  address = '';

  /** 区域 */
  area = '';

  /** 城市ID */
  cityId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 完成日期 */
  completeDate = '';

  /** 坐标 */
  coordinate = '';

  /** 区县ID */
  countyId = undefined;

  /** 创建日期 */
  createDate = '';

  /** 创建日期 */
  createTime = '';

  /** 创建用户 */
  createUser = undefined;

  /** 创建用户ID */
  createUserId = undefined;

  /** 详细地址 */
  detailAddress = '';

  /** 方向类型 */
  directionType = '';

  /** 附件 */
  docId = undefined;

  /** 竣工日期 */
  endDate = '';

  /** 结束里程 */
  endMileage = '';

  /** 线路数量 */
  laneNum = undefined;

  /** 纬度 */
  latitude = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** location */
  location = new Location();

  /** 经度 */
  longitude = undefined;

  /** 里程 */
  mileage = '';

  /** 模型路径 */
  modelUrl = '';

  /** 通用字段：名称 */
  name = '';

  /** 组织名称 */
  org = '';

  /** 组织ID */
  orgId = undefined;

  /** 维护组织 */
  orgMaintain = undefined;

  /** 经营组织 */
  orgOperation = undefined;

  /** orgs */
  orgs = [];

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 计划完成时间 */
  planEndDate = '';

  /** 计划开始时间 */
  planStartDate = '';

  /** 过程 */
  process = '';

  /** 项目类型 */
  projectType = '';

  /** 省份ID */
  provinceId = undefined;

  /** 工程量 */
  quantities = undefined;

  /** 工程量单位 */
  quantitiesUnit = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 相同组织 */
  sameOrg = undefined;

  /** 简称 */
  shortName = '';

  /** 开工日期 */
  startDate = '';

  /** 开始里程 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态 */
  status = '';

  /** 街道乡镇ID */
  streetId = undefined;

  /** 标段类型 */
  tendersType = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 修改日期 */
  updateTime = '';

  /** 修改用户 */
  updateUser = undefined;
}

class ProjectPrivilege {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 权限ID */
  privilegeId = undefined;

  /** 项目ID */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class ProjectPrivilegeConfigDto {
  /** privilegeIds */
  privilegeIds = [];

  /** 项目ID */
  projectId = undefined;
}

class ProjectQueryDto {
  /** 项目ID */
  projectId = undefined;

  /** 标段类型数组 */
  tendersTypeList = [];

  /** 项目类型 */
  type = '';
}

class ProjectRole {
  /** 通用字段：编码 */
  code = '';

  /** 描述 */
  description = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目ID */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 角色类型 */
  roleType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型 */
  type = undefined;
}

class ProjectRoleIdDto {
  /** roleId */
  roleId = undefined;
}

class ProjectRolePrivilegeConfigDto {
  /** privilegeIds */
  privilegeIds = [];

  /** roleId */
  roleId = undefined;
}

class ProjectRolePrivilegeDto {
  /** 权限id数组 */
  privilegeIds = [];

  /** 项目id */
  projectId = undefined;

  /** 项目角色id */
  roleId = undefined;
}

class ProjectUser {
  /** 通用字段：编码 */
  code = '';

  /** 职务 */
  duty = '';

  /** 入场时间 */
  enterDate = '';

  /** 离场时间 */
  exitDate = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目ID */
  projectId = undefined;

  /** 项目组织ID */
  projectOrgId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 岗位 */
  remark = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 用户ID */
  userId = undefined;
}

class ProjectUserIdDto {
  /** 多项目ID */
  projectId = undefined;

  /** 项目用户ID */
  projectUserId = undefined;
}

class ProjectUserIds {
  /** projectUserIds */
  projectUserIds = [];
}

class ProjectUserInfoDto {
  /** 当前用户拥有的当前项目的权限 */
  projectPrivileges = [];

  /** 当前用户拥有的项目范围 */
  projects = [];
}

class ProjectUserPrivilegeSaveDto {
  /** 配置权限列表 */
  privilegeIds = [];

  /** 项目用户ID */
  projectUserId = undefined;
}

class ProjectUserQueryDto {
  /** name */
  name = '';

  /** 项目ID */
  projectId = undefined;

  /** projectOrgId */
  projectOrgId = undefined;
}

class ProjectUserRolesDto {
  /** 通用字段：编码 */
  code = '';

  /** 职务 */
  duty = '';

  /** 入场时间 */
  enterDate = '';

  /** 离场时间 */
  exitDate = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目ID */
  projectId = undefined;

  /** 项目组织ID */
  projectOrgId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 岗位 */
  remark = '';

  /** roles */
  roles = [];

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 用户ID */
  userId = undefined;
}

class ProjectUserSaveDto {
  /** 主键ID */
  id = undefined;

  /** roleIds */
  roleIds = [];

  /** users */
  users = [];
}

class ProjectUserWrapDto {
  /** 通用字段：编码 */
  code = '';

  /** 职务 */
  duty = '';

  /** 入场时间 */
  enterDate = '';

  /** 离场时间 */
  exitDate = '';

  /** mobile */
  mobile = '';

  /** 通用字段：名称 */
  name = '';

  /** orgName */
  orgName = '';

  /** 项目ID */
  projectId = undefined;

  /** 项目组织ID */
  projectOrgId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 岗位 */
  remark = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 用户ID */
  userId = undefined;
}

class ProjectWrapOrgDto {
  /** 全地址 */
  address = '';

  /** 区域 */
  area = '';

  /** 城市ID */
  cityId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 完成日期 */
  completeDate = '';

  /** 坐标 */
  coordinate = '';

  /** 区县ID */
  countyId = undefined;

  /** 创建日期 */
  createDate = '';

  /** 创建日期 */
  createTime = '';

  /** 创建用户 */
  createUser = undefined;

  /** 创建用户ID */
  createUserId = undefined;

  /** 详细地址 */
  detailAddress = '';

  /** 方向类型 */
  directionType = '';

  /** 附件 */
  docId = undefined;

  /** 竣工日期 */
  endDate = '';

  /** 结束里程 */
  endMileage = '';

  /** 线路数量 */
  laneNum = undefined;

  /** 纬度 */
  latitude = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** location */
  location = new Location();

  /** 经度 */
  longitude = undefined;

  /** 里程 */
  mileage = '';

  /** 模型路径 */
  modelUrl = '';

  /** 通用字段：名称 */
  name = '';

  /** 组织名称 */
  org = '';

  /** 组织ID */
  orgId = undefined;

  /** 维护组织 */
  orgMaintain = undefined;

  /** 经营组织 */
  orgOperation = undefined;

  /** orgs */
  orgs = [];

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 计划完成时间 */
  planEndDate = '';

  /** 计划开始时间 */
  planStartDate = '';

  /** 过程 */
  process = '';

  /** 项目类型 */
  projectType = '';

  /** 省份ID */
  provinceId = undefined;

  /** 工程量 */
  quantities = undefined;

  /** 工程量单位 */
  quantitiesUnit = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 相同组织 */
  sameOrg = undefined;

  /** 简称 */
  shortName = '';

  /** 开工日期 */
  startDate = '';

  /** 开始里程 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态 */
  status = '';

  /** 街道乡镇ID */
  streetId = undefined;

  /** 标段类型 */
  tendersType = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 修改日期 */
  updateTime = '';

  /** 修改用户 */
  updateUser = undefined;
}

class PubKeyRequestDto {
  /** k */
  k = '';
}

class QueryDeviceDto {
  /** 设备编码 */
  deviceCode = '';

  /** 设备类型id */
  deviceTypeId = undefined;

  /** 是否是监测设备 */
  monitor = false;

  /** 设备名称或编码 */
  nameOrCode = '';

  /** 项目id */
  projectId = undefined;

  /** 空间ids */
  structureIds = [];
}

class QueryTrafficSegmentDto {
  /** 路段特征 */
  featureArr = [];

  /** 路段特征 */
  features = '';

  /** 特殊路段名称 */
  name = '';

  /** true:查询除特殊枢纽及隧道之外的特殊路段 */
  onlySpecialRoad = false;

  /** 特殊路段Ids */
  trafficSegmentIds = [];
}

class RYBZB {
  /** 通用字段：编码 */
  code = '';

  /** 是否班组负责人【】 */
  isGroupLeader = false;

  /** 通用字段：名称 */
  name = '';

  /** 班组信息 */
  opWorkingTeam = new OpWorkingTeam1();

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 用户id【】 */
  sysUserId = undefined;
}

class RapidDev {
  /** 更新日志 */
  changeLog = '';

  /** 通用字段：编码 */
  code = '';

  /** 创建用户 */
  createUser = '';

  /** 创建用户ID */
  createUserId = undefined;

  /** 依赖表 */
  dependTable = '';

  /** 元数据表ID */
  dicTableId = undefined;

  /** 记录ID */
  id = undefined;

  /** 配置信息 */
  jsonString = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目ID */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 修改用户 */
  updateUser = '';

  /** 修改用户ID */
  updateUserId = undefined;
}

class RentCountDto {
  /** 已租面积 */
  rentedArea = undefined;

  /** 已租数量 */
  rentedCount = undefined;

  /** 未租面积 */
  unRentedArea = undefined;

  /** 未租数量 */
  unRentedCount = undefined;
}

class ResetCountReqDto {
  /** 业务id【】 */
  businessId = undefined;

  /** 业务类型【】 */
  businessType = '';

  /** 控制日志Ids */
  channelControlLogIds = [];

  /** 设备类型Id */
  deviceTypeId = undefined;

  /** 项目Id */
  projectId = undefined;

  /** 空间IDs */
  structureIds = [];
}

class ResetCountResDto {
  /** 小类统计数量 */
  childCount = undefined;

  /** 设备类型Id */
  deviceTypeId = undefined;

  /** 设备类型名称 */
  deviceTypeName = '';

  /** 设备类型大类Id */
  deviceTypeParentId = undefined;

  /** 设备类型大类名称 */
  deviceTypeParentName = '';

  /** 大类统计数量 */
  parentCount = undefined;
}

class ResetPasswordDto {
  /** 密码 */
  password = '';

  /** 用户名 */
  username = '';

  /** 验证码 */
  verifyCode = '';
}

class ResultForm {
  /** message */
  message = '';

  /** messages */
  messages = [];

  /** 请求结果对象 */
  result = new AddQueueDto();

  /** 返回状态: error(0), success(1), warn(2) */
  status = undefined;

  /** 返回结果状态标识，true标识成功 */
  success = false;
}

class ResultMessage {
  /** body */
  body = '';

  /** level */
  level = undefined;

  /** title */
  title = '';
}

class RoleIdDto {
  /** roleId */
  roleId = undefined;
}

class RolePrivilegeConfigDto {
  /** privilegeIds */
  privilegeIds = [];

  /** roleId */
  roleId = undefined;
}

class RuleChain {
  /** 应用名称【编排规则表中应用名称】 */
  appName = '';

  /** 通用字段：编码 */
  code = '';

  /** 是否生效【是否生效】 */
  enabled = false;

  /** 规则表达式【EL表达式】 */
  expression = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【规则链说明】 */
  remark = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class RuleNodeDto {
  /** 组件所属类 */
  clazz = '';

  /** 规则节点编号【唯一】 */
  code = '';

  /** 脚本语音 */
  language = '';

  /** 规则节点名称 */
  name = '';

  /** 是否为脚本节点 */
  script = false;

  /** 规则节点类型 */
  type = '';

  /** 规则节点类型名 */
  typeName = '';
}

class RuleScript {
  /** 应用名称【应用名称】 */
  appName = '';

  /** 通用字段：编码 */
  code = '';

  /** 是否生效【是否生效】 */
  enabled = false;

  /** 脚本语言【脚本语言】 */
  language = '';

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 脚本【脚本】 */
  script = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 脚本类型【脚本类型：script、switch_script、boolean_script、for_script】 */
  type = '';
}

class SBGLGXFHDto {
  /** 基地ID【基地ID】 */
  baseId = undefined;

  /** 基地名称【基地名称】 */
  baseName = '';

  /** 品牌【】 */
  brand = '';

  /** 类型：设施/设备 */
  categoryType = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 完成日期【】 */
  completeDate = '';

  /** 组成编码【组成编码】 */
  componentCode = '';

  /** 是否是施工期数据【是否是施工期数据】 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 设备分类id【关联sys_category根节点code:device_category】 */
  deviceCategoryId = undefined;

  /** 设备分类名称【】 */
  deviceCategoryName = '';

  /** 设备分类类型【设备、设施】 */
  deviceCategoryType = '';

  /** 设备类型父节点名称【设备类型父节点名称】 */
  deviceParentType = '';

  /** 设备类型父节点编码【设备类型父节点编码】 */
  deviceParentTypeCode = '';

  /** 设备类型父节点ID【设备类型父节点ID】 */
  deviceParentTypeId = undefined;

  /** 设备状态【设备状态】 */
  deviceState = '';

  /** 机电系统id【】 */
  deviceSystemId = undefined;

  /** 设备类型名称【设备类型名称】 */
  deviceType = '';

  /** 设备类型code【设备类型code】 */
  deviceTypeCode = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 方位（仅指南线或北线）【】 */
  direction = '';

  /** 文件ID【文件ID】 */
  docId = undefined;

  /** 终点纬度【纬度】 */
  endLatitude = undefined;

  /** 终点经度【经度】 */
  endLongitude = undefined;

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【】 */
  ex4 = '';

  /** 附加字段5【】 */
  ex5 = '';

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 质保期【】 */
  expirationDate = '';

  /** 在保状态【】 */
  expirationStatus = '';

  /** 网关编码【网关编码】 */
  gatewayCode = '';

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 安装公司【安装公司】 */
  installCompany = '';

  /** 安装日期【安装日期】 */
  installDate = '';

  /** 安装位置【安装位置】 */
  installPosition = '';

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
  lifeHours = undefined;

  /** 使用年限【】 */
  lifespan = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 运维商名称【运维商名称】 */
  maintenance = '';

  /** 运维商ID【运维商ID】 */
  maintenanceId = undefined;

  /** 厂商名称【厂商名称】 */
  manufacturer = '';

  /** 厂商ID【厂商ID】 */
  manufacturerId = undefined;

  /** 里程【里程】 */
  mileage = '';

  /** 里程值（纯数字）【】 */
  mileageValue = undefined;

  /** 模型文件编码【模型文件编码】 */
  modelFileCode = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型尺寸【模型尺寸】 */
  modelSize = '';

  /** 监控【监控】 */
  monitor = false;

  /** 通用字段：名称 */
  name = '';

  /** 号码【号码】 */
  num = undefined;

  /** 所属单位id【】 */
  orgIds = '';

  /** 产品型号名称【产品型号名称】 */
  product = '';

  /** 产品型号ID【产品型号ID】 */
  productId = undefined;

  /** 项目名称【项目名称】 */
  project = '';

  /** 相关项目ID【相关项目ID】 */
  projectId = undefined;

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 协议序列号【协议序列号】 */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 运行状态【】 */
  runningStatus = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 设备来源【】 */
  source = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 项目结构ID【项目结构ID】 */
  structureId = undefined;

  /** 结构名称【结构名称】 */
  structureName = '';

  /** 单位【单位】 */
  unit = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 使用日期【使用日期】 */
  useDate = '';

  /** 设备使用率【设备使用率（0~1）】 */
  useRate = undefined;

  /** 使用状态【使用状态】 */
  useState = '';

  /** 使用类型【使用类型】 */
  useType = '';

  /** 视口【设备默认视口配置】 */
  viewpoint = '';

  /** 工点ID【工点ID】 */
  workPointId = undefined;
}

class SBHSBXTDXX {
  /** 基地ID【基地ID】 */
  baseId = undefined;

  /** 基地名称【基地名称】 */
  baseName = '';

  /** 品牌【】 */
  brand = '';

  /** 设备下通道列表 */
  channels = [];

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 完成日期【】 */
  completeDate = '';

  /** 组成编码【组成编码】 */
  componentCode = '';

  /** 是否是施工期数据【是否是施工期数据】 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 设备分类id【关联sys_category根节点code:device_category】 */
  deviceCategoryId = undefined;

  /** 设备分类名称【】 */
  deviceCategoryName = '';

  /** 设备分类类型【设备、设施】 */
  deviceCategoryType = '';

  /** 设备类型父节点名称【设备类型父节点名称】 */
  deviceParentType = '';

  /** 设备类型父节点编码【设备类型父节点编码】 */
  deviceParentTypeCode = '';

  /** 设备类型父节点ID【设备类型父节点ID】 */
  deviceParentTypeId = undefined;

  /** 设备状态【设备状态】 */
  deviceState = '';

  /** 机电系统id【】 */
  deviceSystemId = undefined;

  /** 设备类型名称【设备类型名称】 */
  deviceType = '';

  /** 设备类型code【设备类型code】 */
  deviceTypeCode = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 方位（仅指南线或北线）【】 */
  direction = '';

  /** 文件ID【文件ID】 */
  docId = undefined;

  /** 终点纬度【纬度】 */
  endLatitude = undefined;

  /** 终点经度【经度】 */
  endLongitude = undefined;

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【】 */
  ex4 = '';

  /** 附加字段5【】 */
  ex5 = '';

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 质保期【】 */
  expirationDate = '';

  /** 在保状态【】 */
  expirationStatus = '';

  /** 网关编码【网关编码】 */
  gatewayCode = '';

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 安装公司【安装公司】 */
  installCompany = '';

  /** 安装日期【安装日期】 */
  installDate = '';

  /** 安装位置【安装位置】 */
  installPosition = '';

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
  lifeHours = undefined;

  /** 使用年限【】 */
  lifespan = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 运维商名称【运维商名称】 */
  maintenance = '';

  /** 运维商ID【运维商ID】 */
  maintenanceId = undefined;

  /** 厂商名称【厂商名称】 */
  manufacturer = '';

  /** 厂商ID【厂商ID】 */
  manufacturerId = undefined;

  /** 里程【里程】 */
  mileage = '';

  /** 里程值（纯数字）【】 */
  mileageValue = undefined;

  /** 模型文件编码【模型文件编码】 */
  modelFileCode = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型尺寸【模型尺寸】 */
  modelSize = '';

  /** 监控【监控】 */
  monitor = false;

  /** 通用字段：名称 */
  name = '';

  /** 号码【号码】 */
  num = undefined;

  /** 所属单位id【】 */
  orgIds = '';

  /** 产品型号名称【产品型号名称】 */
  product = '';

  /** 产品型号ID【产品型号ID】 */
  productId = undefined;

  /** 项目名称【项目名称】 */
  project = '';

  /** 相关项目ID【相关项目ID】 */
  projectId = undefined;

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 协议序列号【协议序列号】 */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 运行状态【】 */
  runningStatus = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 设备来源【】 */
  source = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 项目结构ID【项目结构ID】 */
  structureId = undefined;

  /** 结构名称【结构名称】 */
  structureName = '';

  /** 单位【单位】 */
  unit = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 使用日期【使用日期】 */
  useDate = '';

  /** 设备使用率【设备使用率（0~1）】 */
  useRate = undefined;

  /** 使用状态【使用状态】 */
  useState = '';

  /** 使用类型【使用类型】 */
  useType = '';

  /** 视口【设备默认视口配置】 */
  viewpoint = '';

  /** 工点ID【工点ID】 */
  workPointId = undefined;
}

class SBZCBMCXDTO {
  /** 设备编码正则表达式 */
  codeRegex = '';

  /** 项目id */
  projectId = undefined;
}

class SBZCFLXDSBSL {
  /** 设备资产分类下设备数 */
  count = undefined;

  /** 设备资产分类名称 */
  deviceCategoryName = '';
}

class SBZCFLXDSBSLHZXSL {
  /** Code */
  code = '';

  /** 设备资产分类下设备总数 */
  count = undefined;

  /** 设备资产分类ID（大类型） */
  deviceParentTypeId = undefined;

  /** 设备资产分类名称 */
  deviceParentTypeName = '';

  /** 设备资产分类ID（子类型） */
  deviceTypeId = undefined;

  /** 资产分类子类型名称 */
  deviceTypeName = '';

  /** 是否根据子类型分组,大类型id传值时可选择是否分组返回数据 */
  groupByDeviceType = false;

  /** 在线设备数量 */
  online = undefined;

  /** 项目ID */
  projectId = undefined;
}

class SJARQTJJS {
  /** 统计数量 */
  count = undefined;

  /** 统计日期 */
  date = '';
}

class SJTJRQLX {
  /** 项目id */
  projectId = undefined;

  /** 统计时间类型：日，月，年 */
  timeType = '';
}

class SJYABJCLRZCX {
  /** 业务id【】 */
  businessId = undefined;

  /** 业务类型【】 */
  businessType = '';

  /** 通用字段：编码 */
  code = '';

  /** 处置内容【】 */
  content = '';

  /** 处置人id【】 */
  createUserId = undefined;

  /** 处置人【】 */
  createUserName = '';

  /** 处置文件【】 */
  docId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 报警id【记录报警日志：1.处置方式 2.基于报警派发工单记录 3.基于报警派发事件的记录】 */
  opAlertId = undefined;

  /** 事件id【】 */
  opEmergencyId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 策略推荐id【】 */
  strategyBodyId = undefined;
}

class SaveOpInspectPlanDto {
  /** 工区id【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 审核人id【】 */
  auditUserId = undefined;

  /** 审核人员【】 */
  auditUserName = '';

  /** 通用字段：编码 */
  code = '';

  /** 创建人员 */
  createUserId = undefined;

  /** cron表达式【】 */
  cron = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 结束日期【】 */
  endDate = '';

  /** 巡视周期【】 */
  inspectCycle = '';

  /** 巡视频次【】 */
  inspectTimes = undefined;

  /** 巡视频次字典【】 */
  inspectTimesDic = '';

  /** 巡检类型【】 */
  inspectType = '';

  /** 巡视方式【】 */
  inspectWay = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或编码/只用作模糊查询 */
  nameOrCode = '';

  /** 巡检路线列表【】 */
  opInspectStructureDeviceDtos = [];

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 执行人id【】 */
  operatorId = undefined;

  /** 计划使用时间【】 */
  planUseTime = undefined;

  /** 计划消耗时间单位【】 */
  planUseTimeUnit = '';

  /** 打开点数量【】 */
  pointCount = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 审核意见【】 */
  remark = '';

  /** 开始日期【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 计划状态【】 */
  status = '';
}

class SaveOpMaintainPlanDto {
  /** 通用字段：编码 */
  code = '';

  /** cron表达式【】 */
  cron = '';

  /** 设备id列表【】 */
  deviceIds = [];

  /** 文档id【】 */
  docInfoId = undefined;

  /** 计划结束时间【】 */
  endDate = '';

  /** 记录ID */
  id = undefined;

  /** 养护计划等级【】 */
  maintainLevel = '';

  /** 养护计划频次字典【】 */
  maintainTimesDic = '';

  /** 养护类型【】 */
  maintainType = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或编码/只用作模糊查询 */
  nameOrCode = '';

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 养护人id【】 */
  operatorId = undefined;

  /** 计划使用时间【】 */
  planUseTime = undefined;

  /** 计划使用时间单位【】 */
  planUseTimeUnit = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始时间【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护计划状态【】 */
  status = '';

  /** 设备类型【】 */
  sysCategoryId = undefined;
}

class SaveTrafficSegmentStructureDto {
  /** 空间Id数组 */
  structureIdList = [];

  /** 路段id */
  trafficSegmentId = undefined;
}

class Serializable {}

class SignInDto {
  /** 验证码 */
  captcha = '';

  /** 密码 */
  password = '';

  /** 用户名 */
  username = '';
}

class SingleChannelDataDto {
  /** 报警标志【报警标志】 */
  alert = false;

  /** 控制通道关联的监测通道ID【控制通道关联的监测通道ID】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 信号量数据对照配置 */
  configList = [];

  /** 监测数据 */
  data = new MonitorDataDto();

  /** 设备ID【设备ID】 */
  deviceId = undefined;

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 上限值【上限值】 */
  maxLimit = undefined;

  /** 最大值【最大值】 */
  maxValue = undefined;

  /** 测点ID【测点ID】 */
  measurePointId = undefined;

  /** 下限值【下限值】 */
  minLimit = undefined;

  /** 最小值【最小值】 */
  minValue = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 周期【周期】 */
  period = '';

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 基准值【基准值】 */
  standard = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 通道类型【通道类型：遥测、遥信、遥控】 */
  type = '';

  /** 单位【单位】 */
  unit = '';

  /** 是否故障报警【】 */
  useFault = false;
}

class SmartAdjustmentDto {
  /** 定时调节时间 */
  adjustTheTime = [];

  /** 生效周期结束时间/yyyy-MM-dd */
  endTime = '';

  /** 生效周期起始时间/yyyy-MM-dd */
  startTime = '';
}

class SourceDto {
  /** 查询时的slave实体查询扩展条件 */
  extParam = undefined;

  /** 关联类型 */
  linkType = '';

  /** 备注 */
  remark = '';

  /** 对象ID */
  sourceId = undefined;

  /** 对象的类型 */
  sourceType = '';
}

class StatEmergencyOrderDto {
  /** 工单地址 */
  address = '';

  /** 工单id */
  id = undefined;

  /** 工单地图经纬度 */
  mapPosition = '';

  /** 工单地图位置详情 */
  mapPositionInfo = '';

  /** 工单名称 */
  name = '';

  /** 作业状态 */
  opEmergencyStatus = '';

  /** 作业状态名称【】 */
  opEmergencyStatusName = '';

  /** 工单类型 */
  orderType = '';

  /** 工单上报时间 */
  reportTime = '';

  /** 工单要求处置时间(故障/病害单无此字段) */
  requireEndTime = '';

  /** 工单来源id */
  sourceId = undefined;

  /** 来源类型名称 */
  sourceName = '';

  /** 工单来源单号 */
  sourceNum = '';

  /** 工单来源类型 */
  sourceType = '';
}

class StatEmergencyOrderVo {
  /** 结束时间 */
  endTime = '';

  /** 工单状态【】 */
  opOrderStatus = [];

  /** 工单类型【】 */
  opOrderType = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 道路类型【】 */
  roadType = '';

  /** 开始时间 */
  startTime = '';
}

class StationListVo {
  /** 基地名称 */
  name = '';

  /** 项目id */
  projectId = undefined;

  /** stationType */
  stationType = '';
}

class StationVo {
  /** 地址说明【】 */
  address = '';

  /** 基地图片【】 */
  docId = undefined;

  /** id */
  id = undefined;

  /** 纬度【】 */
  latitude = '';

  /** 经度【】 */
  longitude = '';

  /** 基地名称【】 */
  name = '';

  /** 组织id */
  orgId = undefined;

  /** 联系人【】 */
  personName = '';

  /** 联系方式【】 */
  personPhone = '';

  /** 业主id */
  projectId = undefined;

  /** 备注说明【】 */
  remark = '';

  /** state */
  state = undefined;

  /** 站点类型【】 */
  typeCode = '';
}

class StatisticsCountDto {
  /** 统计后数量/值 */
  count = undefined;

  /** 查询设备类型ID */
  deviceTypeId = undefined;

  /** 统计后类型 */
  deviceTypeName = '';

  /** 统计后结果占比百分比 */
  percentage = undefined;
}

class StatisticsDeviceFaultDto {
  /** 验收备注【】 */
  acceptDetail = '';

  /** 验收时间【】 */
  acceptTime = '';

  /** 验收人id【】 */
  accepterId = undefined;

  /** 附件 */
  accessoryId = undefined;

  /** 地址 */
  address = '';

  /** 处理后文件 */
  afterDocId = undefined;

  /** 维修后照片【】 */
  afterRepairDocInfoId = undefined;

  /** 所属工区id	【】 */
  areaId = undefined;

  /** 所属工区	【】 */
  areaName = '';

  /** 到场时效	【】 */
  arrivalPrescripte = '';

  /** 处理前文件 */
  beforeDocId = undefined;

  /** 销单备注 */
  cancelRemark = '';

  /** 销单附件id */
  cancelReportId = undefined;

  /** 销单人 */
  cancelUser = '';

  /** 通用字段：编码 */
  code = '';

  /** 缺损范围【】 */
  defectRange = undefined;

  /** 缺损范围计量单位【从字典表获取】 */
  defectRangeUnit = '';

  /** 派单描述【描述】 */
  description = '';

  /** 上报备注【】 */
  detail = '';

  /** 设备类型编码列表 */
  deviceCategoryCodes = [];

  /** 设施编号【】 */
  deviceCode = '';

  /** 设备id【】 */
  deviceId = undefined;

  /** 设施名称【】 */
  deviceName = '';

  /** 终止原因【】 */
  discontinueReason = '';

  /** 病害来源编号 */
  diseaseCode = '';

  /** 故障发现时间【】 */
  diseaseDiscoverDate = '';

  /** 病害照片/视频【】 */
  diseaseDocInfoId = undefined;

  /** 来源病害id【】 */
  diseaseId = undefined;

  /** 紧急程度【】 */
  diseaseLevel = '';

  /** 紧急程度【】 */
  diseaseLevelId = undefined;

  /** 维修结束时间【】 */
  diseaseRepairEndTime = '';

  /** 维修措施【】 */
  diseaseRepairMeasure = '';

  /** 维修单位【】 */
  diseaseRepairOrg = '';

  /** 维修单位id */
  diseaseRepairOrgId = '';

  /** 维修开始时间【】 */
  diseaseRepairStartTime = '';

  /** 维修状态【】 */
  diseaseRepairStatus = '';

  /** 维修方式【】 */
  diseaseRepairWay = '';

  /** 处理方式数组 */
  diseaseRepairWays = [];

  /** 派单人id	【】 */
  dispatchUserId = undefined;

  /** 派单人【】 */
  dispatchUserName = '';

  /** 处置结果 */
  disposeResult = '';

  /** 问题附件 */
  docReportId = undefined;

  /** 结束时间 */
  endTime = '';

  /** 执行人	【】 */
  executor = undefined;

  /** 处理人名称【】 */
  executorName = '';

  /** 完成附件 */
  finishId = undefined;

  /** 完成时间 */
  finishTime = '';

  /** 来源类型 */
  fromType = '';

  /** 处理时效	【】 */
  handlePrescripte = '';

  /** 记录ID */
  id = undefined;

  /** 维修中照片【】 */
  inRepairDocInfoId = undefined;

  /** 是否下井【0否1是】 */
  isDownWell = '';

  /** 关键词 */
  keyword = '';

  /** 紧急程度【】 */
  level = '';

  /** 地图定位(经纬度)【】 */
  mapPosition = '';

  /** 地图定位详情【】 */
  mapPositionInfo = '';

  /** 通用字段：名称 */
  name = '';

  /** 病害类型【】 */
  opDiseaseTypeId = undefined;

  /** 等级评价id【】 */
  opDiseaseTypeLevelId = undefined;

  /** 关联工单【】 */
  opOrderId = undefined;

  /** 处理人【】 */
  operatorId = undefined;

  /** 处理人名称【】 */
  operatorName = '';

  /** 工单地点名称	【】 */
  positionName = '';

  /** 到场时间 */
  presentTime = '';

  /** 到场人员 */
  presentUser = '';

  /** 问题来源【】 */
  problemType = '';

  /** 流程定义id */
  processBodyId = undefined;

  /** 流程id */
  processId = '';

  /** 流程图模板id */
  processTemplateId = undefined;

  /** 项目id */
  projectId = undefined;

  /** 接单时间【】 */
  receiveTime = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 反映内容 */
  reflectingContent = '';

  /** 维修工单编码【】 */
  repairOrderCode = '';

  /** 上报人【】 */
  reportUser = '';

  /** 工单上报人【】 */
  reporterId = undefined;

  /** 道路安全图片【】 */
  roadSafeImage = undefined;

  /** 安全作业监管拍照 */
  safeDocId = undefined;

  /** 事前安全管理附件 */
  safeFileDocId = undefined;

  /** 安全作业等级【】 */
  safeLevel = '';

  /** 事前安全管理照片 */
  safePhotoDocId = undefined;

  /** 来源单号【】 */
  sourceNum = '';

  /** 开始时间 */
  startTime = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 工单状态	【】 */
  status = '';

  /** 道路id */
  streetIds = undefined;

  /** 项目空间分解id【路段名称】 */
  structureId = undefined;

  /** 构件类型id【存构件小类id，构件大类id通过小类查出来】 */
  sysCategoryId = undefined;

  /** 问题来源【】 */
  sysUserId = undefined;

  /** 类型【】 */
  type = '';
}

class StatisticsDiseaseOrderDeviceDto {
  /** 故障数量 */
  fault = undefined;

  /** 正常数量 */
  normal = undefined;
}

class StatisticsOrderStatusDto {
  /** 总数 */
  allCount = undefined;

  /** 已超时数量 */
  delayedCount = undefined;

  /** 已结束数量 */
  finishedCount = undefined;

  /** 执行中数量 */
  processingCount = undefined;

  /** 未开始数量 */
  unprocessedCount = undefined;
}

class StatisticsOrderTimeRateDto {
  /** 日期点 */
  date = '';

  /** 及时率 */
  percent = undefined;
}

class StatisticsOrderTypeDto {
  /** 数量 */
  count = undefined;

  /** 工单类型 */
  orderType = '';

  /** 工单类型名称 */
  orderTypeName = '';
}

class StatisticsPlanStatusDto {
  /** 执行中数量 */
  executeNumber = undefined;

  /** 已结束数量 */
  finishedNumber = undefined;

  /** 未开始数量 */
  notStartedNumber = undefined;

  /** 已暂停数量 */
  pausedNumber = undefined;
}

class StatisticsRepairStatusDto {
  /** 数量 */
  count = undefined;

  /** 维修状态【】 */
  diseaseRepairStatus = '';

  /** 维修状态名称 */
  diseaseRepairStatusName = '';
}

class StatisticsUserOrderCountDto {
  /** 工单数量 */
  count = undefined;

  /** 用户ID */
  userId = undefined;

  /** 用户名称 */
  userName = '';
}

class StatsQueryDto {
  /** 楼栋 */
  building = '';

  /** 统计时间 */
  date = '';

  /** 设备id */
  deviceId = undefined;

  /** 设备类型id */
  deviceParentTypeId = undefined;

  /** 结束时间 */
  endDate = '';

  /** 楼层 */
  floor = undefined;

  /** 测点code */
  measurePointCode = '';

  /** 统计时间周期，配合统计方法【10M、1H等】 */
  period = '';

  /** 起始时间 */
  startDate = '';
}

class StecSecurityApp {
  /** appKey */
  appKey = '';

  /** securityKey */
  securityKey = '';
}

class StrategyUsageCountByTypeResDto {
  /** 项目id */
  projectId = undefined;

  /** 控制来源类型 */
  sourceType = '';
}

class Structure {
  /** 面积【单位：平方米】 */
  area = undefined;

  /** 所属区域【】 */
  areas = '';

  /** 空间属性【针对特定空间类型】 */
  attribute = '';

  /** 建设单位【建设单位】 */
  buildCompany = '';

  /** 城市管理分类【】 */
  cityManageCategory = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 竣工日期【竣工日期】 */
  completeDate = '';

  /** 组件编码【组件编码】 */
  componentCode = '';

  /** 坐标【坐标】 */
  coordinate = '';

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 跨越类型【】 */
  crossType = '';

  /** 方向【方向】 */
  direction = '';

  /** 文档ID【文档ID】 */
  docId = undefined;

  /** 文档IDs【文档IDs】 */
  docIds = '';

  /** 终点【】 */
  endLocation = '';

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 结束里程值【】 */
  endMileageValue = undefined;

  /** 结束【结束】 */
  endPos = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【附加字段,项目自己维护】 */
  ex4 = '';

  /** 附加字段5【附加字段,项目自己维护】 */
  ex5 = '';

  /** 附加字段6【附加字段,项目自己维护】 */
  ex6 = '';

  /** 附加字段7【附加字段,项目自己维护】 */
  ex7 = '';

  /** 附加字段8【附加字段,项目自己维护】 */
  ex8 = '';

  /** 是否设施【是否设施：用于资产管理】 */
  facility = false;

  /** 高度【单位：m】 */
  height = undefined;

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** 长度【单位：m】 */
  length = undefined;

  /** 水平【水平】 */
  level = undefined;

  /** 位置【位置】 */
  location = '';

  /** 经度【经度】 */
  longitude = undefined;

  /** 养护等级分类【】 */
  maintainLevel = '';

  /** 维护单位id【】 */
  maintainOrgId = undefined;

  /** 养护类型【】 */
  maintainType = '';

  /** 管理单位id【】 */
  manageOrgIds = '';

  /** 管辖范围【】 */
  manageRange = '';

  /** 材质【】 */
  material = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型视图脚本【模型视图脚本】 */
  modelViewScript = '';

  /** 通用字段：名称 */
  name = '';

  /** 运营单位【运营单位】 */
  operationCompany = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 方位【方向】 */
  position = '';

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 项目路段ID【项目路段ID】 */
  projectRoadId = undefined;

  /** 项目路段名称【项目路段名称】 */
  projectRoadName = '';

  /** 产权单位id【】 */
  propertyRightUnitId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 监管单位id【】 */
  regulatoryUnitId = undefined;

  /** 备注【】 */
  remark = '';

  /** 租赁状态【】 */
  rentType = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 房型【】 */
  roomType = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 起点【】 */
  startLocation = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 开始里程值【】 */
  startMileageValue = undefined;

  /** 开始【开始】 */
  startPos = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施状态【】 */
  status = '';

  /** 状态【】 */
  structureCondition = '';

  /** 结构类型【结构类型】 */
  structureType = '';

  /** 空间用途【】 */
  structureUsage = '';

  /** 技术规范分类【】 */
  techCategory = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 类型【类型】 */
  type = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 视口【空间结构默认视口】 */
  viewpoint = '';

  /** 宽度【单位：m】 */
  width = undefined;
}

class StructureAlertReqDto {
  /** 项目id【】 */
  projectId = undefined;

  /** 类型id【】 */
  sysCategoryId = undefined;
}

class StructureAlertResDto {
  /** 报警数量 */
  alertCount = undefined;

  /** 事件数量 */
  emergencyCount = undefined;

  /** 空间Id列表 */
  structureIdList = [];

  /** 类型id【】 */
  sysCategoryId = undefined;

  /** 资产分类treeId【】 */
  treeId = '';
}

class StructureDevicesDto {
  /** list */
  list = [];

  /** structure */
  structure = new Structure();
}

class StructureHeatmapResDto {
  /** 面积【单位：平方米】 */
  area = undefined;

  /** 所属区域【】 */
  areas = '';

  /** 空间属性【针对特定空间类型】 */
  attribute = '';

  /** 建设单位【建设单位】 */
  buildCompany = '';

  /** 城市管理分类【】 */
  cityManageCategory = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 竣工日期【竣工日期】 */
  completeDate = '';

  /** 组件编码【组件编码】 */
  componentCode = '';

  /** 坐标【坐标】 */
  coordinate = '';

  /** 统计累计小时 */
  countHour = undefined;

  /** 统计发生数量 */
  countNum = undefined;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 跨越类型【】 */
  crossType = '';

  /** 方向【方向】 */
  direction = '';

  /** 文档ID【文档ID】 */
  docId = undefined;

  /** 文档IDs【文档IDs】 */
  docIds = '';

  /** 终点【】 */
  endLocation = '';

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 结束里程值【】 */
  endMileageValue = undefined;

  /** 结束【结束】 */
  endPos = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【附加字段,项目自己维护】 */
  ex4 = '';

  /** 附加字段5【附加字段,项目自己维护】 */
  ex5 = '';

  /** 附加字段6【附加字段,项目自己维护】 */
  ex6 = '';

  /** 附加字段7【附加字段,项目自己维护】 */
  ex7 = '';

  /** 附加字段8【附加字段,项目自己维护】 */
  ex8 = '';

  /** 是否设施【是否设施：用于资产管理】 */
  facility = false;

  /** 高度【单位：m】 */
  height = undefined;

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** 长度【单位：m】 */
  length = undefined;

  /** 水平【水平】 */
  level = undefined;

  /** 位置【位置】 */
  location = '';

  /** 经度【经度】 */
  longitude = undefined;

  /** 养护等级分类【】 */
  maintainLevel = '';

  /** 维护单位id【】 */
  maintainOrgId = undefined;

  /** 养护类型【】 */
  maintainType = '';

  /** 管理单位id【】 */
  manageOrgIds = '';

  /** 管辖范围【】 */
  manageRange = '';

  /** 材质【】 */
  material = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型视图脚本【模型视图脚本】 */
  modelViewScript = '';

  /** 通用字段：名称 */
  name = '';

  /** 运营单位【运营单位】 */
  operationCompany = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 方位【方向】 */
  position = '';

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 项目路段ID【项目路段ID】 */
  projectRoadId = undefined;

  /** 项目路段名称【项目路段名称】 */
  projectRoadName = '';

  /** 产权单位id【】 */
  propertyRightUnitId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 监管单位id【】 */
  regulatoryUnitId = undefined;

  /** 备注【】 */
  remark = '';

  /** 租赁状态【】 */
  rentType = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 房型【】 */
  roomType = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 空间单元统计数据 */
  spatialUnitHeatmap = [];

  /** 起点【】 */
  startLocation = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 开始里程值【】 */
  startMileageValue = undefined;

  /** 开始【开始】 */
  startPos = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施状态【】 */
  status = '';

  /** 状态【】 */
  structureCondition = '';

  /** 结构类型【结构类型】 */
  structureType = '';

  /** 空间用途【】 */
  structureUsage = '';

  /** 技术规范分类【】 */
  techCategory = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 类型【类型】 */
  type = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 视口【空间结构默认视口】 */
  viewpoint = '';

  /** 宽度【单位：m】 */
  width = undefined;
}

class StructureIdAndCodeDto {
  /** 结构编码 */
  code = '';

  /** 结构ID */
  structureId = undefined;
}

class StructureIdDto {
  /** structureId */
  structureId = undefined;
}

class StructureNameCount {
  /** 结构数量 */
  count = undefined;

  /** 结构名称 */
  name = '';

  /** 空间用途 */
  structureUsage = '';
}

class StructureReqDto {
  /** 项目ID */
  projectId = undefined;

  /** 空间ids */
  structureIds = [];

  /** 空间类型 */
  structureType = '';

  /** 空间类型List */
  structureTypeList = [];
}

class SubsetsBasedOnCodeVo {
  /** 子编码 */
  code = '';

  /** 父编码 */
  parentCode = '';
}

class SuitLicenseDto {
  /** 主板序列号 */
  baseboardSn = '';

  /** cpu序列号 */
  cpuSn = '';

  /** 存储硬盘序列号 */
  hardDiskSn = '';

  /** 授权有效期 */
  limitDate = '';

  /** 项目数限制 */
  limitProject = undefined;

  /** 用户数限制 */
  limitUser = undefined;

  /** mac地址 */
  mac = '';

  /** 产品编码,from:V2 */
  product = '';

  /** 版本 */
  version = '';
}

class SyncProjectUserDataDto {
  /** 项目组织列表，注意挂接在项目树节点下 */
  projectOrgs = [];

  /** 项目参与人员，挂在项目组织下 */
  projectUsers = [];

  /** 项目列表，注意是树结构 */
  projects = [];
}

class SysApp {
  /** 生效日期【生效日期】 */
  activeDate = '';

  /** 应用服务IP【应用服务IP，用于限定应用来源IP】 */
  appIp = '';

  /** 应用码【唯一标识应用的标识码】 */
  appKey = '';

  /** 应用URL【为后续应用的校验做准备】 */
  appUrl = '';

  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 安全码【与appKey配对使用，解决应用身份识别及验证目的】 */
  securityKey = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 激活状态【】 */
  status = false;
}

class SysArea {
  /** 通用字段：编码 */
  code = '';

  /** 纬度 */
  latitude = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** 级别 */
  level = undefined;

  /** 经度 */
  longitude = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 类型 */
  type = '';

  /** 邮政编码 */
  zipCode = '';

  /** 缩放级别 */
  zoomLevel = undefined;
}

class SysCategory {
  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  description = '';

  /** 记录ID */
  id = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** 通用字段：名称 */
  name = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 类型【】 */
  type = '';
}

class SysCategoryReqDto {
  /** 是否返回预设结构图配置JSON:true 返回,false 不返回 */
  hasReturnConfigScript = false;

  /** 主键ID */
  id = undefined;

  /** 父级ID */
  parentId = undefined;
}

class SysCategoryResDto {
  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  description = '';

  /** 是否叶子节点 */
  leaf = false;

  /** 通用字段：名称 */
  name = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 预设结构图List */
  presetStructureList = [];

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 类型【】 */
  type = '';
}

class SysDic {
  /** 所属标准【】 */
  belongStandard = '';

  /** 通用字段：编码 */
  code = '';

  /** 描述【】 */
  description = '';

  /** 分组编码【】 */
  groupCode = '';

  /** 是否叶子节点 */
  leaf = false;

  /** 通用字段：名称 */
  name = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 来源【】 */
  source = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属分类id【】 */
  sysCategoryId = undefined;

  /** 所属分类名称【】 */
  sysCategoryName = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;
}

class SysDynamicAuth {
  /** 通用字段：编码 */
  code = '';

  /** 所属controller */
  controller = '';

  /** 所属controller名称描述 */
  controllerName = '';

  /** 是否登录就可以访问 */
  loginAuth = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 路径 */
  path = '';

  /** privileges */
  privileges = [];

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class SysEnvDto {
  /** baseboardSn */
  baseboardSn = '';

  /** cpuId */
  cpuId = '';

  /** hardDiskSnList */
  hardDiskSnList = [];

  /** macList */
  macList = [];
}

class SysIcon {
  /** 通用字段：编码 */
  code = '';

  /** 图标编码【】 */
  iconfontCode = '';

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 上传编码【】 */
  uploadedCode = '';
}

class SysMessageSendDto {
  /** 通用字段：编码 */
  code = '';

  /** 附件 */
  docId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 公告 */
  notice = false;

  /** 消息参数 */
  param = '';

  /** 项目ID */
  projectId = undefined;

  /** receiveUserIds */
  receiveUserIds = [];

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 发送用户ID */
  sendUserId = undefined;

  /** 发送用户 */
  sendUserName = '';

  /** 是否已阅 */
  sight = false;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** system */
  system = false;

  /** 标签 */
  tag = '';

  /** 消息体 */
  text = '';

  /** 消息时间 */
  time = '';

  /** 标题 */
  title = '';
}

class SysMessageText {
  /** 通用字段：编码 */
  code = '';

  /** 附件 */
  docId = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 公告 */
  notice = false;

  /** 消息参数 */
  param = '';

  /** 项目ID */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 发送用户ID */
  sendUserId = undefined;

  /** 发送用户 */
  sendUserName = '';

  /** 是否已阅 */
  sight = false;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 标签 */
  tag = '';

  /** 消息体 */
  text = '';

  /** 消息时间 */
  time = '';

  /** 标题 */
  title = '';
}

class SysNotice {
  /** 通用字段：编码 */
  code = '';

  /** 内容 */
  content = '';

  /** 创建用户 */
  createUser = '';

  /** 创建用户ID */
  createUserId = undefined;

  /** 发布日期 */
  deployDate = '';

  /** 停留时长 */
  duration = undefined;

  /** 结束时间 */
  endDate = '';

  /** 记录ID */
  id = undefined;

  /** 失效状态 */
  invalid = false;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始时间 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型 */
  type = '';
}

class SysOrg {
  /** 全地址 */
  address = '';

  /** 城市ID */
  cityId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 法人 */
  corporation = '';

  /** 区县ID */
  countyId = undefined;

  /** 详细地址 */
  detailAddress = '';

  /** 组ID */
  groupId = '';

  /** 是否为菜单 */
  isMenu = '';

  /** 纬度 */
  latitude = undefined;

  /** 分管领导 */
  leaderId = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** location */
  location = new Location();

  /** 经度 */
  longitude = undefined;

  /** 部门主管 */
  managerId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 单位代码 */
  orgCode = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 省份ID */
  provinceId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 签章 */
  signature = '';

  /** 源ID */
  sourceId = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 街道乡镇ID */
  streetId = undefined;

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 组织类别 */
  type = '';

  /** 修改时间 */
  updateDate = '';
}

class SysOrgDuty {
  /** 通用字段：编码 */
  code = '';

  /** 职务 */
  duty = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 组织ID */
  sysOrgId = undefined;

  /** 组织名称 */
  sysOrgName = '';

  /** 用户ID */
  sysUserId = undefined;

  /** 用户名称 */
  sysUserName = '';
}

class SysPrivilege {
  /** 通用字段：编码 */
  code = '';

  /** 权限定义 */
  definition = '';

  /** 描述 */
  description = '';

  /** 是否显示 */
  display = false;

  /** 菜单图标 */
  icon = '';

  /** 是否叶子节点 */
  leaf = false;

  /** 通用字段：名称 */
  name = '';

  /** 页面缓存 */
  pageCache = false;

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 路由 */
  route = '';

  /** 路由参数 */
  routeParam = '';

  /** 权限范围 */
  scope = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 是否生效 */
  status = false;

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 类型 */
  type = '';

  /** 资源地址 */
  url = '';
}

class SysProperty {
  /** 通用字段：编码 */
  code = '';

  /** 描述 */
  description = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 参数值 */
  value = '';
}

class SysRole {
  /** 通用字段：编码 */
  code = '';

  /** 描述 */
  description = '';

  /** 通用字段：名称 */
  name = '';

  /** 组织ID */
  orgId = undefined;

  /** 组织名称 */
  orgName = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 角色类型 */
  roleType = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 类型 */
  type = undefined;
}

class SysRolePrivilegeDto {
  /** 权限id数组 */
  privilegeIds = [];

  /** 系统角色id */
  roleId = undefined;
}

class SysTask {
  /** 任务状态 */
  active = false;

  /** 任务实例 */
  bean = '';

  /** 通用字段：编码 */
  code = '';

  /** 调度策略 */
  cron = '';

  /** 记录ID */
  id = undefined;

  /** 实例方法 */
  method = '';

  /** 通用字段：名称 */
  name = '';

  /** 任务参数 */
  params = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class SysUser {
  /** 工区id【】 */
  areaId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 创建时间【创建时间】 */
  createDate = '';

  /** 岗位【岗位】 */
  duty = '';

  /** 邮箱【邮箱】 */
  email = '';

  /** 启用状态【启用状态】 */
  enabled = false;

  /** 常用设备编号【用户常用登录设备唯一编号，用于消息推送】 */
  equipmentCode = '';

  /** 身份证【身份证】 */
  idCard = '';

  /** 最近登录时间【】 */
  lastLoginDate = '';

  /** 手机号【手机号】 */
  mobile = '';

  /** 通用字段：名称 */
  name = '';

  /** 昵称【昵称】 */
  nickname = '';

  /** 组织ID【组织ID】 */
  orgId = undefined;

  /** 组织名称【组织名称，冗余显示】 */
  orgName = '';

  /** 密码【密码】 */
  password = '';

  /** 密码更新时间【用于记录密码修改时间，作密码更新提醒通知用】 */
  passwordUpdateDate = '';

  /** 头像【头像存储名】 */
  photo = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 性别【性别：字典表sex】 */
  sex = '';

  /** 签名【签名,存储每个用户的签名】 */
  signature = '';

  /** 排序号【排序号】 */
  sortNo = undefined;

  /** 源ID【同步使用，深圳项目使用】 */
  sourceId = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 职称【职称】 */
  title = '';

  /** 职称级别【职称级别】 */
  titleLevel = '';

  /** 类型【类型】 */
  type = '';

  /** 修改时间【修改时间】 */
  updateDate = '';

  /** 用户名【用户名】 */
  username = '';

  /** 实名认证时间【实名认证时间】 */
  validDate = '';
}

class SysUserDto {
  /** 工区id【】 */
  areaId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 创建时间【创建时间】 */
  createDate = '';

  /** 岗位【岗位】 */
  duty = '';

  /** 邮箱【邮箱】 */
  email = '';

  /** 启用状态【启用状态】 */
  enabled = false;

  /** 常用设备编号【用户常用登录设备唯一编号，用于消息推送】 */
  equipmentCode = '';

  /** 身份证【身份证】 */
  idCard = '';

  /** 最近登录时间【】 */
  lastLoginDate = '';

  /** 手机号【手机号】 */
  mobile = '';

  /** 通用字段：名称 */
  name = '';

  /** 昵称【昵称】 */
  nickname = '';

  /** 组织ID【组织ID】 */
  orgId = undefined;

  /** 组织名称【组织名称，冗余显示】 */
  orgName = '';

  /** 密码【密码】 */
  password = '';

  /** 密码更新时间【用于记录密码修改时间，作密码更新提醒通知用】 */
  passwordUpdateDate = '';

  /** 头像【头像存储名】 */
  photo = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 性别【性别：字典表sex】 */
  sex = '';

  /** 签名【签名,存储每个用户的签名】 */
  signature = '';

  /** 排序号【排序号】 */
  sortNo = undefined;

  /** 源ID【同步使用，深圳项目使用】 */
  sourceId = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 组织信息 */
  sysOrg = new SysOrg();

  /** 职称【职称】 */
  title = '';

  /** 职称级别【职称级别】 */
  titleLevel = '';

  /** 类型【类型】 */
  type = '';

  /** 修改时间【修改时间】 */
  updateDate = '';

  /** 用户组信息 */
  userGroup = new SysUserGroup();

  /** 用户名【用户名】 */
  username = '';

  /** 实名认证时间【实名认证时间】 */
  validDate = '';
}

class SysUserGroup {
  /** 通用字段：编码 */
  code = '';

  /** 创建用户ID */
  createUserId = undefined;

  /** 描述 */
  description = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目id */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 更新用户ID */
  updateUserId = undefined;
}

class SysUserGroupDto {
  /** 通用字段：编码 */
  code = '';

  /** 创建用户ID */
  createUserId = undefined;

  /** 创建人 */
  createUserName = '';

  /** 描述 */
  description = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目id */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 更新用户ID */
  updateUserId = undefined;

  /** 更新人 */
  updateUserName = '';

  /** 用户列表 */
  userList = [];
}

class SysUserGroupReqDto {
  /** 通用字段：编码 */
  code = '';

  /** 创建用户ID */
  createUserId = undefined;

  /** 描述 */
  description = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目id */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 更新用户ID */
  updateUserId = undefined;

  /** 用户列表ID */
  userIds = [];
}

class SysUserRelation {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 源用户id */
  sourceUserId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 目标用户id */
  targetUserId = undefined;

  /** 验证hash */
  validateCode = '';
}

class SysUserRelationDto {
  /** 通用字段：编码 */
  code = '';

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** sourceUser */
  sourceUser = new SysUser();

  /** 源用户id */
  sourceUserId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** targetUser */
  targetUser = new SysUser();

  /** 目标用户id */
  targetUserId = undefined;

  /** 验证hash */
  validateCode = '';
}

class TJJJSJ {
  /** 项目id */
  projectId = undefined;

  /** 设备所属空间编码 */
  structureCode = '';

  /** today */
  timeType = '';
}

class TJPFGJSB {
  /** 报警类型数量 */
  count = undefined;

  /** 设备类型名称 */
  deviceTypeName = '';
}

class TableExt {
  /** 关联实体编码【字段类型为实体关联[String:Asset]时的实体定义编码】 */
  assetCode = '';

  /** 通用字段：编码 */
  code = '';

  /** 数据类型【数据类型】 */
  dataType = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目ID【扩展字段作用的项目范围】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 实体表【系统中的现有表名，数据库中的表名】 */
  tableName = '';
}

class TableExtRemoveDto {
  /** 主键ID */
  id = undefined;

  /** projectId */
  projectId = undefined;

  /** 是否级联删除记录扩展数据，否则降级为实例级属性扩展 */
  removeRecord = false;
}

class TableRecordExt {
  /** 通用字段：编码 */
  code = '';

  /** 数据类型【数据类型】 */
  dataType = '';

  /** 数据值【数据值】 */
  dataValue = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 记录ID【记录ID】 */
  recordId = undefined;

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 关联表【关联表】 */
  tableName = '';
}

class TableRecordExtRemoveDto {
  /** 编码 */
  code = '';

  /** 记录ID */
  id = undefined;
}

class TeamManagementListVo {
  /** 所属单位 */
  affiliatedUnit = '';

  /** 应急队伍配置id */
  emergencyTeamAllocationId = undefined;

  /** 员工类别 */
  employeeType = '';

  /** 员工类别 */
  employeeTypeCode = '';

  /** 姓名 */
  name = '';

  /** 人员类型 */
  personType = '';

  /** 抢险角色 */
  rescueRole = '';

  /** 特殊工种code */
  specialTypeOfWorkCdoe = '';
}

class TimeDataMultiQueryDto {
  /** 通道ID列表 */
  ids = [];

  /** 时间点，为空时一般为最新【最新值】或最早【第一条值】 */
  time = '';
}

class TimeDataQueryDto {
  /** 主键ID */
  id = undefined;

  /** 时间点，为空时一般为最新【最新值】或最早【第一条值】 */
  time = '';

  /** 通道类型：status */
  type = '';
}

class TrafficAlignment {
  /** 平曲线半径【平曲线半径】 */
  alignmentRadius = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 圆曲线结束里程【圆曲线结束里程】 */
  curveEndMileageId = undefined;

  /** 圆曲线起始里程【圆曲线起始里程】 */
  curveStartMileageId = undefined;

  /** 转角【转角】 */
  deflectionAngle = undefined;

  /** 方向【方向】 */
  direction = undefined;

  /** 终止里程ID【终止里程ID】 */
  endMileageId = undefined;

  /** 直曲类型【直曲类型：curve、straight】 */
  fvhType = '';

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 缓和曲线长度【缓和曲线长度】 */
  spiralLength = undefined;

  /** 起始里程ID【起始里程ID】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 线路ID【线路ID】 */
  structureId = undefined;

  /** 超高值【超高值】 */
  superElevation = undefined;
}

class TrafficAwsDeviceResDto {
  /** 设备下channel的code */
  codeList = [];

  /** 设备Id */
  deviceId = undefined;

  /** 设备名 */
  deviceName = '';

  /** psn */
  psn = undefined;

  /** strPsn */
  strPsn = '';
}

class TrafficConditionReqDto {
  /** 交通态势路况具体指标类型类型 */
  indexType = '';

  /** 获取时间点前最新交通态势指标,如果不传默认最新交通态势指标 */
  lastDate = '';

  /** 项目id */
  projectId = undefined;

  /** 空间分解id */
  structureId = undefined;

  /** 空间ID */
  structureIds = [];

  /** 交通态势路况宽泛指标类型 riskPredict:风险预测 risk:风险 congestionPredict:拥堵预测 congestion:拥堵 */
  trafficIndexType = '';
}

class TrafficCountWeatherReqDto {
  /** 查询开始时间，必填项 */
  beginTime = '';

  /** 测点列表 */
  codeList = [];

  /** 查询结束时间，必填项 */
  endTime = '';

  /** 统计周期, 1H: 1小时，2H: 2小时，3H: 3小时，4H: 4小时，1D: 1天，2D: 2天，3D: 3天，4D: 4天，1W: 1周，2W: 2周，3W: 3周，4W: 4周 */
  period = '';

  /** 项目ID */
  projectId = undefined;

  /** psn列表 */
  psnList = [];

  /** 统计方法, MEAN: 平均，MAX: 最大值，MIN: 最小值，LAST: 最后值，FIRST: 第一个值 */
  statisticMethod = '';
}

class TrafficCrossSection {
  /** 通用字段：编码 */
  code = '';

  /** 横断面形式【横断面形式】 */
  crossSectionType = '';

  /** 横坡【横向坡度】 */
  crossSlope = undefined;

  /** 结束里程ID【结束里程ID】 */
  endMileageId = undefined;

  /** 记录ID */
  id = undefined;

  /** 左侧隔离方式【左侧隔离方式】 */
  leftDivideType = '';

  /** 左侧隔离宽度【左侧隔离宽度】 */
  leftDivideWidth = undefined;

  /** 左侧路缘宽度【左侧路缘宽度】 */
  leftKerbWidth = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 右侧隔离方式【右侧隔离方式】 */
  rightDivideType = '';

  /** 右侧隔离宽度【右侧隔离宽度】 */
  rightDivideWidth = '';

  /** 右侧路缘宽度【右侧路缘宽度】 */
  rightKerbWidth = undefined;

  /** 路幅形式【路幅形式】 */
  roadwayType = '';

  /** 起始里程ID【起始里程ID】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 路线ID【路线ID】 */
  structureId = undefined;
}

class TrafficDeviceResDto {
  /** 事故距离 */
  accidentDistance = undefined;

  /** 基地ID【基地ID】 */
  baseId = undefined;

  /** 基地名称【基地名称】 */
  baseName = '';

  /** 品牌【】 */
  brand = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 完成日期【】 */
  completeDate = '';

  /** 组成编码【组成编码】 */
  componentCode = '';

  /** 是否是施工期数据【是否是施工期数据】 */
  construction = false;

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 设备分类id【关联sys_category根节点code:device_category】 */
  deviceCategoryId = undefined;

  /** 设备分类名称【】 */
  deviceCategoryName = '';

  /** 设备分类类型【设备、设施】 */
  deviceCategoryType = '';

  /** 设备类型父节点名称【设备类型父节点名称】 */
  deviceParentType = '';

  /** 设备类型父节点编码【设备类型父节点编码】 */
  deviceParentTypeCode = '';

  /** 设备类型父节点ID【设备类型父节点ID】 */
  deviceParentTypeId = undefined;

  /** 设备状态【设备状态】 */
  deviceState = '';

  /** 机电系统id【】 */
  deviceSystemId = undefined;

  /** 设备类型名称【设备类型名称】 */
  deviceType = '';

  /** 设备类型code【设备类型code】 */
  deviceTypeCode = '';

  /** 设备类型ID【设备类型ID】 */
  deviceTypeId = undefined;

  /** 设备类型名称【】 */
  deviceTypeName = '';

  /** 方位（仅指南线或北线）【】 */
  direction = '';

  /** 文件ID【文件ID】 */
  docId = undefined;

  /** 终点纬度【纬度】 */
  endLatitude = undefined;

  /** 终点经度【经度】 */
  endLongitude = undefined;

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【】 */
  ex4 = '';

  /** 附加字段5【】 */
  ex5 = '';

  /** 附加字段6【】 */
  ex6 = '';

  /** 附加字段7【】 */
  ex7 = '';

  /** 附加字段8【】 */
  ex8 = '';

  /** 质保期【】 */
  expirationDate = '';

  /** 在保状态【】 */
  expirationStatus = '';

  /** 网关编码【网关编码】 */
  gatewayCode = '';

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 安装公司【安装公司】 */
  installCompany = '';

  /** 安装日期【安装日期】 */
  installDate = '';

  /** 安装位置【安装位置】 */
  installPosition = '';

  /** 默认指标展示（关键指标）【】 */
  keyIndex = false;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 设备使用寿命（小时）【设备使用寿命（小时）】 */
  lifeHours = undefined;

  /** 使用年限【】 */
  lifespan = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 运维商名称【运维商名称】 */
  maintenance = '';

  /** 运维商ID【运维商ID】 */
  maintenanceId = undefined;

  /** 厂商名称【厂商名称】 */
  manufacturer = '';

  /** 厂商ID【厂商ID】 */
  manufacturerId = undefined;

  /** 里程【里程】 */
  mileage = '';

  /** 里程值（纯数字）【】 */
  mileageValue = undefined;

  /** 模型文件编码【模型文件编码】 */
  modelFileCode = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型尺寸【模型尺寸】 */
  modelSize = '';

  /** 监控【监控】 */
  monitor = false;

  /** 通用字段：名称 */
  name = '';

  /** 号码【号码】 */
  num = undefined;

  /** 所属单位id【】 */
  orgIds = '';

  /** 产品型号名称【产品型号名称】 */
  product = '';

  /** 产品型号ID【产品型号ID】 */
  productId = undefined;

  /** 项目名称【项目名称】 */
  project = '';

  /** 相关项目ID【相关项目ID】 */
  projectId = undefined;

  /** 协议编码【协议编码】 */
  protocolCode = '';

  /** 协议序列号【协议序列号】 */
  psn = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注【备注】 */
  remark = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 运行状态【】 */
  runningStatus = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 排序字段【】 */
  sortNumber = undefined;

  /** 设备来源【】 */
  source = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 项目结构ID【项目结构ID】 */
  structureId = undefined;

  /** 路段空间名称 */
  structureName = '';

  /** 单位【单位】 */
  unit = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 使用日期【使用日期】 */
  useDate = '';

  /** 设备使用率【设备使用率（0~1）】 */
  useRate = undefined;

  /** 使用状态【使用状态】 */
  useState = '';

  /** 使用类型【使用类型】 */
  useType = '';

  /** 视口【设备默认视口配置】 */
  viewpoint = '';

  /** 工点ID【工点ID】 */
  workPointId = undefined;
}

class TrafficFindMileageReqDto {
  /** 里称号【】 */
  mileage = '';

  /** 项目ID */
  projectId = undefined;

  /** 空间id */
  structureId = undefined;
}

class TrafficIndex {
  /** 指标级别名称【】 */
  level = '';

  /** 指标级别（数字）【】 */
  levelNo = undefined;
}

class TrafficIndexPath {
  /** path */
  path = [];

  /** trafficIndex */
  trafficIndex = new TrafficIndex();
}

class TrafficLink {
  /** 通用字段：编码 */
  code = '';

  /** 从车道ID【从车道ID】 */
  fromId = undefined;

  /** 通行类型【车道通行类型】 */
  linkType = '';

  /** 通用字段：名称 */
  name = '';

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 到车道ID【到车道ID】 */
  toId = undefined;
}

class TrafficLocate {
  /** 通用字段：编码 */
  code = '';

  /** 设施设备ID【设施设备ID】 */
  deviceId = undefined;

  /** 定位类型【定位类型】 */
  locateType = '';

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施空间ID【设施空间ID】 */
  structureId = undefined;

  /** 里程ID【里程ID】 */
  trafficMileageId = undefined;
}

class TrafficMileage {
  /** 通用字段：编码 */
  code = '';

  /** 高程【高程】 */
  height = undefined;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 经度【经度】 */
  longitude = undefined;

  /** 里程号【里程号】 */
  mileage = '';

  /** 里程节点类型【里程节点类型】 */
  mileageType = '';

  /** 里程值【里程值】 */
  mileageValue = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 项目ID【项目ID】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 交通空间ID【路段、行车方向、车道ID】 */
  structureId = undefined;

  /** 路段里程号ID【路段里程号ID】 */
  trafficMileageId = undefined;
}

class TrafficMileagePath {
  /** path */
  path = [];
}

class TrafficNearDeviceReqDto {
  /** 空间属性 */
  attribute = '';

  /** 是否检查设备状态:true:是,false:否 */
  chkDevStatus = false;

  /** 查询范围距离【单位米】  */
  coverageDistance = undefined;

  /** 设备名称 */
  deviceName = '';

  /** 设备状态【】 */
  deviceStates = [];

  /** 设备分类Codes【】 */
  deviceTypeCodes = [];

  /** 方向 */
  direction = '';

  /** 结束里称号id【】 */
  endMileageId = undefined;

  /** 结束方向路段id【】 */
  endStructureId = undefined;

  /** 项目ID */
  projectId = undefined;

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 开始方向路段id【】 */
  startStructureId = undefined;

  /** 空间ids */
  structureIds = [];

  /** 空间类型 */
  structureType = '';
}

class TrafficProfile {
  /** 通用字段：编码 */
  code = '';

  /** 终点高程【】 */
  endElevation = undefined;

  /** 结束流程ID【结束流程ID】 */
  endMileageId = undefined;

  /** 直曲类型【直曲类型：curve、straight】 */
  fvhType = '';

  /** 纵坡【】 */
  grade = undefined;

  /** 坡度差【】 */
  gradeDifference = undefined;

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 纵曲线半径【纵曲线半径】 */
  profileRadius = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 起点高程【起点高程】 */
  startElevation = undefined;

  /** 起始里程ID【起始里程ID】 */
  startMileageId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 线路ID【线路ID】 */
  structureId = undefined;

  /** 竖曲线顶点高程【竖曲线顶点高程】 */
  summitElevation = undefined;

  /** 竖曲线顶点里程ID【竖曲线顶点里程ID】 */
  summitMileageId = undefined;
}

class TrafficPsnListReqDto {
  /** 项目ID */
  projectId = undefined;

  /** 空间类型 */
  queryStructureType = '';

  /** 空间ids */
  structureIds = [];
}

class TrafficPsnListResDto {
  /** 设备名词 */
  name = '';

  /** psn */
  psn = undefined;

  /** strPsn */
  strPsn = '';
}

class TrafficRiskyCongestedResDto {
  /** 报警状态【】 */
  alert = false;

  /** 报警分类【】 */
  alertCategory = '';

  /** 报警颜色【】 */
  alertColor = '';

  /** 报警级别名称【】 */
  alertLevel = '';

  /** 报警级别（数字）【】 */
  alertLevelNo = undefined;

  /** 是否属实【】 */
  alertStatus = false;

  /** 报警类型【不同报警来源下的报警类型】 */
  alertType = '';

  /** 报警指数【】 */
  alertValue = undefined;

  /** 设备通道ID【】 */
  channelId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 拥堵距离 */
  congestLength = undefined;

  /** 处置时间【】 */
  dealDate = '';

  /** 处置状态【】 */
  dealStatus = '';

  /** 处置方式【】 */
  dealType = '';

  /** 设备ID【】 */
  deviceId = undefined;

  /** 文档id【图片/视频】 */
  docId = undefined;

  /** 结束时间【】 */
  endDate = '';

  /** 结束纬度【】 */
  endLatitude = undefined;

  /** 结束经度【】 */
  endLongitude = undefined;

  /** 结束里称号【】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 拥堵处统计 */
  locationCount = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 事件id【】 */
  opEmergencyId = undefined;

  /** 项目ID【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 来源id【】 */
  sourceId = '';

  /** 报警来源类型【】 */
  sourceType = '';

  /** 开始时间【】 */
  startDate = '';

  /** 开始纬度【】 */
  startLatitude = undefined;

  /** 开始经度【】 */
  startLongitude = undefined;

  /** 开始里称号【】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 开始方向路段Id【】 */
  startStructureId = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 遥信报警释义【】 */
  strAlertValue = '';

  /** 空间ID【】 */
  structureId = undefined;

  /** 多空间Id【所占车道】 */
  structureIds = '';

  /** 空间名称【】 */
  structureName = '';

  /** 车辆id【】 */
  trafficVehicleId = undefined;
}

class TrafficSegment {
  /** 通用字段：编码 */
  code = '';

  /** 路段特征【】 */
  features = '';

  /** 记录ID */
  id = undefined;

  /** 纬度【】 */
  latitude = undefined;

  /** 经度【】 */
  longitude = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;
}

class TrafficSegmentDto {
  /** 通用字段：编码 */
  code = '';

  /** 路段特征【】 */
  features = '';

  /** 纬度【】 */
  latitude = undefined;

  /** 经度【】 */
  longitude = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 特殊路段结束里程 */
  segmentEndMileage = '';

  /** 特殊路段长度 */
  segmentLength = undefined;

  /** 纬度 */
  segmentStartLatitude = undefined;

  /** 经度 */
  segmentStartLongitude = undefined;

  /** 特殊路段开始里程 */
  segmentStartMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 特殊路段空间列表 */
  trafficSegmentStructureList = [];
}

class TrafficSegmentStructureDto {
  /** 组件编码【组件编码】 */
  componentCode = '';

  /** 方向 */
  direction = '';

  /** 结束里程 */
  endMileage = '';

  /** 结束里程值 */
  endMileageValue = undefined;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 长度 */
  length = undefined;

  /** 位置【位置】 */
  location = '';

  /** 经度【经度】 */
  longitude = undefined;

  /** 方位【方向】 */
  position = '';

  /** 开始里程 */
  startMileage = '';

  /** 开始里程值 */
  startMileageValue = undefined;

  /** 空间code */
  structureCode = '';

  /** 空间Id */
  structureId = undefined;

  /** 空间名称 */
  structureName = '';

  /** 子路段Id */
  trafficSegmentStructureId = undefined;
}

class TrafficSituationReqDto {
  /** 位置方向：true:行车方向、false:上游方向 */
  direction = false;

  /** 位置范围(米) */
  distance = undefined;

  /** 结束时间 */
  endDate = '';

  /** 开始时间 */
  startDate = '';

  /** 开始里程id */
  startMileageId = undefined;

  /** 空间Ids */
  structureIds = [];

  /** 交通态势路况宽泛指标类型 congestionPredict:拥堵预测 congestion:拥堵 */
  trafficIndexType = '';
}

class TrafficSituationResDto {
  /** 拥堵度 (1-4) */
  congestionLevel = undefined;

  /** 日期 */
  date = '';

  /** 方向路段id */
  directionSectionId = undefined;

  /** 小时 (0-23) */
  hour = undefined;

  /** 分钟 (0-59) */
  minute = undefined;

  /** 开始里程号 */
  startMileage = '';
}

class TrafficStructByMileageReq {
  /** 结束里程号Id */
  endMileageId = undefined;

  /** 项目id */
  projectId = undefined;

  /** 开始里程号Id【开始里程】 */
  startMileageId = undefined;

  /** 空间ids */
  structureIds = [];
}

class TrafficStructureReqDto {
  /** 面积【单位：平方米】 */
  area = undefined;

  /** 所属区域【】 */
  areas = '';

  /** 空间属性 */
  attribute = '';

  /** 建设单位【建设单位】 */
  buildCompany = '';

  /** 城市管理分类【】 */
  cityManageCategory = '';

  /** 时钟方向【】 */
  clockDirection = '';

  /** 通用字段：编码 */
  code = '';

  /** 竣工日期【竣工日期】 */
  completeDate = '';

  /** 组件编码【组件编码】 */
  componentCode = '';

  /** 坐标【坐标】 */
  coordinate = '';

  /** 创建时间【创建时间】 */
  createTime = '';

  /** 创建人【创建人】 */
  createUser = undefined;

  /** 跨越类型【】 */
  crossType = '';

  /** 方向【方向】 */
  direction = '';

  /** 文档ID【文档ID】 */
  docId = undefined;

  /** 文档IDs【文档IDs】 */
  docIds = '';

  /** 终点【】 */
  endLocation = '';

  /** 结束里程【结束里程】 */
  endMileage = '';

  /** 结束里程id【】 */
  endMileageId = undefined;

  /** 结束里程值【】 */
  endMileageValue = undefined;

  /** 结束【结束】 */
  endPos = undefined;

  /** 附加字段1【附加字段,项目自己维护】 */
  ex1 = '';

  /** 附加字段2【附加字段,项目自己维护】 */
  ex2 = '';

  /** 附加字段3【附加字段,项目自己维护】 */
  ex3 = '';

  /** 附加字段4【附加字段,项目自己维护】 */
  ex4 = '';

  /** 附加字段5【附加字段,项目自己维护】 */
  ex5 = '';

  /** 附加字段6【附加字段,项目自己维护】 */
  ex6 = '';

  /** 附加字段7【附加字段,项目自己维护】 */
  ex7 = '';

  /** 附加字段8【附加字段,项目自己维护】 */
  ex8 = '';

  /** 是否设施【是否设施：用于资产管理】 */
  facility = false;

  /** 是否缺陷 true:有缺陷 false:无缺陷 */
  hasDisease = false;

  /** 高度【单位：m】 */
  height = undefined;

  /** 记录ID */
  id = undefined;

  /** 图片文件ID【图片文件ID】 */
  imageDocId = undefined;

  /** 纬度【纬度】 */
  latitude = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** 长度【单位：m】 */
  length = undefined;

  /** 水平【水平】 */
  level = undefined;

  /** 位置【位置】 */
  location = '';

  /** 经度【经度】 */
  longitude = undefined;

  /** 养护等级分类【】 */
  maintainLevel = '';

  /** 维护单位id【】 */
  maintainOrgId = undefined;

  /** 养护类型【】 */
  maintainType = '';

  /** 管理单位id【】 */
  manageOrgIds = '';

  /** 管辖范围【】 */
  manageRange = '';

  /** 材质【】 */
  material = '';

  /** 模型ID【模型ID】 */
  modelId = '';

  /** 模型视图脚本【模型视图脚本】 */
  modelViewScript = '';

  /** 空间名称 */
  name = '';

  /** 运营单位【运营单位】 */
  operationCompany = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 方位【方向】 */
  position = '';

  /** 项目ID */
  projectId = undefined;

  /** 项目路段ID【项目路段ID】 */
  projectRoadId = undefined;

  /** 项目路段名称【项目路段名称】 */
  projectRoadName = '';

  /** 产权单位id【】 */
  propertyRightUnitId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 监管单位id【】 */
  regulatoryUnitId = undefined;

  /** 备注【】 */
  remark = '';

  /** 租赁状态【】 */
  rentType = '';

  /** 房间编号【】 */
  roomCode = '';

  /** 房型【】 */
  roomType = '';

  /** 流水号【】 */
  serialNumber = '';

  /** 起点【】 */
  startLocation = '';

  /** 开始里程【开始里程】 */
  startMileage = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 开始里程值【】 */
  startMileageValue = undefined;

  /** 开始【开始】 */
  startPos = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 设施状态【】 */
  status = '';

  /** 状态【】 */
  structureCondition = '';

  /** 空间ids */
  structureIds = [];

  /** 结构类型 */
  structureType = '';

  /** 空间用途【】 */
  structureUsage = '';

  /** 技术规范分类【】 */
  techCategory = '';

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 类型【类型】 */
  type = '';

  /** 修改时间【修改时间】 */
  updateTime = '';

  /** 修改人【修改人】 */
  updateUser = undefined;

  /** 视口【空间结构默认视口】 */
  viewpoint = '';

  /** 宽度【单位：m】 */
  width = undefined;
}

class TrafficStructureTotalReqDto {
  /** 空间属性 */
  attribute = '';

  /** 项目ID */
  projectId = undefined;

  /** 结构类型 */
  structureType = '';
}

class TrafficStructureTotalResDto {
  /** 总数 */
  totalCount = undefined;

  /** 总长 */
  totalLength = undefined;
}

class TrafficVehicle {
  /** 所属单位【】 */
  affiliatedUnit = '';

  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 车牌号颜色【】 */
  plateColor = undefined;

  /** 车牌号颜色【】 */
  plateColorStr = '';

  /** 车牌号【】 */
  plateNo = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 车辆颜色【】 */
  vehColor = undefined;

  /** 车辆颜色【】 */
  vehColorStr = '';

  /** 车辆标签【】 */
  vehLabel = '';

  /** 车辆类型【】 */
  vehType = undefined;

  /** 车辆类型【】 */
  vehTypeStr = '';

  /** 车辆唯一编码【】 */
  vehUniqueCode = '';
}

class TrafficVehicleAnalysisReqDto {
  /** 结束日期 */
  endTime = undefined;

  /** 车牌号 */
  plateNo = '';

  /** 项目Id */
  projectId = undefined;

  /** 开始日期 */
  startTime = undefined;

  /** 空间ids */
  structureIds = [];
}

class TrafficWeatherReqDto {
  /** 设备psn */
  psn = '';
}

class TrafficWeatherResDto {
  /** 日最高气温 */
  maxTemperature = undefined;

  /** 平均风速 */
  meanWindSpeed = undefined;

  /** 日最低气温 */
  minTemperature = undefined;

  /** 日降水量 */
  sumRainfall = undefined;
}

class TreeCondition {
  /** 父节点ID，一般为单击的节点的ID */
  id = undefined;

  /** 项目ID，在多项目应用场景下使用 */
  projectId = undefined;

  /** 父节点类型，一般为单击机电的类型，用于复合树 */
  type = '';
}

class TreeNode {
  /** 节点的子节点，一般同步树时候使用 */
  children = [];

  /** 节点原始对象 */
  entity = new DeviceSystem();

  /** 节点ID */
  id = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** 节点名称 */
  name = '';

  /** 是否父节点 */
  parent = false;

  /** 节点的父节点ID */
  parentId = undefined;

  /** 节点状态 */
  status = '';

  /** 节点类型 */
  type = '';
}

class TypeOfVehicleToOperateDto {
  /** id */
  id = undefined;

  /** 空闲 */
  idle = undefined;

  /** 名称 */
  name = '';

  /** 工作中 */
  work = undefined;
}

class UnbindReqDto {
  /** 主键ID */
  id = undefined;
}

class UpdateOpInspectPlanDto {
  /** 工区id【】 */
  areaId = undefined;

  /** 工区名称【】 */
  areaName = '';

  /** 审核人id【】 */
  auditUserId = undefined;

  /** 审核人员【】 */
  auditUserName = '';

  /** 通用字段：编码 */
  code = '';

  /** 创建人员 */
  createUserId = undefined;

  /** cron表达式【】 */
  cron = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 结束日期【】 */
  endDate = '';

  /** 巡视周期【】 */
  inspectCycle = '';

  /** 巡视频次【】 */
  inspectTimes = undefined;

  /** 巡视频次字典【】 */
  inspectTimesDic = '';

  /** 巡检类型【】 */
  inspectType = '';

  /** 巡视方式【】 */
  inspectWay = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或编码/只用作模糊查询 */
  nameOrCode = '';

  /** 巡检路线列表【】 */
  opInspectStructureDeviceDtos = [];

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 执行人id【】 */
  operatorId = undefined;

  /** 计划使用时间【】 */
  planUseTime = undefined;

  /** 计划消耗时间单位【】 */
  planUseTimeUnit = '';

  /** 打开点数量【】 */
  pointCount = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 审核意见【】 */
  remark = '';

  /** 开始日期【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 计划状态【】 */
  status = '';
}

class UserCutDto {
  /** 服务器时间 */
  serverTime = '';

  /** 用户ID号 */
  userId = undefined;
}

class UserEnabledDto {
  /** enabled */
  enabled = false;

  /** 用户ID */
  userId = undefined;

  /** username */
  username = '';
}

class UserEquipmentDto {
  /** 设备唯一码 */
  equipmentCode = '';
}

class UserIdDto {
  /** 用户ID */
  userId = undefined;
}

class UserInfoDto {
  /** 用户是否登录 */
  isLogin = undefined;

  /** 用户所在直属组织 */
  org = new SysOrg();

  /** 用户所在的组织序列信息 */
  orgs = [];

  /** 用户所拥有的权限列表 */
  privileges = [];

  /** 用户所拥有的角色列表 */
  roles = [];

  /** 用户信息 */
  user = new SysUser();
}

class UserPasswordResetDto {
  /** password */
  password = '';

  /** 用户ID */
  userId = undefined;

  /** username */
  username = '';
}

class UserPrivilegeConfigDto {
  /** privilegeIds */
  privilegeIds = [];

  /** 用户ID */
  userId = undefined;
}

class UserRoleConfigDto {
  /** roleIds */
  roleIds = [];

  /** 用户ID */
  userId = undefined;
}

class UsernameDto {
  /** 业务代码 */
  bizCode = '';

  /** 用户名 */
  username = '';
}

class VehicleAlertListReq {
  /** 项目ID【】 */
  projectId = undefined;

  /** uuid */
  uuid = '';
}

class VehicleTrackingRecordReqDto {
  /** 结束日期 */
  endTime = undefined;

  /** opAlertId */
  opAlertId = undefined;

  /** 车牌号颜色 */
  plateColor = '';

  /** 车牌号 */
  plateNo = '';

  /** 来源类型 */
  sourceType = '';

  /** 开始日期 */
  startTime = undefined;

  /** uuid */
  uuid = '';
}

class VehicleTrackingRecordResDto {
  /** 告警类型（多个以冒号分隔） */
  alertType = '';

  /** 抓拍时间 */
  captureTime = undefined;

  /** 当前位置记录时间 */
  currentLocationTime = undefined;

  /** 当前速度 */
  currentSpeed = undefined;

  /** 结束方向路段id */
  endStructureId = undefined;

  /** 最后位置方向路段类型 */
  endStructureType = '';

  /** 驶入时间 */
  entryTime = undefined;

  /** 驶出时间 */
  exitTime = undefined;

  /** 是否报警:true 是 false 否 */
  hasAlert = false;

  /** 车道ID */
  laneId = '';

  /** 车道类型 */
  laneType = '';

  /** 纬度 */
  latitude = undefined;

  /** 经度 */
  longitude = undefined;

  /** 车牌颜色 */
  plateColor = '';

  /** 车牌号 */
  plateNo = '';

  /** 数据来源ID */
  sourceId = '';

  /** 数据来源类型 */
  sourceType = '';

  /** 开始方向路段id */
  startStructureId = undefined;

  /** 所在空间名称 */
  structureName = '';

  /** 车辆标签【】 */
  vehLabel = '';

  /** 车辆类型 */
  vehicleType = '';
}

class VehicleTrackingReqDto {
  /** 告警类型 */
  alertTypes = [];

  /** 结束里称号id【】 */
  endMileageId = undefined;

  /** 结束方向路段id【】 */
  endStructureId = undefined;

  /** 驶出结束日期 */
  endTime = undefined;

  /** 驶入结束日期 */
  entryEndTime = undefined;

  /** 驶入开始日期 */
  entryStartTime = undefined;

  /** 是否报警:true 是 false 否 */
  hasAlert = false;

  /** 车牌号 */
  plateNo = '';

  /** 项目id */
  projectId = undefined;

  /** 查询类型 */
  queryType = '';

  /** 开始里程id【】 */
  startMileageId = undefined;

  /** 开始方向路段id【】 */
  startStructureId = undefined;

  /** 驶出开始日期 */
  startTime = undefined;

  /** 空间ids */
  structureIds = [];

  /** 车辆标签【】 */
  vehLabels = [];
}

class VehicleTrackingResDto {
  /** 单次行程报警次数 */
  alertCount = undefined;

  /** 告警类型（多个以冒号分隔） */
  alertType = '';

  /** 当前位置记录时间 */
  currentLocationTime = undefined;

  /** 当前速度 */
  currentSpeed = undefined;

  /** 结束方向路段id */
  endStructureId = undefined;

  /** 所在空间名称 */
  endStructureName = '';

  /** 驶入时间 */
  entryTime = undefined;

  /** 驶出时间 */
  exitTime = undefined;

  /** 累计行程次数 */
  historyCount = undefined;

  /** laneId */
  laneId = '';

  /** laneType */
  laneType = '';

  /** 纬度 */
  latitude = undefined;

  /** 经度 */
  longitude = undefined;

  /** 车牌颜色 */
  plateColor = '';

  /** 车牌号 */
  plateNo = '';

  /** 开始方向路段id */
  startStructureId = undefined;

  /** 开始所在空间名称 */
  startStructureName = '';

  /** 报警次数 */
  totalAlertCount = undefined;

  /** uuid */
  uuid = '';

  /** 车辆标签【】 */
  vehLabel = '';

  /** 车辆类型 */
  vehicleType = '';
}

class VehiclesDto {
  /** 所属单位【】 */
  affiliatedUnit = '';

  /** 年龄【】 */
  age = undefined;

  /** 出生日期【】 */
  birthDate = '';

  /** 调用状态【】 */
  callStatus = false;

  /** 身份证【】 */
  cardNumber = '';

  /** 身份证类型(字典表code)【】 */
  cardType = '';

  /** 通用字段：编码 */
  code = '';

  /** 联系地址【】 */
  contactAddress = '';

  /** 紧急联络人【】 */
  emergencyContact = '';

  /** 紧急联系方式【】 */
  emergencyPhone = '';

  /** 姓名英文【】 */
  englishName = '';

  /** 所在基地地点 */
  mapPosition = '';

  /** 通用字段：名称 */
  name = '';

  /** 籍贯【】 */
  nativePlace = '';

  /** 所属平台组织【】 */
  orgId = undefined;

  /** 员工类型 */
  personCategory = '';

  /** 人员编号【】 */
  personCode = '';

  /** 个人照片【】 */
  personPhoto = undefined;

  /** 人员类型(字典表code)【】 */
  personType = '';

  /** 人员类型 */
  personTypes = [];

  /** 联系电话【】 */
  phoneNumber = '';

  /** 头像文件名 */
  photoFileName = '';

  /** 所属标段空间【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 性别（1：男 0：女）【】 */
  sex = undefined;

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 所属基地【】 */
  stationId = undefined;

  /** 基地名称 */
  stationName = '';

  /** 今日单量 */
  todaySSingular = undefined;

  /** 状态 0空闲 1工作中【】 */
  workStatus = '';
}

class VideoPlaybackVo {
  /** 开始时间 */
  beginTime = '';

  /** 视频通道ID */
  cameraId = '';

  /** 结束时间 */
  endTime = '';

  /** ID */
  id = undefined;

  /** 录像存储类型 0:平台录像 1:前端录像 (可不传) */
  location = undefined;

  /** 码流类型
1:表示主码流
2:表示子码流1
3:表示子码流2  */
  streamType = undefined;
}

class View {
  /** contentType */
  contentType = '';
}

class ViewpointUpdateDto {
  /** 主键ID */
  id = undefined;

  /** 视口 */
  viewpoint = '';
}

class WBCCdto {
  /** 通道报警类误报id,可选 */
  channelAlertIds = [];

  /**  故障类误报id,可选 */
  diseaseIds = [];

  /** 用户id */
  userId = undefined;
}

class WatchdogListVo {
  /** 事件id */
  eventId = undefined;

  /** 事件发生附近里程 */
  nearMileage = undefined;

  /** 标段空间id */
  projectId = undefined;
}

class WorkPoint {
  /** 默认视图 */
  bimViewId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 设计环数 */
  designAmount = undefined;

  /** 竣工时间 */
  endDate = '';

  /** 结束里程 */
  endMileage = '';

  /** 通用字段：名称 */
  name = '';

  /** 阶段 */
  phase = '';

  /** 管片型号 */
  pipeType = '';

  /** 计划结束时间 */
  planEndDate = '';

  /** 计划开始时间 */
  planStartDate = '';

  /** 项目ID */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 盾构管片数 */
  shieldComponentNumber = undefined;

  /** 排序号 */
  sortNo = undefined;

  /** 开工时间 */
  startDate = '';

  /** 开始里程 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态 */
  status = '';

  /** 工点类型 */
  type = '';
}

class WorkPointDto {
  /** 默认视图 */
  bimViewId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 设计环数 */
  designAmount = undefined;

  /** 竣工时间 */
  endDate = '';

  /** 结束里程 */
  endMileage = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 阶段 */
  phase = '';

  /** 管片型号 */
  pipeType = '';

  /** 计划结束时间 */
  planEndDate = '';

  /** 计划开始时间 */
  planStartDate = '';

  /** 项目ID */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 盾构管片数 */
  shieldComponentNumber = undefined;

  /** 排序号 */
  sortNo = undefined;

  /** 开工时间 */
  startDate = '';

  /** 开始里程 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态 */
  status = '';

  /** 标段ID */
  tendersId = undefined;

  /** 标段ID List */
  tendersIds = [];

  /** 工点类型 */
  type = '';
}

class WorkPointQueryDto {
  /** 默认视图 */
  bimViewId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 页码 */
  currPage = undefined;

  /** 设计环数 */
  designAmount = undefined;

  /** 竣工时间 */
  endDate = '';

  /** 结束里程 */
  endMileage = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 行数 */
  pageSize = undefined;

  /** 阶段 */
  phase = '';

  /** 管片型号 */
  pipeType = '';

  /** 计划结束时间 */
  planEndDate = '';

  /** 计划开始时间 */
  planStartDate = '';

  /** 项目ID */
  projectId = undefined;

  /** 项目id数组 */
  projectIds = [];

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 盾构管片数 */
  shieldComponentNumber = undefined;

  /** 排序号 */
  sortNo = undefined;

  /** 开工时间 */
  startDate = '';

  /** 开始里程 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态 */
  status = '';

  /** 工点类型 */
  type = '';
}

class WorkPointSaveDto {
  /** 默认视图 */
  bimViewId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 设计环数 */
  designAmount = undefined;

  /** 竣工时间 */
  endDate = '';

  /** 结束里程 */
  endMileage = '';

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 阶段 */
  phase = '';

  /** 管片型号 */
  pipeType = '';

  /** 计划结束时间 */
  planEndDate = '';

  /** 计划开始时间 */
  planStartDate = '';

  /** 项目ID */
  projectId = undefined;

  /** projectIds */
  projectIds = [];

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 盾构管片数 */
  shieldComponentNumber = undefined;

  /** 排序号 */
  sortNo = undefined;

  /** 开工时间 */
  startDate = '';

  /** 开始里程 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态 */
  status = '';

  /** 工点类型 */
  type = '';
}

class WorkPointWrapDto {
  /** 默认视图 */
  bimViewId = undefined;

  /** 通用字段：编码 */
  code = '';

  /** 设计环数 */
  designAmount = undefined;

  /** 竣工时间 */
  endDate = '';

  /** 结束里程 */
  endMileage = '';

  /** 通用字段：名称 */
  name = '';

  /** 阶段 */
  phase = '';

  /** 管片型号 */
  pipeType = '';

  /** 计划结束时间 */
  planEndDate = '';

  /** 计划开始时间 */
  planStartDate = '';

  /** 项目ID */
  projectId = undefined;

  /** projectList */
  projectList = [];

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 备注 */
  remark = '';

  /** 盾构管片数 */
  shieldComponentNumber = undefined;

  /** 排序号 */
  sortNo = undefined;

  /** 开工时间 */
  startDate = '';

  /** 开始里程 */
  startMileage = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 状态 */
  status = '';

  /** 工点类型 */
  type = '';
}

class WorkingTeamUserBindDto {
  /** 班组id */
  id = undefined;

  /** 班组人员id列表 */
  userList = [];
}

class XJGDJGdto {
  /** 通用字段：编码 */
  code = '';

  /** 附件id【】 */
  docInfoId = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 巡检工单设施设备id【】 */
  opInspectOrderDeviceId = undefined;

  /** 巡检计划空间id【】 */
  opInspectOrderStructureId = undefined;

  /** 巡检项id【】 */
  opInspectTaskId = undefined;

  /** 巡检项完成结果【】 */
  opInspectTaskResult = '';

  /** 巡检计划结果选项【】 */
  opInspectTaskStandardChoice = '';

  /** 巡检项完成结果id【】 */
  opInspectTaskStandardChoiceId = undefined;

  /** 工单id【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** standards */
  standards = [];

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 巡检项完成状态【】 */
  status = '';

  /** 类型【】 */
  type = '';
}

class XJGDSBJGdto {
  /** 设备/空间id */
  id = undefined;

  /** 巡检项内容 */
  inspectTasks = [];

  /** 设备/空间名称 */
  name = '';

  /** 巡检项 */
  opInspectTask = new OpInspectTask();

  /** 设备/空间类型 */
  type = '';
}

class XJSBKJGXXX {
  /** 设备类型id列表 */
  deviceTypeList = [];

  /** 巡检项id列表 */
  idList = [];

  /** 空间code列表 */
  structureTypeList = [];
}

class YABCdto {
  /** 通用字段：编码 */
  code = '';

  /** 备注【】 */
  detail = '';

  /** 文档id【】 */
  docInfoId = undefined;

  /** 预案类型【】 */
  emergencyPlanType = '';

  /** 关联事件类型id列表 */
  emergencyTypeCodes = [];

  /** 记录ID */
  id = undefined;

  /** 通用字段：名称 */
  name = '';

  /** 预案内容项 */
  opEmergencyPlanStepDtoList = [];

  /** 关联事件类型id【】 */
  opEmergencyTypeId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 预案目的【】 */
  purpose = '';

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 适用范围【】 */
  scope = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 创建人【】 */
  sysUserId = undefined;
}

class YHGDCLLTJ {
  /** 工单类型 */
  orderType = '';

  /** 项目ID */
  projectId = undefined;

  /** 时间范围 */
  timeType = '';
}

class YHGDJGdto {
  /** 通用字段：编码 */
  code = '';

  /** 附件id【】 */
  docInfoId = undefined;

  /** 养护项【储存选择完成时的内容，防止id对应的巡检项更改】 */
  maintainTask = '';

  /** 养护项完成结果【直接储存选项结果】 */
  maintainTaskChoice = '';

  /** 养护项检查标准【直接储存结果字符串】 */
  maintainTaskStandard = '';

  /** 通用字段：名称 */
  name = '';

  /** 养护工单设施设备id【】 */
  opMaintainOrderDeviceId = undefined;

  /** 养护项id【】 */
  opMaintainTaskId = undefined;

  /** 养护项完成结果id【】 */
  opMaintainTaskStandardChoiceId = undefined;

  /** 工单【】 */
  opOrderId = undefined;

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 标准列表 */
  standards = [];

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护项完成状态【】 */
  status = '';

  /** 类型【】 */
  type = '';
}

class getOrdersByDeviceIdDto {
  /** 设备id */
  deviceId = undefined;

  /** 工单类型 */
  orderType = [];

  /** 项目id */
  projectId = undefined;
}

class updateOpMaintainPlanDto {
  /** 通用字段：编码 */
  code = '';

  /** cron表达式【】 */
  cron = '';

  /** 设备id列表【】 */
  deviceIds = [];

  /** 文档id【】 */
  docInfoId = undefined;

  /** 计划结束时间【】 */
  endDate = '';

  /** 记录ID */
  id = undefined;

  /** 养护计划等级【】 */
  maintainLevel = '';

  /** 养护计划频次字典【】 */
  maintainTimesDic = '';

  /** 养护类型【】 */
  maintainType = '';

  /** 通用字段：名称 */
  name = '';

  /** 名称或编码/只用作模糊查询 */
  nameOrCode = '';

  /** 班组id【】 */
  opWorkingTeamId = undefined;

  /** 养护人id【】 */
  operatorId = undefined;

  /** 计划使用时间【】 */
  planUseTime = undefined;

  /** 计划使用时间单位【】 */
  planUseTimeUnit = '';

  /** 项目id【】 */
  projectId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 开始时间【】 */
  startDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 养护计划状态【】 */
  status = '';

  /** 设备类型【】 */
  sysCategoryId = undefined;
}

class zero_business {
  /** 通用字段：编码 */
  code = '';

  /** 记录ID */
  id = undefined;

  /** 是否叶子节点 */
  leaf = false;

  /** 通用字段：名称 */
  name = '';

  /** 父节点ID，null表示为根节点，更新时设置为空是将被修改为空，不同于其他字段 */
  parentId = undefined;

  /** 系统字段，记录创建的时间 */
  recordCreateDate = '';

  /** 系统字段，记录修改的时间 */
  recordUpdateDate = '';

  /** 通用字段：数据状态，1用作逻辑删除 */
  state = undefined;

  /** 树结构ID，系统自动组织生成 */
  treeId = '';

  /** 树结构层级，系统自动组织生成 */
  treeLevel = undefined;

  /** 类型 */
  type = '';
}

export const api = {
  AKJTJGJLXXX,
  AddQueueDto,
  AdjustTheTime,
  AdvEntity,
  AlertPointConfig,
  AlgorithmDto,
  AlgorithmProcess,
  AppKeyDto,
  ArrayChannelDataDto,
  AssetBindDto,
  AssetDefinition,
  AssetLink,
  AssetLinkSaveDto,
  AuditLog,
  AuditLogQueryDto,
  AuthAppResponseDto,
  AuthLoginUserRequestDto,
  AuthLoginWayRequestDto,
  AuthTokenResponseDto,
  AuthUserBindRequestDto,
  AuthUserResponseDto,
  BCSBGLGXDto,
  BXCLJGTJST,
  BXGDFPCLRST,
  BatchControlMessageReqDto,
  BatchControlMessageResDto,
  BatchMigrationVo,
  BimLocationDto,
  BindEntityDto,
  BindOpMaintainTaskDeviceTypeDto,
  BindStructureReqDto,
  CallListDetailsDto,
  CallListDetailsVo,
  CallMaterialStatisticsDto,
  CameraInnerConfig,
  CameraMultiParamInfoDto,
  CameraOuterConfig,
  CameraParamInfoDto,
  Channel,
  ChannelAlert,
  ChannelAlertConfig,
  ChannelAlertCopyToDeviceDto,
  ChannelAlertLevelDto,
  ChannelAlertQueryDto,
  ChannelAlertReportDto,
  ChannelAlertStatisticsDto,
  ChannelAlertStatusDto,
  ChannelAndChannelAlertConfigDto,
  ChannelConfig,
  ChannelControlLog,
  ChannelControlLogByTaskReqDto,
  ChannelControlLogDto,
  ChannelControlLogReqDto,
  ChannelDataQueryDto,
  ChannelIdDto,
  CheckedDto,
  Code,
  ControlMessageDto,
  ControlPointConfig,
  CopyTemplateDto,
  CopyTemplateStrategyDto,
  CountDiseaseOrderReqDto,
  CountEmergencyAreaDto,
  CountEmergencyReqDto,
  CountExpirationStatusDto,
  CountVehicleTrackingReq,
  CountVehicleTrackingRes,
  DataPaging,
  DataWayDorisDto,
  DatawayDto,
  Device,
  DeviceAndStructureDto,
  DeviceCategoryDto,
  DeviceChannelDto,
  DeviceIdDto,
  DeviceListReqDto,
  DeviceListResDto,
  DeviceMeasureVo,
  DeviceQueryByNameDto,
  DeviceQueryDto,
  DeviceSystem,
  DeviceType,
  DeviceTypeDevicesDto,
  DeviceTypeIdDto,
  DeviceTypeQueryDto,
  DeviceTypeStructureTypeBindDto,
  DeviceWrapDto,
  DiseaseCauseAnalysisDto,
  DiseaseCauseHandleBindDto,
  DiseaseCountStatusDto,
  DiseaseDeviceDto,
  DiseaseDto,
  DiseaseLevelCauseBindDto,
  DiseaseOrdersStatusDto,
  DiseaseTypeCountResDto,
  DocAttach,
  DocAttachDto,
  DocCategory,
  DocCodeDto,
  DocDownloadDto,
  DocIdDto,
  DocInfo,
  DocMoveDto,
  DocQueryDto,
  DolphinProcessDto,
  DolphinProcessInstanceDto,
  DolphinScheduleDto,
  DuplicateCommandDto,
  DuplicateDeviceDto,
  DurantExpressionQueryDto,
  DurantMultiQueryDto,
  DurantQueryDto,
  DutyPersonnelAssociation,
  DynamicAuthUpdateDto,
  DynamicPrivilegesBindDto,
  ElectromechanicalOperationDto,
  ElectromechanicalStatusDto,
  EmergencyAreaDto,
  EmergencyCarVo,
  EmergencyCompareCountMonthDto,
  EmergencyCountMileageDto,
  EmergencyMonthStatisticsDto,
  EmergencySectionReqDto,
  EmergencySectionResDto,
  EmergencyStatisticsCategoryDto,
  EmergencyStatisticsCategoryParamDto,
  EmergencyStatisticsListDto,
  EmergencyTypeRankingDto,
  EmergencyYearStatisticsDto,
  EnergyUseDto,
  EnvironmentalDataDto,
  EnvironmentalDeviceDirectionDto,
  EnvironmentalDeviceDirectionVo,
  EventRelatedLiveDevice,
  EventStrategyDto,
  EventStrategyStatusDto,
  ExecuteTheListOnlineDto,
  FailureAreaDto,
  GDFPHKSCLXX,
  GDGZXXSZLB,
  GJGDCLJG,
  GJZL,
  GZBHLBXXXX,
  GZGDBCST,
  GetInfoOpMaintainPlanDto,
  GetOpInspectDeviceInfoDto,
  GetOpInspectOrderDeviceInfoDto,
  GetOpInspectOrderDeviceResultDto,
  GetOpInspectOrderInfoDto,
  GetOpInspectOrderStructureDeviceInfoDto,
  GetOpInspectPlanInfoDto,
  GetOpInspectStructureDeviceInfoDto,
  GetOpMaintainDeviceInfoDto,
  GetOpMaintainOrderDeviceInfoDto,
  GetOpMaintainOrderInfoDto,
  GetOpMaintainOrderResultDto,
  GroupUserReturnDto,
  HumanvehicleBindingListDto,
  HumanvehicleBindingSaveVo,
  Id,
  Ids,
  JHGDTJdto,
  JHZTGX,
  KJFLXDKJSL,
  LZTDBJDSJdto,
  Link,
  ListOpInspectOrderDto,
  ListOpInspectPlanDto,
  ListOpMaintainOrderDto,
  ListOpMaintainPlanDto,
  ListOpMaintainTaskDto,
  LocalTime,
  Location,
  LoginCodeDto,
  Manufacturer,
  MasterEntity,
  MeasureAndAlertPointConfigDto,
  MeasureAndChannelDto,
  MeasureAndConfigDto,
  MeasurePoint,
  MeasurePointConfig,
  MeasurePointQueryDto,
  MechatronicsTopicVo,
  ModelAndView,
  MonitorDataDto,
  NormalDeviceReqDto,
  NormalDeviceResDto,
  OpAlert,
  OpAlertBindEventDto,
  OpAlertCountMileageDto,
  OpAlertCountMonthDto,
  OpAlertCountSourceTypeDto,
  OpAlertCountYearDto,
  OpAlertCurrentWeatherResDto,
  OpAlertDealDto,
  OpAlertDealStatusDto,
  OpAlertDeviceHistoryFaultReqDto,
  OpAlertDeviceReqDto,
  OpAlertDeviceResDto,
  OpAlertDeviceTypeDto,
  OpAlertDeviceTypeResDto,
  OpAlertDeviceTypeStatusReqDto,
  OpAlertDto,
  OpAlertFutureWeatherByLevelResDto,
  OpAlertFutureWeatherReqDto,
  OpAlertFutureWeatherResDto,
  OpAlertInfoDto,
  OpAlertLargeScreenListDto,
  OpAlertLargeScreenVo,
  OpAlertLevelDto,
  OpAlertMonthContrastDto,
  OpAlertRiskyCongestedReqDto,
  OpAlertSectionReqDto,
  OpAlertSectionResDto,
  OpAlertStructureReqDto,
  OpAlertStructureResDto,
  OpAlertTrafficSegmentResDto,
  OpAlertWeatherDeviceResDto,
  OpAlertWeatherDto,
  OpAlertWeatherReqDto,
  OpBreakdownCarStatistics,
  OpBreakdownCarStatisticsDto,
  OpBreakdownCarStatisticsListVo,
  OpBtMileage,
  OpCallList,
  OpControlCommandPoint,
  OpControlCommandTemplate,
  OpControlCommandTemplateDto,
  OpControlCopyToDeviceReqDto,
  OpControlDeviceDto,
  OpControlGroup,
  OpControlGroupDto,
  OpControlNormalAndConfigDto,
  OpControlNormalDevice,
  OpControlNormalDeviceConfig,
  OpControlNormalDeviceConfigDto,
  OpControlNormalDeviceDto,
  OpControlQueue,
  OpControlQueueDto,
  OpControlQueueQueryDto,
  OpControlQueueTemplateInfoDto,
  OpControlReCommand,
  OpControlRecordReqDto,
  OpControlRuCommand,
  OpControlRuleDto,
  OpControlStrategy,
  OpControlStrategyDto,
  OpControlTask,
  OpControlTaskDto,
  OpControlTaskResDto,
  OpCtrlcmdTemplateParam,
  OpCtrlcmdTemplatePic,
  OpCtrlcmdTemplatePublish,
  OpDisease,
  OpDisease0,
  OpDisease00,
  OpDisease01,
  OpDiseaseCause,
  OpDiseaseCauseDieaseType,
  OpDiseaseHandle,
  OpDiseaseHandleCause,
  OpDiseaseOrder,
  OpDiseaseOrder0,
  OpDiseaseOrderAccDto,
  OpDiseaseOrderAccManyDto,
  OpDiseaseOrderDevice,
  OpDiseaseOrderLogs,
  OpDiseaseOrderRelateListDto,
  OpDiseaseOrderRelateListParamDto,
  OpDiseaseOrderRelateRepairDto,
  OpDiseaseOrderRelateSaveDto,
  OpDiseaseOrderRelateTransferDto,
  OpDiseaseParam,
  OpDiseaseRatioRetDto,
  OpDiseaseType,
  OpDiseaseType0,
  OpDiseaseType1,
  OpDiseaseTypeDeviceType,
  OpDiseaseTypeLevel,
  OpDiseaseTypeLevelDiseaseCause,
  OpDiseaseTypeStructureType,
  OpEmergency,
  OpEmergency0,
  OpEmergency1,
  OpEmergency2,
  OpEmergencyCountStatusDto,
  OpEmergencyOrder,
  OpEmergencyOrderCalendarReqDto,
  OpEmergencyOrderCalendarResDto,
  OpEmergencyOrderDiscontinueVo,
  OpEmergencyOrderDisposeVo,
  OpEmergencyOrderDto,
  OpEmergencyOrderLog,
  OpEmergencyOrderLogDto,
  OpEmergencyOrderPerson,
  OpEmergencyOrderReachVo,
  OpEmergencyOrderReceiveVo,
  OpEmergencyOrderSaveVo,
  OpEmergencyOrderStatVo,
  OpEmergencyOrderTransferVo,
  OpEmergencyOrderVo,
  OpEmergencyPageListDto,
  OpEmergencyPageListParamDto,
  OpEmergencyPlan,
  OpEmergencyPlan0,
  OpEmergencyPlan1,
  OpEmergencyPlanEmergencyType,
  OpEmergencyPlanGetStepDto,
  OpEmergencyPlanStep,
  OpEmergencyPlanStepDevice,
  OpEmergencyPlanStepDto,
  OpEmergencySaveDto,
  OpEmergencySceneAmbienceDto,
  OpEmergencyStatistics,
  OpEmergencyStatusStatDto,
  OpEmergencyTeamAllocation,
  OpEmergencyType,
  OpEmployeeType,
  OpEncAndUser,
  OpEquipment,
  OpEquipment0,
  OpEquipment1,
  OpEquipmentDelivery,
  OpEquipmentDelivery0,
  OpEquipmentDelivery1,
  OpEquipmentDeliveryList,
  OpEquipmentVehicles,
  OpEquipmentVehicles0,
  OpEquipmentVehicles1,
  OpEventCaller,
  OpEventNotificationConfiguration,
  OpEventNotificationConfigurationListDto,
  OpEventNotificationConfigurationListVo,
  OpEventNotificationRecords,
  OpEventPublish,
  OpEventPublishDetail,
  OpEventPublishReqDto,
  OpGoodsOutStorage,
  OpGoodsOutStorageList,
  OpGoodsOutStorageVo,
  OpHumanvehicleBinding,
  OpInspectGetByDto,
  OpInspectOrder,
  OpInspectOrderDevice,
  OpInspectOrderDeviceResult,
  OpInspectOrderStructure,
  OpInspectPlan,
  OpInspectPlanDevice,
  OpInspectPlanStructure,
  OpInspectSmartDevice,
  OpInspectSmartDeviceResDto,
  OpInspectSmartRecord,
  OpInspectSmartRecordReqDto,
  OpInspectSmartRecordVo,
  OpInspectSmartReqDto,
  OpInspectStructureDeviceDto,
  OpInspectTask,
  OpInspectTask0,
  OpInspectTask1,
  OpInspectTaskDeviceType,
  OpInspectTaskStandardChoice,
  OpInspectTaskStructureType,
  OpJobPositions,
  OpMaintainGetByDto,
  OpMaintainOrder,
  OpMaintainOrderDevice,
  OpMaintainOrderResult,
  OpMaintainPlan,
  OpMaintainPlanDevice,
  OpMaintainTask,
  OpMaintainTask0,
  OpMaintainTask10,
  OpMaintainTask11,
  OpMaintainTaskDeviceType,
  OpMaintainTaskStandardChoice,
  OpMaintainTaskStructureType,
  OpMaterials,
  OpMaterials0,
  OpMaterials1,
  OpMonitoringDutyRecordSheets,
  OpMonitoringDutyRecordSheetsDto,
  OpMonitoringDutyRecordSheetsListDto,
  OpMonitoringDutyRecordSheetsListVo,
  OpMonitoringDutyRecordSheetsVo,
  OpOrder,
  OpOrder0,
  OpOrder1,
  OpOrderEmergency,
  OpOrderEmergencyAccDto,
  OpOrderEmergencyAccManyDto,
  OpOrderEmergencyLogs,
  OpOrderGetReturnDto,
  OpOrderUrgencyLevel,
  OpOrderVariationDto,
  OpOrderVariationRetDto,
  OpPerson,
  OpQualificationCertificates,
  OpRegistrationUseFan,
  OpRegistrationUseFanDto,
  OpRegistrationUseFanListVo,
  OpRestitutionList,
  OpSourceListDto,
  OpStaffVehicleOrderReqDto,
  OpStaffVehicleOrderResDto,
  OpStandard,
  OpStation,
  OpStationProjectOrg,
  OpStrategyBody,
  OpTeamManagement,
  OpTemplate,
  OpTemplateStrategy,
  OpTrafficAccidentRecords,
  OpTrafficAccidentRecordsDto,
  OpTrafficAccidentRecordsListVo,
  OpTrafficRestrictions,
  OpUploadFile,
  OpUserWorkingTeam,
  OpVehicleCheckoutList,
  OpVehicleDelivery,
  OpVehicleDelivery0,
  OpVehicleDelivery1,
  OpWarehousingMaterials,
  OpWarehousingMaterials0,
  OpWarehousingMaterials1,
  OpWarehousingMaterialsVo,
  OpWorkingTeam,
  OpWorkingTeam0,
  OpWorkingTeam1,
  OperationalVehiclesVo,
  OperationalVehiclesVo0,
  OpsStaffVehicleOrderDto,
  OrderAcceptableDto,
  OrderStatisticDto,
  OrgIdDto,
  OrgPrivilegeConfigDto,
  PageRequestBody,
  ParamInfoDto,
  PasswordResetDto,
  PersonCountDto,
  PersonCountVo,
  PersonDetailsDto,
  PersonListDto,
  PersonListVo,
  PersonSaveVo,
  PersonnelStatisticsDto,
  PresetStructure,
  PresetStructureDto,
  PresetStructureResDto,
  PrivilegeIdDto,
  PrivilegeRelateObjectsDto,
  Product,
  ProductWrapDto,
  Project,
  Project0,
  Project1,
  ProjectCodeBreakdown,
  ProjectCodeBreakdownDto,
  ProjectCodeBreakdownElementSaveDto,
  ProjectCodeBreakdownSaveDto,
  ProjectCodeBreakdownSaveListDto,
  ProjectCodeElement,
  ProjectCodeElementQueryDto,
  ProjectCodeItem,
  ProjectCodeItemBatchCreateDto,
  ProjectCodeItemGivingDto,
  ProjectCodeItemQueryDto,
  ProjectCodeQueryDto,
  ProjectCodeRelation,
  ProjectDeviceTypeQueryDto,
  ProjectIdDto,
  ProjectOrg,
  ProjectOrgCopyDto,
  ProjectOrgIdDto,
  ProjectOrgQueryDto,
  ProjectOrgSaveDto,
  ProjectOrgWrapDto,
  ProjectOrgsDto,
  ProjectPrivilege,
  ProjectPrivilegeConfigDto,
  ProjectQueryDto,
  ProjectRole,
  ProjectRoleIdDto,
  ProjectRolePrivilegeConfigDto,
  ProjectRolePrivilegeDto,
  ProjectUser,
  ProjectUserIdDto,
  ProjectUserIds,
  ProjectUserInfoDto,
  ProjectUserPrivilegeSaveDto,
  ProjectUserQueryDto,
  ProjectUserRolesDto,
  ProjectUserSaveDto,
  ProjectUserWrapDto,
  ProjectWrapOrgDto,
  PubKeyRequestDto,
  QueryDeviceDto,
  QueryTrafficSegmentDto,
  RYBZB,
  RapidDev,
  RentCountDto,
  ResetCountReqDto,
  ResetCountResDto,
  ResetPasswordDto,
  ResultForm,
  ResultMessage,
  RoleIdDto,
  RolePrivilegeConfigDto,
  RuleChain,
  RuleNodeDto,
  RuleScript,
  SBGLGXFHDto,
  SBHSBXTDXX,
  SBZCBMCXDTO,
  SBZCFLXDSBSL,
  SBZCFLXDSBSLHZXSL,
  SJARQTJJS,
  SJTJRQLX,
  SJYABJCLRZCX,
  SaveOpInspectPlanDto,
  SaveOpMaintainPlanDto,
  SaveTrafficSegmentStructureDto,
  Serializable,
  SignInDto,
  SingleChannelDataDto,
  SmartAdjustmentDto,
  SourceDto,
  StatEmergencyOrderDto,
  StatEmergencyOrderVo,
  StationListVo,
  StationVo,
  StatisticsCountDto,
  StatisticsDeviceFaultDto,
  StatisticsDiseaseOrderDeviceDto,
  StatisticsOrderStatusDto,
  StatisticsOrderTimeRateDto,
  StatisticsOrderTypeDto,
  StatisticsPlanStatusDto,
  StatisticsRepairStatusDto,
  StatisticsUserOrderCountDto,
  StatsQueryDto,
  StecSecurityApp,
  StrategyUsageCountByTypeResDto,
  Structure,
  StructureAlertReqDto,
  StructureAlertResDto,
  StructureDevicesDto,
  StructureHeatmapResDto,
  StructureIdAndCodeDto,
  StructureIdDto,
  StructureNameCount,
  StructureReqDto,
  SubsetsBasedOnCodeVo,
  SuitLicenseDto,
  SyncProjectUserDataDto,
  SysApp,
  SysArea,
  SysCategory,
  SysCategoryReqDto,
  SysCategoryResDto,
  SysDic,
  SysDynamicAuth,
  SysEnvDto,
  SysIcon,
  SysMessageSendDto,
  SysMessageText,
  SysNotice,
  SysOrg,
  SysOrgDuty,
  SysPrivilege,
  SysProperty,
  SysRole,
  SysRolePrivilegeDto,
  SysTask,
  SysUser,
  SysUserDto,
  SysUserGroup,
  SysUserGroupDto,
  SysUserGroupReqDto,
  SysUserRelation,
  SysUserRelationDto,
  TJJJSJ,
  TJPFGJSB,
  TableExt,
  TableExtRemoveDto,
  TableRecordExt,
  TableRecordExtRemoveDto,
  TeamManagementListVo,
  TimeDataMultiQueryDto,
  TimeDataQueryDto,
  TrafficAlignment,
  TrafficAwsDeviceResDto,
  TrafficConditionReqDto,
  TrafficCountWeatherReqDto,
  TrafficCrossSection,
  TrafficDeviceResDto,
  TrafficFindMileageReqDto,
  TrafficIndex,
  TrafficIndexPath,
  TrafficLink,
  TrafficLocate,
  TrafficMileage,
  TrafficMileagePath,
  TrafficNearDeviceReqDto,
  TrafficProfile,
  TrafficPsnListReqDto,
  TrafficPsnListResDto,
  TrafficRiskyCongestedResDto,
  TrafficSegment,
  TrafficSegmentDto,
  TrafficSegmentStructureDto,
  TrafficSituationReqDto,
  TrafficSituationResDto,
  TrafficStructByMileageReq,
  TrafficStructureReqDto,
  TrafficStructureTotalReqDto,
  TrafficStructureTotalResDto,
  TrafficVehicle,
  TrafficVehicleAnalysisReqDto,
  TrafficWeatherReqDto,
  TrafficWeatherResDto,
  TreeCondition,
  TreeNode,
  TypeOfVehicleToOperateDto,
  UnbindReqDto,
  UpdateOpInspectPlanDto,
  UserCutDto,
  UserEnabledDto,
  UserEquipmentDto,
  UserIdDto,
  UserInfoDto,
  UserPasswordResetDto,
  UserPrivilegeConfigDto,
  UserRoleConfigDto,
  UsernameDto,
  VehicleAlertListReq,
  VehicleTrackingRecordReqDto,
  VehicleTrackingRecordResDto,
  VehicleTrackingReqDto,
  VehicleTrackingResDto,
  VehiclesDto,
  VideoPlaybackVo,
  View,
  ViewpointUpdateDto,
  WBCCdto,
  WatchdogListVo,
  WorkPoint,
  WorkPointDto,
  WorkPointQueryDto,
  WorkPointSaveDto,
  WorkPointWrapDto,
  WorkingTeamUserBindDto,
  XJGDJGdto,
  XJGDSBJGdto,
  XJSBKJGXXX,
  YABCdto,
  YHGDCLLTJ,
  YHGDJGdto,
  getOrdersByDeviceIdDto,
  updateOpMaintainPlanDto,
  zero_business,
};
