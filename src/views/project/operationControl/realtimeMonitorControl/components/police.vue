<template>
  <!-- 视频报警 -->
  <div class="detail-dialog-wrapper">
    <el-dialog v-model="dialogVisible" :show-close="false" :before-close="handleClose">
      <template #header="{ close, titleId, titleClass }">
        <div class="my-header">
          <div class="titleBox">实时报警</div>
          <div style="width:30px">
            <el-icon class="el-icon--left" @click="close">
              <Close color="#fff" />
            </el-icon>
          </div>
        </div>
      </template>
      <div class="dialog-content">
        <el-radio-group v-model="activeName" style="margin-bottom: 30px" @change="handleClick">
        <el-radio-button v-for="(tab, index) in tabs" :key="index" :label="tab.name">{{ tab.label }}</el-radio-button>
        </el-radio-group>
        <div v-for="(tab, index) in tabs" :key="index">
          <template v-if="activeName === tab.name">
          <el-table :loading="tab.loading" :data="tab.tableData" style="width: 100%" height="350px">
            <el-table-column :label="['1', '2'].includes(activeName)? '报警类型' : '报警等级'" prop="alertType" show-overflow-tooltip>
              <template #default="scope">
                <!-- <img
                  v-if="activeName=='1'||activeName=='2'"
                  :src="getImageUrl(scope.row.alertType)"
                  alt=""
                  style="width:30px;height:30px;margin-right:10px"
                /> -->
                <span v-if="activeName=='2'">{{ dictTypeChange(app.dictMap['vehicle_alert_type'],scope.row.alertType) }}</span>
                <span v-else-if="activeName=='1'"> {{ getNameByCode(scope.row.alertType,'video_alarm_type') }}</span>
                <span v-else> {{ scope.row.alertLevel }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="['2'].includes(activeName)" label="车辆标签" prop="vehicleLabel" show-overflow-tooltip>
              <template #default="scope">
                <span v-for="subTital in scope.row.vehicleLabel?scope.row.vehicleLabel.split(',') : []" :key="subTital" class="list-item-content-item-subTitle">{{ dictTypeChange(vehicleLabelList,subTital) }}</span> 
              </template>
            </el-table-column>
            <el-table-column v-if="['2'].includes(activeName)" label="车牌号" prop="vehiclePlate" show-overflow-tooltip />
            <el-table-column v-if="['4'].includes(activeName)" label="报警设备名称" prop="deviceName" show-overflow-tooltip />
            <el-table-column v-if="['5', '6', '7'].includes(activeName)" label="报警测控参数名称" prop="indexName" show-overflow-tooltip />
            <el-table-column label="所在空间" prop="structureName" show-overflow-tooltip />
            <el-table-column label="里程号(方向属性)" prop="startMileage" show-overflow-tooltip>
              <template #default="scope">
                {{ scope.row.startMileage||'--' }} >  ({{ scope.row.endMileage||'--'}}) ({{ scope.row.deviceDirection||'--' }})
              </template>
            </el-table-column>
            <el-table-column label="报警时间" prop="startDate" show-overflow-tooltip />
            <el-table-column label="报警时间和当前时间的时间差" prop="gapTime" show-overflow-tooltip />
            <el-table-column label="操作" prop="id" show-overflow-tooltip>
              <template #default="scope">
                <span @click="handleDetail(scope.row)" class="already">
                  <el-icon><Document /></el-icon>
                </span>
              </template>
            </el-table-column>
          </el-table>
          <Pagination
            :total="tab.total"
            :limit="tab.queryParams.pageSize"
            :page="tab.queryParams.currPage"
            :pageSizes="pageSizes"
            @pagination="(page) => handlePagination(page, index)"
          />
            <!-- @pagination="(page, pageSize) => handlePagination(page, pageSize, index)" -->
          </template>
        </div>
      </div>
    </el-dialog>
    <el-dialog v-model="eventDetailVisible" :show-close="false" :before-close="CloseEventDetail">
    <template #header="{ close, titleId, titleClass }">
      <div class="my-header">
        <div class="titleBox">报警详情</div>
        <div style="width:30px"><el-icon class="el-icon--left" @click="close"><Close color="#fff"  /></el-icon></div>
      </div>
      </template>
      <div class="componentBox">
        <!-- 添加动态组件 -->
        <component :is="currentComponent" :dialogInfo="dialogInfo" />
      </div>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { Search } from '@element-plus/icons-vue';
import { ElMessage, TabsPaneContext } from 'element-plus';
import { watch, ref, reactive } from 'vue';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { paginationObject } from '@/types';
import { dictTypeChange } from '@/utils/filter.ts';
import { formatEmergencyStartTime,getTimeDifference } from '@/utils/date';
import {getNameByCode} from '@/utils';
const { proxy }: any = getCurrentInstance();
import useStore from '@/store';
const { app } = useStore();

import VideoAlarmCardDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/VideoAlarmCardDetailDialog.vue'; // 视频报警详情
import TrafficSituationCardDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/TrafficSituationCardDetailDialog.vue'; // 交通态势详情
import EeteorologicalCardDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/EeteorologicalCardDetailDialog.vue'; // 气象环境详情
import ImportantCarCardDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/ImportantCarCardDetailDialog.vue'; // 重点车辆详情
// import EquipmentFailureCardDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/EquipmentFailureCardDetailDialog.vue'; // 设备故障详情
import EquipmentFailureCardDetailDialog from './EquipmentFailureCardDetailDialog.vue'; // 设备故障详情
import SlopeSafetyCardDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/SlopeSafetyCardDetailDialog.vue'; // 边坡安全详情
import PowerSystemCardDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/PowerSystemCardDetailDialog.vue'; // 电力系统详情
import EquipmentMetricsDetailDialog from '@/views/project/visualizedOperationScreen/businessModules/operationAlarm/EquipmentMetricsDetailDialog.vue'; // 指标详情

const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  presetStructuralDiagramStructureIdList: {
    type: Object,
    required: true,
    default: () => ({}) // 提供默认值
  },
  selectMenuInfo: {
    type: Object,
    required: true,
    default: () => ({ id: null }) // 提供默认值
  }
});

const emit = defineEmits(['update:dialogVisible']);
const dialogVisible = ref<boolean>(false);

// 监听 props 变化，更新 dialogVisible 并在显示时获取数据
watch(props, (value: any) => {
  dialogVisible.value = value.dialogVisible;
  if (value.dialogVisible) {
    initdata();//定义标签页数据结构
    activeName.value='1'
    searchData();
  }
});
// 车辆标签
const vehicleLabelList = ref<Array<any>>(app.dictMap['traffic_car_tag']);
const vehicleAlertType = ref<Array<any>>(app.dictMap['vehicle_alert_type']);

interface TaskQueryParam {
  currPage: number;
  pageSize: number;
  params: {
    sourceType?: string; 
    [key: string]: any;
  };
}
const tabs=ref<Array<any>>([])
const pageSizes = [10, 15, 50, 100];

const componentList = [
  { name: VideoAlarmCardDetailDialog, id: '1' },//视频
  { name: ImportantCarCardDetailDialog, id: '2' },//重点
  { name: TrafficSituationCardDetailDialog, id: '3' },//交通
  { name: EquipmentFailureCardDetailDialog, id: '4' },//设备
  { name: EeteorologicalCardDetailDialog, id: '5' },//气象
  { name: SlopeSafetyCardDetailDialog, id: '6' },//边坡
  { name: PowerSystemCardDetailDialog, id: '7' },//电力
  { name: EquipmentMetricsDetailDialog, id: '8' }//指标
];

// 获取数据的方法，根据当前标签页获取对应数据
const searchData = async () => {
  if(!props.presetStructuralDiagramStructureIdList.structureIdList||props.presetStructuralDiagramStructureIdList.structureIdList.length===0){
    return 
  }
  const currentTabIndex = tabs.value.findIndex(tab => tab.name === activeName.value);
  if (currentTabIndex!== -1) {
    const api = await proxy.$api();
    const currentTab = tabs.value[currentTabIndex];
    const res = await api.api.opAlertRest.list.request(currentTab.queryParams);
    if(res && res.success) {
      currentTab.tableData = res.result?.list.map((item:any)=>{
        return {
          ...item,
          gapTime: getTimeAgo(item.startDate)
        }
      })   || [];
      currentTab.total = res.result?.total || 0;
    } else {
      if(res) ElMessage.error(res.message);
    }
    currentTab.loading = false;
    // 模拟数据获取，实际应从 API 获取
    // switch (currentTab.name) {
    //   case '1':
    //     currentTab.tableData = [
    //       {
    //         id:1,
    //         name: '1',
    //         startDate: '2022-01-01 10:00:00',
    //         user: '空间2',
    //         device: '小类名称',
    //         num: 10,
    //         noNum: 2,
    //         parameter: '情况',
    //         resulet: 'processed'
    //       },
    //       {
    //         id:2,
    //         name: '1',
    //         startDate: '2022-01-01 10:00:00',
    //         user: '空间3',
    //         device: '小类名称',
    //         num: 10,
    //         noNum: 2,
    //         parameter: '这是现场情况',
    //         resulet: 'unprocessed'
    //       }
    //     ];
    //     currentTab.total = 2;
    //     break;
    //   case '2':
    //     // 模拟数据获取
    //     currentTab.tableData = [
    //       // 重点车辆数据
    //        {
    //         id:1,
    //         name: '2',
    //         startDate: '2022-01-01 10:00:00',
    //         user: '空间3',
    //         device: '小类名称',
    //         num: 10,
    //         noNum: 2,
    //         parameter: '这是现场情况',
    //         resulet: 'unprocessed'
    //       }
    //     ];
    //     currentTab.total = 1;
    //     break;
    //      case '3':
    //     // 模拟数据获取
    //     currentTab.tableData = [
    //       // 重点车辆数据
    //        {
    //         id:2,
    //         name: '3',
    //         startDate: '2022-01-01 10:00:00',
    //         user: '空间3',
    //         device: '小类名称',
    //         num: 10,
    //         noNum: 2,
    //         parameter: '这是现场情况',
    //         resulet: 'unprocessed'
    //       }
    //     ];
    //     currentTab.total = 1;
    //     break;
    //   // 依次处理其他标签页的数据
    // }
    // currentTab.loading = false;
  }
};
// 优化 getTimeAgo 函数
const getTimeAgo = (startDate: string): string => {
  const MINUTE = 60 * 1000;
  const HOUR = 60 * MINUTE;
  const DAY = 24 * HOUR;
  const start = new Date(startDate).getTime();
  const now = new Date().getTime();
  const diff = now - start;
  const days = Math.floor(diff / DAY);
  const hours = Math.floor((diff % DAY) / HOUR);
  const minutes = Math.floor((diff % HOUR) / MINUTE);
  if (days > 0) return `${days}天${hours}小时${minutes}分钟前`;
  if (hours > 0) return `${hours}小时${minutes}分钟前`;
  return `${minutes}分钟前`;
};
const initdata = () => {
  tabs.value=[
    {
      label: '视频报警',
      name: '1',
      loading: false,
      queryParams: {
        currPage: 1,
        pageSize: 10,
        // params: {dealStatus:'unprocessed',sourceType:'op_alert_camera',projectId:app.projectId,structureIdList:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? []}
        params: {dealStatus:'unprocessed',sourceType:'op_alert_camera',projectId:app.projectId,structureIdList:props.presetStructuralDiagramStructureIdList?.structureIdList||[]}
      } as TaskQueryParam,
      total: 0,
      tableData: [] as any
    },
    {
      label: '重点车辆',
      name: '2',
      loading: false,
      queryParams: {
        currPage: 1,
        pageSize: 10,
        // params: {dealStatus:'unprocessed',sourceType:'op_alert_vehicle',projectId:app.projectId,structureIdList:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? []}
        params: {dealStatus:'unprocessed',sourceType:'op_alert_vehicle',projectId:app.projectId,structureIdList:props.presetStructuralDiagramStructureIdList?.structureIdList||[]}
      } as TaskQueryParam,
      total: 0,
      tableData: [] as any
    },
    {
      label: '交通态势',
      name: '3',
      loading: false,
      queryParams: {
        currPage: 1,
        pageSize: 10,
        // params: {dealStatus:'unprocessed',sourceType:'structure:now_congestion',projectId:app.projectId,structureIdList:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? []}
        params: {dealStatus:'unprocessed',sourceType:'structure:now_congestion',projectId:app.projectId,structureIdList:props.presetStructuralDiagramStructureIdList?.structureIdList||[]}
      } as TaskQueryParam,
      total: 0,
      tableData: [] as any
    },
    {
      label: '设备故障',
      name: '4',
      loading: false,
      queryParams: {
        currPage: 1,
        pageSize: 10,
        // params: {dealStatus:'unprocessed',sourceType:'channel:fault',projectId:app.projectId,structureIdList:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? []}
        params: {dealStatus:'unprocessed',sourceType:'channel:fault',projectId:app.projectId,structureIdList:props.presetStructuralDiagramStructureIdList?.structureIdList||[]}
      } as TaskQueryParam,
      total: 0,
      tableData: [] as any
    },
    {
      label: '气象环境',
      name: '5',
      loading: false,
      queryParams: {
        currPage: 1,
        pageSize: 10,
        // params: {dealStatus:'unprocessed',sourceType:'channel:QXZ',projectId:app.projectId,structureIdList:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? []}
        params: {dealStatus:'unprocessed',sourceType:'channel:QXZ',projectId:app.projectId,structureIdList:props.presetStructuralDiagramStructureIdList?.structureIdList||[]}
      } as TaskQueryParam,
      total: 0,
      tableData: [] as any
    },
    {
      label: '边坡安全',
      name: '6',
      loading: false,
      queryParams: {
        currPage: 1,
        pageSize: 10,
        // params: {dealStatus:'unprocessed',sourceType:'channel:BP',projectId:app.projectId,structureIdList:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? []}
        params: {dealStatus:'unprocessed',sourceType:'channel:BP',projectId:app.projectId,structureIdList:props.presetStructuralDiagramStructureIdList?.structureIdList||[]}
      } as TaskQueryParam,
      total: 0,
      tableData: [] as any
    },
    {
      label: '电力系统',
      name: '7',
      loading: false,
      queryParams: {
        currPage: 1,
        pageSize: 10,
        // params: {dealStatus:'unprocessed',sourceType:'channel:BDS',projectId:app.projectId,structureIdList:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? []}
        params: {dealStatus:'unprocessed',sourceType:'channel:BDS',projectId:app.projectId,structureIdList:props.presetStructuralDiagramStructureIdList?.structureIdList||[]}
      } as TaskQueryParam,
      total: 0,
      tableData: [] as any
    },
    {
      label: '指标报警',
      name: '8',
      loading: false,
      queryParams: {
        currPage: 1,
        pageSize: 10,
        // params: {dealStatus:'unprocessed',sourceType:'channel:BDS',projectId:app.projectId,structureIdList:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList ?? []}
        params: {dealStatus:'unprocessed',sourceType:'channel',sectionType:'normal_road,bridge,tunnel',projectId:app.projectId,structureIdList:props.presetStructuralDiagramStructureIdList?.structureIdList||[],exclSourceTypes:['channel:fault','channel:BDS','channel:BP','channel:QXZ'],alertCategory:'now'}
      } as TaskQueryParam,
      total: 0,
      tableData: [] as any
    }
  ]
};

let arr=[
  VideoAlarmCardDetailDialog,
  PowerSystemCardDetailDialog,
  TrafficSituationCardDetailDialog,
  EquipmentFailureCardDetailDialog,
  EeteorologicalCardDetailDialog,
  ImportantCarCardDetailDialog,
  SlopeSafetyCardDetailDialog]
async function handleDetail(row) {
  console.log(row);
  // currentComponent.value = row.id==1?VideoAlarmCardDetailDialog:PowerSystemCardDetailDialog;
  // dialogInfo.value=row
  // eventDetailVisible.value=true
  dialogInfo.value = await getOpAlert(row.id);
  dialogInfo.value.title = tabs.value.find(tab => tab.name === activeName.value)?.label||'';
  dialogInfo.value.echartData = await getEchartsData(row.startDate);
  if(activeName.value === '8'){
    dialogInfo.value.isNotShowAlarmHandling = true;
  }
  currentComponent.value=componentList.find(item=>item.id===activeName.value)?.name||null
  eventDetailVisible.value=true
}
async function getOpAlert(id) {
  const queryParams = { id };
  const api = await proxy.$api();
  const res = await api.api.opAlertRest.get.request(queryParams);
  if (res && res.success) {
    return res.result;
  }
  return null;
}
async function getEchartsData(data:string) {
  const api = await proxy.$api();
  const queryParams= {
    array:true,
    method:'post',
    params:{
      // structureIds:'174,231',
      // date:"2025-01-24"
      // structureIds:props.selectMenuInfo?.presetStructureList?.[0]?.structureIdList?.join(',') ?? '',
      structureIds:props.presetStructuralDiagramStructureIdList.structureIdList?.join(',') ?? '',
      date:data?data.split(' ')[0]:''
    },
    path:'/trafficDirectionSection/avgSpeed'
  }
  const res = await api.api.dataWayDorisRest.transfer.request(queryParams);
  if (res && res.success) {
    return res.result;
  }
  return null;
}
const handleClose = () => {
  currentComponent.value=null
  dialogVisible.value = false;
  emit('update:dialogVisible', false);
};

// // 导入本地图片
// import image1 from '@/assets/police/jam.png';
// import image2 from '@/assets/police/traffic.png';
// import image3 from '@/assets/images/project/visualizedOperationScreen/two-cars-collide.png';
// // 定义图片映射对象
// const imageMap = {
//   'facility_equipment_damage': image1,
//   'now': image2
// };

// // 根据 device 值获取图片 URL 的方法
// const getImageUrl = (device) => {
//   // return imageMap[device] || image3; 
//   return image3; 
// };

const activeName = ref('1');

const handleClick = (tab: TabsPaneContext, event: Event) => {
  console.log(tab, event);
  currentComponent.value=null
  // 切换标签页时重新加载数据
  searchData();
};

// 统一处理分页事件
// const handlePagination = (page: object, pageSize: number, index: number) => {
//   let currentTab = tabs[index];
//   currentTab.queryParams.currPage = page.page;
//   currentTab.queryParams.pageSize = page.limit;
//   searchData();
// };
const handlePagination = (val:any,index:number) => {
  let currentTab = tabs.value[index];
  currentTab.queryParams.currPage = val.page;
  currentTab.queryParams.pageSize = val.limit;
  searchData();
};
// 详情相关start
// 用于存储当前要显示的组件
const currentComponent = ref(null);
const dialogInfo=ref({})
const eventDetailVisible=ref(false)
const CloseEventDetail = () => {
  eventDetailVisible.value = false;
};
// 详情相关end
</script>

<style lang="scss" scoped>
.detail-dialog-wrapper {
  :deep(.el-dialog) {
    width: 920px !important;
    // max-height: calc(max-content - 100px) !important;
    max-height: 800px;
    // top: 44px;
    background: #fff !important;
    .el-dialog__header {
      // padding: 13px 30px 13px 30px !important;
      padding: 0px !important;
      background: #fafafa;
      .el-dialog__headerbtn {
        top: 16px;
      }
    }
    .el-dialog__body {
      // padding: 0 30px 30px 30px !important;
      padding: 0 30px 20px 30px !important;
      // max-height: max-content;
      // overflow-y: auto;
    }
  }
  .dialog-content {
    width: 100%;
  }
  .searchBox {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
  }
}
::v-deep .el-table .already {
  color: var(--el-color-primary);
  cursor: pointer;
}
::v-deep .el-table .current-row .didNot {
  color: #f0f0f0;
}
::v-deep .el-table .current-row .red {
  color: red;
}
::v-deep .el-table .current-row .blue {
  color: #1890ff;
}
.my-header {
  display: flex;
  align-items: center;
  // justify-content: center;
  background-color: #1890ff;
  margin-bottom: 15px;
  height: 40px;
  color: #fff;
  .titleBox {
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc(100% - 30px);
  }
}
.already {
  color: #1890ff;
  cursor: pointer;
}
:deep .el-tabs--card .el-tabs__header .el-tabs__nav-wrap .el-tabs__nav .el-tabs__item {
  width: 90px !important;
  background: #d7d7d7 !important;
  color: #999 !important;
}
:deep .el-tabs__item:nth-child(2) {
  padding-left: 0 !important;
}
:deep .el-tabs__item:nth-child(7) {
  padding-left: 20px !important;
}
:deep .el-tabs--card .el-tabs__header .el-tabs__nav-wrap .el-tabs__nav .el-tabs__item.is-active {
  color: #000 !important;
  background: #fff !important;
}
.componentBox{
  :deep .el-dialog__header{
    text-align: center;
    padding: 10px 0 !important;
    background-color: #1890ff !important;
    margin-bottom: 20px !important;
    display: inline-block !important;
    width: 100% !important;
    height: 40px !important;
    line-height: 40px !important;
  }
  :deep .el-dialog__title{
    color: #fff !important;
  }
   :deep .el-icon{
    color: #fff !important;
    margin-top: -10px !important;
    display: inline-block !important;
  }
  :deep .el-dialog{
    height: 600px !important;
  }
  :deep .el-carousel__item{
    height: 100% !important;
  }
}
</style>