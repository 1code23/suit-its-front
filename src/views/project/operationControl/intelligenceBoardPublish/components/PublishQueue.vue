<template>
  <div class="publish-queue">
    <el-select placeholder="请选择测控设备类型" v-model="deviceType" clearable multiple @change="deviceTypeChange">
      <el-option
        v-for="(itm, idx) in monitorDeviceTypes"
        :key="idx"
        :label="itm.label"
        :value="itm.value"
      />
    </el-select>

    <div class="content-list">
      <div v-for="(item, index) in deviceList" :key="index" class="content-item">
        <div class="item-title">
          <div><el-tooltip
        class="box-item"
        effect="dark"
        :content="item.deviceTypeName"
        placement="top-start"
      >{{ item.deviceTypeName || '' }}</el-tooltip></div>
          <el-button @click="removeCommand(index)" type="primary" size="small">全部移出队列</el-button>
        </div>

        <div v-for="(item1, index1) in item.children" :key="index1" class="list-item">
          <div class="top-header">
            <div class="num">{{ index1 + 1 }}</div>
            <div class="title">{{ item1.deviceName || '' }}【{{ item1.deviceCode || '' }}】</div>
            <svg @click="removeCommand(index, index1)" t="1733821299665" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="15762" width="16" height="16"><path d="M68.7 459.2l355 304.4a15.5 15.5 0 0 0 25.6-11.7V587.2c184.2 17.6 338.9 136.1 408.2 299.6a16 16 0 0 0 30.4-3.2 494.4 494.4 0 0 0 8.8-93.3c0-257.3-196.3-468.7-447.4-492.7V143a15.5 15.5 0 0 0-25.6-11.8l-355 304.4a15.6 15.6 0 0 0 0 23.6z m308.6-193.4v82.7a16.1 16.1 0 0 0 14.5 16l50.7 4.8a423.9 423.9 0 0 1 352.7 265.3 428.8 428.8 0 0 1 17.4 54.7 572 572 0 0 0-73.2-64.8 564.8 564.8 0 0 0-283.2-109l-61.3-5.9a16.1 16.1 0 0 0-17.6 15.9V629L165.6 447.4z" p-id="15763" fill="#1156be"></path></svg>
          </div>

          <div class="desc-body">
            <div class="desc-item">
              <div>里程号</div>
              <div>{{ item1.mileage || '' }}（{{ item1.direction === 'ascending' ? '上行' : '下行' }}）</div>
            </div>
            <div class="desc-item">
              <div>当前</div>
              <div>{{item1?.publishedName||'-'}}</div>
            </div>
            <div class="desc-item">
              <div>新命令</div>
              <div>{{ item1?.name || '-' }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer-content">
      <div class="tips-content" :style="{visibility: relevanceData.typeStr ? '' : 'hidden'}">
        <div class="tips">关联事件：【{{ relevanceData.typeStr || '' }}】{{ relevanceData._typeCode === 'event' ? (relevanceData.mileage || '') + (relevanceData.direction === "descending" ? '（上行）' : relevanceData.direction === 'descending' ? '（下行）' : '') : (relevanceData.code || '') }}</div>
        <!-- relevanceData = {} -->
        <svg @click="removeRelevanceData" t="1733822336775" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="20334" width="16" height="16"><path d="M448.000226 735.853809H344.008946c-27.021043 0-53.977062-5.8955-80.11667-17.700951-25.287072-11.415307-49.327854-28.292622-69.517775-48.887136-20.663151-21.078581-36.962475-45.224123-48.442806-71.811673-11.921048-27.595421-17.957434-56.354047-17.957434-85.470305S134.021484 454.10886 145.942533 426.513439c11.480331-26.583938 27.779655-50.751154 48.442806-71.829736 20.189921-20.590902 44.230702-37.544078 69.517774-48.959384 26.139608-11.801838 53.102852-17.812936 80.116671-17.812937h103.991279a31.970084 31.970084 0 0 0 0-63.940169h-104.002117c-36.153289 0-71.963396 7.918466-106.426063 23.480853-32.912931 14.857961-62.813088 35.882356-88.865997 62.462682-26.190182 26.732048-46.875007 57.437779-61.483711 91.250207-15.392602 35.643935-23.199083 72.938754-23.199083 110.833239s7.806481 75.185691 23.199083 110.833238c14.608703 33.830491 35.297141 64.528997 61.483711 91.242983 26.056522 26.580326 55.956679 47.503572 88.865997 62.361533 34.462667 15.558774 70.269162 23.35803 106.426063 23.35803h103.99128a31.970084 31.970084 0 1 0 0-63.940169zM936.770437 401.168568c-14.608703-33.830491-35.293528-64.528997-61.48371-91.242983-26.056522-26.580326-55.956679-47.622782-88.865998-62.495193-34.462667-15.558774-70.272774-23.480853-106.426063-23.480853h-103.994892a31.970084 31.970084 0 0 0 0 63.940169h103.99128c27.021043 0 53.977062 6.011098 80.11667 17.812936 25.287072 11.415307 49.327854 28.350421 69.517775 48.948548 20.663151 21.078581 36.962475 45.253022 48.442806 71.840572 11.921048 27.595421 17.957434 56.354047 17.957434 85.484755s-6.04361 57.889334-17.957434 85.481142c-11.480331 26.583938-27.779655 50.754767-48.442806 71.833348-20.189921 20.590902-44.230702 37.42848-69.517775 48.843787-26.139608 11.801838-53.102852 17.700951-80.11667 17.700951h-103.99128a31.970084 31.970084 0 0 0 0 63.940169h103.99128c36.153289 0 71.963396-7.799256 106.426063-23.35803 32.912931-14.857961 62.813088-35.824557 88.865997-62.404883 26.190182-26.732048 46.875007-57.390817 61.483711-91.221307 15.392602-35.643935 23.199083-72.924305 23.199083-110.818789s-7.802868-75.156792-23.195471-110.804339z" fill="#185bc0" p-id="20335"></path><path d="M285.924541 511.701974A31.970084 31.970084 0 0 0 317.894625 543.672058h388.337185a31.970084 31.970084 0 0 0 0-63.940169H317.894625a31.970084 31.970084 0 0 0-31.970084 31.970085z" fill="#185bc0" p-id="20336"></path></svg>
      </div>
      <div class="buttons">
        <el-button @click="removeCommand()">清空队列</el-button>
        <el-button @click="createTask" type="primary">创建发布任务</el-button>
      </div>
    </div>
  </div>
  <!-- 创建发布任务弹框 -->
  <ReleaseTask ref="releaseTaskRef" @updateDataList="refresh" @handleSearch="()=>emits('handleSearch')" @handleRemoveEventWaves="()=>emits('handleRemoveEventWaves')"/>
</template>

<script setup lang="ts">
import { ref, getCurrentInstance, onMounted, inject, onBeforeUnmount } from 'vue';
import ReleaseTask from './ReleaseTask.vue'
import { ElMessage, ElMessageBox } from 'element-plus';
import useStore from '@/store';
const { app } = useStore();
let highlightIds = [] as Array<any>
const getConfigCommandRef = inject('getConfigCommandRef') as any
const init = inject('init') as any
const getBdMapRef = inject('getBdMapRef') as any
const getPointers = inject('getPointers') as any
const { proxy }:any = getCurrentInstance();
const deviceType = ref<any>(null)
const deviceList = ref<Array<any>>([])
const tempDeviceList = ref<Array<any>>([])
const releaseTaskRef = ref<any>(null)
const mileageIdData = ref<any>({})
const relevanceData = ref<any>({})
const monitorDeviceTypes = app.dictMap['board_control_equipment_type'].map((i: any) => ({ label: i.name, value: i.code }));

const listAllList = ref<any>({})//发布队列列表

const emits = defineEmits(['setListAll','handleSearch','handleRemoveEventWaves'])
onMounted(async () => {
  // getOptions()
  refresh()
})

onBeforeUnmount(() => {
  clearHighlightData()
})

const getBMapCoordinate = (array: Array<any>) => {
  return new Promise(resolve => {
    const _window = window as any
    const points = array.map(item => new _window.BMapGL.Point(item.longitude, item.latitude))
    const convertor = new _window.BMapGL.Convertor();
    convertor.translate(points, _window.COORDINATES_WGS84, _window.COORDINATES_BD09, data => {
      if(data.status === 0) {
        resolve(data.points)
      } else {
        resolve({})
      }
    })
  })
}

const joinQueue = data => {
  getConfigCommandRef()?.open(data, 'add')
}

const updateCommand = data => {
  getConfigCommandRef()?.open(data, 'update')
}

// 设备类型筛选支持多个类型
const deviceTypeChange = (e) => {
  if(e && e.length > 0) {
    deviceList.value = tempDeviceList.value.filter(item => e.includes(item.deviceTypeCode));
  } else {
    deviceList.value = tempDeviceList.value
  }
}

const getDeviceList = async () => {
  mileageIdData.value = {}
  const api = await proxy.$api();
  // 添加op_dynamic_control参数，只显示可变情报发布的队列内容
  const res = await api.api.opControlQueueRest.listAll.request({ projectId: 1, deviceTypeId: deviceType.value,  sourceType: 'op_dynamic_control'})
  if(res && res.success) {
    console.log(res,'88888888888')
    listAllList.value = res.result
    emits('setListAll',res.result)
    const tempArray = [] as Array<any>
    for (const item of res.result) {
      const index = tempArray.findIndex(item1 => item1.deviceTypeId === item.deviceTypeId)
      if (item.mileageId) {
        mileageIdData.value[item.id] = item
      }
      if (index === -1) {
        tempArray.push({controlCommandTemplateId:item.controlCommandTemplateId, deviceTypeId: item.deviceTypeId, deviceTypeCode: item.deviceTypeCode, deviceTypeName: item.deviceTypeName, children: [item] })
      } else {
        tempArray[index].children.push(item)
      }
    }
    deviceList.value = tempArray
    tempDeviceList.value = tempArray
    // highlightData()
  } else {
    if(res) ElMessage.error(res.success);
  }
}
const addPointerClickEvent = (pointer: any) => {
  pointer.marker.addEventListener("click", () => {
    //创建信息窗口
    let updateDom = ''
    let  currDevice=deviceList.value.find(it=>{
      return it.deviceTypeId==pointer.deviceTypeId
    })
    if(currDevice.children.length>0){
      updateDom='<div id="updateCommand" class="updateCommand">修改命令</div>'
    }else{
     updateDom='<div id="addCommand" class="updateCommand">添加命令</div>'
    }
    const sContent = `<div class='infoBox'>
     <div id="commandPreview" class="commandPreview">预览</div>
     ${updateDom}
     </div>`;
    var opts = {
      width: 75,
      offset: new (window as any).BMapGL.Size(100, 140),
      customContent: sContent,
      enableMessage: false,
    };
    const infoWindow = new (window as any).BMapGL.InfoWindow(sContent, opts);
    infoWindow.setStyle;
    pointer.marker.openInfoWindow(infoWindow);
    setTimeout(() => {
      infoWindowButtonClick(pointer)
    }, 100)
  })
}

// 地图标点弹出窗口按钮的监听事件
const infoWindowButtonClick = (pointer: any) => {
  const previewDom = document.getElementById('commandPreview')
  const controlDom = document.getElementById('commandControl')
  //修改事件
  const updateCommandDom = document.getElementById('updateCommand')
  //添加事件
  const addCommandDom= document.getElementById('addCommand')
  if(previewDom) {
    previewDom.onclick = () => {
      alert(pointer.info.scene)
    }
  }

  if(controlDom)
    controlDom.onclick = () => {
      pointer.joinQueue && pointer.joinQueue(pointer)
    }

  if(updateCommandDom)
    updateCommandDom.onclick = () => {
      pointer.updateCommand && pointer.updateCommand(pointer)
    }
    if(addCommandDom){

     addCommandDom.onclick = () => {
      pointer.joinQueue && pointer.joinQueue(pointer)
    }
    }
}

const highlightData = () => {
  const tempArray = deviceList.value.map(item => item.children).flat()
  highlightIds = tempArray.map(item => item.deviceId)
  const filterList = getPointers()?.filter(item => highlightIds.includes(item.id))
  getBdMapRef()?.addWaves(filterList)
  filterList.forEach(item => {
    const temp = tempArray.find(item1 => item1.deviceId === item.id)
    addPointerClickEvent(temp ? { ...item, deviceId: temp.id,controlCommandTemplateId:temp.controlCommandTemplateId } : item)
  })
}

const clearHighlightData = () => {
  getBdMapRef()?.removeWaves(getPointers()?.filter(item => highlightIds.includes(item.id)))
}

const getTreeByArray = (dataArray, parentId?) => {
  const treeArray = [] as Array<any>
  let temp
  for (let i = 0; i < dataArray.length; i++) {
    if (dataArray[i].parentId === parentId) {
      const obj = dataArray[i]
      temp = getTreeByArray(dataArray, dataArray[i].id)
      if (temp.length > 0) {
        obj.children = temp
      }
      treeArray.push(obj)
    }
  }
  return treeArray
}

const createTask = () => {
  if (!deviceList.value.length) {
    ElMessage.error('请添加设备！')
    return
  }
  releaseTaskRef.value.open(relevanceData.value.id ? relevanceData.value : null)
}

const removeCommand = (index?: number, index1?: number) => {
  let ids = [] as Array<any>
  let message = '确定将该条命令移出发布队列吗?'
  if (index === undefined) {
    message = '确定将该类型测控设备的所有命令全部移出发布队列吗?'
    for (const idx in deviceList.value) {
      ids = ids.concat(deviceList.value[idx].children.map(item => item.id))
    }
  } else if (index1 === undefined) {
    message = '确定将该类型测控设备的所有命令全部移出发布队列吗?'
    ids = deviceList.value[index].children.map(item => item.id)
  } else {
    ids.push(deviceList.value[index].children[index].id)
  }
  ElMessageBox.confirm(message, '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  }).then(async () => {
    const api = await proxy.$api();
    const res = await api.api.opControlQueueRest.remove.request(ids)
    if (res && res.success) {
      refresh()
      emits('handleSearch')
      ElMessage.success(res.message)
    } else {
      res && ElMessage.error(res.message)
    }
  })
}

const relevanceQueue = (data) => {
  console.log(data,'8888888876')
  relevanceData.value = data || {}
}

const refresh = async () => {
  // await init()
  await getDeviceList()
}
// 移除关联事件
function removeRelevanceData(){
  relevanceData.value = {}
  emits('handleRemoveEventWaves')
}

defineExpose({
  getDeviceList,
  joinQueue,
  relevanceQueue,
  updateCommand,
  relevanceData
})
</script>

<style scoped lang="scss">
.publish-queue {
  padding: 15px 20px;
  height: calc(100% - 50px);
  .search-select {
    margin-bottom: 15px;
  }
  .content-list {
    height: calc(100% - 160px);
    overflow-y: auto;
    &::-webkit-scrollbar {
      display: none;
    }
    .content-item {
      .item-title {
        display: flex;
        align-items: center;
        justify-content: space-between;
        height: 36px;
        background: #fafafa;
        padding: 0 20px;
        margin-bottom: 10px;
        div {
          font-size: 12px;
          font-weight: 700;
          color: #000000;
          line-height: 17px;
        }
        :deep(.el-button) {
          width: 105px !important;
          font-size: 12px !important;
          height: 24px;
        }
      }
      .list-item {
        margin-bottom: 10px;
        border: 1px solid #d9d9d9;
        border-radius: 8px;
        .top-header {
          background: #e9e9e9;
          height: 40px;
          display: flex;
          align-items: center;
          padding: 0 12px;
          .num {
            width: 23px;
            height: 23px;
            font-size: 12px;
            font-weight: 700;
            color: #ffffff;
            text-align: center;
            line-height: 23px;
            flex-shrink: 0;
            background: #1156be;
            border-radius: 50%;
          }
          .title {
            font-size: 12px;
            font-weight: 700;
            color: #000000;
            line-height: 17px;
            margin-left: 10px;
            flex: 1;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }
          svg {
            justify-self: flex-end;
            cursor: pointer;
            flex-shrink: 0;
          }
        }
        .desc-body {
          padding: 15px 20px;
          .desc-item {
            margin-top: 10px;
            line-height: 16px;
            display: flex;
            align-items: center;
            font-size: 12px;
            font-weight: 400;
            &:nth-of-type(1) {
              margin-top: 0;
            }
            > div:nth-of-type(1) {
              color: #8e8e8e;
              width: 80px;
            }
            > div:nth-of-type(2) {
              color: #262626;
            }
          }
        }
      }
    }
  }
  .footer-content {
    background: #fafafa;
    padding: 20px 20px 15px;
    height: 100px;
    box-sizing: border-box;
    .tips-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      line-height: 16px;
      height: 16px;
      margin-bottom: 22px;
      .tips {
        font-size: 12px;
        font-weight: 700;
        color: #262626;
        display: flex;
        align-items: center;
        &::before {
          content: "";
          width: 8px;
          height: 8px;
          background: #1156be;
          border-radius: 50%;
          margin-right: 4px;
        }
      }
      svg {
        cursor: pointer;
      }
    }
    .buttons {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      :deep(.el-button) {
        width: auto !important;
      }
    }
  }
}
</style>
