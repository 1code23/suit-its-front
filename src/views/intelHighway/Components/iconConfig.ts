// 导入图标
// 设备总览图标
import gantry  from '@/assets/images/intelHighway/map/gantry.png'//门架
import fan  from '@/assets/images/intelHighway/map/fan.png'//风机
import meteorological  from '@/assets/images/intelHighway/map/meteorological.png'//气象监测点
import lighting  from '@/assets/images/intelHighway/map/lighting.png'//照明
import board  from '@/assets/images/intelHighway/map/board.png'//情报板
import indicator  from '@/assets/images/intelHighway/map/board.png'//车道指示器
import camera  from '@/assets/images/intelHighway/map/camera.png'//摄像头
import radar  from '@/assets/images/intelHighway/map/radar.png'//雷达
import equipmentOverviewGeneral  from '@/assets/images/intelHighway/map/equipmentOverviewGeneral.png'//设备总览通用

// 实时事件图标
import vehicleRreverse  from '@/assets/images/intelHighway/map/vehicleRreverse.png'//车辆逆行
import pedestrianCrossing  from '@/assets/images/intelHighway/map/pedestrianCrossing.png'//行人闯入
import abnormalParking  from '@/assets/images/intelHighway/map/abnormalParking.png'//异常停车
import vehicleEntering  from '@/assets/images/intelHighway/map/vehicleEntering.png'//重点车辆驶入
import landslide  from '@/assets/images/intelHighway/map/landslide.png'//滑坡
import fire  from '@/assets/images/intelHighway/map/fire.png'//火灾
import trafficaccident  from '@/assets/images/intelHighway/map/trafficaccident.png'//交通事故
import throwingMaterials  from '@/assets/images/intelHighway/map/throwingMaterials.png'//抛洒物
import reailTimeGeneral  from '@/assets/images/intelHighway/map/reailTimeGeneral.png'//实时事件通用
import realTimeAlarm  from '@/assets/images/intelHighway/map/realTimeAlarm.png'//实时报警

import realTimeWarning  from '@/assets/images/intelHighway/map/realTimeWarning.png'//实时预警

import slope  from '@/assets/images/intelHighway/map/slope.png'//边坡
import substation  from '@/assets/images/intelHighway/map/substation.png'//变电所
import tunnel  from '@/assets/images/intelHighway/map/tunnel.png'//隧道
import bridge  from '@/assets/images/intelHighway/map/bridge.png'//桥梁
import facilitiesGeeneral  from '@/assets/images/intelHighway/map/facilitiesGeeneral.png'//设施通用


import hub  from '@/assets/images/intelHighway/map/hub.png'//枢纽
import serviceArea  from '@/assets/images/intelHighway/map/serviceArea.png'//服务区
import stationG  from '@/assets/images/intelHighway/map/stationG.png'//收费站

import base  from '@/assets/images/intelHighway/map/base.png'//基地
import operatingVehicle  from '@/assets/images/intelHighway/map/operatingVehicle.png'//运营车辆


import congestionWarn from '@/assets/images/intelHighway/map/congestionWarn.png'//拥堵预警
import meteorologyWarn from '@/assets/images/intelHighway/map/meteorologyWarn.png'//气象预警
import riskWarn from '@/assets/images/intelHighway/map/riskWarn.png'
import item from '@/components/Bpmn/components/item.vue'; //风险预警

// 图标映射配置
export const iconList = [
  {
    title:'摄像头',
    type:'addMarkers',
    code:'E_SP_SXJ',
    icon:camera,
    labelColor:'blue',
  },
  {
    title:'雷达',
    type:'addMarkers',
    code:'E_JT_BLD',
    icon:radar,
    labelColor:'blue',
  },
  {
    title:'门架',
    type:'addMarkers',
    code:'E_JT_XBZ_MXP',
    icon:gantry,
    labelColor:'blue',
  }, {
    title:'可变情报板',
    type:'addMarkers',
    code:'E_JT_BXB',
    icon:board,
    labelColor:'blue',
  },
  {
    title:'气象监测点',
    type:'addMarkers',
    code:'E_HJ_QXY',
    icon:meteorological,
    labelColor:'blue',
  },
  {
    title:'照明',
    type:'addMarkers',
    code:"E_ZM_LD,E_ZM_ZZM",
    icon:lighting,
    labelColor:'blue',
  },
  {
    title:'风机',
    type:'addMarkers',
    code:'E_TF_SFJ',
    icon:fan,
    labelColor:'blue',
  },
  {
    title:'车道指示器',
    type:'addMarkers',
    code:'E_JT_ZSQ',
    icon:indicator,
    labelColor:'blue',
  },

  {
    title:'枢纽',
    type:'addMarkers',
    code:'',
    icon:hub,
    labelColor:'green',
  },
  {
    title:'服务区',
    type:'addMarkers',
    code:'',
    icon:serviceArea,
    labelColor:'green',
  },
  {
    title:'收费站',
    type:'addMarkers',
    code:'',
    icon:stationG,
    labelColor:'green',
  },

  {
    title:'基地',
    type:'addMarkers',
    code:'',
    icon:base,
    labelColor:'babyBlue',
  },
  {
    title:'运营车辆',
    type:'addMarkers',
    code:'',
    icon:operatingVehicle,
    labelColor:'babyBlue',
  },

  {
    title:'边坡',
    type:'addMarkers',
    code:'slope',
    icon:slope,
    labelColor:'green',
  },
  {
    title:'变电所',
    type:'addMarkers',
    code:'',
    icon:substation,
    labelColor:'green',
  },
  {
    title:'隧道',
    type:'addMarkers',
    code:'tunnel',
    icon:tunnel,
    labelColor:'green',
  },
  {
    title:'桥梁',
    type:'addMarkers',
    code:'bridge',
    icon:bridge,
    labelColor:'green',
  },

  {
    title:'实时预警',
    type:'addMarkers',
    code:'',
    icon:realTimeWarning,
    labelColor:'darkRed',
  },

  {
    title:'实时报警',
    type:'addMarkers',
    code:'',
    icon:realTimeAlarm,
    labelColor:'red',
  },
  {
    title:'抛洒物',
    type:'addMarkers',
    code:'',
    icon:throwingMaterials,
    labelColor:'red',
  },
  {
    title:'交通事故',
    type:'addMarkers',
    code:'',
    icon:trafficaccident,
    labelColor:'red',
  },
  {
    title:'重点车辆',
    type:'addMarkers',
    code:'',
    icon:vehicleEntering,
    labelColor:'red',
  },
  {
    title:'行人闯入',
    type:'addMarkers',
    code:'',
    icon:pedestrianCrossing,
    labelColor:'red',
  },
  {
    title:'车辆逆行',
    type:'addMarkers',
    code:'',
    icon:vehicleRreverse,
    labelColor:'red',
  },
  {
    title:'异常停车',
    type:'addMarkers',
    code:'',
    icon:abnormalParking,
    labelColor:'red',
  },
  {
    title:'滑坡',
    type:'addMarkers',
    code:'',
    icon:landslide,
    labelColor:'red',
  },
  {
    title:'火灾',
    type:'addMarkers',
    code:'',
    icon:fire,
    labelColor:'red',
  },

]
// 默认图标对象
export const defaultIconObj={
  '设备总览':equipmentOverviewGeneral,
  '设施通用':facilitiesGeeneral,
  '实时事件':reailTimeGeneral,
  '拥堵预警':congestionWarn,
  '气象预警':meteorologyWarn,
  '风险预警':riskWarn,
  'tunnel':tunnel,
  'bridge':bridge,
  'slope':slope,
  'serviceArea':serviceArea,
  'tollStation':stationG,
}
// 实时事件图标
export const realTimeEventIconObj={
  '交通事故':trafficaccident,
  '单车事故':trafficaccident,
  '两车事故':trafficaccident,
  '多车事故':trafficaccident,
  '车辆逆行':vehicleRreverse,
  '行人闯入':pedestrianCrossing,
  '异常停车':abnormalParking,
  '重点车辆':vehicleEntering,
  '滑坡':landslide,
  '火灾':fire,
  '抛洒物':throwingMaterials,
  // '枢纽':throwingMaterials,
  // '收费站':throwingMaterials,
  // '服务区':throwingMaterials,
}
// 获取图标的方法
// code 传入的对比字段  type从iconList要查找的字段 returndata从iconList要返回的字段 defaultIcon默认图标
export const getMarkerIcon = (code: any, type: string,returndata:string,defaultIcon:string) => {
  return iconList.find(item=>item[type]==code)?.[returndata]||defaultIconObj[defaultIcon]
}
// 实时事件图标
// code 传入的对比字段  type从iconList要查找的字段 returndata从iconList要返回的字段 defaultIcon默认图标
export const getEventMarkerIcon = (code: any, defaultIcon:string) => {
  return realTimeEventIconObj[code]||defaultIconObj[defaultIcon]
}

// code 传入的对比字段  type从iconList要查找的字段 returndata从iconList要返回的字段
export const getLabelColor = (code: any, type: string,returndata:string) => {
  return iconList.find(item=>item[type]==code)?.[returndata]||'red'
}
// code 传入的对比字段  type从iconList要查找的字段 returndata从iconList要返回的字段
export const getLabelText = (code: any, type: string,returndata:string) => {
  return iconList.find(item=>item[type]==code)?.[returndata]||code
}
// 获取icon 图标
export const getIcon =(item:any)=>{
  const key = item.attribute ? item.attribute : item.structureType
  return defaultIconObj[key]
}

// 导出常用图标
export {
  gantry,
  fan,
  meteorological,
  lighting,
  board,
  indicator,
  camera,
  hub,
  serviceArea,
  slope,
  stationG,
  realTimeAlarm,
  operatingVehicle
};
// // 导入图标
// import specialRoadTypeImg from '@/assets/bdMap/type1.png'; // 引入本地图片
// import hubRoad from '@/assets/bdMap/hub.png'; // 南星枢纽
// import generalRoad from '@/assets/bdMap/generalRoad.png'; // 通用路段
// import tunnelImg from '@/assets/bdMap/tunnel.png'; // 隧道
// import bridgeImg from '@/assets/bdMap/bridge.png'; // 桥梁
// import slopeImg from '@/assets/bdMap/slope.png'; // 边坡
// import videoAlarm1 from '@/assets/bdMap/videoAlarm-1.png'; // 引入本地图片
// import trafficImg from '@/assets/img/police/traffic.png'; // 引入本地图片
// import generalEvent from '@/assets/bdMap/generalEvent.png'; // 事件通用图片
// // 摄像头
// import cameraFailureGreen from '@/assets/bdMap/cameraFailureGreen.png'; // 引入本地图片
// import cameraFailureRed from '@/assets/bdMap/cameraFailureRed.png'; // 引入本地图片
// import cameraFailureYellow from '@/assets/bdMap/cameraFailureYellow.png'; // 引入本地图片
// // 雷达
// import aimFailureGreen from '@/assets/bdMap/aimG.png'; // 引入本地图片
// import aimFailureRed from '@/assets/bdMap/aimR.png'; // 引入本地图片
// import aimFailureYellow from '@/assets/bdMap/aimFailureYellow.png'; // 引入本地图片
// // 机电设备
// // 门架
// import GantryFailureGreen from '@/assets/bdMap/GantryFailureGreen.png'; // 引入本地图片
// import GantryFailureRed from '@/assets/bdMap/GantryFailureRed.png'; // 引入本地图片
// import GantryFailureYellow from '@/assets/bdMap/GantryFailureYellow.png'; // 引入本地图片
// // 可变情报板
// import IntelligenceBoardG from '@/assets/bdMap/IntelligenceBoardG.png'; // 引入本地图片
// import IntelligenceBoardR from '@/assets/bdMap/IntelligenceBoardR.png'; // 引入本地图片
// import IntelligenceBoardY from '@/assets/bdMap/IntelligenceBoardY.png'; // 引入本地图片
// // 车道指示器
// import LaneIndicatorG from '@/assets/bdMap/universaG.png'; // 引入本地图片
// import LaneIndicatorR from '@/assets/bdMap/laneIndicatorR.png'; // 引入本地图片
// import LaneIndicatorY from '@/assets/bdMap/laneIndicatorY.png'; // 引入本地图片
// // 风机
// import fanG from '@/assets/bdMap/fanG.png'; // 引入本地图片
// import fanR from '@/assets/bdMap/fanR.png'; // 引入本地图片
// import fanY from '@/assets/bdMap/fanY.png'; // 引入本地图片
// // 气象监测点
// import weatherG from '@/assets/bdMap/weatherG.png'; // 引入本地图片
// import weatherR from '@/assets/bdMap/weatherR.png'; // 引入本地图片
// import weatherY from '@/assets/bdMap/weatherY.png'; // 引入本地图片
// // 照明
// import fanLightingG from '@/assets/bdMap/fanLightingG.png'; // 引入本地图片
// import fanLightingR from '@/assets/bdMap/fanLightingR.png'; // 引入本地图片
// import fanLightingY from '@/assets/bdMap/fanLightingY.png'; // 引入本地图片
// // 通用
// import universaG from '@/assets/bdMap/universaG.png'; // 引入本地图片
// import universaR from '@/assets/bdMap/universaR.png'; // 引入本地图片
// import universaY from '@/assets/bdMap/universaY.png'; // 引入本地图片
// // 应急工单
// import rescue from '@/assets/bdMap/rescue.png'; // 引入本地图片
// import patrol from '@/assets/bdMap/patrol.png'; // 引入本地图片
// import maintain from '@/assets/bdMap/maintain.png'; // 引入本地图片
// import outsourcing from '@/assets/bdMap/outsourcing.png'; // 引入本地图片
// // 缺陷联系工单
// import disease from '@/assets/bdMap/disease.png'; // 引入本地图片
// import fault from '@/assets/bdMap/fault.png'; // 引入本地图片

// import workerGeneral from '@/assets/bdMap/workerGeneral.png'; // 引入本地图片
// // 运营人员
// import personY from '@/assets/bdMap/personY.png'; // 引入本地图片
// import personG from '@/assets/bdMap/personG.png'; // 引入本地图片
// // 运营车辆
// import trailerG from '@/assets/bdMap/trailerG.png'; // 引入本地图片
// import trailerY from '@/assets/bdMap/trailerY.png'; // 引入本地图片
// import patrolCarG from '@/assets/bdMap/patrolCarG.png'; // 引入本地图片
// import patrolCarY from '@/assets/bdMap/patrolCarY.png'; // 引入本地图片
// import generalCarG from '@/assets/bdMap/generalCarG.png'; // 引入本地图片
// import generalCarY from '@/assets/bdMap/generalCarY.png'; // 引入本地图片

// // 实时事件撒点
// import eventTypeAll from '@/assets/bdMap/generalEvent.png';//通用
// import eventType1 from '@/assets/bdMap/eventType1.png';//交通事故
// import eventType2 from '@/assets/bdMap/eventType2.png';//终点车辆驶入
// import eventType3 from '@/assets/bdMap/eventType3.png';//异常停车
// import eventType4 from '@/assets/bdMap/eventType4.png';//抛洒物
// import eventType5 from '@/assets/bdMap/eventType5.png';//火灾
// import eventType6 from '@/assets/bdMap/eventType6.png';//滑坡
// import eventType7 from '@/assets/bdMap/eventType7.png';//行人闯入
// import eventType8 from '@/assets/bdMap/eventType8.png';//车辆逆行

// // 实时报警 图标
// import equipmentFailureRed from '@/assets/bdMap/equipmentFailureRed.png';
// import equipmentFailureGreen from '@/assets/bdMap/equipmentFailureGreen.png';
// import equipmentFailureYellow from '@/assets/bdMap/equipmentFailureYellow.png';
// // 气象环境 温度 eteorologicalTempGreen
// import eteorologicalTempGreen from '@/assets/bdMap/eteorologicalTempGreen.png';
// import eteorologicalTempRed from '@/assets/bdMap/eteorologicalTempRed.png';
// import eteorologicalTempYellow from '@/assets/bdMap/eteorologicalTempYellow.png';
// // 边坡 土压力 slopeSoilRed
// import slopeSoilRed from '@/assets/bdMap/slopeSoilRed.png';
// import slopeSoilGreen from '@/assets/bdMap/slopeSoilGreen.png';
// import slopeSoilYellow from '@/assets/bdMap/slopeSoilYellow.png';
// // 电力系统 电压
// import powerSystemVoltageRed from '@/assets/bdMap/powerSystemVoltageRed.png';
// import powerSystemVoltageGreen from '@/assets/bdMap/powerSystemVoltageGreen.png';
// import powerSystemVoltageYellow from '@/assets/bdMap/powerSystemVoltageYellow.png';
// // 车辆类型
// import passengerCar from '@/assets/bdMap/passengerCar.png';//小客车
// import bus from '@/assets/bdMap/bus.png';//大客车
// import goodsTrain from '@/assets/bdMap/passengerCar.png';//货车


// // ... 其他图标导入

// // 图标映射配置
// export const iconMap = {
//   '视频报警': {
//     'facility_equipment_damage': generalEvent, // 设施设备损坏
//     'debris': eventType4,                    // 抛洒物
//     'traffic_accident': eventType1,          // 交通事故
//   },
//   '交通态势':{//congestion_warning_level
//     1:equipmentFailureRed,//严重拥堵
//     2:equipmentFailureGreen,//中度拥堵
//     3:equipmentFailureYellow,//轻度拥堵
//   },
//   '气象环境':{//meteorological_alarm_level
//     1:eteorologicalTempRed,
//     2:eteorologicalTempGreen,
//     3:eteorologicalTempYellow,
//     4:'',
//   },
//   '重点车辆':{//traffic_vehicles_type
//     'passenger_car':passengerCar,//小客车
//     'bus':bus,//大客车
//     'goods_train':goodsTrain,//货车
//     'other_car':generalCarG,//其他
//   },
//   '设备故障':{//device_operation_alarm_level 设备运行报警等级
//     1:equipmentFailureRed,
//     2:equipmentFailureGreen,
//     3:equipmentFailureYellow
//   },
//   '边坡安全':{//slope_alarm_level 边坡报警等级
//     1:slopeSoilRed,//一级
//     2:slopeSoilGreen,//二级
//     3:slopeSoilYellow//三级
//   },
//   '电力系统':{//power_alarm_level 电力报警等级
//     1:powerSystemVoltageRed,//一级
//     2:powerSystemVoltageGreen,//二级
//     3:powerSystemVoltageYellow//三级
//   },

//   '交通事件': {
//     'facility_equipment_damage': trafficImg, // 设施设备损坏
//     'debris': trafficImg,                    // 抛洒物
//     'traffic_accident': trafficImg,          // 交通事故
//   },
//   '特殊路段': {
//     'important_hub': specialRoadTypeImg,        // 重要枢纽
//     'tunnel': specialRoadTypeImg,              // 隧道
//     'bridge': specialRoadTypeImg,             // 桥梁
//     'continuous_steep_slope': specialRoadTypeImg,    // 连续长陡坡
//     'small_radius_curve': specialRoadTypeImg,            // 小半径曲线
//     'curved_slope_combination': specialRoadTypeImg,        // 弯坡组合
//     'special_climate_zone': specialRoadTypeImg,        // 特殊气候区
//   },
//   '摄像头': { //地图撒点用到
//     '1': cameraFailureGreen, // 正常
//     '2': cameraFailureRed, // 故障
//     '0': cameraFailureYellow, // 离线
//   },
//   '雷达瞄准': { //地图撒点用到
//     '1': aimFailureGreen, // 正常
//     '2': aimFailureRed, // 故障
//     '0': aimFailureYellow, // 离线
//   },
//   '门架': { //地图撒点用到
//     '1': GantryFailureGreen, // 正常
//     '2': GantryFailureRed, // 故障
//     '0': GantryFailureYellow, // 离线
//   },
//   '可变情报板':{
//     '1': IntelligenceBoardG, // 正常
//     '2': IntelligenceBoardR, // 故障
//     '0': IntelligenceBoardY, // 离线
//   },
//   '气象监测仪': {
//     '1': weatherG, // 正常
//     '2': weatherR, // 故障
//     '0': weatherY, // 离线
//   },
//   '照明':{
//     '1': fanLightingG, // 正常
//     '2': fanLightingR, // 故障
//     '0': fanLightingY, // 离线
//   },
//   '风机':{
//     '1': fanG, // 正常
//     '2': fanR, // 故障
//     '0': fanY, // 离线
//   },
//   '车道指示器': { //车道指示器
//     '1': LaneIndicatorG, // 正常
//     '2': LaneIndicatorR, // 故障
//     '0': LaneIndicatorY, // 离线
//   },
//   '实时事件':{
//     '交通事故':eventType1,
//     '重点车辆驶入':eventType2,
//     '异常停车':eventType3,
//     '抛洒物':eventType4,
//     '火灾':eventType5,
//     '滑坡':eventType6,
//     '行人闯入':eventType7,
//     '车辆逆行':eventType8
//   },
//   // 机电设备类型
//   'E_SP_SXJ': { //摄像头
//     '1': cameraFailureGreen, // 正常
//     '2': cameraFailureRed, // 故障
//     '0': cameraFailureYellow, // 离线
//   },
//   'E_SP_YSXJ': { //遥控摄像机
//     '1': cameraFailureGreen, // 正常
//     '2': cameraFailureRed, // 故障
//     '0': cameraFailureYellow, // 离线
//   },
//   'E_JT_BLD': { //雷达
//     '1': aimFailureGreen, // 正常
//     '2': aimFailureRed, // 故障
//     '0': aimFailureYellow, // 离线
//   },
//   'E_JT_MXP': { //门架
//     '1': GantryFailureGreen, // 正常
//     '2': GantryFailureRed, // 故障
//     '0': GantryFailureYellow, // 离线
//   },
//   'E_JT_ZSQ': { //车道指示器
//     '1': LaneIndicatorG, // 正常
//     '2': LaneIndicatorR, // 故障
//     '0': LaneIndicatorY, // 离线
//   },
//   'E_JT_BXB': { //可变情报板
//     '1': IntelligenceBoardG, // 正常
//     '2': IntelligenceBoardR, // 故障
//     '0': IntelligenceBoardY, // 离线
//   },
//   'E_TF_ZFJ': { //轴流风机
//     '1': fanG, // 正常
//     '2': fanR, // 故障
//     '0': fanY, // 离线
//   },
//   'E_TF_SFJ': { //射流风机
//     '1': fanG, // 正常
//     '2': fanR, // 故障
//     '0': fanY, // 离线
//   },
//   'E_TF_HFJ': { //混流风机
//     '1': fanG, // 正常
//     '2': fanR, // 故障
//     '0': fanY, // 离线
//   },
//   'E_TF_LFJ': { //离心风机
//     '1': fanG, // 正常
//     '2': fanR, // 故障
//     '0': fanY, // 离线
//   },
//   'E_HJ_QXY': { //气象检测仪
//     '1': weatherG, // 正常
//     '2': weatherR, // 故障
//     '0': weatherY, // 离线
//   },
//   // 工单
//   'em_rescue':rescue,
//   'em_inspection':patrol,
//   'em_maintain':maintain,
//   'em_external':outsourcing,
//   'facility_disease':disease,
//   'device_disease':fault,
//   '运营人员': { //地图撒点用到
//     '0': personG, // 空闲
//     '1': personY, // 工作中
//   },
//   // 'em_rescue':workerGeneral,
//   // ... 其他类型的映射
// };
// // 照明类型
// const lightingCode={
//   '1': fanLightingG, // 正常
//   '2': fanLightingR, // 故障
//   '0': fanLightingY, // 离线
// }
// // 通用类型
// const universaCode={
//   '1': universaG, // 正常
//   '2': universaR, // 故障
//   '0': universaY, // 离线
// }
// // 拖车类型
// const trailerCode={
//   '0': trailerG, // 正常
//   '1': trailerY, // 工作中
// }
// // 巡查车
// const patrolCarCode={
//   '0': patrolCarG, // 正常
//   '1': patrolCarY, // 工作中
// }
// // 通用车辆类型
// const generalCarCode={
//   '0': generalCarG, // 正常
//   '1': generalCarY, // 工作中
// }
// // 车道指示器
// const generalCode={
//   '0': universaG, // 正常
//   '1': universaG, // 工作中
//   // '0': generalCarG, // 正常
//   // '1': generalCarY, // 工作中
// }
// // 获取图标的方法
// export const getIcon = (item: any, tabType: string) => {
//   const deviceList = ['摄像头','雷达瞄准','门架','可变情报板','气象监测仪','照明','风机','车道指示器']
//   // console.log(item,tabType,'9999999999')
//   // if (tabType === '边坡安全') {
//   //   return iconMap[tabType][item.indexName][item.alertLevelNo];
//   // }
//   if (tabType === '边坡安全'||tabType === '设备故障' || tabType === '交通态势' || tabType === '电力系统' || tabType === '气象环境') {
//     return iconMap[tabType][item.alertLevelNo];
//   }
//   if (tabType === '视频报警') {
//     return iconMap[tabType][item.alertType];
//   }
//   if(tabType=='重点车辆'){
//     return iconMap[tabType][item.vehicleType];
//   }
//   if (['运营人员','运营车辆'].includes(item.cardType)&&tabType==='雷达瞄准') {
//     return iconMap[tabType][item.workStatus];
//   }
//   if(deviceList.includes(tabType)){
//     return iconMap[tabType][item.deviceState];
//   }
//   if (tabType==='机电设备') {
//     if(item.deviceTypeCode.startsWith('E_ZM_')){//以E_ZM_开头
//       return lightingCode[item.deviceState];
//     }else{
//       return iconMap[item.deviceTypeCode]?iconMap[item.deviceTypeCode][item.deviceState]:universaCode[item.deviceState];
//     }
//   } if (tabType==='应急工单') {
//     return iconMap[item.emergencyOrderClass]
//   }
//   if (tabType==='缺陷联系工单') {
//     return iconMap[item.type]
//   }
//   if (tabType==='运营人员') {
//     return iconMap[tabType][item.workStatus]
//   }
//   if (tabType==='运营车辆') {
//     return generalCarCode[item.workStatus];
//   }
//   if(tabType=='实时事件'){
//     // 单车事故 多车事故 交通事故 人车事故 等事故类型的用交通事故
//     if(item.eventCategoryName.includes('事故')){
//       return eventType1
//     }else{
//       return iconMap[tabType][item.eventCategoryName]||eventTypeAll
//     }
//   }
//   // 视频报警,交通态势  气象环境 重点车辆 设备故障 边坡安全  电力系统
//   // if(tabType === '边坡安全'){
//   //   return iconMap[tabType][item.alertLevelNo]
//   // }
//   // if(tabType === '设备故障' || tabType === '交通态势' || tabType === '电力系统' || tabType === '气象环境'){
//   //   return iconMap[tabType][item.alertLevelNo]
//   // }
//   // console.log(tabType,item)
// };
// export const tabs = [
//   { value: 'congestion', label: '拥堵长度',path:'/trafficSegment/congestionLength' },
//   { value: 'inTransitTraffic', label: '在途流辆',path:'/trafficSegment/vehNum' },
//   { value: 'trafficEvents', label: '交通事件' },
//   { value: 'alarmEvents', label: '报警事件' }
// ];
// // 工作状态 数据
// export const workStatus = [
//   {
//     title: '正常',
//     value: '-',
//     code:1
//   },
//   {
//     title: '故障',
//     value: '-',
//     code:2
//   },
//   {
//     title: '离线',
//     value: '-',
//     code:0
//   },
// ];
// export const tabs2 = [
//   { value: 'internetTraffic', label: '流量' },
//   { value: 'averageSpeed', label: '平均速度' },
// ];
// // 导出常用图标
// export {
//   specialRoadTypeImg,
//   tunnelImg,
//   bridgeImg,
//   slopeImg,
//   generalRoad,
//   hubRoad,
//   videoAlarm1,
//   generalEvent,
//   trafficImg
// };
