/*
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-06-09 15:10:45
 * @Description:
 * @FilePath: \suit-its-front-yangxin\src\views\project\visualizedOperationScreen\businessModules\components\useAnalysisSetLine.ts
 * @LastEditTime: 2025-06-23 11:09:52
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
 */
import { type CascaderProps,ElMessage } from 'element-plus'
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { getProjectMileagePath } from '@/views/project/visualizedOperationScreen/hook/cacheApiData';
import { groupBy } from 'lodash-es';
import useStore from '@/store';
export const useAnalysisSetLine = ()=>{
  const notifyBDMap: any = inject('notifyBDMap');
  const lineKeys:any = ref([])
  const {app} = useStore()
  const controller:any = new AbortController()
  let activeDialogItem:any = ""
  let activeDialogOpen:boolean = false

  // 绘制热力图线路
  async function getRoadData(list){
    clearLine()//清除线段
    const ids = list.map((item:any)=>item.id)
    const listMapCount = list.reduce((pre:any,cur:any)=>{
      cur.spatialUnitHeatmap.forEach((ele:any)=>{ele.directionId = cur.id})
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
      const hundredMIds = list
        .map((item: any) => item.spatialUnitHeatmap.map(it => it.id)).flat();
      // 过滤全路线数据,满足热力图中的百米空间id的数据留下
      const tempLineResult = result.map(item => item.path).flat().filter(item => hundredMIds.includes(item.structureId))

      if(tempLineResult.length > 0) {
        const lineResult = groupBy(tempLineResult, 'structureId')

        let arr:any[] = []
        // 以百米路段为单位画热力图线
        for (const lineResultKey in lineResult) {
          const line = lineResult[lineResultKey]
          const lineData = line.map((itemCon:any)=>[itemCon.longitude,itemCon.latitude])
          const lineColor =line.map((itemCon:any)=>getColor(objCount[itemCon.structureId]||0))

          notifyBDMap({
            operationType:MapOperationTypeEnum.ADD_LINE_LAYER_GRADIENT,
            data: [
              {
                geometry: {
                  type: 'LineString',
                  coordinates:lineData,
                },
              }
            ],
            key: `渐变线段${lineResultKey}上行`,
            props:{
              renderOrder:10,
              width:'8',
              color:lineColor,

            }
          })
          lineKeys.value.push(`渐变线段${lineResultKey}上行`)

          const listMapObj =  listMapCount.find((item:any) => item.id === Number(lineResultKey))
          const listItem = list.find((item:any)=>item.id === Number(listMapObj.directionId))
          arr = [
            ...arr,
            {
              geometry: {
                type: 'LineString',
                coordinates: lineData,
                item:{...listItem, hundredMId: lineResultKey}
              }
            }
          ]
        }

        // 额外画透明的线，为了实现点击事件
        if(arr.length > 0){
          notifyBDMap({
            operationType:MapOperationTypeEnum.ADD_LINE_LAYER_MAPVGL,
            key: `渐变线段上行`,
            data:arr,
            props:{
              renderOrder:1,
              color:'transparent',
              enablePicked: true, // 是否可以拾取
              selectedIndex: -1, // 选中项
              autoSelect: true, // 根据鼠标位置来自动设置选中项
              onClick: (e) => { // 点击事件
                const dataItem = e.dataItem
                if(dataItem){
                  const hundredMId = dataItem?.geometry?.item.hundredMId;
                  if(activeDialogItem === hundredMId && activeDialogOpen){
                    notifyBDMap({
                      source: 'linePopCon',
                      operationType: MapOperationTypeEnum.REMOVE_DIALOG,
                    });
                    activeDialogOpen = false
                  } else {
                    activeDialogItem = hundredMId
                    const item = dataItem?.geometry?.coordinates[Math.ceil(dataItem?.geometry?.coordinates.length/2)]
                    // 弹框
                    notifyBDMap({
                      source: 'linePopCon',
                      operationType: MapOperationTypeEnum.ADD_DIALOG,
                      dialogWidth:300,
                      data: {... dataItem?.geometry?.item,lng: item[0], lat: item[1] ,curDetailType:'linePopCon'}
                    });
                    activeDialogOpen = true
                  }
                }
              },
            }
          })
          lineKeys.value.push('渐变线段上行')
        }
      }
    } catch (error) {
      console.log(error)
    }
  }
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

  const clearLine=()=>{
    lineKeys.value.forEach((key:any)=>{
      notifyBDMap({
        operationType:MapOperationTypeEnum.REMOVE_LINE_LAYER,
        key:key
      })
    })
    lineKeys.value = []
  }

  onUnmounted(()=>{
    if (controller) controller.abort()

    notifyBDMap({
      source: 'linePopCon',
      operationType: MapOperationTypeEnum.REMOVE_DIALOG,
    });
    activeDialogItem = ''
    clearLine()
  })

  return {
    getRoadData
  }
}
