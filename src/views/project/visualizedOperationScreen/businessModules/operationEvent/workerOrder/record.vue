<template>
  <!-- 设备控制记录 -->
  <div class="detail-dialog-wrapper">
     <el-dialog v-model="dialogVisible" :show-close="false" :before-close="handleClose" center>
     <template #header="{ close, titleId, titleClass }">
      <div class="my-header">
        <div class="titleBox">设备控制记录</div>
        <div style="width:30px"><el-icon class="el-icon--left" @click="close"><Close color="#fff"  /></el-icon></div>
      </div>
    </template>
      <div class="dialog-content">
       
        <el-table :data="tableData" stripe :loading="loading" max-height='400px' >
      <el-table-column label="序号">
        <template #default="scope">{{ scope.$index + 1 }}</template>
      </el-table-column>
      <el-table-column prop="controlTime" label="执行时间">
        <template #default="scope">{{ getTimeDifference(scope.row.controlTime) }}</template>
      </el-table-column>
      <el-table-column prop="deviceName" label="设备名称" />
      <el-table-column prop="deviceCode" label="设备编号" />
      <el-table-column prop="mileage" label="里程号(方向)">
        <template #default="scope">
          <div>{{scope.row.mileage}}{{ scope.row.direction === 'ascending' ? '上行' : '下行' }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="commandName" label="目标工作状态（新命令）" />
      <el-table-column label="执行结果">
        <template #default="scope">
          <el-icon color="green" v-if="scope.row.deployStatus"><Check /></el-icon>
          <el-icon color="red" v-else><Close /></el-icon>
          <!-- <div v-if="scope.row.deployStatus !== undefined" :class="[scope.row.deployStatus === false ? 'red' : '']" class="color-label">{{ scope.row.deployStatus ? '成功' : '失败' }}</div> -->
        </template>
      </el-table-column>
    </el-table>
      <!-- <Pagination
        :total="total"
        :limit="queryParams.pageSize"
        :page="queryParams.currPage"
        :pageSizes="pageSizes"
        @pagination="currentChange">
      </Pagination> -->
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { Search } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { watch, ref,reactive } from 'vue';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { TaskQueryParam } from '@/types';
import useStore from '@/store';
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
import { formatEmergencyStartTime,getTimeDifference } from '@/utils/date'
const props = defineProps({
  dialogVisible: {
    type: Boolean,
    required: true,
    default: false
  },
  itemInfo:{
    type: Object,
    required: true,
    default: {}
  },
});
const emit = defineEmits(['update:dialogVisible']);
const dialogVisible = ref<boolean>(false);
watch(props, (value: any) => {
  dialogVisible.value = value.dialogVisible;
  queryParams.value.currPage = 1;
  queryParams.value.pageSize = 10;
  if(value.dialogVisible){
    searchData();
  }
});

const state = reactive({
  date: [],
  device: '',
  user: '',
  loading: false,
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {

    },
  } as TaskQueryParam,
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
      label: '执行时间',
      prop: 'controlTime',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
    {
      label: '设备名称',
      prop: 'deviceName',
      render(scope) {
       return  h('div', {}, [
            h('span', { class: 'blue'}, scope.row.num),
            // h('span', {}, ' / '),
            // h('span', {  class: 'red'}, scope.row.noNum)
        ])
      }
    },
 {
      label: '设备编号',
      prop: 'deviceCode'
    },
    {
      label: '里程号（方向)',
      prop: 'mileage',
      render(scope) {
      return scope.row.device+(scope.row.direction=== 'ascending' ? '上行' : '下行')
      }
    },
    {
      label: '目标工作状态（新命令）',
      prop: 'commandName',
      
    },
    {
      label: '执行结果',
      prop: 'resulet',
      render(scope) {
      return scope.row.device+(scope.row.direction=== 'ascending' ? '上行' : '下行')
      }
    },
   
  ] as TableColumnCtx,
});
const {
  total,
  pageSizes,
  tableData,
  columns,
  device,
  user,
  loading,
  queryParams
} = toRefs(state)
const searchData = async () => {
  state.loading = true;
  const api = await proxy.$api();
  // const res = await api.api.opControlTaskRest.getDetail.request({id:props.itemInfo.id});
  const res = await api.api.opControlTaskRest.getDetail.request({id:props.itemInfo.businessId||''});
  if(res && res.success) {
    state.tableData = res.result;
    state.loading = false
  } else {
    state.loading = false
    if(res) ElMessage.error(res.message);
  }
};
const currentChange = (currentPage, pageSize) => {
  queryParams.value.currPage = currentPage.page;
  queryParams.value.pageSize = currentPage.limit;
  // queryParams.value.pageSize = pageSize;
  searchData();
};
const handleClose = () => {
  dialogVisible.value = false;
  emit('update:dialogVisible', {isRefresh: false, dialogVisible: false});
};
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
.my-header{
  display: flex;
  align-items: center;
  // justify-content: center;
  background-color: #1890ff;
  margin-bottom: 15px;
  height: 40px;
  color: #fff;
  .titleBox{
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc(100% - 30px);
  }
}
</style>
