<template>
  <el-dialog title="车辆轨迹详细记录" v-model="dialogVisible" width="810px">
    <div>
      <el-date-picker
        v-model="dateRange"  
        type="datetimerange" 
        start-placeholder="开始时间"
        end-placeholder="结束时间"
        format="YYYY-MM-DD HH:mm:ss" 
        :disabled-date="disabledDate"  
        style="width:330px"
        />
         <el-select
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
        </el-select>
       <el-button type="primary" @click="search">查询</el-button>  
    </div>
    <table-list  highlight-current-row :columns="columns" :data="logList" :loading="loading" :tooltip-effect="'light'" stripe></table-list>
    <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
  </el-dialog>
</template>

<script setup lang="ts">
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types'
import { ref, getCurrentInstance, onMounted, reactive, toRefs, h } from 'vue';
import { FormConfig, LogPageResult, LogQueryParam, paginationObject, FormRef } from '@/types'
import { ElMessage } from 'element-plus'
import { api } from '@/api/api'
import { parseTime } from '@/utils'
import moment from 'moment';
const { proxy }:any = getCurrentInstance();

const dialogVisible = ref(false);
const dateRange = ref([]);
const disabledDate = (time: Date) => {
  return time.getTime() > Date.now();
};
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
      startTime: '',
      endTime: '',
      sourceType: null,
      uuid: "",     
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
      label: '识别来源',
      prop: 'sourceType',
      width: 80,
    },
    {
      label: '所在位置',
      prop: 'structureName',
    },
    {
      label: '行驶速度（km/h）',
      width: 90,
      prop: 'currentSpeed',
    },
    {
      label: '经纬度',
      render(scope: any) {
        return h('span', {}, scope.row.longitude + ',' + scope.row.latitude)
      }
    },
    {
      label: '识别时间',
      prop: 'captureTime',
      render(scope: any) {
        return h('span', {}, moment(scope.row.captureTime).format('YYYY-MM-DD HH:mm:ss'))
      }
      // viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
  ],
   logList: [] as LogPageResult[],
});

const {
  loading,
  total,
  pageSizes,
  queryParams,
  columns,
  logList,
  
} = toRefs(state)


const search = () => {
    if (dateRange.value&&dateRange.value.length > 0) {
      state.queryParams.params.startTime = moment(dateRange.value[0]).valueOf() || '';
      state.queryParams.params.endTime = moment(dateRange.value[1]).valueOf() || '';
    } else {
      state.queryParams.params.startTime = '';
      state.queryParams.params.endTime = '';
    }
    getLogList();
};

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
    const res = await api.api.trafficVehicleRes.vehicleTrackingRecordList.request(state.queryParams);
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
// 暴露给父组件控制弹框显示的方法
const openDialog = async (item:any) => {
  state.queryParams.params.uuid = item.uuid||'';
  state.queryParams.params.plateNo = item.plateNo||'';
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
</style>