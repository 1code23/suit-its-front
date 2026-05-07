<template>
  <div class="legend-btn">
    <div class="btn-com" @click='handleClickBtn'>地图撒点</div>
    <div v-if='isShow' class="btn-content">
      <div v-for="(item,index) in dataList" :key='index'>
        <div class="title-text">{{item.title}}</div>
        <div class="check-box">
          <span :class="`btnCheck ${itemCon.isActive?'active':''}`" v-for="(itemCon,indexCon) in item.children" :key="indexCon" @click='handleClickBtnItem(itemCon)'>{{itemCon.title}}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang='ts' setup>
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { createPopWindow, removeDialog } from '@/views/intelHighway/MapPopupWindow/index'
import { ref,getCurrentInstance } from 'vue'
import lib from '@/views/intelHighway/utilsMap/lib'
import {getNameByCode} from '@/utils';
import { getMarkerIcon,getEventMarkerIcon,getIcon,getLabelColor,getLabelText,operatingVehicle,camera,gantry,board,meteorological,lighting,fan,indicator,realTimeAlarm,hub,stationG,serviceArea,slope } from '@/views/intelHighway/Components/iconConfig'
import {useLegendBtn} from './index'
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
import { formatEmergencyStartTime } from '@/utils/date';
import {deepEqual} from '@/utils/index'
const { app } = useStore();
const {getEmergencyHeatmapApi, getCongestionHeatmapApi, getDiseaseOrderHeatmapApi,removeHeatMap} = useLegendBtn()
import { ElMessage } from 'element-plus';
import {coordTransform} from "@/views/project/visualizedOperationScreen/hook/coordtransform";
const { wgs84tobd09 } = coordTransform();
const isShow = ref(false)
const activeList:any = ref([])
const dataList = ref([
  {
    title:'运营监测',
    children:[
      {
        title:'实时事件',
        code:'realTimeEvent',
        type:'opEmergency',//opEmergency/statisticsList
      },
      {
        title:'实时报警',
        code:'realTimeAlarm',
        type:'opAlert',//opAlert/list
      },
      {
        title:'未来报警',
        code:'futureAlarm',
      }
    ]
  }, {
    title:'设施总览',
    children:[
      {
        title:'隧道',
        code:'tunnel',
        type:'lineLayer',
      },
      {
        title:'桥梁',
        code:'bridge',
        type:'lineLayer',
      },
      {
        title:'边坡',
        code:'slope',
        type:'slope',
      }, {
        title:'枢纽',
        code:'hub',
        type:'hub',
      },
      {
        title:'收费站',
        code:'tollStation',
        type:'tollStation',
      },
      {
        title:'服务区',
        code:'serviceArea',
        type:'serviceArea',
      }
    ]
  }, {
    title:'设备总览',
    children:[
      {
        title:'摄像头',
        type:'equipmentOverview',
        code:'E_SP_YSXJ,E_SP_QJ,E_SP_GQS,E_SP_BQS,E_SP_QJS,E_SP_SXJ',
      },
      {
        title:'雷达',
        type:'equipmentOverview',
        code:'E_JT_BLD',
      },
      // {
      //   title:'门架',
      //   type:'equipmentOverview',
      //   code:'E_JT_XBZ_MXP',
      // },
      {
        title:'可变情报板',
        type:'equipmentOverview',
        code:'E_JT_XBZ,E_JT_XSB',
      },
      {
        title:'气象监测点',
        type:'equipmentOverview',
        code:'E_HJ_QXJCY',
      },
      {
        title:'照明',
        type:'equipmentOverview',
        code:"E_ZM_LD,E_ZM_ZZM",
      },
      {
        title:'风机',
        type:'equipmentOverview',
        code:'E_TF_ZFJ,E_TF_SFJ,E_TF_HFJ,E_TF_LFJ',
      },
      {
        title:'车道指示器',
        type:'equipmentOverview',
        code:'E_JT_ZSQ',
      }
    ]
  }, {
    title:'运营资源',
    children:[
      {
        title:'运营车辆',
        code:'operationsVehicle',
        type:'operationsVehicle',//operationsManagement/listVehicles
      },
      {
        title:'基地',
        code:'base',
        type:'base',
      }
    ]
  }, {
    title:'辅助决策',
    children:[
      {
        title:'事件热力图'
      },
      {
        title:'拥堵热力图'
      },
      {
        title:'路面病害'
      }, {
        title:'设备故障'
      },
    ]
  }
])
// 新增取消控制器
const tunnelController = ref<AbortController | null>(null)//隧道控制器
const bridgeController = ref<AbortController | null>(null)//桥梁控制器
const hubController = ref<AbortController | null>(null) // 新增枢纽控制器
const tollStationController = ref<AbortController | null>(null) // 新增收费站控制器
const serviceAreaController = ref<AbortController | null>(null) // 新增服务区控制器
const slopeController = ref<AbortController | null>(null)//边坡控制器
const congestionController = ref<AbortController | null>(null)//未来预警控制器
const dangerController = ref<AbortController | null>(null)//未来预警控制器
const weatherController = ref<AbortController | null>(null)//未来预警控制器
const emergencyController = ref<AbortController | null>(null)//实时事件控制器
const opAlertController = ref<AbortController | null>(null) // 实时报警控制器

const handleClickBtn = ()=>{
  isShow.value = !isShow.value
}
const handleClickBtnItem = (itemCon:any)=>{
  itemCon.isActive = !itemCon.isActive
 // 提取公共的取消请求逻辑到单独的函数
  const cancelRequests = () => {
    if(itemCon.code === 'tunnel' && tunnelController.value) {
      tunnelController.value.abort()
      tunnelController.value = null
    } else if(itemCon.code === 'bridge' && bridgeController.value) {
      bridgeController.value.abort()
      bridgeController.value = null
    } else if(itemCon.code === 'slope' && slopeController.value) {
      slopeController.value.abort()
      slopeController.value = null
    } else if(itemCon.code === 'tollStation' && tollStationController.value) {
      tollStationController.value.abort()
      slopeController.value = null
    }else if(itemCon.code === 'serviceArea' && serviceAreaController.value) {
      serviceAreaController.value.abort()
      slopeController.value = null
    }else if(itemCon.code === 'futureAlarm') {
      // 取消所有未来预警请求
      if(congestionController.value) {
        congestionController.value.abort()
        congestionController.value = null
      }
      if(dangerController.value) {
        dangerController.value.abort()
        dangerController.value = null
      }
      if(weatherController.value) {
        weatherController.value.abort()
        weatherController.value = null
      }
    } else if(itemCon.code === 'hub' && hubController.value) {
      hubController.value.abort()
      hubController.value = null
    } else if ((itemCon.code === 'realTimeEvent' || itemCon.type === 'opEmergency') && emergencyController.value) {
      emergencyController.value.abort()
      emergencyController.value = null
    } else if ((itemCon.code === 'realTimeAlarm' || itemCon.type === 'opAlert') && opAlertController.value) {
      opAlertController.value.abort()
      opAlertController.value = null
    }
  }
  // 当取消选中时，取消对应的请求
  if(!itemCon.isActive) {
    cancelRequests()
  }
  if(!activeList.value.length){
    if(itemCon.code=='tollStation'){//收费站
      getTollStationList(itemCon.code)
    }
    if(itemCon.code=='serviceArea'){//服务区
      getServiceAreaList(itemCon.code)
    }
    // if(itemCon.code=='slope'){//边坡
    // ElMessage.warning('边坡撒点开发中，敬请期待')
    // return
    // }
    if(itemCon.type&&itemCon.type=='equipmentOverview'&&itemCon.code){ //设备总览类型 获取撒点数据
      getDeviceList(itemCon.code)//
    }
    if(itemCon.type&&itemCon.type=='opEmergency'){ //实时事件 获取撒点数据
      getOpEmergencyList(itemCon.code)//
    }
    if(itemCon.type&&itemCon.code&&(itemCon.type=='opAlert')){ //实时报警 获取撒点数据
      getOpAlertList(itemCon.code)//
    }
    if(itemCon.type&&itemCon.type=='operationsVehicle'&&itemCon.code){ //车辆运营 获取撒点数据
      getOperationsVehicle(itemCon.code)//
    }
    if(itemCon.type&&itemCon.type=='lineLayer'&&itemCon.code){ //线路图层 获取线路数据
      getLineLayer(itemCon.code)//
    }
    if(itemCon.type&&itemCon.type=='hub'&&itemCon.code){ //设施总览 枢纽数据撒点
      getHubList(itemCon.code)//
    }
    if(itemCon.type&&itemCon.type=='slope'&&itemCon.code){ //设施总览 边坡数据撒点
      getSlopeList(itemCon.code)//
    }
    if(itemCon.type&&itemCon.type=='base'&&itemCon.code){ //基地数据撒点
      getOpStationList(itemCon.code)//
    }
    if(itemCon.code=='futureAlarm'){//未来预警
      getFutureAlarm(itemCon.code)
    }
    if(itemCon.title=='事件热力图'){
      getEmergencyHeatmapApi(itemCon.title)//事件热力图列表
    }
    if(itemCon.title=='拥堵热力图'){
      getCongestionHeatmapApi(itemCon.title)//拥堵热力图列表
    }
    if(itemCon.title=='路面病害'){
      getDiseaseOrderHeatmapApi('facility_disease',itemCon.title)
    }
    if(itemCon.title=='设备故障'){
      getDiseaseOrderHeatmapApi('device_disease',itemCon.title)
    }
    activeList.value.push(itemCon)
  }else{
    const exists = activeList.value.some((item:any)=>item.title==itemCon.title)
    if(exists){// 存在，删除对象
      const index = activeList.value.findIndex((item:any) => item.title === itemCon.title);
      activeList.value.splice(index, 1);
      cancelRequests() // 取消对应的请求
      if(itemCon.type&&itemCon.code&&(['opEmergency','equipmentOverview','opAlert','operationsVehicle','lineLayer','hub','serviceArea','tollStation','slope','base'].includes(itemCon.type))){ //设备总览类型 清除撒点
        // lib.MyMap?.removeMarkers(itemCon.code)
        if(itemCon.type=='equipmentOverview'){ //设备总览类型
          lib.MyMap?.removeCluster(itemCon.code) //聚合方法清除 指定
        }else if(itemCon.type=='opAlert'){
          lib.MyMap?.removeMarkers('op_alert_camera')//视频报警
          lib.MyMap?.removeMarkers('structure:now_congestion')//交通态势
          lib.MyMap?.removeMarkers('channel:QXZ')//气象环境
          lib.MyMap?.removeMarkers('op_alert_vehicle')//重点车辆
          lib.MyMap?.removeMarkers('channel:fault')//设备故障
          lib.MyMap?.removeMarkers('channel:BP')//边坡安全
          lib.MyMap?.removeMarkers('channel:BDS')//电力系统
        }else{
          lib.MyMap?.removeMarkers(itemCon.code)
        }
      }
      if(itemCon.code=='futureAlarm'){//清除未来预警
        lib.MyMap?.removeMarkers(itemCon.code+'拥堵预警')
        lib.MyMap?.removeMarkers(itemCon.code+'风险预警')
        lib.MyMap?.removeMarkers(itemCon.code+'气象预警')
      }
      if(itemCon.title=='事件热力图'||itemCon.title=='路面病害'||itemCon.title=='设备故障'){
        // lib.MyMap?.removeLineLayer('渐变线段上行')
        removeHeatMap(itemCon.title)
      }
    }else{//不存在添加
      if(itemCon.type&&itemCon.type=='equipmentOverview'&&itemCon.code){ //设备总览类型 获取撒点数据
      getDeviceList(itemCon.code)//
      }
      if(itemCon.type&&itemCon.type=='opEmergency'&&itemCon.code){ //实时事件 获取撒点数据
        getOpEmergencyList(itemCon.code)//
      }
      if(itemCon.type&&itemCon.code&&(itemCon.type=='opAlert')){ //实时报警和未来报警 获取撒点数据
       getOpAlertList(itemCon.code)//
      }
      if(itemCon.type&&itemCon.type=='operationsVehicle'&&itemCon.code){ //运营车辆 获取撒点数据
       getOperationsVehicle(itemCon.code)//
      }
      if(itemCon.type&&itemCon.type=='lineLayer'&&itemCon.code){ //线路图层 获取线路数据
        getLineLayer(itemCon.code)//
      }
      if(itemCon.type&&itemCon.type=='hub'&&itemCon.code){ //设施总览 枢纽数据撒点
        getHubList(itemCon.code)//
      }
      if(itemCon.type&&itemCon.type=='slope'&&itemCon.code){ //设施总览 边坡数据撒点
        getSlopeList(itemCon.code)//
      }
      if(itemCon.type&&itemCon.type=='tollStation'&&itemCon.code){ //设施总览 收费站数据撒点
        getTollStationList(itemCon.code)//
      }
      if(itemCon.type&&itemCon.type=='serviceArea'&&itemCon.code){ //设施总览 服务区数据撒点
        getServiceAreaList(itemCon.code)//
      }
      if(itemCon.type&&itemCon.type=='base'&&itemCon.code){ //设施总览 基地数据撒点
        getOpStationList(itemCon.code)//
      }
      if(itemCon.code=='futureAlarm'){//未来预警
        getFutureAlarm(itemCon.code)
      }
      if(itemCon.title=='事件热力图'){
        getEmergencyHeatmapApi(itemCon.title)//事件热力图列表
      }
      if(itemCon.title=='拥堵热力图'){
        getCongestionHeatmapApi(itemCon.title)//拥堵热力图列表
      }
      if(itemCon.title=='路面病害'){
        getDiseaseOrderHeatmapApi('facility_disease',itemCon.title)
      }
      if(itemCon.title=='设备故障'){
        getDiseaseOrderHeatmapApi('device_disease',itemCon.title)
      }
      activeList.value.push(itemCon)
    }
  }
}
// 获取设备列表
const getDeviceList = async(type:string)=>{
  let obj={
    currPage:1,pageSize:90000,params:{projectId:1,deviceCategoryCodes:type.includes(',')?type.split(','):[type]}
    // currPage:1,pageSize:90000,params:{projectId:1,deviceCategoryCodes:["E_SP_SXJ"]}
  }
  const api = await proxy.$api();
  const res = await api.api.opDiseaseOrderRelateRest.getDeviceList.request(obj);
  if(res && res.success){
    // 获取撒点信息start
    // let pointList=res.result.list.map((item:any)=>{
    //   return {
    //     lng:item.longitude,
    //     lat:item.latitude,
    //     iconSrc:getMarkerIcon(item.deviceCategoryCode,'code','icon','设备总览'),
    //     eventTypeList: ['click', 'mouseover', 'mouseout']
    //   }
    // })
    // lib.MyMap?.addMarkers(pointList,type,handleMarkerEvent,40,52);
    // let fakeData=res.result.list.map((item:any)=>{
    //   return {
    //     point:[item.longitude,item.latitude],
    //     properties:{
    //       lng:item.longitude||110.98091981967731,
    //       lat:item.latitude||22.42738893689284,
    //       // iconSrc:'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
    //       iconSrc:getMarkerIcon(item.deviceCategoryCode,'code','icon','设备总览'),
    //       title:item.deviceCategoryCode,
    //       type:'city-center'
    //     }
    //   }
    // })
    // 聚合方法二start
    let fakeData=res.result.list.filter((item:any)=>item.longitude&&item.latitude).map((item:any)=>{
        const arr = wgs84tobd09(Number(item.longitude), Number(item.latitude));
        return {
          type:'Feature',
          geometry:{
            type:'Point',
            coordinates:[arr[0],arr[1]]
          },
        properties:{
          name:item.deviceCategoryCode,
        }
      }
    })
    if(!fakeData.length){
      ElMessage.warning('暂无经纬度数据')
      return
    }
    lib.MyMap?.addClusterData(type,fakeData,{
      style:{
        width: 30,
        height: 41.875,
        // icon:'https://fuss10.elemecdn.com/1/34/19aa98b1fcb2781c4fba33d850549jpeg.jpeg'
        icon:getMarkerIcon(type,'code','icon','设备总览')
      },
    })
    // 聚合方法二end
    // 聚合方法一start
    // let fakeData=res.result.list.filter((item:any)=>item.longitude&&item.latitude).map((item:any)=>{
    //   return {
    //     lng:item.longitude,//110.98091981967731
    //     lat:item.latitude,//22.42738893689284
    //     iconUrl:getMarkerIcon(item.deviceCategoryCode,'code','icon','设备总览'),
    //     // type1: "Feature2" ,
    //   }
    // })
    // if(!fakeData.length){
    //   ElMessage.warning('暂无经纬度数据')
    //   return
    // }
    // lib.MyMap?.addClusterData(fakeData,type)
    // 聚合方法一end
  }
}
// 获取实时事件数据
const getOpEmergencyListOld = async(type:string)=>{
  let obj={
    params:{projectId:app.projectId,eventCategoryIds:[]}
  }
  const api = await proxy.$api();
  const res = await api.api.opEmergencyRest.statisticsList.request(obj);
  if(res && res.success){
    let pointList=res.result.list.map((item:any)=>{
      return {
        lng:item.mapPosition?item.mapPosition.split(',')[0]:'',
        lat:item.mapPosition?item.mapPosition.split(',')[1]:'',
        iconSrc:getEventMarkerIcon(item.eventCategoryName,'实时事件'),
        eventTypeList: ['click', 'mouseover', 'mouseout'],
        text:getLabelText(item.eventCategoryName,'title','title'),
        color:'darkRed',
      }
    })
    lib.MyMap?.addMarkers(pointList,type,handleMarkerEvent,40,52);
  }
}
const getOpEmergencyList = async (type: string) => {
  if (emergencyController.value) {
    emergencyController.value.abort()
    emergencyController.value = null
  }
  emergencyController.value = new AbortController()
  const { signal } = emergencyController.value

  const obj = { params: { projectId: app.projectId, eventCategoryIds: [] } }
  const api = await proxy.$api();
  try {
    const res = await api.api.opEmergencyRest.statisticsList.request(obj, { signal });
    if (res && res.success) {
      const pointList = res.result.list.map((item:any) => ({
        lng: item.mapPosition ? item.mapPosition.split(',')[0] : '',
        lat: item.mapPosition ? item.mapPosition.split(',')[1] : '',
        iconSrc: getEventMarkerIcon(item.eventCategoryName, '实时事件'),
        eventTypeList: ['click', 'mouseover', 'mouseout'],
        text: getLabelText(item.eventCategoryName, 'title', 'title'),
        color: 'darkRed',
      }))
      if (!pointList.length) return
      lib.MyMap?.addMarkers(pointList, type, handleMarkerEvent, 40, 52);
    }
  } catch (error: any) {
    if (error.name !== 'AbortError') throw error
  } finally {
    emergencyController.value = null
  }
}
// 获取实时报警数据
// const getOpAlertList = async(type:string|number)=>{
//   // opAlertTypeList('op_alert_camera')//视频报警
//   // opAlertTypeList('structure:now_congestion')//交通态势
//   // opAlertTypeList('channel:QXZ')//气象环境
//   // opAlertTypeList('op_alert_vehicle')//重点车辆
//   // opAlertTypeList('channel:fault')//设备故障
//   // opAlertTypeList('channel:BP')//边坡安全
//   // opAlertTypeList('channel:BDS')//电力系统
//   // 创建一个包含所有异步请求的数组
//   const promises = [
//     opAlertTypeList('op_alert_camera'), // 视频报警
//     opAlertTypeList('structure:now_congestion'), // 交通态势
//     opAlertTypeList('channel:QXZ'), // 气象环境
//     opAlertTypeList('op_alert_vehicle'), // 重点车辆
//     opAlertTypeList('channel:fault'), // 设备故障
//     opAlertTypeList('channel:BP'), // 边坡安全
//     opAlertTypeList('channel:BDS'), // 电力系统
//   ];
//   // 并行执行所有请求，并等待全部完成
//   try {
//     const results = await Promise.all(promises);
//     // console.log('所有请求已完成', results);
//     return results; // 返回按顺序排列的结果数组
//   } catch (error) {
//     // console.error('至少一个请求失败:', error);
//     throw error; // 传递错误给调用者
//   }
// }
// // 实时报警数据-视频报警
// const opAlertTypeList = async(sourceType:string)=>{
//   let obj={
//    params:{projectId:app.projectId,sourceType:sourceType,alertCategory: "now"}
//   }
//   const api = await proxy.$api();
//   const res = await api.api.opAlertRest.list.request(obj);
//   if(res && res.success){
//     let pointList=res.result.list.map((item:any)=>{
//       return {
//         lng:item.startLongitude||'',
//         lat:item.startLatitude||'',
//         iconSrc:realTimeAlarm,
//         eventTypeList: ['click', 'mouseover', 'mouseout'],
//         text:getRealAlarmname(item,sourceType),
//         // text:getNameByCode(item.alertType,'video_alarm_type'),
//         color:'red',
//       }
//     })
//     lib.MyMap?.addMarkers(pointList,sourceType,handleMarkerEvent,40,52);
//   }
// }
const getOpAlertList = async (type: string | number) => {
  if (opAlertController.value) {
    opAlertController.value.abort()
    opAlertController.value = null
  }
  opAlertController.value = new AbortController()
  const { signal } = opAlertController.value

  const promises = [
    opAlertTypeList('op_alert_camera', signal),
    opAlertTypeList('structure:now_congestion', signal),
    opAlertTypeList('channel:QXZ', signal),
    opAlertTypeList('op_alert_vehicle', signal),
    opAlertTypeList('channel:fault', signal),
    opAlertTypeList('channel:BP', signal),
    opAlertTypeList('channel:BDS', signal),
  ]
  try {
    await Promise.all(promises)
  } catch (error: any) {
    if (error.name !== 'AbortError') throw error
  } finally {
    opAlertController.value = null
  }
}
const opAlertTypeList = async (sourceType: string, signal?: AbortSignal) => {
  const obj = { params: { projectId: app.projectId, sourceType, alertCategory: 'now' } }
  const api = await proxy.$api();
  try {
    const res = await api.api.opAlertRest.list.request(obj, signal ? { signal } : undefined);
    if (res && res.success) {
      const pointList = res.result.list.map((item: any) => ({
        lng: item.startLongitude || '',
        lat: item.startLatitude || '',
        iconSrc: realTimeAlarm,
        eventTypeList: ['click', 'mouseover', 'mouseout'],
        text: getRealAlarmname(item, sourceType),
        color: 'red',
      }))
      if (!pointList.length) return
      lib.MyMap?.addMarkers(pointList, sourceType, handleMarkerEvent, 40, 52);
    }
  } catch (error: any) {
    if (error.name !== 'AbortError') throw error
  }
}
const getRealAlarmname=(item:any,sourceType:string)=>{
  if(sourceType=='op_alert_camera'){
    return getNameByCode(item.alertType,'video_alarm_type')
  }else if(['structure:now_congestion','channel:QXZ'].includes(sourceType)){
    return item.structureName
  }else if(['op_alert_vehicle'].includes(sourceType)){
    return '车牌号：'+item.vehiclePlate||''
  }else if(['channel:BP','channel:fault'].includes(sourceType)){
    return item.structureName.substring(item.structureName.lastIndexOf('_')+1)
  }else if(['channel:BDS'].includes(sourceType)){
    return item.subTitle || 'A相电压'
  }
}
// 获取运营车辆数据
const getOperationsVehicle = async(type:string|number)=>{
  let obj={currPage:1,pageSize:90000,params:{projectId:app.projectId}}
  const api = await proxy.$api();
  const res = await api.api.operationsManagementRest.listVehicles.request(obj);
  if(res && res.success){
    let pointList=res.result.list.map((item:any)=>{
      return {
        lng:item.longitude,
        lat:item.latitude,
        iconSrc:operatingVehicle,
        eventTypeList: ['click', 'mouseover', 'mouseout'],
        text:'运营车辆',
        color:'red',
        // labelText:'运营车辆',
        // labelColor:'red',
      }
    }).filter((item: any) => item.lng && item.lat)
    lib.MyMap?.addMarkers(pointList,type,handleMarkerEvent,40,52);
  }
}
// 获取线路数据
const getLineLayer = async(code:string|number)=>{
   // 只取消当前 code 对应的请求
  if(code === 'tunnel' && tunnelController.value) {
    tunnelController.value.abort()
    tunnelController.value = null
  } else if(code === 'bridge' && bridgeController.value) {
    bridgeController.value.abort()
    bridgeController.value = null
  }
  const api = await proxy.$api();
  const res = await api.api.structureRest.listAll.request({ attribute: code,projectId: app.projectId,structureType: 'section'});
  if (res && res.success) {
    let ids=res.result.flatMap(item => item.id ?? []);
    if(ids.length<=0){
      ElMessage.warning('暂无数据')
      return
    }
   getStructureMileagePathByIds(res.result,ids,code)||[]
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 获取设施总览经纬度
const getStructureMileagePathByIds = async (list:any,val: number[],code)=>{
  const api = await proxy.$api();
  // 只为当前 code 创建 controller
  let signal: AbortSignal | undefined = undefined;
  if(code === 'tunnel') {
    tunnelController.value = new AbortController()
    signal = tunnelController.value.signal
  } else if(code === 'bridge') {
    bridgeController.value = new AbortController()
    signal = bridgeController.value.signal
  } else if(code === 'slope') {
    slopeController.value = new AbortController()
    signal = slopeController.value.signal
  } else if(code === 'hub') {
    hubController.value = new AbortController()
    signal = hubController.value.signal
  } else if(code === 'tollStation') {
    tollStationController.value = new AbortController()
    signal = tollStationController.value.signal
  }else if(code === 'serviceArea') {
    serviceAreaController.value = new AbortController()
    signal = serviceAreaController.value.signal
  }
  try {
    const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(val, {signal})
    if(res.success){
      processHandleArr(list,res.result,code)
    } else {
      if (res) ElMessage.error(res.message);
    }
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.log('请求已取消')
    } else {
      // ElMessage.error('获取数据失败：' + error.message);
    }
  }
}
// 处理经纬度字段
function processHandleArr(handleArr, mileageList,code) {
  let arr= handleArr.map(item => {
    // 从mileageList中查找匹配的id
    const mileageItem = mileageList[item.id];
    if (mileageItem && mileageItem.length > 0 && mileageItem[0].path && mileageItem[0].path.length > 0) {
      // 存在匹配数据，提取经纬度
      const firstPath = mileageItem[0].path[0];
      return {
        ...item,
        lng: firstPath.longitude,
        lat: firstPath.latitude,
        iconSrc:getIcon(item),
        eventTypeList: ['click', 'mouseover', 'mouseout'],
        text:item.name,
        color:'green',
      };
    } else {
      // 不存在匹配数据，添加空值
      return {
        ...item,
        lng: '',
        lat: ''
      };
    }
  });
  lib.MyMap?.addMarkers(arr.filter(ite=>ite.lng&&ite.lat),code,handleMarkerEvent,40,52)
}
// 获取枢纽数据
const getHubList = async(code:string)=>{
  const api = await proxy.$api();
  const res = await api.api.trafficSegmentRest.list.request({params:{projectId:app.projectId,trafficSegmentIds:[1]}});
  if (res && res.success) {
    let roadList
    let filterRoadList
    filterRoadList=res.result.list
    roadList = (filterRoadList || []).flatMap(item =>
      (item.trafficSegmentStructureList || []).map(structureItem => ({
        ...structureItem,
      }))
    );
    let ids=roadList.map(item=>item.structureId)
    if(ids.length>0){
      if(hubController.value) hubController.value.abort(); // 取消枢纽接口请求
      getMileagePathByIds(ids[0],code)
    }else{
      ElMessage.warning('暂无经纬度数据')
    }
    //  let pointList=res.result.list.map((item:any)=>{
    //   return {
    //     lng:Number(item.longitude),
    //     lat:Number(item.latitude),
    //     iconSrc:hub,
    //     // labelText:item.name,
    //     // labelColor:'red',
    //     eventTypeList: ['click', 'mouseover', 'mouseout'],
    //     text:item.name,
    //     color:'green'
    //   }
    // })
    // lib.MyMap?.addMarkers(pointList,code,handleMarkerEvent,40,52);
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 获取枢纽经纬度数据
const getMileagePathByIds=async(val,code)=>{
  const api = await proxy.$api();
  // 枢纽单独控制器
  hubController.value = new AbortController();
  const { signal } = hubController.value;
  const resRoad = await api.api.trafficStructureRest.getStructureMileagePathByIds.request([val], {signal});
  if(!resRoad.success){
    ElMessage.error(resRoad.message)
    return
  }
  if(!resRoad.result){
    ElMessage.error('路段暂无经纬度数据')
    return
  }
  let arr=resRoad.result[val]
  if(arr.length<=0){
    ElMessage.error('路段暂无经纬度数据')
    return
  }
  let obj=arr[0].path.length>0?arr[0].path[0]:''
  if(!obj){
    ElMessage.error('路段暂无经纬度数据')
    return
  }
  let pointList=[{
    lng:obj.longitude||'',
    lat:obj.latitude||'',
    iconSrc:hub,
    eventTypeList: ['click', 'mouseover', 'mouseout'],
    text:'南星枢纽',
    color:'green'
  }]
  lib.MyMap?.addMarkers(pointList,code,handleMarkerEvent,40,52);
}

// 获取收费站空间数据
const getTollStationList=async(code: string)=>{
  const api = await proxy.$api();
  const res = await api.api.structureRest.listAll.request({projectId:app.projectId,structureType: "toll_station"});
  if (res && res.success) {
    let ids=res.result.flatMap(item => item.id ?? []);
    if(ids.length<=0){
      ElMessage.warning('暂无数据')
      return
    } else {
      let pointList=res.result.map((item:any)=>{
        return {
          lng:Number(item.longitude),
          lat:Number(item.latitude),
          iconSrc:stationG,
          // labelText:item.name,
          // labelColor:'red',
          eventTypeList: ['click', 'mouseover', 'mouseout'],
          text:item.name,
          color:'green'
        }
      })
      lib.MyMap?.addMarkers(pointList,code,handleMarkerEvent,40,52);
    }
    // getStructureMileagePathByIds(res.result,ids,code)||[]
  } else {
    if (res) ElMessage.error(res.message);
  }
}

// 获取服务区空间数据
const getServiceAreaList=async(code: string)=>{
  const api = await proxy.$api();
  const res = await api.api.structureRest.listAll.request({projectId:app.projectId,structureType: "service_area"});
  if (res && res.success) {
    let ids=res.result.flatMap(item => item.id ?? []);
    if(ids.length<=0){
      ElMessage.warning('暂无数据')
      return
    } else {
      let pointList=res.result.map((item:any)=>{
        return {
          lng:Number(item.longitude),
          lat:Number(item.latitude),
          iconSrc:serviceArea,
          // labelText:item.name,
          // labelColor:'red',
          eventTypeList: ['click', 'mouseover', 'mouseout'],
          text:item.name,
          color:'green'
        }
      })
      lib.MyMap?.addMarkers(pointList,code,handleMarkerEvent,40,52);
    }
    // getStructureMileagePathByIds(res.result,ids,code)||[]
  } else {
    if (res) ElMessage.error(res.message);
  }
}

// 获取边坡数据
const getSlopeList = async(code:string)=>{
  const api = await proxy.$api();
  const res = await api.api.structureRest.listAll.request({projectId:app.projectId,structureType: "slope"});
  if (res && res.success) {
    let ids=res.result.flatMap(item => item.id ?? []);
    if(ids.length<=0){
      ElMessage.warning('暂无数据')
      return
    }
    getStructureMileagePathByIds(res.result,ids,code)||[]
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 获取基地数据
const getOpStationList = async(code:string)=>{
  const api = await proxy.$api();
  const res = await api.api.opStationRest.list.request({params:{projectId: app.projectId}});
  if (res && res.success) {
     let pointList=res.result.list.map((item:any)=>{
      return {
        lng:Number(item.longitude),
        lat:Number(item.latitude),
        iconSrc:hub,
        // labelText:item.name,
        // labelColor:'red',
        eventTypeList: ['click', 'mouseover', 'mouseout'],
        text:item.name,
        color:'green'
      }
    })
    lib.MyMap?.addMarkers(pointList,code,handleMarkerEvent,40,52);
  } else {
    if (res) ElMessage.error(res.message);
  }
}

// #region 未来预警
const getFutureAlarm = async(code:string|number)=>{
  opAlertRestListApi('structure:future_congestion',code)//拥堵预警
  opAlertRestListApi('structure:future_danger',code)//风险预警
  countAlertByFutureWeatherApi(code)// 气象预警
}
// 拥堵风险预警
const opAlertRestListApi = async(type:string,code:string|number)=>{
  // 根据类型选择对应的控制器
  const controller = type === 'structure:future_congestion' ? congestionController
                  : type === 'structure:future_danger' ? dangerController
                  : null

  if (controller && controller.value) {
    controller.value.abort()
    controller.value = null
  }

  if (controller) {
    controller.value = new AbortController()
    const { signal } = controller.value

    const obj = {
      params:{
        dealStatus:'unprocessed',
        projectId: app.projectId,
        sourceType:type,
        alertCategory: "future"
      }
    }
  const api = await proxy.$api();
  try {
      const res = await api.api.opAlertRest.list.request(obj, {signal});
      let pointList = res.result.list.map((item:any)=>{
        return {
          lng:item.startLongitude,
          lat:item.startLatitude,
          iconSrc:getIcon({attribute: type=='structure:future_congestion'?'拥堵预警':'风险预警'}),
          eventTypeList: ['click', 'mouseover', 'mouseout'],
          text:type=='structure:future_congestion'?'拥堵预警':'风险预警',
          color:'yellow',
        }
      })
      if(!pointList.length) return
      lib.MyMap?.addMarkers(pointList, `${code}${type=='structure:future_congestion'?'拥堵预警':'风险预警'}`,handleMarkerEvent,40,52);
    } catch (error: any) {
      if (error.name === 'AbortError') {
        console.log(`${type} 请求已取消`)
      } else {
        throw error
      }
    } finally {
      // 请求完成后重置控制器
      if (controller.value === controller.value) {
        controller.value = null
      }
    }
  }
}
// 气象预警
// const countAlertByFutureWeatherApi = async(code:string|number)=>{
//   // 先取消之前的请求
//   if (weatherController.value) {
//     weatherController.value.abort()
//     weatherController.value = null
//   }
//   weatherController.value = new AbortController()
//   const { signal } = weatherController.value

//   const obj ={
//     sortRule: '',
//     alertLevelNo: [],
//     dealStatus:'unprocessed',
//     projectId: app.projectId,
//     sourceType:'channel:future_weather',
//     text:'气象预警'
//   }
//   const api = await proxy.$api();
//   try {
//     const res = await api.api.trafficOpAlertRest.countAlertByFutureWeather.request(obj, {signal});
//     if (res && res.success) {
//       if(res.result.futureWeatherList&&res.result.futureWeatherList.length>0){
//         let params = res.result.futureWeatherList.map(item=>item.id)
//         getmarkData(params,res.result.futureWeatherList,code, weatherController.value)
//       }
//     } else {
//       if (res) ElMessage.error(res.message);
//     }
//   } catch (error: any) {
//     if (error.name === 'AbortError') {
//       console.log('气象预警请求已取消')
//     } else {
//       // ElMessage.error('获取数据失败：' + error.message);
//     }
//   } finally {
//     // 修复：直接重置控制器
//     weatherController.value = null
//   }
// }
const countAlertByFutureWeatherApi = async (code: string | number) => {
  // 先取消之前的请求
  if (weatherController.value) {
    weatherController.value.abort()
    weatherController.value = null
  }
  weatherController.value = new AbortController()
  const { signal } = weatherController.value

  const obj = {
    sortRule: '',
    alertLevelNo: [],
    dealStatus: 'unprocessed',
    projectId: app.projectId,
    sourceType: 'channel:future_weather',
    text: '气象预警'
  }
  const api = await proxy.$api();
  try {
    const res = await api.api.trafficOpAlertRest.countAlertByFutureWeather.request(obj, { signal });
    if (res && res.success) {
      if (res.result.futureWeatherList && res.result.futureWeatherList.length > 0) {
        let params = res.result.futureWeatherList.map(item => item.id)
        // 传递当前的控制器，确保子请求也能被取消
        await getmarkData(params, res.result.futureWeatherList, code, weatherController.value)
      }
    } else {
      if (res) ElMessage.error(res.message);
    }
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.log('气象预警请求已取消')
    } else {
      // ElMessage.error('获取数据失败：' + error.message);
    }
  } finally {
    // 只有在没有其他进行中的请求时才重置控制器
    if (weatherController.value && weatherController.value.signal.aborted) {
      weatherController.value = null
    }
  }
}
// 修改getmarkData函数，接收控制器参数
// const getmarkData=async(params,arr,key, controller: AbortController)=>{
//   try {
//     const api = await proxy.$api();
//     const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(params, {signal:controller.signal});
//     if(!res.success){
//       ElMessage.error(res.message)
//       return
//     }
//     if(res.success&&Object.keys(res.result).length===0||!res.result){
//       ElMessage.warning('路段暂无经纬度数据')
//       return
//     }
//     // 处理经纬度数据并添加到arr中
//     if (res.result && arr && arr.length > 0) {
//       arr.forEach(item => {
//         const id = item.id.toString();
//         if (res.result[id] && res.result[id].length > 0 && res.result[id][0].path && res.result[id][0].path.length > 0) {
//           const firstPoint = res.result[id][0].path[0];
//           item.lat = firstPoint.latitude;
//           item.lng = firstPoint.longitude;
//           item.iconSrc= getIcon('气象预警');
//           item.text='气象预警';
//           item.color='yellow'
//           item.eventTypeList= ['click', 'mouseover', 'mouseout']
//         }
//       });
//       lib.MyMap?.addMarkers(arr, `${key}气象预警`,handleMarkerEvent,40,52);
//     }
//   } catch (error: any) {
//     if (error.name === 'AbortError') {
//       console.log('气象预警子请求已取消')
//     } else {
//       // ElMessage.error('获取数据失败，请重试。');
//     }
//   }
// }
const getmarkData = async (params, arr, key, controller: AbortController) => {
  try {
    const api = await proxy.$api();
    const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(params, { signal: controller.signal });
    if (!res.success) {
      ElMessage.error(res.message)
      return
    }
    if (res.success && Object.keys(res.result).length === 0 || !res.result) {
      ElMessage.warning('路段暂无经纬度数据')
      return
    }
    // 处理经纬度数据并添加到arr中
    if (res.result && arr && arr.length > 0) {
      arr.forEach(item => {
        const id = item.id.toString();
        if (res.result[id] && res.result[id].length > 0 && res.result[id][0].path && res.result[id][0].path.length > 0) {
          const firstPoint = res.result[id][0].path[0];
          item.lat = firstPoint.latitude;
          item.lng = firstPoint.longitude;
          item.iconSrc = getIcon({attribute: '气象预警'});
          item.text = '气象预警';
          item.color = 'yellow'
          item.eventTypeList = ['click', 'mouseover', 'mouseout']
        }
      });
      lib.MyMap?.addMarkers(arr, `${key}气象预警`, handleMarkerEvent, 40, 52);
    }
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.log('气象预警子请求已取消')
    } else {
      // ElMessage.error('获取数据失败，请重试。');
    }
  }
}
// #endregion 未来预警

// 撒点事件 悬浮 事件
const handleMarkerEvent = (pointer:any,eventType:string)=>{
  const arr = wgs84tobd09(Number(pointer.lng), Number(pointer.lat));
  const pt = new BMapGL.Point(arr[0], arr[1]);
  const pixel = lib.MyMap.getInstance().pointToPixel(pt);
  switch(eventType){
    case 'mouseover':
      createPopWindow(
        'PopMap', // DiseaseDetailsNotSent 未派单 DiseaseDetailsSend 派单
        {
          tag: 'PopMap',
          style:{
            position: 'absolute',
            transform: 'translateX(-50%)',
            left: `${pixel.x}px`, // 信息窗的宽度/2, 居中显示
            top:`${pixel.y - 60}px`,
            zIndex: 1000,
          },
          top: '90px',
          zIndex: 99999
        },
        {text:pointer.text||'暂无数据',class:pointer?.color||'yellow'}
      )
      break;
    case 'mouseout':
      removeDialog('PopMap')
      break;
  }
}
onUnmounted(()=>{
  if(tunnelController.value) tunnelController.value.abort()
  if(bridgeController.value) bridgeController.value.abort()
  if(hubController.value) hubController.value.abort()
  if(slopeController.value) slopeController.value.abort()
  if(congestionController.value) congestionController.value.abort()
  if(dangerController.value) dangerController.value.abort()
  if(weatherController.value) weatherController.value.abort()
  if(emergencyController.value) emergencyController.value.abort()
  if(opAlertController.value) opAlertController.value.abort()
  lib.MyMap.removeAllMarkers() // 清除所有撒点

})
</script>

<style lang='scss' scoped>
.legend-btn{
  position: absolute;
  top: 0;
  z-index: 2;
  right: 10px;
  .btn-com{
    float: right;
    width: 76px;
    height: 35px;
    line-height: 35px;
    text-align: center;
    cursor: pointer;
    background: url('@/assets/images/intelHighway/panelCom/legendBtn.png') no-repeat center;
  }
  .btn-content{
    padding-left: 10px;
    padding-bottom: 20px;
    padding-top:5px;
    margin-top: 42px;
    width: 300px;
    min-height: 424px;
    background: radial-gradient( 0% 54% at 16% 93%, #34BBFF 0%, rgba(0,43,83,0) 100%), rgba(1,49,81,0.8);
    box-shadow: inset 0px 0px 10px 2px rgba(29,68,119,0.3);
    border-radius: 3px 3px 3px 3px;
    border: 1px solid #14466B;
    .title-text{
      margin-top: 15px;
      &::before{
        content: '';
        display: inline-block;
        width: 3px;
        height: 13px;
        margin-right: 8px;
        background: #18FEDF;
        border-radius: 0px 0px 0px 0px;
      }
    }
    .check-box{
      display: flex;
      flex-wrap: wrap;
    }
    .btnCheck{
      cursor: pointer;
      display: inline-block;
      width: 63px;
      height: 23px;
      line-height: 23px;
      background: linear-gradient( 180deg, #0B4976 0%, #052E4C 37%, #052E4C 69%, #0B4976 100%);
      border-radius: 2px 2px 2px 2px;
      border: 1px solid #094C7A;

      font-family: PingFang SC, PingFang SC;
      font-weight: 400;
      font-size: 12px;
      color: #9AD6FF;
      text-align: center;
      font-style: normal;
      text-transform: none;
      margin-right: 8px;
      margin-top: 8px;
      &.active{
        background: linear-gradient( 180deg, #00EAFF 0%, #077E89 37%, #068F9B 69%, #00EAFF 100%);
        border-radius: 2px 2px 2px 2px;
        border: 1px solid #00FFF2;
        color: #00FFF2;
      }
    }
  }
}
</style>
