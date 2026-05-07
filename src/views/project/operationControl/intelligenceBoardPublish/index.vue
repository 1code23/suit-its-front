<template>
  <div class="app-container">
    <MyCard title="可变情报发布">
      <div class="intelligence-board">
        <DisplayContent :id="`board${item.id}`" v-for="(item,index) in boardList" :key="index" :itemCon="item" style="display: none;"></DisplayContent>
        <div id="bdMap"></div>
      </div>
    </MyCard>
    <TopSearch ref="refTopSearch" @search="handleSearch" @handleCheckBox="handleCheckBox"/>
    <FooterBtn />
    <Drawer ref="drawerRef" @setListAll="setListAll" @handleSearch="()=>handleSearch(searchData)" @handleRemoveEventWaves="handleRemoveEventWaves"/>
  </div>
  </template>

  <script setup lang="ts">
  import useBaiduMap from '@/views/project/visualizedOperationScreen/components/useBaiduMap'
  import {Pointer} from "@/types/api/map/baidu";
  import {getCurrentInstance, provide, ref} from "vue";
  import Drawer from "./components/Drawer.vue";
  import TopSearch from "./components/TopSearch.vue";
  import FooterBtn from "./components/FooterBtn.vue";
  import { ElMessage } from 'element-plus';
  import useStore from "@/store";
  import aboard from "@/assets/bdMap/aboard.png";
  import type1 from "@/assets/bdMap/type1.png";
  import { getIcon} from '@/views/project/visualizedOperationScreen/components/iconConfig';
  import { CustomOverlay } from './customOverlay'

  const notifyVisualizedScreenWrap:any = inject('notifyVisualizedScreenWrap');
  const mapBaiduMethods = useBaiduMap('bdMap',{
    center: { lng: 111.63011, lat: 22.214669 },
    autoInit:true
  })
  const refTopSearch = ref()
  const xsbDeviceCode = "E_JT_XSB"
  declare const BMapGL: any;
  const { app ,user} = useStore();
  const {proxy}: any = getCurrentInstance();

  const equipmentList = ref<Array<any>>([])//设备列表
  const eventList = ref<any[]>([])//实时事件列表
  const eventPoint = ref<any>(null)//加入发布队列的事件

  const pointers = ref<Array<any>>([])
  const drawerRef = ref<any>(null)
  let currPointer = null as any
  const listAllList = ref([])//发布队列列表

  let searchData:any = ref({})
  provide('getBdMapRef', () => mapBaiduMethods)
  provide('getPointers', () => pointers.value)
  const boardList = ref<any[]>([])//情报板缩略
  const boardOverList = ref([])//情报板缩略图

  // 地图标点点击事件内容
  const addPointerClickEvent = (pointer: any) => {
    if(!pointer.marker) return
    pointer.marker.addEventListener("click", () => {
      //创建信息窗口
      let addDom = ''
      let preview = ''
      let relevanceDom = ''
      if (pointer.notEquipment) {
        relevanceDom = `<div id="relevanceQueue" class="relevanceQueue">关联至队列</div>`
      } else {
        preview = `<div id="commandPreview" class="commandPreview">预览</div>`
        if (pointer.isAdd) {
          addDom = `<div id="commandControl" class="commandControl">加入队列</div>`
        }else{
          addDom = `<div id="updateCommand" class="updateCommand">修改命令</div>`
        }
      }
      const sContent = `<div class='infoBox'>
       ${preview}
       ${addDom}
       ${relevanceDom}
       </div>`;
      var opts = {
        width: 75,
        offset: new BMapGL.Size(100, 140),
        customContent: sContent,
        enableMessage: false,
      };
      const infoWindow = new BMapGL.InfoWindow(sContent, opts);
      infoWindow.setStyle;
      pointer.marker.openInfoWindow(infoWindow);
      currPointer = pointer
      setTimeout(() => {
        infoWindowButtonClick(pointer)
      }, 100)
    })
  }

  // 地图标点弹出窗口按钮的监听事件
  const infoWindowButtonClick = (pointer: any) => {

    const previewDom = document.getElementById('commandPreview')
    const controlDom = document.getElementById('commandControl')
    const updateCommandDom = document.getElementById('updateCommand')
    const relevanceQueueDom = document.getElementById('relevanceQueue')
    if(previewDom) {//预览
      previewDom.onclick = () => {
        batchQueryDeviceLatestDataApi([pointer.id],'预览',pointer)
      }
    }

    if(controlDom)
      controlDom.onclick = () => {//添加队列
        notifyVisualizedScreenWrap('CommandPlate',{
          ...pointer,
          isShowTopText:true,
          topTitle:"加入队列",
          onSubmit(value:any){
            const obj ={
              name: value.name,
              ctrlcmdTemplatePublishId:value.id,
              controlValue:JSON.stringify(value.controlValue),
              controlPointId:value.controlPointId
            }
            channelIds(pointer,obj)
          }
        })
      }
    if(updateCommandDom)
      updateCommandDom.onclick = () => {//编辑队列
        batchQueryDeviceLatestDataApi([pointer.id],'修改命令',pointer)
      }
    if(relevanceQueueDom)
      relevanceQueueDom.onclick = () => {//事件加入发布队列
        drawerRef.value?.publishQueueRef?.relevanceQueue(pointer)
        eventPoint.value&&mapBaiduMethods.removeWaves([eventPoint.value])//清除上次关联事件的闪烁
        mapBaiduMethods.addWaves([pointer])
        eventPoint.value = pointer
      }
  }
  // 移除关联事件的闪烁
  function handleRemoveEventWaves(){
    eventPoint.value&&mapBaiduMethods.removeWaves([eventPoint.value])//清除上次关联事件的闪烁
    eventPoint.value = null //关联事件置空
  }
  // 获取通道id
  async function channelIds (row:any,obj:any){
    const {id} = row
    const params = {
      projectId:app.projectId,
      deviceId:id
    }
    const api = await proxy.$api();
    const res = await api.api.deviceRest.channels.request(params)
    if(res.success){
      const item = res.result.find((item:any)=>item.type=='board_command')
      if(item){
        const objCopy = {
          ...obj,
          channelId:item.id
        }
        addByDeviceApi(row,objCopy)
      }
    }
  }
  // 加入发布队列api
  async function addByDeviceApi(row:any,obj:any){
    const {id, code,  name, direction, deviceTypeId, deviceType,startMileage,deviceTypeName,deviceTypeCode} = row

    const params = {
      createUserName:user.user.username,
      createUserId:user.user.id,
      projectId:app.projectId,
      id:obj?.id,

      duplicateDeviceList:[
        {
          deviceTypeName,
          deviceTypeCode,
          controlType:'board_command',//情报板类型

          mileage:startMileage||'',
          sourceType: "op_dynamic_control",
          deploy: false,
          controlName:obj.name,
          projectId:app.projectId,
          deviceCode:code,
          deviceId: id,
          deviceName: name,
          deviceType,
          deviceTypeId,
          direction,
          ...obj
        }
      ]
    }
    const api = await proxy.$api();
    const res = await api.api.opControlQueueRest.addByDevice.request(params)
    if(res.success){
      await drawerRef.value.updateDataList()
      handleSearch(searchData.value)
    }
  }
  //#region 实时事件
  // 获取实时事件接口
  const getEventListApi = async()=>{
    const api = await proxy.$api();
    const res = await api.api.opEmergencyRest.list.request({ currPage: 1, pageSize: 99999, params: { projectId: 1,status:'event_processing' } })
    if(res.success){
      const list = res.result.list.filter((item:any)=>item.mapPosition).map(item=>{
        return {
          ...item,
          _typeCode: 'event',
          typeStr: item.eventCategoryName,
          lng:item.mapPosition.split(',')[0],
          lat:item.mapPosition.split(',')[1],
          iconSrc: getIcon(item,'实时事件'),
          notEquipment:true
        }
      })
      eventList.value = list
      setPoint(list,'实时事件')
    }
  }
  // 显示事件按钮点击
  function handleCheckBox(value:boolean){
    console.log(value,999)
    if(value){
      mapBaiduMethods.showMarks('实时事件')
    }else{
      mapBaiduMethods.hideMarks('实时事件')
    }
  }
 //#endregion 实时事件

  // 设备撒点接口
  async function getEquipmentList(){
    const {deviceStates,deviceTypeCode,deviceName} = searchData.value
    const params = {
      currPage: 1,
      pageSize: 99999,
      params:{
        structureIds:[0],
        chkDevStatus:true,
        deviceName,
        deviceStates:deviceStates||[],//0 离线 1 在线 2故障
        deviceTypeCodes:deviceTypeCode?[deviceTypeCode]:refTopSearch.value.codes,
        projectId:app.projectId,
      }
    }
    const api = await proxy.$api();
    const res = await api.api.trafficStructureRest.nearDeviceList.request(params);
    if (res && res.success) {
      let idList:any = []//存储listAll 列表id
      if(listAllList.value.length){//判断返回数据是否存在于发布队列
        idList = listAllList.value.map((item:any)=>item.deviceId)
      }
      equipmentList.value = res.result.list.filter((item:any) => item.longitude && item.latitude).map((item:any)=>{
        return {
          ...item,
          lng:item.longitude,
          lat:item.latitude,
          iconSrc: getIcon(getDeviceAndStatusCode(item),'情报板'),
          isAdd:!idList.includes(item.id), //true 添加到发布队列  false 发布队列已经存在
          tempContent:listAllList.value.find((itemCon:any)=>itemCon.deviceId==item.id)//保存存在于发布队列中的数据 修改命令的时候使用
        }
      }) || []
      setPoint(equipmentList.value,'可变情报板发布')
      const ids = equipmentList.value.map(item=>item.id)
      batchQueryDeviceLatestDataApi(ids,'地图')
    }
  }

  const getDeviceAndStatusCode = (item:any)=>{
    let deviceAndStatusCode = ''
    if(item.deviceState === "1" && item.deviceTypeCode === xsbDeviceCode) {
      deviceAndStatusCode = 'xsbOn'
    } else if(item.deviceState != "1" && item.deviceTypeCode === xsbDeviceCode) {
      deviceAndStatusCode = 'xsbOff'
    } else if(item.deviceState === "1" && item.deviceTypeCode != xsbDeviceCode) {
      deviceAndStatusCode = 'qbbOn'
    } else if(item.deviceState != "1" && item.deviceTypeCode != xsbDeviceCode) {
      deviceAndStatusCode = 'qbbOff'
    }
    return deviceAndStatusCode
  }


  // #region 地图情报板缩略图
  // 获取情报板 缩略图列表
  async function batchQueryDeviceLatestDataApi(ids:any[],name:string,pointer?:any){
    boardOverList.value.forEach((myOverlay:any)=>{//清除情报板缩略图
      mapBaiduMethods.map.value.removeOverlay(myOverlay)
    })
    boardOverList.value = []

    boardList.value.forEach(item=>{//清除设备撒点
      mapBaiduMethods.map.value.removeOverlay(item)
    })
    boardList.value = []

    if(!ids.length){
     return
   }
    const api = await proxy.$api();
    const res = await api.api.opControlQueueRest.batchQueryDeviceLatestData.request(ids);
    if(res.success){
      if(name=='地图'){
        setMapBoardList(res.result)
      }
      if(name=='预览'){
        if(res.result.length&&res.result[0]?.publishedTemplateInfo?.id){
          const itemId = res.result[0]?.publishedTemplateInfo?.id
          notifyVisualizedScreenWrap('CommandPlate',{
            // ...pointer,
            ...res.result[0],
            isShowTopText:true,
            isView:true,
            topTitle:"预览",
            clickItem:{
              controlValue:itemId
            },
          })
        }else{
          const device_temp = equipmentList.value.find(item => ids[0]==item.id)
          notifyVisualizedScreenWrap('CommandPlate',{
            // ...pointer,
            isShowTopText:true,
            isView:true,
            topTitle:"预览",
            deviceName: device_temp.name,
            deviceTypeName: device_temp.deviceTypeName,
            deviceCode: device_temp.code,
            mileage: device_temp?.mileage || device_temp?.startMileage || '--',
            clickItem:{
              controlValue:null
            },
          })
        }
      }
      if(name=='修改命令'){
        const itemId = res.result[0]?.publishedTemplateInfo?.id
          notifyVisualizedScreenWrap('CommandPlate',{
            // ...pointer,
            ...res.result[0],
            isShowTopText:true,
            isView:false,
            topTitle:"修改命令",
            clickItem:{
              controlValue:itemId
            },
            onSubmit(value:any){
              const obj ={
                name: value.name,
                ctrlcmdTemplatePublishId:value.id,
                controlValue:JSON.stringify(value.controlValue),
                id:pointer?.tempContent?.id,
                controlPointId:value.controlPointId
              }
              channelIds(pointer,obj)
            }
          })
      }
    }
  }
  // 设置地图缩略图
  const setMapBoardList=(listAll:any[])=>{
    listAll.forEach((item:any)=>{
      const itemPoint = equipmentList.value.find(itemCon=>itemCon.id==item.deviceId)
      if(itemPoint){
        item.longitude = itemPoint.longitude
        item.latitude = itemPoint.latitude
        item.rotation = itemPoint.direction=='descending'?90:-90
        item.width=0
        item.height=0
        item.isAdd = true
      }
    })
    const list = listAll.filter((item)=>item.longitude&&item.latitude&&item.publishedTemplateInfo)
    boardList.value = list
    setTimeout(() => {
      setBoard(boardList.value)
    }, 500);
  }
  // 情报板缩略图
  const setBoard = (list:any[]) => {
    list.forEach((item:any)=>{
      const myOverlay = new CustomOverlay(item)
      myOverlay.boardId = item.id

      mapBaiduMethods.map.value.addOverlay(myOverlay)
      myOverlay.rotation(0)
      setTimeout(() => {
        if(mapBaiduMethods.map.value.getZoom()>15){
          myOverlay.show()
        }else{
          myOverlay.hide()
        }
      }, 1000)
      boardOverList.value.push(myOverlay)
    })
  }
  // #endregion 地图情报板缩略图
  // 撒点
  function setPoint(list:any[],name:string){
    if(name=='可变情报板发布'){
      list.forEach((item:any)=>{
        if(item.tempContent){//存在这个值说明存在于右侧发布列表
          mapBaiduMethods.addWaves([item])
        }
      })
    }
    // if(name=='实时事件'){
    //   // eventPoint.value = pointer
    //   mapBaiduMethods.addWaves([eventPoint.value])
    // }
    mapBaiduMethods.addMarkers(list,name)
    list.forEach((pointer:any) => {
      addPointerClickEvent(pointer)
    })
  }
  // 查询
  const handleSearch = data => {
    searchData.value = data
    // 清除设备撒点
    if(mapBaiduMethods.map.value){
      mapBaiduMethods.removeMarkers('可变情报板发布')//清除可变情报板发布撒点
    }
    getEquipmentList()//获取设备撒点
  }

  // #region 获取发布队列

  // 获取发布队列列表
  function setListAll(value:any){
    listAllList.value = value
  }
  // #endregion 获取发布队列

  // 滚轮监听zoom
  watch(()=>mapBaiduMethods.map.value,(value)=>{
    // 监听百度地图层级达到某个层级显示情报板
    value&&value.addEventListener("zoomend", function() {
      var zoomLevel = value.getZoom();
      if(zoomLevel>15){//15
        boardOverList.value.forEach((item:any)=>{
          item.show()
        })
        mapBaiduMethods.hideMarks('可变情报板发布')
      }else{
        boardOverList.value.forEach((item:any)=>{
          item.hide()
        })
        mapBaiduMethods.showMarks('可变情报板发布')
      }
    });
  },{
    immediate:true
  })
  onMounted(async()=>{
    await getEventListApi()//获取事件列表
  })
  </script>
  <style lang="scss">
  @keyframes scale {
    0% {
      transform: scale(0.75);
    }
    50%,
    75% {
      transform: scale(1.5);
    }
    78%,
    100% {
      opacity: 0;
    }
  }
  @keyframes scales {
    0% {
      transform: scale(1);
    }
    50%,
    75% {
      transform: scale(2);
    }
    78%,
    100% {
      opacity: 0;
    }
  }
  .dot {
    display: block;
    width: 22px;
    height: 22px;
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    top: 0;
    z-index: 50;
    &:hover {
      z-index: 100;
    }
    > .before {
      width: 100%;
      // height: 100%;
      height: 30px;
      border-radius: 50%;
      position: absolute;
      top: 0px;
      left: 0px;
    }
    > .before::after {
      content: '';
      display: block;
      width: 100%;
      // height: 100%;
      height: 30px;

      border-radius: 50%;
      opacity: 0.7;
      animation: scale 1.5s infinite cubic-bezier(0, 0, 0.49, 1.02);
    }
    > .after {
      width: 100%;
      // height: 100%;
      height: 30px;
      opacity: 0.4;
      border-radius: 50%;
      position: absolute;
      top: 0px;
      left: 0px;
      animation: scales 1.5s infinite cubic-bezier(0, 0, 0.49, 1.02);
    }
    > div {
      z-index: 3;
      top: 0;
      left: 0;
    }
    &.orange > .before::after {
      background-color: orange;
    }
    &.orange > .after {
      background-color: orange;
    }
    &.red > .before::after {
      background-color: red;
    }
    &.red > .after {
      background-color: red;
    }
    &.gray > .before::after {
      background-color: gray;
    }
    &.gray > .after {
      background-color: gray;
    }
  }
  </style>
  <style scoped lang="scss">

  .app-container{
    position: relative;

    :deep(.el-card__body) {
      padding: 8px 10px 0px 10px !important;
    }
    .intelligence-board{
      width: 100%;
      height: calc(100% - 48px);
      #bdMap {
        width: 100%;
        height: 100%;
        overflow: hidden;
        margin: 0 auto;
        padding: 0;
      }
      :deep(.BMap_bubble_pop) {
        width: 75px !important;
        height: 58px !important;
        background-size: 100% 100% !important;
        border-radius: 0 !important;
        border: none !important;
        padding: 0 !important;
        background-color: transparent !important;

        .BMap_bubble_center{
          width: 100% !important;
          height: 100% !important;
        }

        .BMap_bottom{
          display: none !important;
        }
        .BMap_bubble_bottom{
          display: none !important;
        }

        .BMap_bubble_top{
          display: none !important;
        }

        .BMap_bubble_content{
          width: 100% !important;
          height: 100% !important;
          color: #ffffff !important;
          font-size: 12px;
          top: 0 !important;
        }

        .infoBox{
          font-size: 12px;
          height: 100% !important;
          div{
            height: 50% !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            cursor: pointer;
          }
          .commandPreview{
            background-color: #0D3B86 !important;
            height: 29px !important;
          }
          .commandControl{
            background-color: #FFFFFF !important;
            color: #262626 !important;
            height: 29px !important;
          }
          .relevanceQueue{
            background-color: #FFFFFF !important;
            color: #262626 !important;
            height: 29px !important;
          }
          .updateCommand{
            background-color: #FFFFFF !important;
            color: #262626 !important;
            height: 29px !important;
          }
        }

        img {
          display: none;
        }
      }
    }
  }
  :deep(.BMap_cpyCtrl), :deep(.anchorBL) {
    display: none;
  }
  </style>
