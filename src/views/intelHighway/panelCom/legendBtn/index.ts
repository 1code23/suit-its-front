// import {getCurrentInstance} from 'vue'
import useStore from '@/store';
import { ElMessage } from 'element-plus';
import lib from '@/views/intelHighway/utilsMap/lib'
import { getProjectMileagePath } from '@/views/project/visualizedOperationScreen/hook/cacheApiData';
import { groupBy } from 'lodash-es';
export const useLegendBtn = ()=>{
  const { proxy }: any = getCurrentInstance();
  const {app} = useStore()
  const lineKeys = new Map()
  const controllers:any = new Map()
  // 多个id 获取所有线路 params
  async function getRoadData(list:any[],type:string,signal?: AbortSignal){

    const ids = list.map((item:any)=>item.id)
    const listMapCount = list.reduce((pre:any,cur:any)=>{
      pre = [...pre,...cur.spatialUnitHeatmap]
      return pre
    },[])
    const objCount = listMapCount.reduce((pre:any,cur:any)=>{
      cur.id&&(pre[cur.id] = cur.countNum)
      return pre
    },{})
    try {
      // 获取全路线数据
      const result = await getProjectMileagePath(Number(app.projectId));
      // 获取热力图中所有路段的百米空间数据
      const hundredMIds = list.map((item: any) => item.spatialUnitHeatmap.map(it => it.id)).flat();
      // 过滤全路线数据,满足热力图中的百米空间id的数据留下
      const tempLineResult = result.map(item => item.path).flat().filter(item => hundredMIds.includes(item.structureId))

      if(tempLineResult.length > 0) {
        const lineResult = groupBy(tempLineResult, 'structureId')
        let arr:any[] = []
        let listKeyArr:any[] = []
        // 以百米路段为单位画热力图线
        for (const lineResultKey in lineResult) {
          const line = lineResult[lineResultKey]
          const lineData = line.map((itemCon:any)=>[itemCon.longitude,itemCon.latitude])
          const lineColor =line.map((itemCon:any)=>getColor(objCount[itemCon.structureId]||0))

          const data = [
            {
              geometry: {
                type: 'LineString',
                coordinates:lineData,
              },
            }
          ]
          lib.MyMap.addLineLayerGradient(data,`${type}渐变线段${lineResultKey}上行`,{
            width:'8',
            color:lineColor,
          })
          listKeyArr.push(`${type}渐变线段${lineResultKey}上行`)
        }
        lineKeys.set(type,listKeyArr)
      }
    } catch (error) {
      console.log(error,'88888888888887')
      // ElMessage.error('获取数据失败，请重试。');
    }
  }
  // 线段上色
  const getColor = (num:any)=>{
    if(num<10){
      return '#63A103'
    }
    if(num>=10&&num<20){
      return '#ABCC78'
    }
    if(num>=20&&num<50){
      return '#FFFF00'
    }
    if(num>=50&&num<100){
      return '#F59A23'
    }
    if(num>=100&&num<150){
      return '#D9001B'
    }
    if(num>=150){
      return '#910012'
    }
  }

  // 移除热力图线段
  const removeHeatMap=(title:string)=>{

    const list = lineKeys.get(title)
    if(list){
      list.forEach((key:any)=>{
        lib.MyMap.removeLineLayer(key)
      })
      lineKeys.delete(title)
    }
    const con = controllers.get(title)
    console.log(controllers,'MMMMMMMMMMM')
    if(con) {
      con.abort()
      controllers.delete(title)
    }

    // // 取消画线接口请求
    // if(!controller){
    //   return
    // }
    // controller.abort();
  }
  // #region 事件热力图
  const getEmergencyHeatmapApi = async(title:string)=>{
    const controller:any = new AbortController()
    const { signal } = controller
    controllers.set(title,controller)

    const params = {
      currPage:1,
      pageSize:1000,
      params:{
        projectId:app.projectId,
        structureType: "direction",
        status: "event_processing"
      }
    }
    const api = await proxy.$api();
    const res = await api.api.trafficEmergencyRest.countEmergencyByStructure.request(params,{signal})
    if(res.success){
      getRoadData(res.result.list,title,signal)
    }
  }

  // 拥堵热力图
  const getCongestionHeatmapApi = async(title:string)=>{
    const controller:any = new AbortController()
    const { signal } = controller
    controllers.set(title,controller)

    const params = {
      currPage:1,
      pageSize:10000,
      params:{
        projectId:app.projectId,//项目id
        structureType: "direction",
        sourceType: "structure:now_congestion",
      }
    }
    const api = await proxy.$api();
    const res = await api.api.trafficOpAlertRest.countOpAlertByStructure.request(params,{signal})
    if(res.success){
      getRoadData(res.result.list,title,signal)
    }
  }

  // #endregion 事件热力图

  // #region 路面病害 和 设备故障
  const getDiseaseOrderHeatmapApi = async(diseaseOrderType:string,title:string)=>{
      const controller:any = new AbortController()
    const { signal } = controller
    controllers.set(title,controller)
    const params = {
      currPage:1,
      pageSize:1000,
      params:{
        projectId:app.projectId,
        structureType: "direction",
        /** 病害状态:em_unprocessed:待处置 em_processing:处置中 em_documentation:归档 em_discontinue:中止结束 */
        statusList: ["em_processing","em_unprocessed"],

        /** 查询病害类型:facility_disease：设施病害联系单、device_disease：设备故障联系单  */
        // diseaseOrderType:'facility_disease',
        diseaseOrderType,

      }
    }
    const api = await proxy.$api();
    const res = await api.api.trafficDiseaseOrderRest.countDiseaseOrderByStructure.request(params,{signal})
    if(res.success){
      getRoadData(res.result.list,title,signal)
    }
  }
  // #endregion 路面病害 和 设备故障



  return {
    getEmergencyHeatmapApi,//事件热力图
    getCongestionHeatmapApi, //拥堵热力图
    getDiseaseOrderHeatmapApi,//路面病害 和 设备故障
    removeHeatMap,//移除热力图线段
  }
}
