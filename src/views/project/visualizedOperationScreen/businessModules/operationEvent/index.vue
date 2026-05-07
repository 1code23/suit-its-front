<template>
  <!-- 实时事件 -->
  <div class="real-time-events">
    <HeaderCom title="实时事件" />
    <div class="traffic-event-content">
        <CommonCheckboxGroup
          v-model="selectedEvents"
          :options="eventOptions"
          label="类型"
          check-all-text="全部"
          :all-count="eventAllCount"
          @change="handleChangeBox"
        />
      <!-- 查询 -->
      <SearchCom
        v-model:modelValue="searchValue"
        @update:modelValue="updateSearchValue"
        @refresh="handleRefresh"
      />
      <!-- 列表内容 -->
      <div v-infinite-scroll="load"
        :infinite-scroll-distance="8"
        :infinite-scroll-immediate="false"
        :infinite-scroll-delay="200" class="list-content infinite-list">
        <template v-if="listData.length > 0">
          <div
            v-for="item in listData"
            :key="item.id"
            class="list-item"
            @click="handleDetail(item)"
          >
            <div class="list-item-title">
              <img
                src="@/assets/images/project/visualizedOperationScreen/two-cars-collide.png"
                alt=""
              />
              <span class="list-item-title-text">{{
                item.eventCategoryName
              }}</span>
              <div class="list-item-time">
                {{ formatEmergencyStartTime(item.emergencyStartTime) }}
              </div>
            </div>
            <div class="list-item-content">
              <span class="list-item-content-item-text">现场情况：</span>
              <span class="list-item-content-item-value">{{
                item.sceneSituation
              }}</span>
            </div>
            <div class="list-item-content">
              <span class="list-item-content-item-text">事件位置：</span>
              <span class="list-item-content-item-value">
                {{item?.roadName + '>'  +item?.roadDirection + '>(' + item?.mileage + ')'}}</span>
            </div>
          </div>
        </template>
        <template v-else>
          <div class="empty-content">
            <img src="@/assets/img/icon-null.png" alt="" />
            <div class="empty-content-text">暂无数据</div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import HeaderCom from '../../components/HeaderCom.vue';
import SearchCom from '../../components/SearchCom.vue';
import CommonCheckboxGroup from '@/views/project/visualizedOperationScreen/components/useCheckboxGroup/index.vue';
import type { CheckboxOptionInterface } from '@/views/project/visualizedOperationScreen/components/useCheckboxGroup/checkbox';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import { getIcon} from '@/views/project/visualizedOperationScreen/components/iconConfig';
// 电力系统 电压
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
import useStore from '@/store';
import { formatEmergencyStartTime } from '@/utils/date';
import {deepEqual} from '@/utils/index'
const { app } = useStore();

// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
const notifyHoverBDMap: any = inject('notifyHoverBDMap');

const props = defineProps({
  flag: {
    type: String,
    default: ''
  },
});

const isDestroyed = ref(false)//是否销毁默认否
// 车辆列表
const listData = ref<
  {
    id: string;
    eventCategoryName: string;
    emergencyStartTime: string;
    sceneSituation: string;
    structureName: string;
    mileage: string;
  }[]
>([]);
let tempMapData: any = [];// 临时撒点数据

const searchValue = ref('');//搜索输入框值
const currentPage = ref(1); //当前页数
const totalPage = ref(1); //总页数
const prevCurrentPage = ref(1); //记录下接口请求页码 与上次调用接口是否相同

const selectedEvents = ref<string[]>([]);//复选选择框值
const eventOptions = ref<CheckboxOptionInterface[]>([]); //复选框列表   例：{ label: '两车相撞', value: '两车相撞', count: 1 }
const eventAllCount = computed(() => {//类型事件总数
  return eventOptions.value.reduce((total, item) => total + item.count, 0);
});

let markerHoverId: any = null;// 当前悬停窗的 Id

// #region 定时刷新
interface queryParamsType {
  currPage: number;
  pageSize: number;
  params: {
    projectId?: number|undefined;
    eventCategoryIds: string[];
    vagueQuery: string;
  };
}
const queryParams = ref<queryParamsType>({
  currPage: currentPage.value,
  pageSize: 10,
  params: {
    projectId: app.projectId,
    eventCategoryIds: selectedEvents.value,
    vagueQuery: searchValue.value
  }
})
const getDataList = async(value:queryParamsType)=>{
  // await getEventOptions();//类型选项列表
  await getEventList(value);//车辆列表数据
}
const {start, stop,updateParams} = refreshInterval<queryParamsType>(
  getDataList,
  60000,
  queryParams.value
)
// #endregion 定时刷新

// 复选框选择
const handleChangeBox = ()=>{
  currentPage.value = 1
  stop()
  updateParams({
    currPage: currentPage.value,
    pageSize: 10,
    params: {
      projectId: app.projectId,
      eventCategoryIds: selectedEvents.value,
      vagueQuery: searchValue.value
    }
  })
  start()
}
// 查询
const updateSearchValue = () => {
  currentPage.value = 1
  updateParams({
    currPage: currentPage.value,
    pageSize: 10,
    params: {
      projectId: app.projectId,
      eventCategoryIds: selectedEvents.value,
      vagueQuery: searchValue.value
    }
  })
  stop()
  start()
};
// 重置
const handleRefresh = async () => {
  currentPage.value = 1 //重置页码
  // selectedEvents.value = []//重置复选框
  await getEventOptions();//类型选项列表
  searchValue.value = ''//重置输入框
  // getEventList()//车辆列表数据
  stop()
  updateParams({
    currPage: currentPage.value,
    pageSize: 10,
    params: {
      projectId: app.projectId,
      eventCategoryIds: selectedEvents.value,
      vagueQuery: searchValue.value
    }
  })
  start()
};

// 获取类型复选框数据
const getEventOptions = async () => {
  let obj = {
    currPage: 1,
    pageSize: 100000,
    projectId: app.projectId
  };
  const api = await proxy.$api();
  const res = await api.api.opEmergencyRest.statisticsCategory.request(obj);
  if (res && res.success) {
    eventOptions.value = res.result.map(item => ({
      label: item.eventCategoryName,
      value: item.eventCategoryId,
      count: item.count
    }));
    // 默认复选框值
    selectedEvents.value = res.result.map((item:any) => item.eventCategoryId);
    queryParams.value.params.eventCategoryIds = selectedEvents.value;
  } else {
    if (res) ElMessage.error(res.message);
  }
};

// 获取车辆列表数据
const getEventList = async (obj:queryParamsType) => {
  const api = await proxy.$api();
  const res = await api.api.opEmergencyRest.statisticsList.request(obj);
  if(isDestroyed.value){
    stop()
    return
  }
  if (res && res.success) {

    if (currentPage.value === 1) {
      listData.value = res.result.list || [];
    } else {
      if(prevCurrentPage.value!=currentPage.value){//定时刷新接口页码不相同时
        prevCurrentPage.value = currentPage.value
        listData.value = [...listData.value, ...(res.result.list || [])];
      }else{//页码相同还取原来的值
        listData.value = [...listData.value]
      }
    }
    totalPage.value = res.result.totalPage;
    if(!selectedEvents.value.length){//复选框为空
      listData.value =[]
      totalPage.value  = 1
    }
     const list = listData.value.map((item: any) => {
      return {
        ...item,
        lng: item.mapPosition.split(',')[0],
        lat: item.mapPosition.split(',')[1],
        iconSrc: getIcon(item,'实时事件'),
        eventTypeList: ['click', 'mouseover', 'mouseout']
      };
    });
    if(!deepEqual(list,tempMapData)){//判断数组是否相同
      clearMapMarkers()//清除撒点
      nextTick(() => {
        setMapMarkers()//撒点
      })
    }
    tempMapData = list

  } else {
    if (res) ElMessage.error(res.message);
  }
};

// 加载更多
const load = () => {
  if(currentPage.value >= totalPage.value) return
  currentPage.value += 1;
  // getEventList();
  stop()
  updateParams({
    currPage: currentPage.value,
    pageSize: 10,
    params: {
      projectId: app.projectId,
      eventCategoryIds: selectedEvents.value,
      vagueQuery: searchValue.value
    }
  })
  start()
};

//点击车辆列表
const handleDetail = (item: any) => {
  item = {
    ...item,
    lng: item.mapPosition.split(',')[0],
    lat: item.mapPosition.split(',')[1],
    iconSrc: getIcon(item,'实时事件'),
    eventTypeList: ['click', 'mouseover', 'mouseout']
  };
  notifyBDMap({
    source: props.flag,
    operationType: MapOperationTypeEnum.ADD_WAVE_AND_CIRCLE,
    data: item,
    key: '事件详情',
    isDialog: false
  });
};

// 撒点
const setMapMarkers = ()=>{
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_MARKERS,
    data: tempMapData,
    key: '实时事件',
    handleEvent: handleMarkerEvent
  });
}
// 清除撒点
const clearMapMarkers = () => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '实时事件',
    data:[]
  });
};
// 统一的事件处理函数
const handleMarkerEvent = async (
  item: any,
  eventType: 'click' | 'mouseover' | 'mouseout'
) => {
  switch (eventType) {
    case 'click':
      handleDetail(item);
      break;
    case 'mouseover':
      handleShowTip(item);
      markerHoverId = item.id;
      break;
    case 'mouseout':
      if (markerHoverId) {
        handleHideTip();
      }
      markerHoverId = null;
      break;
  }
};
// 显示悬停提示框
const handleShowTip = async (item: any) => {
  console.log('item000',item)
  notifyHoverBDMap({
    visible: true,
    info:{
      lat:item.lat,
      lng:item.lng,
      name:item.eventCategoryName
    },
    style:{
      width: 200
    }
  });

};
// 隐藏悬停提示框
const handleHideTip = () => {
  notifyHoverBDMap({
    visible: false,
  });
};
// onBeforeMount(async () => {
//   isDestroyed.value = false;
// });
// onBeforeUnmount(async ()=>{
//   isDestroyed.value = true;
// })
onMounted(async () => {
  console.log('打开')
  isDestroyed.value = false;
  await getEventOptions();//类型选项列表
  start();
});

onUnmounted(() => {
  console.log('销毁')
  isDestroyed.value = true;
  clearMapMarkers();
  stop()
})

</script>
<style scoped lang="scss">
.real-time-events {
  width: 100%;
  height: 100%;

  .traffic-event-content {
    padding: 0px 20px;
    padding-top: 20px;
  }

  .traffic-event-form-item {
    margin-top: 0px;

    ::v-deep .el-form-item__label-wrap {
      .el-form-item__label {
        font-weight: 400;
      }
    }

    .traffic-event-checkbox-group-custom {
      ::v-deep .el-checkbox {
        margin-right: 8px;
      }
    }
  }

  .pile-column-wrapper {
    display: flex;
    align-items: center;
    width: 100%;

    ::v-deep .el-select {
      width: auto;
      flex: 1;
    }
  }

  .el-form-item-custom {
    margin-top: 8px;

    ::v-deep .el-form-item__label-wrap {
      .el-form-item__label {
        font-weight: 400;
      }
    }
  }

  .list-content {
    .list-item {
      width: 100%;
      padding: 10px 20px;
      background: linear-gradient(114deg, #f2f7ff 8%, #e0ecfc 91%);
      border-radius: 6px;
      box-shadow: 3px 3px 6px 0px rgba(0, 0, 0, 0.07);
      margin-bottom: 8px;
      cursor: pointer;

      .list-item-title {
        display: flex;
        align-items: center;
        margin-bottom: 12px;

        .list-item-title-text {
          font-size: 14px;
          font-family: Microsoft YaHei, Microsoft YaHei-Bold;
          font-weight: 700;
          text-align: left;
          color: #262626;
          margin: 0 10px;
        }

        .list-item-time {
          font-size: 12px;
          font-family: Microsoft YaHei, Microsoft YaHei-Regular;
          font-weight: 400;
          text-align: left;
          color: #979797;
        }
      }

      .list-item-content {
        display: flex;
        align-items: center;
        font-size: 12px;
        font-family: Microsoft YaHei, Microsoft YaHei-Regular;
        font-weight: 400;
        text-align: left;
        margin-bottom: 3px;

        .list-item-content-item-text {
          color: #979797;
        }

        .list-item-content-item-value {
          color: #262626;
        }

        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }

  .infinite-list {
    height: calc(100vh - 400px);
    overflow: auto;
    padding-right: 5px;
    .empty-content {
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
</style>
