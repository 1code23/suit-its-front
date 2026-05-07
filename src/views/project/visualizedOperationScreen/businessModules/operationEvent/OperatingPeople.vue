<template>
  <!-- 运行人员 -->
  <div class="operating-vehicles">
    <HeaderCom title="运行人员" />
    <!-- 工作状态 -->
    <div class="operating-vehicles-content">
      <WorkStatusCom :work-data="workStatus" />
    </div>
    <!-- 人员类型 -->
    <div class="operating-vehicles-content" style="margin-top: 0px;">
      <CheckboxGroupTwoCom v-model="selectedQuestionTypes" :options="questionTypeOptions" check-all-text="人员类型"
          :all-count="questionTypeAllCount" @change="handleQuestionTypeChange" />
    </div>
    <!-- 搜索 -->
    <div class="operating-vehicles-content">
      <SearchCom :time="currentTime" @timeRefresh="handleRefresh" :type="'people'" :totalCount='totalCount' v-model:modelValue="searchValue" placeholder="请输入人员名称/所属单位进行搜索" :isTimeRefresh="true" @update:modelValue="updateSearchValue" @refresh="handleRefresh" />
    </div>
    <!-- 列表 -->
    <div v-infinite-scroll="load" class="operating-vehicles-list infinite-list">
      <el-row :gutter="8">
        <el-col :span="12" v-for="item in vehicleList" :key="item.title">
          <CardStatusCardCom :card-type="item.cardType" :title="item.name" :content="item.content" :status="item.status" :current-situation="item.currentSituation" :itemInfoData="item" @itemClick="itemClick"/>
        </el-col>
      </el-row>
      <div v-if="vehicleList.length === 0" class="empty ">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import HeaderCom from '../../components/HeaderCom.vue';
import WorkStatusCom from '../../components/WorkStatusCom.vue';
import CheckboxGroupTwoCom from '@/views/project/visualizedOperationScreen/components/useCheckboxGroup/CheckboxGroupTwoCom.vue';
import SearchCom from '../../components/SearchCom.vue';
import CardStatusCardCom from '../../components/CardStatusCardCom.vue';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
const { proxy }: any = getCurrentInstance();

// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
const mapDialogCloseData: any = inject('mapDialogCloseData');
const ordinaryDialogCloseData: any = inject('ordinaryDialogCloseData');

import { ElMessage } from 'element-plus';
import useStore from '@/store';
import moment from 'moment';
const { app, visualScreen } = useStore();
// 工作状态 数据
const workStatus = ref([
  {
    title: '空闲',
    value: 10,
    code:'zc'
  },
  {
    title: '工作中',
    value: 10,
    code:'wy'
  },
]);
// 车辆类型多选
// 距离选项
type CheckboxOptionInterface = {
  label: string;
  value: string | number;
  spare: number;
  working: number;
  offline?: number;
}
const questionTypeOptions=ref<CheckboxOptionInterface[]>([]);
const questionTypeAllCount = computed(() => {
  return questionTypeOptions.value.reduce((total, item) => total + item.spare, 0);
});
// 选中的距离值
const selectedQuestionTypes = ref<string[]>([]);

const searchValue = ref('');//搜索框的值

// 人员列表数据
const currentPage = ref(1);//当前页数
const totalPage = ref(1);//总页数
const totalCount = ref(1);//总条数
const vehicleList = ref([]);

// 获取状态数据
const currentTime=ref('');


// #region 定时刷新
// 运营人员类型状态刷新
const getStatusListTime = async()=>{
  await getStatusList()
}
const {start:startStatus, stop:stopStatus} = refreshInterval<any>(
  getStatusListTime,
  60000,
  {}
)

// 运行人员列表刷新
interface queryParamsType {
  currPage: number,
  pageSize: number,
  params:{
    projectId?: number|undefined;
    strObj:string,
    querySort:number,
    opEmergencyId:number,
    personnelTypeIds:string[]
  }
}
const queryParams = ref<queryParamsType>({
  currPage: currentPage.value,
  pageSize: 20,
  params:{
    projectId: app.projectId,
    strObj: searchValue.value,
    querySort:0,
    opEmergencyId:visualScreen.layerInteractionData.id,
    personnelTypeIds:selectedQuestionTypes.value
  }
})
const getDataList = async(value:queryParamsType)=>{
  await getPeopleList(value)
}
const {start:startPeople, stop:stopPeople,updateParams:updateParamsPeople} = refreshInterval<queryParamsType>(
  getDataList,
  60000,
  queryParams.value
)
// #endregion 定时刷新


// 处理距离变化
const handleQuestionTypeChange = (values: (string | number)[]) => {
  currentPage.value = 1
  stopPeople()
  updateParamsPeople({
    currPage: currentPage.value,
    pageSize: 20,
    params:{
      projectId: app.projectId,
      strObj: searchValue.value,
      querySort:0,
      opEmergencyId:visualScreen.layerInteractionData.id,
      personnelTypeIds:selectedQuestionTypes.value
    }
  })
  startPeople()
};
// 查询
const updateSearchValue = (value: string) => {
  currentPage.value = 1;
  searchValue.value = value;

  stopPeople()
  updateParamsPeople({
    currPage: currentPage.value,
    pageSize: 20,
    params:{
      projectId: app.projectId,
      strObj: searchValue.value,
      querySort:0,
      opEmergencyId:visualScreen.layerInteractionData.id,
      personnelTypeIds:selectedQuestionTypes.value
    }
  })
  startPeople()
};
// 刷新
const handleRefresh = () => {
  currentPage.value = 1;
  searchValue.value = ''//清空输入框数据
  selectedQuestionTypes.value = [];//清空选中类型

  stopPeople()
  updateParamsPeople({
    currPage: currentPage.value,
    pageSize: 20,
    params:{
      projectId: app.projectId,
      strObj: searchValue.value,
      querySort:0,
      opEmergencyId:visualScreen.layerInteractionData.id,
      personnelTypeIds:selectedQuestionTypes.value
    }
  })
  startPeople()
};

// 运营人员状态
const getStatusList = async () => {
    let obj= {
    currPage: 1,
    pageSize: 10000,
    projectId: app.projectId,
    opEmergencyId:visualScreen.layerInteractionData.id
  }
  const api = await proxy.$api();
  const res = await api.api.operationsManagementRest.typeOfOperationsPersonnel.request(obj);
  if (res && res.success) {
    let idleSum = 0;
    let workSum = 0;
    if (Array.isArray(res.result) && res.result.length > 0) {
      res.result.forEach(item => {
        if (typeof item.idle === 'number') {
          idleSum += item.idle;
        }
        if (typeof item.work === 'number') {
          workSum += item.work;
        }
      });
    }
    questionTypeOptions.value = app.dictMap['employee_types'].map(vehicle => {
      const matchedItem = res.result.find(item => item.name === vehicle.code);
      return {
        label: vehicle.name,
        value: vehicle.code,
        spare: matchedItem ? matchedItem.idle : 0,
        working: matchedItem ? matchedItem.work : 0
      };
    });
    workStatus.value[0].value=idleSum;
    workStatus.value[1].value=workSum;
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 获取人员列表数据
const getPeopleList = async (obj:queryParamsType) => {
  //   let obj= {
  //   currPage: page,
  //   pageSize: 20,
  //   params:{
  //   projectId: app.projectId,
  //   strObj: searchValue.value,
  //   querySort:0,
  //   // opEmergencyId:visualScreen.layerInteractionData.isSourceSpecial?'':visualScreen.layerInteractionData.id,
  //   opEmergencyId:visualScreen.layerInteractionData.id,
  //   personnelTypeIds:selectedQuestionTypes.value
  //   }
  // }
  const api = await proxy.$api();
  // const res = await api.api.operationsManagementRest.listEvenPersonnel.request(obj);
  let url=visualScreen.layerInteractionData.isSourceSpecial?'listPersonnel':'listEvenPersonnel'
  const res = await api.api.operationsManagementRest[url].request(obj);
  clearMapMarkers() //清除运营人员撒点
  if (res && res.success) {
   if(currentPage.value==1){
      vehicleList.value=[]
    }
      vehicleList.value = vehicleList.value.concat(res.result.list.map((item: any) => {
      return {
         ...item,
        cardType: '运营人员',
        status: item.workStatus==1?'工作中':'空闲',
        content: item.affiliatedUnit,
        NoShowDispose:true,
        showDefaultTitle:true,
        lng:item.mapPosition?Number(item.mapPosition.split(',')[0]):'',
        lat:item.mapPosition?Number(item.mapPosition.split(',')[1]):'',
        // lng:111.788205,
        // lat:22.648484,
        iconSrc: getIcon(item, '运营人员'),
        eventTypeList: ['click', 'mouseover', 'mouseout']
      }
    }));
    notifyBDMap({
      operationType: MapOperationTypeEnum.ADD_MARKERS,
      data: vehicleList.value ,
      key: '运营人员',
      handleEvent: handleMarkerEvent
    });
    currentTime.value = moment().format('YYYY-MM-DD HH:mm:ss')
    totalPage.value = res.result.totalPage;
    totalCount.value = res.result.total;
  } else {
    if (res) ElMessage.error(res.message);
  }
}
// 加载更多数据
const load = () => {
  if(currentPage.value < totalPage.value){
    currentPage.value += 1;
    stopPeople()
    updateParamsPeople({
      currPage: currentPage.value,
      pageSize: 20,
      params:{
        projectId: app.projectId,
        strObj: searchValue.value,
        querySort:0,
        opEmergencyId:visualScreen.layerInteractionData.id,
        personnelTypeIds:selectedQuestionTypes.value
      }
    })
    startPeople()
  }
};
// 撒点相关start

let tempMapData: any = [];
// 上次显示详情弹窗的 markerId
let preMarkerClickId: any = null;
// 当前悬停窗的 Id
let markerHoverId: any = null;
import { getIcon} from '@/views/project/visualizedOperationScreen/components/iconConfig';
let aimData
const itemClick = async (item: any) => {
  if(!item.lng||!item.lat){
    ElMessage.warning('暂无经纬度数据')
    return
  }
  handleShowDialog(item);
}
// 移除雷达瞄准
const removeAimBtn=()=>{
 notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_AIM,
    key: '雷达瞄准',
  });
}
// 显示弹窗详情
const handleShowDialog = async (item: any) => {
  removeAimBtn()
  notifyBDMap({
    source: 'peopleDetail',
    operationType:MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth:600,
    data:item
  });
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_AIM,
    data: item,
    key: '雷达瞄准',
  });
};
// 隐藏弹窗详情
const handleHideDialog = (source: string) => {
  notifyBDMap({
    source,
    data:{},
    operationType:MapOperationTypeEnum.REMOVE_DIALOG,
    isDialog: false
  });
};
// 点击撒点事件
const handleMarkerEvent = async (
  item: any,
  eventType: 'click' | 'mouseover' | 'mouseout'
) => {
  switch (eventType) {
    case 'click':
    console.log('统一的事件处理函数',item,eventType);
      if (preMarkerClickId) {
        if (preMarkerClickId == item.id) {
          // 如果当前点击的标记和上一个相同，隐藏当前标记的弹窗
          handleHideDialog('peopleDetail');
          preMarkerClickId = null;
        } else {
          // 隐藏上一个标记的弹窗，显示当前点击的标记的弹窗
          handleHideDialog('peopleDetail');
          handleShowDialog(item);
          preMarkerClickId = item.id;
        }
      } else {
        handleShowDialog(item);
        preMarkerClickId = item.id;
      }
      break;
    case 'mouseover':
      markerHoverId = item.id;
      console.log('鼠标移入标记：', item);
      break;
    case 'mouseout':
      if (markerHoverId) {
        console.log('鼠标移出标记00000');
      }
      markerHoverId = null;
      console.log('鼠标移出标记：', item);
      break;
  }
};
// 清空地图撒点数据
const clearMapMarkers = () => {
  tempMapData = [];
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '运营人员',
    data:[]
  });
};

watch(mapDialogCloseData, async (newVal) => {
 removeAimBtn()
});

watch(ordinaryDialogCloseData, async (newVal) => {
 if(!ordinaryDialogCloseData.value.isRefresh){
  stopStatus()
  startStatus()

  stopPeople()
  updateParamsPeople({
    currPage: currentPage.value,
    pageSize: 20,
    params:{
      projectId: app.projectId,
      strObj: searchValue.value,
      querySort:0,
      opEmergencyId:visualScreen.layerInteractionData.id,
      personnelTypeIds:selectedQuestionTypes.value
    }
  })
  startPeople()
 }
});
// 在组件卸载前执行清理
onBeforeUnmount(() => {
  handleHideDialog('peopleDetail');
  clearMapMarkers();
  removeAimBtn()

  stopStatus()
  stopPeople()
});
// 撒点相关end

onMounted(async() => {
  // console.log('operatingPeople', visualScreen.layerInteractionData)
  startStatus()
  startPeople()
})
</script>
<style scoped lang="scss">
.operating-vehicles {
    width: 100%;
    height: 100%;
    .operating-vehicles-content {
      width: 100%;
      padding: 0 20px;
      margin-top: 20px;
    }
    .operating-vehicles-list{
      width: 100%;
      margin-top: 10px;
      padding-left: 20px;
      padding-right: 20px;
      // height: calc(100vh - 470px);
    }
    .infinite-list {
    overflow-x: hidden;
    overflow-y: auto;
    height: calc(100vh - 555px);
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
</style>

