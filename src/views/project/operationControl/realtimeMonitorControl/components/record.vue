<template>
  <!-- 操作记录 -->
  <div class="detail-dialog-wrapper">
     <el-dialog v-model="dialogVisible" :show-close="false" :before-close="handleClose">
     <template #header="{ close, titleId, titleClass }">
      <div class="my-header">
        <div class="titleBox">操作记录</div>
        <div style="width:30px"><el-icon class="el-icon--left" @click="close"><Close color="#fff"  /></el-icon></div>
      </div>
    </template>
      <div class="searchBox">
         <!-- <el-date-picker
        v-model="state.date"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        format="YYYY/MM/DD"
        value-format="YYYY-MM-DD"
        clearable
        @change="searchData"
      /> -->
         <el-date-picker
        v-model="state.date"
        value-format="YYYY-MM-DD HH:mm:ss"
        type="datetimerange"
        range-separator="至"
        start-placeholder="开始时间"
        end-placeholder="结束时间"
        class="el-date-picker-box"
        @change="searchData"
      />
      <el-tree-select style="width:200px" @change="searchData" v-model="state.device" clearable placeholder="请选择测控设备类型" :data="deciceType" />
        <el-select
          v-model="state.user"
          placeholder="请选择操作人"
          style="width: 200px"
          @change="searchData"
          clearable
        >
          <el-option
            v-for="item in userList"
            :key="item.id"
            :label="item.name"
            :value="item.id"
          />
        </el-select>
      </div>
      <div class="dialog-content">
       <table-list
        height='400px'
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
      </div>
    </el-dialog>
    <el-dialog v-model="recordLogVisible" :show-close="false" :before-close="CloseEventDetail">
      <template #header="{ close, titleId, titleClass }">
        <div class="my-header">
          <div class="titleBox">日志</div>
          <div style="width:30px"><el-icon class="el-icon--left" @click="close"><Close color="#fff"  /></el-icon></div>
        </div>
      </template>
      <div>
        <ControlLog :deviceDetail='deviceDetail' v-if="recordLogVisible"></ControlLog>
      </div>
    </el-dialog>
  </div>
</template>
<script lang="ts" setup>
import { Search } from '@element-plus/icons-vue';
import { ElMessage,ElMessageBox } from 'element-plus';
import { watch, ref,reactive,getCurrentInstance, } from 'vue';
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import { FormConfig, FormRef, paginationObject, TaskPageResult, TaskQueryParam } from '@/types';
import useStore from '@/store'
const { proxy }: any = getCurrentInstance();
const { app } = useStore();
import {api} from '@/api/api'
import { number } from 'mathjs';
import { listToTree, treeListUtil } from '@/utils';
import ControlLog from './ControlLog.vue';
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
watch(props, (value: any) => {
  dialogVisible.value = value.dialogVisible;
  if(value.dialogVisible){
    searchData();
    getMonitoringManagementList()
  }
});

const state = reactive({
  date: [],
  device: '',
  user: '',
  loading: false,
  queryParams:{
    currPage: 1,
    pageSize: 10,
    params: {
      projectId:app.projectId,
      sysCategoryId:props.selectMenuInfo.id,
      startTime:null,
      endTime:null,
      opUserId:null
    }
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
      label: '操作时间',
      prop: 'recordCreateDate',
      viewFilter: 'time|YYYY-MM-DD HH:MM:ss'
    },
{
      label: '操作人',
      prop: 'createUserName'
    },

    {
      label: '测控设备类型',
      prop: 'deviceTypeNames',
      // render(scope) {
      // return scope.row.device+scope.row.structureEndMileage
      // }
    },
    {
      label: '操作设备数/未复位数',
      prop: 'num',
      render(scope) {
       return  h('div', {}, [
            h('span', { class: 'blue'}, scope.row.totalCount),
            h('span', {}, ' / '),
            h('span', {  class: 'red'}, scope.row.resetCount)
        ])
      }
    },
   {
      label: '测控参数',
      prop: 'channelNames'
    },
    {
      label: '操作结果',
      prop: 'descriptions'
    },
    {
        label: '操作',
        render(scope) {
        return h('div', {}, [
            h('span', { class: 'didNot'}, scope.row.resetStatus?'已复位':''),
            h('span', { onClick: () => handleReset(scope.row), class: 'already'}, !scope.row.resetStatus? '复位':''),
            h('span', { onClick: () => lookLog(scope.row), class: 'alreadyLog'}, ' 日志')
        ]);
      }
    }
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
const deciceType = ref<Array<any>>([])
const userList = ref<Array<any>>([])
const searchData = async() => {
  if(!props.presetStructuralDiagramStructureIdList.structureIdList||props.presetStructuralDiagramStructureIdList.structureIdList.length===0){
   return 
  }
  let obj={...state.queryParams}
  // console.log(state);
  // if(state.date&&state.date.length>0){
  //   // obj.params.startTime=state.date[0]+' 00:00:00'
  //   // obj.params.endTime=state.date[1]+' 00:00:00'
  //   obj.params.startTime= state.date[0] || undefined
  //   obj.params.endTime= state.date[1] || undefined
  // }else{
  //   obj.params.startTime=null
  //   obj.params.endTime=null
  // }
  obj.params.startTime= state.date?.[0] || undefined
  obj.params.endTime= state.date?.[1] || undefined
  // obj.params.sysCategoryId=props.selectMenuInfo.id
  obj.params.deviceTypeId=state.device||null
  obj.params.opUserId=state.user
  obj.params.businessType='preset_structure'
  obj.params.sourceType='op_real_control'
  // obj.params.businessId = props.selectMenuInfo?.presetStructureList?.[0]?.id ?? null;
  obj.params.businessId = props.presetStructuralDiagramStructureIdList?.ids ?? null;
  // obj.params.resetDeviceIds=state.device?[state.device]:[]
  state.loading = true;
  const api = await proxy.$api();
  const res = await api.api.opControlRealTimeDevice.controlRecordList.request(obj);
  if(res && res.success) {
    state.tableData = res.result.list;
    state.total = res.result.total;
    state.loading = false
  } else {
    state.loading = false
    if(res) ElMessage.error(res.message);
  }
};
 function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    searchData();
  }
function handleReset(row) {
  ElMessageBox.confirm('确定将该条操作记录中的所有设备进行复位吗？', '警告', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
      customClass: 'warning',
    })
      .then(async () => {
        let obj={
          projectId:app.projectId,
          // sysCategoryId:props.selectMenuInfo.id,
          controlTaskId:row.id,
          businessType:'preset_structure',
          sourceType:'op_real_control',
          // businessId: props.selectMenuInfo?.presetStructureList?.[0]?.id ?? null,
          businessId: props.presetStructuralDiagramStructureIdList?.ids ?? null,
          deviceIds:row.resetDeviceIds?row.resetDeviceIds.split(',').map(ite=>number(ite)):[],
          measurePointId:row.resetMeasurePointIds?number(row.resetMeasurePointIds.split(',')[0]):null
          // resetMeasurePointIds:row.resetMeasurePointIds?[number(row.resetMeasurePointIds.split(',')[0])]:[]
        }
          const api = await proxy.$api();
          const res = await api.api.opControlRealTimeDevice.batchControlReset.request(obj);
          if(res && res.success) {
            ElMessage.success(res.message)
             searchData();
          } else {
            ElMessage.error(res.message)
          }
      })
      .catch(() => {})
}
// 日志
const deviceDetail=ref({})
const recordLogVisible=ref(false)
const lookLog=async (row)=>{
  deviceDetail.value=row
  recordLogVisible.value = true;
}
const CloseEventDetail = () => {
  recordLogVisible.value = false;
};
// 获取测控参数列表
const getMonitoringManagementList = async () => {
  deciceType.value = []
  const api = await proxy.$api();
  const res = await api.api.deviceTypeRest.list.request({ currPage: 1, pageSize: 99999 });
  if (res && res.success) {
    res.result.list.forEach((item: any) => {
      item.pid = item.parentId,
        item.value = item.id,
        item.label = item.name
    });
    const tempArray = listToTree(res.result.list) || []
    deciceType.value = tempArray
  } else {
    ElMessage.error(res.message);
  }
}
// 获取用户列表
const getUserList = async () => {
  userList.value = []
  const api = await proxy.$api();
  const res = await api.api.userRest.list.request({ currPage: 1, pageSize: 99999, params:{projectId: app.projectId} });
  if (res && res.success) {
    userList.value=res.result?.list||[]
  } else {
    ElMessage.error(res.message);
  }
}
const handleClose = () => {
  state.date= [],
  state.device= '',
  state.user= '',
  state.queryParams={
    currPage: 1,
    pageSize: 10,
    params: {
      projectId:app.projectId,
      sysCategoryId:props.selectMenuInfo.id,
      startTime:null,
      endTime:null,
      opUserId:null
    }
  }
  state.total = 0,
  state.tableData=[]
  dialogVisible.value = false;
  emit('update:dialogVisible', false);
};
onMounted(()=>{
  getUserList()
})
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
::v-deep .el-table .alreadyLog {
  color: #1890ff;
  cursor: pointer;
}
</style>
