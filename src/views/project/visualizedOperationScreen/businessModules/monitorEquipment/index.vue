<template>
  <!-- 运行设备 -->
  <div class="operating-devices">
    <HeaderCom title="运行设备" />
    <div class="inspection-devices">
      <div class="inspection-devices-content" @click="handleInspection()">智能巡检</div>
    </div>

    <!-- 设备类型 -->
<!--    <div class="operating-devices-content" style="margin-top: 0px">-->
<!--      <CheckboxGroupTwoCom-->
<!--        v-model="selectedQuestionTypes"-->
<!--        :options="questionTypeOptions"-->
<!--        check-all-text="设备类型"-->
<!--        :all-count="questionTypeAllCount"-->
<!--        @change="handleQuestionTypeChange"-->
<!--      />-->
<!--    </div>-->
    <!-- 搜索 -->
    <div class="operating-devices-content">
      <SearchComEquipStatus
        :time="currentTime"
        @timeRefresh="handleRefresh"
        @sort="handleSort"
        :totalCount="totalCount"
        :modelValue="searchValue"
        :isTimeRefresh="true"
        @update:modelValue="updateSearchValue"
      />
    </div>
    <!-- 工作状态 -->
    <div class="operating-devices-content">
      <WorkStatusComEquipStatus :work-data="workStatus" @updateStatus="updateStatus" v-if="diviceList.length>0"/>
    </div>
    <!-- 列表 -->
    <div v-infinite-scroll="load"
         :infinite-scroll-distance="8"
         :infinite-scroll-immediate="false"
         :infinite-scroll-delay="200" class="operating-device-list infinite-list">
      <div class="device-list">
        <div
          class="device-list-content"
          v-for="item in diviceList"
          :key="item.id"
          @click="handleItemDetail(item)"
        >
          <div class="device-list-cont">
            <img class="device-img" :src="workOrderImg" alt="" />
            <el-tooltip
              content="这是详细的信息内容，当鼠标悬停在上面的长文本时会显示。"
            >
              <template #content>
                <div style="font-size: 12px!important;">{{ item.name }}（{{item.startMileage}}~{{item.endMileage}}）</div>
              </template>
              <div class="long-text">{{ item.name }}（{{item.startMileage}}~{{item.endMileage}}）</div>
            </el-tooltip>
          </div>
          <div>
            <el-tag :color="DEVICE_STATUS[item.alertType]?.color" style="color: #ffffff">
              {{ DEVICE_STATUS[item.alertType]?.label }}
            </el-tag>
            <span style="color: #898a8c; margin-left: 10px">{{
              item.manufacturer
            }}</span>
          </div>
        </div>
      </div>
      <div v-if="diviceList.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
  </div>
</template>
  <script setup lang="ts">
import HeaderCom from '../../components/HeaderCom.vue';
import {useRouter} from 'vue-router'
const { proxy }: any = getCurrentInstance();
import workOrderImg from '@/assets/images/project/visualizedOperationScreen/work-order.png';
import { ElMessage, ElMessageBox } from 'element-plus';
import useStore from '@/store';
const router = useRouter()
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import SearchComEquipStatus
  from '@/views/project/visualizedOperationScreen/businessModules/monitorEquipment/components/searchComEquipStatus.vue';
import WorkStatusComEquipStatus
  from '@/views/project/visualizedOperationScreen/components/WorkStatusComEquipStatus.vue';
import { getIcon, iconMap } from '@/views/project/visualizedOperationScreen/components/iconConfig';
const { app } = useStore();
const DEVICE_STATUS = {
  1: {color:'#15af15',label:"正常"},
  2: {color:'#ff0000',label:"故障"},
  0:  {color:'#c8c8c8',label:"离线"}
};
// 工作状态 数据
const workStatus = ref<any>([]);

// const questionTypeOptions=ref<CheckboxOptionInterface[]>([]);
const questionTypeOptions = ref<any>([
  { label: '', value: '', spare: 0, working: 0, offline: 0 },
  { label: '', value: '', spare: 0, working: 0, offline: 0 },
  { label: '', value: '', spare: 0, working: 0, offline: 0 },
  { label: '', value: '', spare: 0, working: 0, offline: 0 },
  { label: '', value: '', spare: 0, working: 0, offline: 0 },
  { label: '', value: '', spare: 0, working: 0, offline: 0 }
]);
const questionTypeAllCount = computed(() => {
  return questionTypeOptions.value.reduce(
    (total, item) => total + item.spare,
    0
  );
});
console.log('questionTypeAllCount', questionTypeAllCount.value);
// 选中的设备值
const selectedQuestionTypes = ref<string[]>([ 'E_SP_SXJ',
    'E_JT_BLD',
    'E_JT_MXP',
    'E_JT_BXB',
    'E_HJ_QXY',
    'other'
    ]);
// 处理设备类型变化
const handleQuestionTypeChange = (values: (string | number)[]) => {
  currentPage.value = 1;
  if(values.includes('other')){
    searchValue.value.deviceTypeCodes=[]//选择了其他，那就查全部

  }else{
    searchValue.value.deviceTypeCodes = values;
  }
  // getStatusList();
  // getList();
  currentPage.value = 1
  stopList()
  updateParamsList({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      ...searchValue.value
    }
  })
  startList()
};
// 搜索
const searchValue = ref({deviceTypeCodes:<any>[],exclDeviceTypeCodes:[], alertType: ''});
const prevCurrentPage = ref(1)
let searchFlag = ref(false);
const updateSearchValue = (value: any) => {
  handleHideDialog('EquipmentDetail');//隐藏弹窗
  searchFlag.value = true;
  currentPage.value = 1;
  searchValue.value = value;
  stopList()
  updateParamsList({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      ...searchValue.value
    }
  })
  startList()
};
// 刷新
const handleRefresh = () => {
  currentPage.value = 1;
  handleHideDialog('EquipmentDetail');//隐藏弹窗
  stopList()
  updateParamsList({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      ...searchValue.value
    }
  })
  startList()
};
const updateStatus = (value: string) => {
  currentPage.value = 1;
  searchValue.value.alertType = value;
  stopList()
  updateParamsList({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      ...searchValue.value
    }
  })
  startList()
}


// 设备列表数据
const currentPage = ref(1); //当前页数
const totalPage = ref(1); //总页数
const totalCount = ref(0); //总条数
const diviceList = ref<any>([]);
const diviceListExt = ref<any>([]);
// 跳转到智能巡检
const handleInspection = () => {
  ElMessageBox.confirm('确认跳转到智能巡检页面吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  }).then(()=>{
    router.push({
      path: '/electromechanicalEquipment/intelligentInspection'
    });
  }).catch(()=>{})
}
onMounted(() => {
  searchFlag.value = true;
  stopList()
  updateParamsList({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      ...searchValue.value
    }
  })
  startList()
});
// onBeforeUnmount(()=>{
//   stopList()
// })
onUnmounted(()=>{
  handleHideDialog('EquipmentDetail');//隐藏弹窗
  stopList()
  clearMapMarkers()//清除撒点
})
// 获取状态数据
const currentTime = ref('');

// #region 定时刷新
  // 列表定时刷新

  interface queryParamsType {
    currPage: number,
    pageSize: number,
    params: {
      projectId?: number|undefined;
      deviceTypeCodes: string[];
      exclDeviceTypeCodes:string[],
      alertType: string,
      structureIds: any
    }
  }
  const queryParams = ref<queryParamsType>({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      projectId: app.projectId,
      ...searchValue.value
    }
  })
  const getDataList = async(value:queryParamsType)=> {
    return await getList(value)
  }
  const {start:startList, stop:stopList,updateParams:updateParamsList,isActive} = refreshInterval<queryParamsType>(
    getDataList,
    60000,
    queryParams.value
  )
// #endregion 定时刷新
//获取设备运行统计
async function getCountAlertsByDeviceType(){

}

const deviceTypeNameList = ['摄像头','雷达瞄准','门架','可变情报板','气象监测仪','照明','风机','车道指示器', '通用']
// 临时数据
let tempMapData: any = [];

// 获取设备运行列表数据
const getList = async (obj:queryParamsType) => {
  if(!Array.isArray(obj.params.structureIds)){
    obj.params.structureIds = [obj.params.structureIds]
  }
  const api = await proxy.$api();
  const res = await api.api.trafficOpAlertRest.countDeviceStatusList.request(
    obj
  );

  if(isActive && res?.success && res?.result?.list?.length >= 0) {
    clearMapMarkers()//清除撒点
    // handleHideDialog('EquipmentDetail');//隐藏弹窗
    if(res?.result?.list.length == 0&&res?.result?.currPage==1){
      workStatus.value = []
    }
// 获取状态统计数据
    const keyToCodeMap = {
      faultCount: '2', // 故障
      normalCount: '1', // 正常
      offlineCount: '0' // 离线
    };
    const keyToTitleMap = {
      normalCount: '正常', // 正常
      faultCount: '故障', // 故障
      offlineCount: '离线' // 离线
    };
    const countData = res.result.exp?.countData
    if (countData && searchFlag.value) {
      workStatus.value = []
      for (const key in keyToTitleMap) {
        // if (countData[key]) {
          workStatus.value.push({
            value: countData[key]? countData[key] : 0,
            code: keyToCodeMap[key],
            title: keyToTitleMap[key],
          });
        // }
      }
      searchFlag.value = false;
    }


    if (currentPage.value=== 1) {
      diviceListExt.value = res.result?.list || [];
    } else {
      if(prevCurrentPage.value!=currentPage.value){//定时刷新接口页码不相同时
        prevCurrentPage.value = currentPage.value
        diviceListExt.value  = [...diviceListExt.value , ...(res.result.list || [])];
      }else{//页码相同还取原来的值
        diviceListExt.value  = [...diviceListExt.value ]
      }
    }
    diviceList.value = diviceListExt.value.map(item => {
      const parts = item.name?.split(/[_-]/);//截取设备名
      const partx = item.name?.split('-')//截取空间
      const space =partx[0];
      const extractedName = `${parts[parts.length - 2]}-${
        parts[parts.length - 1]
      }`;
      return {
        ...item,
        name: extractedName,
        space: space
      };
    });

    // 如果设备没有运行报警数据，默认设置为离线状态
    diviceList.value.forEach(item => {
      if(!item.alertType){
        item.alertType = 0;
      }
    })

    tempMapData = diviceList.value.map((item:any)=>{
      const deviceTypeCode = item.deviceTypeCode;
      const deiveTypeCodeArr = deviceTypeCode.split('_')
      const deviceTypeCodeParent = [deiveTypeCodeArr[0],deiveTypeCodeArr[1]].join('_')
      const iconSrc = iconMap[deviceTypeCode]?iconMap[deviceTypeCode] : iconMap[deviceTypeCodeParent] ? iconMap[deviceTypeCodeParent] : iconMap['E_common']
      return {
        id:item.id,
        lng:item.longitude,
        lat:item.latitude,
        // iconSrc,
        iconSrc:iconSrc[0],
        item,
        eventTypeList: ['click', 'mouseover', 'mouseout']
      }
    })
    notifyBDMap({
      operationType: MapOperationTypeEnum.ADD_MARKERS,
      data: tempMapData,
      key: '设备运行',
       handleEvent: handleMarkerEvent
    });

    totalCount.value = res.result?.total || 0;
    totalPage.value = res.result?.totalPage || 0;
    currentTime.value=new Date().toLocaleString()
    return res;
  }
};
// 上次显示详情弹窗的 markerId
let preMarkerClickId: any = null;
// 统一的事件处理函数
const handleMarkerEvent = async (
  item: any,
  eventType: 'click' | 'mouseover' | 'mouseout'
) => {
  switch (eventType) {
    case 'click':
      console.log('统一的事件处理函数',item,eventType);
      handleItemDetail(item.item);
      // if (preMarkerClickId) {
      //   if (preMarkerClickId == item.id) {
      //     // 如果当前点击的标记和上一个相同，隐藏当前标记的弹窗
      //     handleHideDialog('EquipmentDetail');
      //     preMarkerClickId = null;
      //   } else {
      //     // 隐藏上一个标记的弹窗，显示当前点击的标记的弹窗
      //     handleHideDialog('EquipmentDetail');
      //     handleShowDialog(item);
      //     preMarkerClickId = item.id;
      //   }
      // } else {
      //   handleShowDialog(item);
      //   preMarkerClickId = item.id;
      // }
      break;
    // case 'mouseover':
    //   handleShowTip(item);
    //   markerHoverId = item.id;
    //   console.log('鼠标移入标记：', item);
    //   break;
    // case 'mouseout':
    //   if (markerHoverId) {
    //     console.log('鼠标移出标记00000');
    //     handleHideTip();
    //   }
    //   markerHoverId = null;
    //   console.log('鼠标移出标记：', item);
    //   break;
  }
};
// 显示弹窗详情
// const handleShowDialog = async (item: any) => {
//   removeAimBtn()
//   notifyBDMap({
//     source: 'vehicleDetail',
//     operationType:MapOperationTypeEnum.ADD_DIALOG,
//     dialogWidth:600,
//     data:item
//   });
//   notifyBDMap({
//     operationType: MapOperationTypeEnum.ADD_AIM,
//     data: item,
//     key: '雷达瞄准',
//   });
// };
// 隐藏弹窗详情
const handleHideDialog = (source: string) => {
  notifyBDMap({
    source,
    data:{},
    operationType:MapOperationTypeEnum.REMOVE_DIALOG,
    isDialog: false
  });
};
// 移除雷达瞄准
const removeAimBtn=()=>{
 notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_AIM,
    key: '雷达瞄准',
  });
}
// 清空地图撒点数据
const clearMapMarkers = () => {
  tempMapData = [];
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '设备运行',
  });
  // notifyBDMap({
  //   operationType: MapOperationTypeEnum.REMOVE_AIM,
  //   // key: 'OperationAlarm',
  //   key: '雷达瞄准',
  // });
  // setActiveIcon(false)//清除雷达瞄准
};
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
//点击弹出详情
const handleItemDetail = async (item: any) => {
  notifyBDMap({
    source: 'EquipmentDetail',
    operationType: MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth:550,
    data: {...item,lng:item.longitude || '' , lat:item.latitude || '' }
  });
};
const load = () => {
  if (currentPage.value < totalPage.value) {
    currentPage.value += 1;
    // getList(currentPage.value);
    stopList()
    updateParamsList({
      currPage: currentPage.value,
      pageSize: 20,
      params: {
        projectId: app.projectId,
        ...searchValue.value
      }
    })
    startList()
  }
};
</script>
  <style scoped lang="scss">
.operating-devices {
  width: 100%;
  height: 100%;
  .inspection-devices {
    width: 100%;
    margin: 10px 0px;
    padding: 0 20px;
    .inspection-devices-content {
      cursor:pointer;
      width: 100%;
      background: #4f7aff;
      color: #ffffff;
      text-align: center;
      padding: 5px 0;
    }
  }
  .operating-devices-content {
    width: 100%;
    padding: 0 20px;
    margin-top: 20px;
  }
  .operating-device-list {
    width: 100%;
    margin-top: 10px;
    padding-left: 20px;
    padding-right: 20px;
    //height: calc(100vh - 490px);
    .device-list {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 20px;
      .device-list-content {
        width: calc(50% - 10px);
        padding: 10px;
        border-radius: 5px;
        background: #e5ebff;
        .device-list-cont {
          display: flex;
          justify-content: start;
          align-items: center;
          margin-bottom: 5px;
        }
        .device-img {
          width: 20px;
          height: 20px;
          margin-right: 5px;
        }
      }
    }
  }
  .infinite-list {
    overflow-x: hidden;
    overflow-y: auto;
     height: calc(100vh - 490px);
    // 自定义滚动条样式
    &::-webkit-scrollbar {
      width: 6px;
      background-color: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background-color: #c7c9cc;
      border-radius: 3px;
    }

    &::-webkit-scrollbar-track {
      background-color: transparent;
      border-radius: 3px;
    }
  }
}
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 50%;
  div {
    margin-top: 5px;
    font-size: 12px;
    font-weight: 400;
    color: #262626;
    line-height: 17px;
  }
  img {
    width: 56px;
  }
}
.long-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  font-size:12px
}
</style>

