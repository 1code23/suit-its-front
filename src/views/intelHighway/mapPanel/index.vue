<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-05-20 14:26:03
 * @Description:
 * @FilePath: \suit-its-front\src\views\intelHighway\mapPanel\index.vue
 * @LastEditTime: 2025-06-06 16:37:49
 * @LastEditors: tianmengxue 3117180756@qq.com
 *
-->
<template>
  <div class="map-panel" id='mapPanel'></div>
</template>

<script setup lang="ts">
// import {useMapPanel} from './useMapPanel.ts'
// useMapPanel()
import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineData';
import MyMap from '@/views/intelHighway/utilsMap/useBaiduMap'
import lib from '@/views/intelHighway/utilsMap/lib'

import hub  from '@/assets/images/intelHighway/map/hub.png'//枢纽
import station  from '@/assets/images/intelHighway/map/station.png'//收费站
// import daCopy from '../utilsMap/daCopy.json';
// import bdData from '../utilsMap/da.json';
import bdData from '../utilsMap/daCopy.json';
import { getProjectMileagePath } from '@/views/project/visualizedOperationScreen/hook/cacheApiData';
import useStore from '@/store';
const { app } = useStore();
const { proxy }: any = getCurrentInstance();
  // 绘制整体项目线路
const addProjectLineLayer = async () => {
  const result = await getProjectMileagePath(Number(app.projectId))
  if(result && result.length > 0) {
    const options = handleBDLineData(result, '整个阳信高速线路绘制')
    const { operationType, key, data, source, dialogWidth, handleEvent } = options;
    // 具体绘制方法
    const obj=JSON.parse(JSON.stringify(options))
    obj.lineStyle.gradientColors=['#ff0000', '#ffff00', '#00ff00']

    lib.MyMap.addLineLayer(data,key,obj);
  }
}
const setPoint=()=>{
  const pointList:any = [
    {
      lng:'110.98091981967731',
      lat:'22.42738893689284',
      iconSrc:station,
      labelText:'收费站',
      labelColor:'yellow',
      eventTypeList: ['click', 'mouseover', 'mouseout']
    },{
      lng:'111.44995813972801',
      lat:'22.302987539949214',
      iconSrc:hub,
      labelText:'南星枢纽',
      labelColor:'green',
      eventTypeList: ['click', 'mouseover', 'mouseout']
    }
  ]
  lib.MyMap?.addMarkers(pointList, '撒点', undefined, 40, 52);
}
const addClusterData=(bdData:any)=>{
  // 方法二start
  lib.MyMap?.addClusterData("toilet",bdData,{
    style:{
      width: 26,
      height: 26,
      icon:'https://fuss10.elemecdn.com/1/34/19aa98b1fcb2781c4fba33d850549jpeg.jpeg'
    },
  })
  // 方法二end
  // lib.MyMap?.addClusterData(bdData,'testKey')
}
onMounted(()=>{
  lib.MyMap = new MyMap('mapPanel')
  // setPoint()//撒点
  addProjectLineLayer()//画线
  // addClusterData(bdData)//聚合
})
onBeforeUnmount(()=>{
  lib.MyMap?.removeLineLayer('整个阳信高速线路绘制')
})
</script>

<style lang='scss' scoped>
.map-panel{
  position: absolute;
  z-index: 0;
  // width:1920px;
  // height: 1080px;
  width: 100%;
  height: 100%;
}
</style>
<style lang='scss'>
// @keyframes float {
//   0%, 100% {
//     transform: translateY(0);
//   }
//   50% {
//     transform: translateY(-10px);
//   }
// }

// .floating-marker {
//   animation: float 2s infinite;
// }
</style>
