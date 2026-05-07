<template>
  <!-- 运行车辆 -->
  <div class="operating-vehicles">
    <HeaderCom title="运行车辆" />
    <!-- 工作状态 -->
    <div class="operating-vehicles-content">
      <WorkStatusCom :work-data="workStatus" />
    </div>
    <!-- 车辆类型 -->
    <div class="operating-vehicles-content" style="margin-top: 0px;">
      <CheckboxGroupTwoCom v-model="selectedQuestionTypes" :options="questionTypeOptions" check-all-text="车辆类型"
          :all-count="questionTypeAllCount" @change="handleQuestionTypeChange" />
    </div>
    <!-- 搜索 -->
    <div class="operating-vehicles-content">
      <SearchCom :time="currentTime" @timeRefresh="handleRefresh" :type="'vehicle'" :totalCount='totalCount' v-model:modelValue="searchValue" placeholder="请输入车辆名称/所属单位进行搜索" :isTimeRefresh="true" @update:modelValue="updateSearchValue" @refresh="handleRefresh" />
    </div>
    <!-- 列表 -->
    <div v-infinite-scroll="load" class="operating-vehicles-list infinite-list">
      <CardStatusCardCom v-for="item in vehicleList" :key="item.title" :card-type="item.cardType" :title="item.title" :content="item.content" :status="item.status" :current-situation="item.currentSituation" :itemInfoData="item" @itemClick="itemClick"/>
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
import { ElMessage } from 'element-plus';
import useStore from '@/store';
import moment from 'moment';
const { app, visualScreen } = useStore();
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
const mapDialogCloseData: any = inject('mapDialogCloseData');
const ordinaryDialogCloseData: any = inject('ordinaryDialogCloseData');
// 工作状态 数据
const workStatus = ref([
  {
    title: '空闲',
    value: 0,
  },
  {
    title: '工作中',
    value: 0,
  },
]);

// 距离选项
type CheckboxOptionInterface = {
  label: string;
  value: string | number;
  spare: number;
  working: number;
  offline?: number;
}
//车辆类型列表
const questionTypeOptions=ref<CheckboxOptionInterface[]>([]);
const questionTypeAllCount =ref(0)
// 选中的距离值
const selectedQuestionTypes = ref<string[]>([]);

const currentPage = ref(1);//车辆页码
const totalPage = ref(1);//总页数
const totalCount = ref(0);//总条数
const vehicleList = ref([]);//车辆列表

const searchValue = ref('');//搜索框数据
// 获取状态数据
const currentTime=ref('');

// #region 定时刷新
const combineQuestionTypes=(selectedQuestionTypes:string[], questionTypeOptions:any[])=>{
    const result:string[] = [];
    // 创建一个映射，方便通过 id 快速查找对应的 questionTypeOptions 项
    const optionMap = new Map();
    questionTypeOptions.forEach((option:any) => {
      let data = [option]
      // if(!option.leaf) data = option.children;
      optionMap.set(option.id, data);
    });
    selectedQuestionTypes.forEach(id => {
        const childArr = optionMap.get(id);
        if (childArr) {
            childArr.forEach((item:any) => {
                if (item.code) {
                  result.push(`${item.id}`);
                }
            });
        }
    });
    return result;
}
// 车辆列表定时刷新
interface queryParamsType {
  currPage: number;
  pageSize: number;
  params: {
    projectId?: number|undefined;
    strObj: string;
    querySort:number;
    opEmergencyId:number;
    vehicleTypeIds:string[];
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
    vehicleTypeIds:combineQuestionTypes(selectedQuestionTypes.value,questionTypeOptions.value)
  }
})
const getDataList = async(value:queryParamsType)=>{
  await getVehicleList(value)
}
const {start:startCar, stop:stopCar,updateParams:updateParamsCar} = refreshInterval<queryParamsType>(
  getDataList,
  60000,
  queryParams.value
)

// 车辆运行状态 定时刷新
const getStatusListTime = async()=>{
  await getStatusList()
}
const {start:startStatus, stop:stopStatus} = refreshInterval<any>(
  getStatusListTime,
  60000,
  {}
)
// #endregion 定时刷新


// 处理距离变化
const handleQuestionTypeChange = (values: (string | number)[]) => {
  console.log('选中的距离:', values);
  // getVehicleList(1)
  currentPage.value = 1
  stopCar()
  updateParamsCar({
    currPage: currentPage.value,
    pageSize: 20,
    params:{
      projectId: app.projectId,
      strObj: searchValue.value,
      querySort:0,
      opEmergencyId:visualScreen.layerInteractionData.id,
      vehicleTypeIds:combineQuestionTypes(selectedQuestionTypes.value,questionTypeOptions.value)
    }
  })
  startCar()
};

// 查询
const updateSearchValue = (value: string) => {
  currentPage.value = 1;
  searchValue.value = value;
  // getVehicleList(1)
  stopCar()
  updateParamsCar({
    currPage: currentPage.value,
    pageSize: 20,
    params:{
      projectId: app.projectId,
      strObj: searchValue.value,
      querySort:0,
      opEmergencyId:visualScreen.layerInteractionData.id,
      vehicleTypeIds:combineQuestionTypes(selectedQuestionTypes.value,questionTypeOptions.value)
    }
  })
  startCar()
};
// 刷新
const handleRefresh = () => {
  currentPage.value = 1;//重置页码
  searchValue.value = ''//清空输入框数据
  selectedQuestionTypes.value = [];//清空选中车辆类型
  // getVehicleList(1)
  stopCar()
  updateParamsCar({
    currPage: currentPage.value,
    pageSize: 20,
    params:{
      projectId: app.projectId,
      strObj: searchValue.value,
      querySort:0,
      opEmergencyId:visualScreen.layerInteractionData.id,
      vehicleTypeIds:combineQuestionTypes(selectedQuestionTypes.value,questionTypeOptions.value)
    }
  })
  startCar()
};

// 车辆运行状态接口api
const getStatusList = async () => {
    let obj= {
    currPage: 1,
    pageSize: 100000,
    projectId: app.projectId,
    opEmergencyId:visualScreen.layerInteractionData.id
    // opEmergencyId:visualScreen.layerInteractionData.isSourceSpecial?'':visualScreen.layerInteractionData.id
  }
  const api = await proxy.$api();
  const res = await api.api.operationsManagementRest.typeOfVehicleToOperate.request(obj);
  // let url=visualScreen.layerInteractionData.isSourceSpecial?'operationalVehicles':'typeOfVehicleToOperate'
  // const res = await api.api.operationsManagementRest[url].request(obj);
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
    workStatus.value[0].value=idleSum;
    workStatus.value[1].value=workSum;
    getCarTypeList(res.result)
  } else {
    if (res) ElMessage.error(res.message);
  }
}

// 获取车辆列表数据api
const getVehicleList = async (obj: queryParamsType) => {
  const api = await proxy.$api();
  const res = await api.api.operationsManagementRest.listEventVehicles.request(obj);
  clearMapMarkers() //清除运营车辆
  if (res && res.success) {
   if(currentPage.value==1){
      vehicleList.value=[]
    }
    vehicleList.value = vehicleList.value.concat(res.result.list.map((item: any) => {
      return {
        ...item,
        cardType: '运营车辆',
        title: item.licensePlate,
        status: item.workStatus==1?'工作中':'空闲',
        currentSituation: item.callStatus==1?'调用中':'',
        // lng:item.longitude?Number(item.longitude):'',
        // lat:item.latitude?Number(item.latitude):'',
        lng:item.mapPosition?Number(item.mapPosition.split(',')[0]):'',
        lat:item.mapPosition?Number(item.mapPosition.split(',')[1]):'',
        // lng:111.788205,
        // lat:22.648484,
        iconSrc: getIcon(item, '运营车辆'),
        eventTypeList: ['click', 'mouseover', 'mouseout'],
        content:[]
      }
    }));
      notifyBDMap({
        operationType: MapOperationTypeEnum.ADD_MARKERS,
        data: vehicleList.value ,
        key: '运营车辆',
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
    // getVehicleList(currentPage.value);
    stopCar()
    updateParamsCar({
      currPage: currentPage.value,
      pageSize: 20,
      params:{
        projectId: app.projectId,
        strObj: searchValue.value,
        querySort:0,
        opEmergencyId:visualScreen.layerInteractionData.id,
        vehicleTypeIds:combineQuestionTypes(selectedQuestionTypes.value,questionTypeOptions.value)
      }
    })
    startCar()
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
  console.log(item,111111);
  notifyBDMap({
    source: 'OperatingVehiclesDetailDialog',
    operationType:MapOperationTypeEnum.ADD_DIALOG,
    data:item,
    dialogWidth:600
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
      if (preMarkerClickId) {
        if (preMarkerClickId == item.id) {
          // 如果当前点击的标记和上一个相同，隐藏当前标记的弹窗
          handleHideDialog('OperatingVehiclesDetailDialog');
          preMarkerClickId = null;
        } else {
          // 隐藏上一个标记的弹窗，显示当前点击的标记的弹窗
          handleHideDialog('OperatingVehiclesDetailDialog');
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
      // console.log('鼠标移入标记：', item);
      break;
    case 'mouseout':
      if (markerHoverId) {
        // console.log('鼠标移出标记00000');
      }
      markerHoverId = null;
      // console.log('鼠标移出标记：', item);
      break;
  }
};
// 清空地图撒点数据
const clearMapMarkers = () => {
  tempMapData = [];
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '运营车辆',
    data:[]
  });
};

// 车辆类型列表api
const getCarTypeList=async(array)=>{
  const api = await proxy.$api();
  const res = await api.api.sysCategoryRest.getAllSubsetsBasedOnCode.request({code:"car",parentCode: "resource_category"});
  if(res&&res.success){
    const treeData = buildTree(res.result,array);
    questionTypeOptions.value=treeData
    questionTypeAllCount.value=questionTypeOptions.value.reduce((total, item) => total + item.spare, 0);
  }
}

// 将数据转换为树形结构
const buildTree = (array,dataList) => {
// 使用 Map 存储原始数组中的元素，以 id 为键
const idMap = new Map();
array.forEach(item => {
  idMap.set(item.id, item);
});
// 筛选 treeLevel 为 3 的元素，并添加 childArr 属性
const newArr = array.filter(item => item.treeLevel === 3).map(item => ({
  ...item,
  label:item.name,
  value:item.id,
  childArr: []
}));
// // 构建子数组
newArr.forEach(item => {
  // const children = [];
  // for (const value of idMap.values()) {
  //   if (value.parentId === item.id) {
  //     children.push({
  //       ...value,
  //       spare:dataList.find(ite=>ite.id==value.id)?dataList.find(ite=>ite.id==value.id).idle:0,
  //       work:dataList.find(ite=>ite.id==value.id)?dataList.find(ite=>ite.id==value.id).work:0
  //     });
  //   }
  // }
  const dataItem = dataList.find(dataItem => dataItem.id === item.id)
  if(dataItem) {
    item.spare = dataItem.idle;
    item.working = dataItem.work;
  } else {
    item.spare = 0;
    item.working = 0;
  }
});
return newArr
};


watch(ordinaryDialogCloseData, async (newVal) => {
 if(!ordinaryDialogCloseData.value.isRefresh){
  // await getStatusList();
  // await getVehicleList(1);
  stopStatus()
  startStatus()

  currentPage.value = 1
  stopCar()
  updateParamsCar({
    currPage: currentPage.value,
    pageSize: 20,
    params:{
      projectId: app.projectId,
      strObj: searchValue.value,
      querySort:0,
      opEmergencyId:visualScreen.layerInteractionData.id,
      vehicleTypeIds:combineQuestionTypes(selectedQuestionTypes.value,questionTypeOptions.value)
    }
  })
  startCar()
 }
});

watch(mapDialogCloseData, async () => {
 removeAimBtn()
});
// 在组件卸载前执行清理
onBeforeUnmount(() => {
  handleHideDialog('OperatingVehiclesDetailDialog');
  clearMapMarkers();
  removeAimBtn()

  stopStatus()
  stopCar()
});
// 撒点相关end

onMounted(async() => {
  startStatus()//车辆类型定时刷新
  startCar()//车辆列表定时刷新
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
      height: calc(100vh - 535px);
    }
    .infinite-list {
    overflow-x: hidden;
    overflow-y: auto;
    // height: calc(100vh - 470px);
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

