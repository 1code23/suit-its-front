<template>
  <!-- 运行设备 -->
  <div class="operating-devices">
     <div class="legend">
        <div class="legend-normal dataBox">
          <div style="margin-left: 30px">在途车</div>
          <div style="margin-left: 30px;color: #4F7AFF">{{ charLegend.normal }}</div>
        </div>
        <div class="legend-fault dataBox">
          <div style="margin-left: 30px">报警</div>
          <div style="margin-left: 30px;color: #FFA100">{{ charLegend.fault }}</div>
        </div>
      </div>
    <!-- 工作状态 -->
    <div class="operating-devices-content-echart">
      <pie-chart height="100%" width="100%" v-if="state.alarmOptions.series[0].data.length" :id="'alarmLevel'" :options="alarmOptions"></pie-chart>
    </div>
    <!-- 搜索 -->
    <div class="operating-devices-content">
      <SearchCom
        :time="currentTime"
        @timeRefresh="handleRefresh"
        @sort="handleSort"
        :totalCount="totalCount"
        :modelValue="searchValue"
        @update:modelValue="updateSearchValue"
        @refresh="handleRefresh"
      />
    </div>
    <!-- 列表 -->
    <div v-infinite-scroll="load" class="operating-device-list infinite-list">
      <div class="device-list">
        <div
          class="device-list-content"
          v-for="(item,indexs) in diviceList"
          :key="item.id"
          :class="{'selected': selectedIndex == indexs }"
        >
          <div class="device-list-content-left" @click="handleItemDetail(item,indexs)">
            <div class="device-list-cont">
              <img
                src="@/assets/images/project/visualizedOperationScreen/one-car.png"
                alt=""
              />
               <!-- <div class="long-text">{{item.plateNo}}</div> -->
              <el-tooltip :content="item.plateNo">
                <!-- <template #content>
                  <div style="font-size: 12px">{{ item.plateNo }}</div>
                </template> -->
                <div class="long-text">{{item.plateNo}}</div>
              </el-tooltip>
              <div class="list-item-content"> 
                <span :class="['list-item-content-item-subTitle',{ normalClass: !item.alertCount, alertClass: item.alertCount }]">{{!item.alertCount?'正常':'报警'}}</span>
              <!-- <span v-if="item.vehLabel" :key="subTital" class="list-item-content-item-subTitle dangerClass">{{item.vehLabel}}</span> -->
              </div>
              <!-- <el-tag
                :color="DEVICE_STATUS[item.deviceState]?.color"
                style="color: #ffffff"
              >
                {{ DEVICE_STATUS[item.deviceState]?.label }}
              </el-tag> -->
            </div>
            <div>
              <span class="font-info">最新位置:{{item.endStructureName}}</span>
            </div>
            <div>
              <span class="font-info" 
                >当前速度：{{item.currentSpeed}}Km/h</span
              >
            </div>
          </div>
          <div
            class="device-list-content-right"
            @click="goTrajectory(item)"
          >
          <div class="imgBox">
            <div
              v-for="(label, idx) in ['两客一危','大件运输','黑名单','绿通车']" 
              :key="idx" 
              class="subTitle dangerClass"
              >
              {{ label }}
            </div>

            <!-- <img
            v-if="false"
            src="@/assets/images/project/visualizedOperationScreen/accident-2.png"
             style="height: 60px;width: 103px;"
            alt=""
            />
            <div v-if="true" class="noimg" style="font-size:16px;color:#828282;height: 60px;width: 103px;display: flex; align-items: center;justify-content: center;">暂无图片</div> -->
          </div>
           <div class="track-text">轨迹追踪</div>
          </div>
        </div>
      </div>
      <div v-if="diviceList.length === 0" class="empty">
        <img src="@/assets/img/icon-null.png" alt="..." />
        <div>暂无数据</div>
      </div>
    </div>
    <div class="time-wrapper">
      <div style="display: flex; align-items: center">
         <el-icon
          color="#4f7aff"
          size="16"
          class="time-refresh"
          :class="{ rotating: isRotating }"
          @click="handleRefresh"
        >
        <!-- @click="handleTimeRefresh" -->
          <Refresh />
        </el-icon>
        <div class="time-title">更新时间：</div>
        <div class="time-value">{{ currentTime }}</div>
      </div>
      <div class="total-count">
        共<span class="total-count-value">{{ totalCount }}</span>条记录
      </div>
    </div>
  </div>
</template>
    <script setup lang="ts">
import SearchCom from './searchCom.vue';
import CardStatusCardCom from '../../../components/CardStatusCardCom.vue';
import { chartOption } from './echartsoptions';
const { proxy }: any = getCurrentInstance();
import { ElMessage } from 'element-plus';
import useStore from '@/store';
import Echarts from '@/views/project/components/echarts/index.vue';
import { MapOperationTypeEnum } from '@/views/project/visualizedOperationScreen/components/layerEnum';
import { refreshInterval } from '@/views/project/visualizedOperationScreen/hook/refreshInterval';
import { oneCarAlert,oneCarNotAlert,} from '@/views/project/visualizedOperationScreen/components/iconConfig';
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";

const { app } = useStore();
const DEVICE_STATUS = {
  '1': { label: '正常', color: '#15af15' },
  '2': { label: '故障', color: '#ff0000' },
  '0': { label: '离线', color: '#c8c8c8' }
};
let echartsData = reactive({
  operationStatusOption: <any>[
  ]
});

//图表展示
const visible = ref(false);
//图表
const echartsOptions = reactive({
  options: {},
  init: false
});
//图表加载状态
const loadingEcharts = ref(true);
//初始图表
const initEchart = data => {
  visible.value = true;
  //初始化图表
  echartsOptions.options = chartOption.deviceOption(data,'设备总数');
  loadingEcharts.value = false;
};

// 图表start
const state = reactive({
  alarmOptions:{
    color: ['#FE92A8', '#9997FF', '#FFBE80','#68B0FF','#00FFFF','#0000FF','#800080'],
    tooltip: {
      trigger: 'item',
      formatter: '{b}:{d}%'
      // formatter: '{a} <br/>{b}: {c} ({d}%)' // 显示系列名称、项名称和数值及百分比
    },
    legend: {
      bottom: '0%',
      left: 'center',
      type: 'scroll', // 启用滚动类型的图例
      orient: 'horizontal', // 水平排列
      pageButtonItemGap: 10, // 分页按钮间距
      pageButtonPosition: 'end', // 分页按钮位置
      pageFormatter: '{current}/{total}', // 分页格式
      pageIconColor: '#888', // 分页图标颜色
      pageIconInactiveColor: '#ccc', // 分页图标不可用颜色
      pageTextStyle: {
        color: '#888'
      },
      // itemWidth: 80, // 图例项宽度
      // itemHeight: 14, // 图例项高度
      itemGap: 15, // 图例项间距
      textStyle: {
        color: '#333',
        fontSize: 12
      },
      formatter: function(name) {
        return name; // 自定义图例格式化
      }
    },
    series: [
      {
        type: 'pie',
        radius: '40%',
        center: ['50%', '46%'],
        //  startAngle: 180, // 设置图形起始角度为90度
        avoidLabelOverlap: true,// 开启自动布局（优先保证标签不重叠）
        itemStyle: {
          borderRadius: 2,
          borderColor: '#fff',
          borderWidth: 2,
          // color: function (params: any) {
          //   //自定义颜色
          //   const colorList = ['#ffea65', '#ffaf68', '#ff6b6b'];
          //   return colorList[params.dataIndex];
          // }
        },
        label: {
          show: true,//显示label
          // formatter: '{b}<br/>({d}%)', // 显示名称、数值和百分比
          formatter: function(params) {
            return params.name + '\n' + '(' + params.percent + '%)'; // 使用 \n 实现换行
          },
          position: 'outside',//标签位置，可选 'inside' 或 'outside'
          overflow: 'break' // 允许文本换行
        },
        emphasis: {
          label: {
            show: false,
            fontSize: 14,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: true, // 显示连接线
          // length: 3, // 增加连接线的长度
          // length2:5 // 可以设置第二段的长度
        },
        selectedMode: 'single',//设置饼图的选中模式为
        selectedOffset: 5,//设置选中的扇形与未选中扇形之间的「偏移距离」
        data: [
          // { value: 56, name: '小客车' },
          // { value: 24, name: '大客车' },
          // { value: 13, name: '货车' },
          // { value: 7, name: '其他' },
        ]
      }
    ]
  },
})
// 图表end
const {
  alarmOptions,
} = toRefs(state)
// 搜索
const searchValue = ref({});
const updateSearchValue = (value: any) => {
  currentPage.value = 1;
  searchValue.value = value;
  // getList(1);
  stopStatus()//统计定时结束
  updateParamsStatus({//统计参数更新
    queryType:'now',
   ...searchValue.value
    // projectId: app.projectId,
    // deviceCategoryCodes: ['E_SP_SXJ']
  })
  startStatus()//统计定时开始
  // getList(1);
  stopList()//列表定时结束
  updateParamsList({//列表参数更新
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      // projectId: app.projectId,
      // deviceCategoryCodes: ['E_SP_SXJ'],
      queryType:'now',
      ...searchValue.value
    }
  })
  startList()//列表定时开始
};
// 刷新
const handleRefresh = () => {
  currentPage.value = 1;
  // getList(1);
  stopList()//列表定时结束
  updateParamsList({//列表参数更新
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      // projectId: app.projectId,
      // deviceCategoryCodes: ['E_SP_SXJ'],
      queryType:'now',
      ...searchValue.value
    }
  })
  startList()//列表定时开始
};
// 事件详情相关按钮操作通知可视化操控屛主页面的方法
const notifyBDMap: any = inject('notifyBDMap');
//点击弹出详情
const handleItemDetail = async (item: any,index: number) => {
  clearMapMarkers()//清除撒点
  selectedIndex.value = index;
  let tempData={ ...item,lng: item.longitude, lat:item.latitude, iconSrc: item.alertCount?oneCarAlert:oneCarNotAlert}
  notifyBDMap({
    // source: 'MonitorCameraDetail',
    source: 'VehicleOperationDetails',
    operationType: MapOperationTypeEnum.ADD_DIALOG,
    dialogWidth:230,
    data: tempData
    // data: { lng: 111.023808, lat: 22.214962 ,...item,curDetailType:'camera'}
  });
  setMapMarkers(tempData)
};
onBeforeUnmount(()=>{
  clearMapMarkers()
  cancelLineApi()
  stopStatus()//统计定时结束
  stopList()//列表定时结束
  handleHideDialog()//清除弹框
})
const handleHideDialog = () => {
  notifyBDMap({
    data:{},
    operationType:MapOperationTypeEnum.REMOVE_DIALOG,
    key:'在途车辆'
  });
};
onMounted(() => {
  // getStatisticsDeviceFault();
  // //获取列表
  // getList();
  startStatus()//统计定时开始
  currentPage.value = 1
  startList()//列表定时开始
});
const selectedIndex = ref(0);
// 设备列表数据
const currentPage = ref(1); //当前页数
const totalPage = ref(1); //总页数
const totalCount = ref(0); //总条数
const diviceList = ref([]);
const prevCurrentPage = ref(1); //记录下接口请求页码 与上次调用接口是否相同
// 获取状态数据
const currentTime = ref('');

// #region 定时刷新
// 设备总数刷新
interface queryParamsTypeStatus {
  projectId?: number|undefined,
  deviceCategoryCodes: string[],
  queryType:string,
}
const queryParamsStatus = ref<queryParamsTypeStatus>({
  // projectId: app.projectId,
  // deviceCategoryCodes: ['E_SP_SXJ']
  queryType:'now',
})
const getStatus = async(value:queryParamsTypeStatus) => {
  await getStatisticsDeviceFault(value)
};
const {start:startStatus, stop:stopStatus,updateParams:updateParamsStatus} = refreshInterval<queryParamsTypeStatus>(
  getStatus,
  1000*60,
  queryParamsStatus.value
)
// 列表刷新
  interface queryParamsTypeList {
    currPage: number,
    pageSize: number,
    params: {
      // projectId?: number|undefined,
      // deviceCategoryCodes: string[],
      queryType: string,
      plateNo?: string|undefined,
    }
  }
  const queryParamsList = ref<queryParamsTypeList>({
    currPage: currentPage.value,
    pageSize: 20,
    params: {
      // projectId: app.projectId,
      // deviceCategoryCodes: ['E_SP_SXJ'],
      queryType:'now',
      ...searchValue.value
    }
  })
  const getDataList = async(value: queryParamsTypeList)=>{
    await getList(value)
  }
  const {start:startList, stop:stopList,updateParams:updateParamsList} = refreshInterval<queryParamsTypeList>(
    getDataList,
    1000*60,
    queryParamsList.value
  )
// #endregion 定时刷新

// 获取设备运行列表数据
let controller:any
const getList = async (obj:queryParamsTypeList) => {
  clearMapMarkers()
  handleHideDialog()//清除弹框
  try {
  cancelLineApi()
  controller = new AbortController()
  const { signal } = controller
  const api = await proxy.$api();
  // const res = await api.api.opDiseaseOrderRelateRest.getDeviceList.request(obj,{signal});
  delete obj.params.startTime
  delete obj.params.endTime
  // obj.params.hasAlert=true
  const res = await api.api.trafficVehicleRes.vehicleTrackingList.request(obj,{signal});
  if (currentPage.value === 1) {
    diviceList.value = res.result.list || [];
  } else {
    if(prevCurrentPage.value!=currentPage.value){//定时刷新接口页码不相同时
      prevCurrentPage.value = currentPage.value
      diviceList.value = [...diviceList.value, ...(res.result.list || [])];
    }else{//页码相同还取原来的值
      diviceList.value = [...diviceList.value]
    }
  }
  if(diviceList.value.length>0){
    handleItemDetail({...diviceList.value[0]},0)
  }
  totalCount.value=res.result.total
  totalPage.value=res.result.totalPage
  currentTime.value=new Date().toLocaleString()
  // diviceList.value = res.result?.list||[]
  // diviceList.value = res.result.list?.map(item => {
  //   // const parts = item.name?.split(/[_-]/);//截取设备名
  //   // const partx = item.name?.split('-')//截取空间
  //   // const space =partx[0];
  //   // const extractedName = `${parts[parts.length - 2]}-${
  //   //   parts[parts.length - 1]
  //   // }`;
  //   return {
  //     ...item,
  //     // name: extractedName,
  //     // space: space,

  //     // cardType: '摄像头',
  //     // NoShowDispose:true,
  //     // showDefaultTitle:true,
  //     // lng:item?.longitude,
  //     // lat:item?.latitude,
  //     // iconSrc:item?.deviceState? getIcon(item, '摄像头'):'',
  //     // eventTypeList: ['click', 'mouseover', 'mouseout']
  //   };
  // });
  const listPoint  = diviceList.value.filter((item:any) => item.longitude && item.latitude)
  } catch (error) {
    // ElMessage.error('获取数据失败，请重试。');
  }
};
// 取消接口请求
const cancelLineApi = () => {
  // 如果数据量大接口慢 取消未请求成功的接口
  if (!controller) return
  controller.abort()
}
// // 获取设备运行列表数据
// let controller:any
// // 获取设备运行列表数据
// const getList = async (page = 1) => {
//   let obj = {
//     currPage: page,
//     pageSize: 20,
//     params: {
//       projectId: app.projectId,
//       deviceCategoryCodes: ['E_SP_SXJ'],
//       ...searchValue.value
//     }
//   };
//   const api = await proxy.$api();
//   const res = await api.api.opDiseaseOrderRelateRest.getDeviceList.request(obj);
//   totalCount.value=res.result.total
//   currentTime.value=new Date().toLocaleString().replace(/\//g, '-');
//   diviceList.value = res.result.list?.map(item => {
//     const parts = item.name?.split(/[_-]/);//截取设备名
//     const partx = item.name?.split('-')//截取空间
//     const space =partx[0];
//     const extractedName = `${parts[parts.length - 2]}-${
//       parts[parts.length - 1]
//     }`;
//     return {
//       ...item,
//       name: extractedName,
//       space: space
//     };
//   });
// };
const charLegend=ref({normal:0,fault:0})
// 获取设备列表统计数据
const getStatisticsDeviceFault = async (page = 1) => {
  let obj = {
      projectId: app.projectId,
  };
  const api = await proxy.$api();
  const res = await api.api.trafficVehicleRes.countVehicleTracking.request(obj);
  // state.alarmOptions.series[0].data=[
  //   { value: 50, name: '小客车' },
  //   { value: 20, name: '大客车' },
  //   { value: 10, name: '货车' },
  //   { value: 20, name: '其他' },
  // ]
  const handleNormalArr  = processVehicleData(app.dictMap['traffic_vehicles_type'], res.result.vehicleTypeCount);
  const handleAlertArr  = processVehicleData(app.dictMap['traffic_vehicles_type'], res.result.vehicleTypeAlertCount);
  console.log(app.dictMap['traffic_vehicles_type'],handleNormalArr);
  charLegend.value.normal=handleNormalArr.totalCount
  charLegend.value.fault=handleAlertArr.totalCount
  state.alarmOptions.series[0].data=handleNormalArr.arrayList
  // charLegend.value=res.result
  // echartsData.operationStatusOption = convertObjectToArray(res.result)
  //初始化图表Echarts
  // initEchart(echartsData.operationStatusOption);
};
// 处理统计数据
function processVehicleData(arr, list) {
  if (!Array.isArray(arr) || arr.length === 0 || 
        !Array.isArray(list) || list.length === 0) {
        return {
            arrayList: [],
            totalCount: 0
        };
    }
    // 创建一个映射表，通过code快速查找对应的name，提高匹配效率
    const codeToNameMap = {};
    arr.forEach(item => {
        codeToNameMap[item.code] = item.name;
    });
    // 处理list数据，生成arrayList
    const arrayList = list.map(item => {
        // 从映射表中获取对应的name，若未匹配到则显示"未知类型"
        const name = codeToNameMap[item.vehicleType] || "未知类型";
        return {
            value: item.count,
            name: name,
            vehicleType: item.vehicleType
        };
    });
    // 计算所有count的总和
    const totalCount = list.reduce((sum, item) => sum + item.count, 0);
    // 返回处理结果
    return {
      arrayList: arrayList,
      totalCount: totalCount
    };
}

//将返回的数据转换成Echarts格式
const convertObjectToArray=(obj)=> {
    const keyToNameMap = {
        "fault": "故障",
        "normal": "正常"
    };
    return Object.entries(obj).map(([key, value]) => {
        return {
            value: value,
            name: keyToNameMap[key],
        };
    });
}
const load = () => {
   if (currentPage.value < totalPage.value) {
    currentPage.value += 1;
    // getList(currentPage.value);
    stopList()//列表定时结束
    updateParamsList({//列表参数更新
      currPage: currentPage.value,
      pageSize: 20,
      params: {
        queryType:'now',
        ...searchValue.value
      }
    })
    startList()//列表定时开始
  }
};
// 时间刷新
const isRotating = ref(false);
const handleTimeRefresh = () => {
  if (isRotating.value) return; // 如果正在旋转，则不触发新的旋转
  isRotating.value = true;
  getList(1);
  // 动画结束后重置状态
  setTimeout(() => {
    isRotating.value = false;
  }, 1000); // 2秒后结束（1秒/圈 × 2圈）
};
// 跳转到轨迹页面
const goTrajectory = (tempMapData)=>{
  notifyBDMap({
    operationType:'SECONDARYPAGE',
    data: {...tempMapData,curSourceType:'now'},
    key: '在途车辆',
    isShowMapMode:false
    // handleEvent: handleMarkerEvent
  });
}
// 撒点
const setMapMarkers = (tempMapData)=>{
  notifyBDMap({
    operationType: MapOperationTypeEnum.ADD_MARKERS,
    data: [tempMapData],
    key: '在途车辆',
    // handleEvent: handleMarkerEvent
  });
}
// 清除撒点
const clearMapMarkers = () => {
  notifyBDMap({
    operationType: MapOperationTypeEnum.REMOVE_MARKERS,
    key: '在途车辆',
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
      // handleDetail(item);
      break;
    case 'mouseover':
      // handleShowTip(item);
      // markerHoverId = item.id;
      break;
    case 'mouseout':
      // if (markerHoverId) {
      //   handleHideTip();
      // }
      // markerHoverId = null;
      break;
  }
};
</script>
    <style scoped lang="scss">
.operating-devices {
  width: 100%;
  height: 100%;
  .legend {
      display: flex;
      height: 75px;
      justify-content: center;
      align-items: center;
      align-content: center;
      margin: 11px 0 0px 0;
      gap: 20px;
      .dataBox{
        width: 190px;
        height: 75px;
        display: flex;
        justify-content: center;
        flex-direction: column;
        gap: 7px;
        color: #595959;
        // align-items: center;
        background-size: contain;
        background-repeat: no-repeat;
        // background-position: center;
        font-size: 16px;
      }
      .legend-normal {
        background-image: url('@/assets/images/project/visualizedOperationScreen/inTransit.png');
      }
      .legend-fault {
        background-image: url('@/assets/images/project/visualizedOperationScreen/alertBackImg.png');
      }
    }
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
    // padding: 0 20px;
    margin-top: 20px;
  }
  .operating-devices-content-echart {
    display: flex;
    margin-top: 10px;
    height: 170px;
  }
  .operating-device-list {
    width: 100%;
    margin-top: 18px;
    // padding-left: 20px;
    padding-right: 10px;
    height: calc(100vh - 590px);
    .device-list {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      .device-list-content {
        width: 100%;
        background: linear-gradient(114deg,#f2f7ff 8%, #e0ecfc 91%);
        border-radius: 6px;
        box-shadow: 3px 3px 6px 0px rgba(0,0,0,0.07); 
        display: flex;
        justify-content: space-between;
        align-items: center;
       
        .device-list-content-left {
          padding: 12px 0 12px 18px;
          cursor: pointer;
        }
        .device-list-content-right {
          margin-right: 17px;
          width: 121px;
          height: 60px;
          // background: #92ADFF;
          display: flex;
          align-items: center;
          // color: #ffffff;
          // font-size: 10px;
          // border-top-right-radius: 5px;
          // border-bottom-right-radius: 5px;
          // justify-content: center;
          // align-items: center;
          cursor: pointer;
          .imgBox{
            // width: 103px;
            // height: 60px;
          }
          .track-text{
           background: #92ADFF;
            width: 18px;
            height: 60px;
            display: flex;
            writing-mode: vertical-rl;
            justify-content: center;
            align-items: center;
            color: #ffffff;
            font-size: 10px;
            border-top-right-radius: 4px;
            border-bottom-right-radius: 4px;
          }
        }
        .device-list-cont {
          display: flex;
          justify-content: start;
          align-items: center;
          gap:5px;
          font-size: 12px;
          margin-bottom: 5px;
        }
        .device-img {
          width: 20px;
          height: 20px;
          margin-right: 5px;
        }
      }
      .selected {
        background: #acc4f1;
        .long-text,.font-info,.noimg{
          color: #fff !important;
        }
      }
    }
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
.long-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  font-size: 12px;
  color: #262626;
  font-weight: 700;
}
.font-info{
  color: #828282;
  font-size: 11px
}
.time-wrapper {
    margin-top: 13px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    font-family: Microsoft YaHei, Microsoft YaHei-Regular;
    font-weight: 400;
    text-align: left;
    color: #262626;
    .time-refresh {
      margin: 0 10px 0 0;
      cursor: pointer;
      &.rotating {
        animation: rotate-animation 1s linear 2; // 旋转2次，每次1秒
      }
    }
    .total-count {
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-size: 12px;
      color: #262626;
      margin-right: 10px;
    }
    .time-title {
      font-size: 12px;
      color: #787878;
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
    .list-item-content-item-subTitle{ 
      font-size: 11px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: left;
      color: #fff;
      border-radius: 5px;
      padding: 1px 8px;
      margin-left: 5px;
    }
    .dangerClass {
      background: #e3882d;
    }
.normalClass{
  background: #15af15;
}
.alertClass{
  background: #ff4a4a;
}
    &:last-child {
      margin-bottom: 0;
    }
  }
    .subTitle{ 
      font-size: 11px;
      font-family: Microsoft YaHei, Microsoft YaHei-Regular;
      font-weight: 400;
      text-align: left;
      color: #fff;
      border-radius: 5px;
      padding: 1px 8px;
      margin-left: 5px;
      margin-bottom: 5px;
    }
    .dangerClass {
      background: #e3882d;
    }
</style>
    
    