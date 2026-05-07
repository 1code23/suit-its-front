<template>
  <div class="app-container" v-if="!showBoard">
    <MyCard title="道路车辆监测" class="mgt20">
      <search-bar
        v-model="queryParams.params"
        :list="searchConfig"
        @search="search"
        @reset="resetSearch"
        class="">
        <template #right>
          <el-button type="warning" class="btn" @click="BoardBtn">实时看板</el-button>
        </template>
      </search-bar>

      <table-list
        highlight-current-row
        :columns="columns"
        :data="tableData"
        :loading="loading"
        :tooltip-effect="'light'"
        stripe/>
      <Pagination
        :total="total"
        :limit="queryParams.pageSize"
        :page="queryParams.currPage"
        :pageSizes="pageSizes"
        @pagination="currentChange">
      </Pagination>
    </MyCard>

    <HandleDrawer
      v-model:drawerVisible="drawerVisible"
      :info="state.info"
      :type="state.type"
      :id="channelId"
      @refreshData="getTableList">
    </HandleDrawer>
    <TrajectoryDetail ref="TrajectoryDetailRef" @openTrajectory='openTrajectory'/>
    <component style="z-index:999" :is="activeDialogComponent" :info="activeDialogInfo" @closeDialog='closeDialog' @handleRefresh='handleRefresh'></component>
  </div>
  <RealTimeBoard v-if="showBoard" @backBoard='showBoard=false'></RealTimeBoard>
</template>
<script lang='ts'>
// 轨迹追踪
const DrivingTrajectory = defineAsyncComponent(() =>
  import('@/components/PopComWrap/TrajectoryTracking/DrivingTrajectory.vue')
);
export default {
  components:{
    DrivingTrajectory,//轨迹追踪
  }
}
</script>
<script setup lang="ts">
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { onMounted, reactive, toRefs, getCurrentInstance, h, ref } from 'vue'
import { FormConfig, FormRef, paginationObject, TaskPageResult, TaskQueryParam } from '@/types';
import { api } from '@/api/api';
import useStore from '@/store';
import { ElMessage, ElMessageBox } from 'element-plus';
import PieChart from "@/views/dashboard/components/Chart/PieChart.vue";
import HandleDrawer from './components/HandleDrawer.vue';
import TrajectoryDetail from './components/trajectoryDetail.vue';
import RealTimeBoard from './components/realTimeBoard.vue';
// import TrajectoryTracking from '@/components/PopComWrap/TrajectoryTracking/index.vue';
import { useRouter } from 'vue-router';
import {request} from "@/api/mods/channelAlertRest/countAlertByDeviceType";
import {sessionStorage} from "@/utils/storage";
import { getCurrentDate } from "@/utils/date"
import moment from 'moment';
import { ElLoading } from 'element-plus'
import { listToTree,getNameByCode } from '@/utils';
const { app } = useStore();
const fullscreenLoading = ref(false)
const { proxy }:any = getCurrentInstance();
console.log(app.dictMap,'公共数据字典');
  const propsTree = {
    label: 'name',
    children: 'children',
    isLeaf: 'leaf',
    value: 'id'
  };
  let deviceArrayList=reactive([]);
const state = reactive({
  drawerVisible: false,
  info: {},
  type: 'look', // look: 查看, handle: 处置
  loading: false,
  channelId: null,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
    },
    sortRule: ''
  } as any,
  // } as TaskQueryParam,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  tableData: [] as any,
  columns: [
    {
      label: '序号',
      // width:60,
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      label: '车牌号码',
      prop: 'plateNo'
    },
    {
      label: '车辆类型',
      prop: 'vehicleType',
      render(scope) {
        // return deviceArrayList.length>0?deviceArrayList.find(item => item.id == scope.row.vehicleType).name:''
        return getNameByCode(scope.row.vehicleType, 'traffic_vehicles_type')
      }
    },
  
    // {
    //   label: '报警类型',
    //   prop: 'alertType',
    //   render(scope) {
    //     return app.dictMap['vehicle_alert_type'].find(item => item.code == scope.row.alertType).name;
    //     // return h('div', {}, [h('div', { class: ['alarm-level-' + scope.row.alertLevelNo,'alarm-level-box'] }, app.dictMap['device_alarm_level'].find(item => item.code.split('_')[1] == scope.row.alertLevelNo).name+'报警')])
    //     // return app.dictMap['device_operation_alarm_level'].find(item => item.code == scope.row.alertLevelNo).name+'报警';
    //   }
    // },
    {
      label: '最新驶入时间',
      render(scope) {
        return h('span', {}, moment(scope.row.entryTime).format('YYYY-MM-DD HH:mm:ss'))
      }
    },
     {
      label: '最新驶入入口',
      prop:'startStructureName'
    },
    {
      label: '最新驶出时间',
      render(scope) {
        return h('span', {}, scope.row.exitTime?moment(scope.row.exitTime).format('YYYY-MM-DD HH:mm:ss'):'')
      }
    },
     {
      label: '最新驶出出口',
      render(scope) {
        return h('span', {}, scope.row.exitTime?scope.row.endStructureName:'')
        // return deviceArrayList.length>0?deviceArrayList.find(item => item.id == scope.row.vehicleType).name:''
      }
    },
    {
      label: '行驶状态',
      prop: 'duration',
      render(scope) {
       return h('div', {class: scope.row.exitTime?'':'greenClass'}, scope.row.exitTime?'已驶出':'行驶中')
      }
    },
    {
      label: '当前位置类型',
      prop:''
      // prop: 'dealStatus',
      // render(scope) {
      //   return h('div', {}, [
      //     h('div', { class: ['m-op-nobtn'] }, scope.row.dealStatus)
      //   ])
      // }
    },
    {
      label: '累计驶入次数',
      render(scope) {
        return h('div', {}, [
          h('div', { onClick: () => viewTask(scope.row),class: ['m-op-btn'] }, scope.row.historyCount)
        ])
      }
    },
    {
      label: '累计报警次数',
      prop: 'alertCount', //
      render(scope) {
        return h('div', {}, [
          h('div', { class: ['colorBlue'] }, scope.row.totalAlertCount)
        ])
      }
    }
  ] as TableColumnCtx,

  searchConfig: [
    {
      tag: 'el-input',
      prop: 'plateNo',
      placeholder: '请输入车牌号码',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 'el-date-picker',
      prop: 'commentTime',
      type: 'datetimerange',
      rangeSeparator: '至',
      startPlaceholder: '驶入开始时间',
      endPlaceholder: '驶入结束时间',
      // rules: [{ required: true, message: '数据开始时间不能为空'}]
    },
    // {
    //   tag: 'el-date-picker',
    //   prop: 'commentTime',
    //   placeholder: '驶入时间',
    //   type: 'datetime',
    //   maxlength: '255',
    //   // rules: [{ required: true, message: '数据开始时间不能为空'}]
    // },
    {
      tag: 's-select',
      prop: 'startStructureId',
      placeholder: '请选择报入口',
      clearable: true,
      // options: app.dictMap['vehicle_alert_type'].map((i: any) => ({ label: i.name, value: i.code})),
      options: [],
    },
    {
      tag: 'el-date-picker',
      prop: 'driveOutTime',
      type: 'datetimerange',
      rangeSeparator: '至',
      startPlaceholder: '驶出开始时间',
      endPlaceholder: '驶出结束时间',
    },
    // {
    //   tag: 'el-date-picker',
    //   prop: 'driveOutTime',
    //   placeholder: '驶出时间',
    //   type: 'datetime',
    //   maxlength: '255',
    // },
    {
      tag: 's-select',
      prop: 'endStructureId',
      placeholder: '请选择出口',
      clearable: true,
      // options: app.dictMap['processing_state'].map((i: any) => ({ label: i.name, value: i.code})),
      options: [],
    },
   {
      tag: 's-select',
      prop: 'queryType',
      placeholder: '请选择行驶状态',
      clearable: true,
      // options: app.dictMap['alert_deal_type'].map((i: any) => ({ label: i.name, value: i.code})),
      options: [{label: '行驶中', value: 'now'}, {label: '已驶出', value: 'history'}],
    },
  ] as FormConfig,

})
const showBoard = ref(false)
const {
  drawerVisible,
  loading,
  channelId,
  queryParams,
  total,
  pageSizes,
  tableData,
  columns,
  searchConfig,
} = toRefs(state)
const activeDialogComponent = ref('');
const activeDialogInfo = ref({});
const TrajectoryDetailRef = ref(null);

// 初始化
onMounted(async() => {
  await getStrutureList()
  // await getDeviceList()
  getTableList()
})
async function getStrutureList() {
  state.loading = true;
  const api = await proxy.$api();
  const res = await api.api.structureRest.listAll.request({
    projectId: app.projectId,
    structureType:'toll_station'
  });
  if (res.result) {
    searchConfig.value[2].options = res.result.map((i: any) => ({ label: i.name, value: i.id}))
    searchConfig.value[4].options = res.result.map((i: any) => ({ label: i.name, value: i.id}))
  }
  state.loading = false;
}
// async function getDeviceList() {
//   state.loading = true;
//   const api = await proxy.$api();
//   const res = await api.api.deviceTypeRest.list.request({
//     currPage: 1,
//     pageSize: 1000,
//     params: {}
//   });
//   if (res.result) {
//     const flatData = res.result.list.map((i: any) => ({
//       ...i,
//       pid: i.parentId,
//       label: i.name,
//       value: i.id + '-' + i.name
//     }));
//     deviceArrayList=flatData
//     searchConfig.value[2].data = listToTree(flatData);
//   }
//   state.loading = false;
// }
// 分页方法
function currentChange(val: paginationObject) {
  state.queryParams.currPage = val.page;
  state.queryParams.pageSize = val.limit;
  getTableList();
}

// 查询接口
async function getTableList() {
  const { datetRange,commentTime,driveOutTime } = state.queryParams.params
  state.loading = true;
  state.queryParams.params.startTime = commentTime&&commentTime.length>0 ? moment(commentTime[0]).valueOf() : undefined;
  state.queryParams.params.endTime = commentTime&&commentTime.length>0 ? moment(commentTime[1]).valueOf() : undefined;
  state.queryParams.params.entryStartTime = driveOutTime&&driveOutTime.length>0 ? moment(driveOutTime[0]).valueOf() : undefined;
  state.queryParams.params.entryEndTime = driveOutTime&&driveOutTime.length>0 ? moment(driveOutTime[1]).valueOf() : undefined;
  // state.queryParams.params.startStructureId= 1060;
  const api = await proxy.$api();
  const res = await api.api.trafficVehicleRes.vehicleTrackingList.request(state.queryParams);
  if(res && res.success) {
    state.tableData = res.result.list;
    state.total = res.result.total;
    state.loading = false
  } else {
    state.loading = false
    if(res) ElMessage.error(res.message);
  }
}

// 查询
function search() {
  state.queryParams.currPage = 1;
  getTableList();
}
// 重置
function resetSearch() {
  state.queryParams = {
    currPage: 1,
    pageSize: 10,
    params: {}
  }
  getTableList();
}
// 实时看板
const BoardBtn = () => {
showBoard.value = true;
}
//道路车辆行驶记录
function viewTask(row) {
  TrajectoryDetailRef.value.openDialog(row);
  // state.type = 'look';
  // state.info = row;
  // state.drawerVisible = true;
  // state.channelId = row.channelId;
}
// 打开历史轨迹
const openTrajectory = (row) => {
  activeDialogInfo.value = row;
  activeDialogComponent.value = 'DrivingTrajectory';
}

const handleRefresh = () => {
  getTableList();
}
const closeDialog = () => {
  activeDialogComponent.value = '';
}

</script>

<style scoped lang="scss">
.mgt20 {
  margin-top: 20px;
}
.between {
  justify-content: space-between;
}
.app-container {
  :deep(.mxCard) {
    height: 100% !important;
  }
  .dev-alarm-container {
    :deep(.el-card__body) {
      display: flex;
      justify-content: space-between;
      padding: 8px 30px 0px 30px !important;
    }
    :deep(.table){
      margin-bottom: 0px;
      margin-top: 8px;
    }
  }
}
::v-deep .el-table .m-op-btn {
  color: var(--el-color-primary);
  cursor: pointer;
}
::v-deep .el-table .greenClass {
  color: #52c41a;
}
::v-deep .el-table .current-row .m-op-btn {
  color: #fff;
}

</style>
<style>
.alarm-level-1 {
  background-color: #FF0000;
}
.alarm-level-2 {
  background: #FFA500;
}
.alarm-level-3 {
  background-color: #FFFF00;
}
.alarm-level-4 {
  background-color: #00FF00;
}
.alarm-level-5 {
  background-color: #00FFFF;
}
.alarm-level-6 {
  background-color: #0000FF;
}
.alarm-level-7 {
  background-color: #800080;
}
.alarm-level-box {
  color: #fff;
  border-radius: 2px;
  width: 60px;
  height: 18px;
  font-size: 12px;
  font-weight: 400;
  display: flex;
  justify-content: center;
  align-items: center;
}
.colorBlue {
  color: #1990ff;
}
.cursor {
  cursor: pointer;
}
::v-deep .el-table .m-op-nobtn {
  color: var(--el-color-primary);
}
::v-deep .el-table .current-row .m-op-nobtn {
  color: #fff;
}
.el-range-editor.el-input__wrapper{
  width: 300px;
}
.searchBarItem .el-select {
min-width: 160px;
}
</style>
