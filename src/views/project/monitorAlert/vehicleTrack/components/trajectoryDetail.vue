<template>
  <el-dialog title="道路车辆行驶记录" v-model="dialogVisible" width="810px">
    <div>
      <search-bar
        v-model="queryParams.params"
        :list="searchConfig"
        @search="search"
        @reset="resetSearch"
        class="">
      </search-bar>
      <!-- 驶入时间：<el-date-picker
        v-model="dateRange"  
        type="datetimerange" 
        start-placeholder="驶入开始时间"
        end-placeholder="驶入结束时间"
        format="YYYY-MM-DD HH:mm:ss" 
        :disabled-date="disabledDate"  
        style="width:330px;margin-right:10px"
        /> -->
         <!-- <el-select
          v-model="queryParams.params.sourceType"
          placeholder="请选择识别来源"
          filterable
          clearable
          style="width: 115px;margin: 0 10px"
        >
          <el-option
            v-for="item in souceList"
            :key="item.code"
            :label="item.name"
            :value="item.code"
          />
        </el-select> -->
       <!-- <el-button type="primary" :icon="Search" @click="search">查询</el-button>  
       <el-button type="info" :icon="RefreshRight" @click="report">重置</el-button>   -->
    </div>
    <table-list height="400px" highlight-current-row :columns="columns" :data="logList" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
    <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
  </el-dialog>
</template>

<script setup lang="ts">
import { Delete, Edit, Search, Share,RefreshRight } from '@element-plus/icons-vue'
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types'
import { ref, getCurrentInstance, onMounted, reactive, toRefs, h } from 'vue';
import { FormConfig, LogPageResult, LogQueryParam, paginationObject, FormRef } from '@/types'
import { ElMessage } from 'element-plus'
import { api } from '@/api/api'
import { parseTime } from '@/utils'
import moment from 'moment';
const { proxy }:any = getCurrentInstance();

const emits = defineEmits(['openTrajectory']);
const dialogVisible = ref(false);
const dateRange = ref([]);
const disabledDate = (time: Date) => {
  return time.getTime() > Date.now();
};
const plateNo = ref('');
const souceList=ref([
  {
    code: 'V2X',
    name: 'V2X'
  },
  // {
  //   code: '2', 
  //   name: '自动识别'
  // }
])
const state = reactive({
  // 遮罩层
  loading: false,
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      entryStartTime: '',
      entryEndTime: '',
      plateNo: ""
    }
  } as LogQueryParam,
  columns: [
    {
      label: '序号',
      width: 110,
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
     {
      label: '驶入时间',
      render(scope: any) {
        return h('span', {}, moment(scope.row.entryTime).format('YYYY-MM-DD HH:mm:ss'))
      }
    },
    {
      label: '驶入入口',
      prop: 'startStructureName',
    },
     {
      label: '驶出时间',
      render(scope: any) {
        return h('span', {},scope.row.exitTime? moment(scope.row.exitTime).format('YYYY-MM-DD HH:mm:ss'):'')
      }
    },
     {
      label: '驶出出口',
      render(scope: any) {
        return h('span', {}, scope.row.exitTime?scope.row.endStructureName:'')
      }
    },
    {
      label: '状态',
      render(scope: any) {
        return h('span', {class: scope.row.exitTime?'':'greenClass'}, scope.row.exitTime?'已驶出':'行驶中')
      }
    },
    {
      label: '危险驾驶行为次数',
       render(scope) {
         const actions = [
            h('span', {class: 'blueClass' }, scope.row.totalAlertCount),
          ];
          return h('div', {}, actions);
       }
    },
     {
        label: '操作',
        render(scope) {
         const actions = [
            h('span', { onClick: () => trajectoryDetail(scope.row), class: 'blueClass' }, '行驶轨迹'),
          ];
          return h('div', {}, actions);
      }
    }
  ],
   logList: [] as LogPageResult[],
   searchConfig:[
    {
      tag: 'el-date-picker',
      prop: 'commentTime',
      type: 'datetimerange',
      rangeSeparator: '至',
      startPlaceholder: '驶入开始时间',
      endPlaceholder: '驶入结束时间',
      label: '驶入时间：',
      // rules: [{ required: true, message: '数据开始时间不能为空'}]
    },
   ]
});

const {
  loading,
  total,
  pageSizes,
  queryParams,
  columns,
  logList,
  searchConfig,
} = toRefs(state)


const search = () => {
    const { commentTime } = state.queryParams.params
    state.queryParams.params.plateNo = plateNo.value
    if (commentTime&&commentTime.length > 0) {
      state.queryParams.params.entryStartTime = moment(commentTime[0]).valueOf() || '';
      state.queryParams.params.entryEndTime = moment(commentTime[1]).valueOf() || '';
      // state.queryParams.params.entryStartTime = moment(dateRange.value[0]).valueOf() || '';
      // state.queryParams.params.entryEndTime = moment(dateRange.value[1]).valueOf() || '';
    } else {
      state.queryParams.params.entryStartTime = '';
      state.queryParams.params.entryEndTime = '';
    }
    // if (dateRange.value&&dateRange.value.length > 0) {
      // state.queryParams.params.entryStartTime = moment(dateRange.value[0]).valueOf() || '';
      // state.queryParams.params.entryEndTime = moment(dateRange.value[1]).valueOf() || '';
    // } else {
    //   state.queryParams.params.entryStartTime = '';
    //   state.queryParams.params.entryEndTime = '';
    // }
    getLogList();
};
const report = () => {
  dateRange.value = [];
  search();
}
function resetSearch() {
  state.queryParams = {
    currPage: 1,
    pageSize: 10,
    params: {}
  }
  search();
}
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    getLogList();
  }

  // async function getLogList() {
  //   state.loading = true;
  //   const api = await proxy.$api();
  //   const res = await api.api.trafficVehicleRes.vehicleTrackingRecordList.request(state.queryParams);
  //   if(res && res.success) {
  //     state.logList= res.result.list;
  //     state.total = res.result.total;
  //     state.loading = false;
  //   } else {
  //     state.loading = false;
  //     if(res) ElMessage.error(res.message);
  //   }
  // }
  async function getLogList() {
  state.loading = true;
  try {
    const api = await proxy.$api();
    // const res = await api.api.trafficVehicleRes.vehicleTrackingRecordList.request(state.queryParams);
    const res = await api.api.trafficVehicleRes.vehicleTrackingList.request(state.queryParams);
    if (res && res.success) {
      state.logList = res.result.list;
      state.total = res.result.total;
      return res; // 返回结果，以便调用者处理
    } else {
      if (res) ElMessage.error(res.message);
      throw new Error(res?.message || '获取列表失败');
    }
  } catch (error) {
    ElMessage.error('网络请求错误');
    throw error; // 抛出错误，让调用者捕获
  } finally {
    state.loading = false;
  }
}
const trajectoryDetail = (item:any) => {
  console.log(item);
  emits('openTrajectory', item);
}

// 暴露给父组件控制弹框显示的方法
const openDialog = async (item:any) => {
  state.queryParams.params.plateNo = item.plateNo||'';
  plateNo.value = item.plateNo||'';
  try {
    await getLogList();
    dialogVisible.value = true;
  } catch (error) {
    console.error('加载列表失败', error);
  }
};
defineExpose({
  openDialog
});
</script>

<style scoped lang="scss">
:deep .el-table--border .el-table__inner-wrapper tr td:last-child{
  color: #555 !important;
}
::v-deep .el-table .blueClass {
  color: var(--el-color-primary);
  cursor: pointer;
}
::v-deep .el-table .greenClass {
  color: #52c41a;
  // cursor: pointer;
}

</style>
<style>
.searchBarItem {
  display: flex;
  align-items: center;
  padding-left: 5px;
}
</style>