<template>
  <!-- 运行设备 -->
  <div class="operating-devices">
    <HeaderCom title="路面" />
    <!-- 工作状态 -->
    <div class="operating-devices-content-echart">
      <div
      class="tunnel-cost"
      >
      <img class="tunnel-img" src="@/assets/img/road.png"/>
      <div class="tunnel-text">
        <div>路面总段</div>
        <div><span style="color: #809eff;">{{totalData.totalCount}}</span>段</div>
      </div>
      </div>
      <div
      class="tunnel-cost"
      >
      <img class="tunnel-img" src="@/assets/img/road.png"/>
      <div class="tunnel-text">
        <div>路面总长</div>
        <div><span style="color: #809eff;">{{totalData.totalLength}}</span>m</div>
      </div>
      </div>
    </div>
    <!-- 搜索 -->
    <div class="operating-devices-content">
      <SearchCom
        :time="currentTime"
        @timeRefresh="handleRefresh"
        @sort="handleSort"
        :totalCount="totalCount"
        :modelValue="searchValue"
        :isTimeRefresh="true"
        @update:modelValue="updateSearchValue"
        @refresh="handleRefresh"
      />
    </div>
    <!-- 列表 -->
    <div v-infinite-scroll="load" :infinite-scroll-distance="8" :infinite-scroll-immediate="false" :infinite-scroll-delay="200" class="operating-device-list infinite-list">
      <div class="device-list">
        <div
          class="device-list-content"
          v-for="item in roadList"
          :key="item.id"
        >
          <div class="device-list-content-left">
            <div class="device-list-cont">
              <span>{{ item.name }}</span>
            </div>
            <div>
              <span style="color: #898a8c; font-size: 12px"
                >里程号：{{ item.startMileage }}~{{ item.endMileage }}</span
              >
            </div>
            <div>
              <span style="color: #898a8c; font-size: 12px"
                >长度：{{ item.length }}</span
              >
            </div>
          </div>
          <div
            class="device-list-content-right"
            @click="handleItemDetail(item)"
          >
            详情
          </div>
        </div>
      </div>
      <div v-if="roadList.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
  </div>
</template>
      <script setup lang="ts">
import HeaderCom from '../../components/HeaderCom.vue';
import SearchCom from './components/searchCom.vue';
//   import { chartOption } from './components/echartsoptions';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';

import Echarts from '@/views/project/components/echarts/index.vue';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { chartOption } from '@/views/project/visualizedOperationScreen/businessModules/structureTunnel/components/echartsoptions';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import { handleBDLineData } from '@/views/project/visualizedOperationScreen/hook/handleBDLineData';
import useStore from '@/store';
import { zIndex } from 'html2canvas/dist/types/css/property-descriptors/z-index';
const { app } = useStore();
const mapDialogCloseData: any = inject('mapDialogCloseData');
let controller:any
controller = new AbortController()
const { signal } = controller
let isSelectDetail = ref(false);//是否点击详情

//echarts图表数据
let echartsData = reactive({
  //路面总数
  operationTotalOption: [
    {
      value: 10,
      name: '缺陷路面段'
    },
    {
      value: 15,
      name: '正常路面段'
    }
  ],
  //路面总长
  operationLengthOption: [
    {
      value: 15000,
      name: '缺陷路面长度'
    },
    {
      value: 5000,
      name: '正常路面长度'
    }
  ]
});


onBeforeUnmount(() => {

  stopStatus()
  stopList()

  cancelLineApi()//取消画线接口
  clearLine()// 清除轨迹


})
onMounted(() => {
  // getCountStructSize();
  startStatus()
  // getList()//获取列表
  startList()
});
//路面总长
const totalData=ref<any>({})



//获取路面及路面总长
async function getCountStructSize(params:queryParamsTypeStatus) {
  // let params = {
  //   attribute: 'normal_road',
  //   projectId: app.projectId,
  //   structureType: 'section'
  // };
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.countStructSize.request(
    params
  );
  if (res && res.success) {
    totalData.value=res.result;

    console.log('getCountStructSize', res);
    // warningLevelOptions.value= res.result
  } else {
    if (res) ElMessage.error(res.message);
  }
}

// 搜索
const searchValue = ref({});
const updateSearchValue = (value: any) => {
  currentPage.value = 1;
  searchValue.value = value;
  getStatusList();
  // getList();
  stopList()
  updateParamsList({
    attribute: 'normal_road',
    projectId: app.projectId,
    structureType: 'section',
    ...searchValue.value,
  })
  startList()
};
// 刷新
const handleRefresh = () => {
  currentPage.value = 1;
  // getList();
  stopList()
  updateParamsList({
    attribute: 'normal_road',
    projectId: app.projectId,
    structureType: 'section',
    ...searchValue.value,
  })
  startList()
};
const handleSort = () => {};
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
//点击弹出详情
const handleItemDetail = async (item: any) => {

  // notifyBDMap({
  //   source: 'StructureRoadDetail',
  //   operationType: MapOperationTypeEnum.ADD_DIALOG,
  //   data: { lng: 111.023808, lat: 22.214962, ...item}
  // });
  isSelectDetail.value = true
  // cancelLineApi()//取消未完成调用线段接口
  clearLine()//清除所有线段
  getStructureMileagePathByIds([item.id],(obj:any,res:any)=>{
    // #region 详情画线
    if(res.success&&Object.keys(res.result).length===0||!res.result){
      ElMessage.warning('路段暂无经纬度数据')
      return
    }
    // 清除轨迹
    if (notifyBDMap) {
      notifyBDMap({
        operationType: MapOperationTypeEnum.REMOVE_ALLLINE_LAYERS,
        key:'一般道路'
      });
    }
    notifyBDMap(handleBDLineData(res.result,'一般道路'))
    // #endregion 详情画线

    let longitude
    let latitude
    if(Object.keys(obj).length>0){
      const list = obj[item.id]
      longitude = list[0].path[0].longitude
      latitude = list[0].path[1].latitude
    }
    if(longitude&&latitude){
      notifyBDMap({
        source: 'StructureRoadDetail',
        operationType: MapOperationTypeEnum.ADD_DIALOG,
        data: { lng: longitude||111.023808, lat: latitude||22.214962, ...item}
      });
    }

  })//画当前点击线段

};
// 设备列表数据
const currentPage = ref(1); //当前页数
const totalPage = ref(1); //总页数
const totalCount = ref(0); //总条数
const roadList = ref<any[]>([]);
const roadListExt = ref<any[]>([]);
const prevCurrentPage = ref(1); //记录下接口请求页码 与上次调用接口是否相同
// 获取状态数据
const currentTime = ref('');
const getStatusList = async () => {};

// #region 定时刷新
// 路面及路面总长定时刷新
interface queryParamsTypeStatus {
  attribute: string,
  projectId?: number|undefined,
  structureType: string
}
const queryParamsStatus = ref<queryParamsTypeStatus>({
  attribute: 'normal_road',
  projectId: app.projectId,
  structureType: 'section'
})
const getStatus = async(value: queryParamsTypeStatus)=>{
  await getCountStructSize(value)
}

const {start:startStatus, stop:stopStatus,updateParams:updateParamsStatus} = refreshInterval<queryParamsTypeStatus>(
  getStatus,
  60000,
  queryParamsStatus.value
)
// 列表定时刷新
interface queryParamsTypeList {
  attribute: string,
  projectId?:number|undefined,
  structureType:string,
}
const queryParamsList = ref<queryParamsTypeList>({
  attribute: 'normal_road',
  projectId: app.projectId,
  structureType: 'section',
  ...searchValue.value,
})
const getDataList = async(value: queryParamsTypeList)=>{
  await getList(value)
}
const {start:startList, stop:stopList,updateParams:updateParamsList} = refreshInterval<queryParamsTypeList>(
  getDataList,
  60000,
  queryParamsList.value
)
// #endregion 定时刷新

// 获取设备运行列表数据
const getList = async (obj: queryParamsTypeList) => {
  // let obj = {
  //   attribute: 'normal_road',
  //   projectId: app.projectId,
  //   structureType: 'section',
  //   ...searchValue.value,
  // };

  const api = await proxy.$api();
  const res = await api.api.structureRest.listAll.request(obj,{signal});
  if (res && res.success) {
    res.result;
    console.log('getCountStructSize', res);
    roadList.value= res.result
    currentTime.value=new Date().toLocaleString()
    totalCount.value=res.result?.length
    if(!isSelectDetail.value){//点击了详情就不需要调用全部线段接口
      getStructureMileagePathByIds(roadList.value.map((item:any)=>item.id))
    }
  } else {
    if (res) ElMessage.error(res.message);
  }
};
const load = () => {
  if (currentPage.value < totalPage.value) {
    currentPage.value += 1;
    // getList();
    stopList()
    updateParamsList({
      attribute: 'normal_road',
      projectId: app.projectId,
      structureType: 'section',
      ...searchValue.value,
    })
    startList()
  }
};

// #region 画线相关

// 获取经纬度
async function getStructureMileagePathByIds(ids:Array<number>,callback?:any){
  if(!ids.length) return
  const api = await proxy.$api();
  const res = await api.api.trafficStructureRest.getStructureMileagePathByIds.request(ids,{signal});

  if(res.success){
    callback&&callback(res.result,res)//详情画线信息在回调完成

    if(!callback&&!isSelectDetail.value){//全部画线信息
      if(res.success&&Object.keys(res.result).length===0||!res.result){
        ElMessage.warning('路段暂无经纬度数据')
        return
      }
      // 清除轨迹
      if (notifyBDMap) {
        notifyBDMap({
          operationType: MapOperationTypeEnum.REMOVE_ALLLINE_LAYERS,
          key:'一般道路'
        });
      }
      notifyBDMap(handleBDLineData(res.result,'一般道路'))
    }
  }else{
    ElMessage.error(res.message)
  }
}
// 取消画线接口请求
const cancelLineApi = () => {
  if (!controller) return
  controller?.abort()
}
// 清除画线
const clearLine = ()=>{
  if (notifyBDMap) {
    notifyBDMap({
      operationType: MapOperationTypeEnum.REMOVE_ALLLINE_LAYERS,
      key:'一般道路'
    });
  }
}
// #endregion 画线相关
// 点击右上角×关闭弹框
watch(mapDialogCloseData, async () => {
  clearLine()// 清除轨迹
  isSelectDetail.value = false
  stopList()
  updateParamsList({
    attribute: 'normal_road',
    projectId: app.projectId,
    structureType: 'section',
    ...searchValue.value,
  })
  startList()

});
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
  .operating-devices-content-echart {
    display: flex;
    margin-top: 10px;
    padding: 0 20px;
    gap: 20px;
    margin: 40px auto;
    .tunnel-cost{
      position: relative;
      width: 50%;
      border-radius: 3px;
      background-color: #edf1ff;
      display: flex;
      // justify-content: center;
      align-items: center;
      flex-direction: column;
      .tunnel-img{
        position: absolute;
        width: 50px;
        height: 50px;
        top: -25%;
      }
      .tunnel-text{
        display: flex;
        align-items: center;
        flex-direction: column;
        padding:30px 0 10px 0;
        .tunnel-text span{
          color: #809eff;
        }
      }
    }
  }
  .operating-device-list {
    width: 100%;
    margin-top: 10px;
    padding-left: 20px;
    padding-right: 20px;
    .device-list {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 5px;
      .device-list-content {
        width: 100%;
        // padding: 10px;
        border-radius: 5px;
        background: #e5ebff;
        display: flex;
        justify-content: space-between;
        border-radius: 5px;
        .device-list-content-left {
          padding: 10px;
        }
        .device-list-content-right {
          width: 40px;
          background: #4f7aff;
          writing-mode: vertical-rl;
          display: flex;
          font-size: 14px;
          color: #ffffff;
          border-top-right-radius: 5px;
          border-bottom-right-radius: 5px;
          justify-content: center;
          align-items: center;
          cursor: pointer;
        }
        .device-list-cont {
          display: flex;
          justify-content: start;
          align-items: center;
          gap: 10px;
          font-size: 14px;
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
    height: calc(100vh - 410px);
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

