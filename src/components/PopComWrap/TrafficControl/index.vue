<!--
 * @Author: tianmengxue 3117180756@qq.com
 * @Date: 2025-06-23 13:41:07
 * @Description: 
 * @FilePath: \suit-its-front-yangxin\src\components\PopComWrap\TrafficControl\index.vue
 * @LastEditTime: 2025-07-01 18:09:16
 * @LastEditors: tianmengxue 3117180756@qq.com
 * 
-->
<template>
  <div class='traffic-control'>
    <el-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      :before-close="() => handleClose(formRef)"
    >
    <div class="dialog-content">
      <h5 class="header-top">
        <span>主线管制</span>
        <el-button type="primary" @click="handleClick">新增</el-button>
      </h5>
      <table-list  highlight-current-row :columns="columns" :data="dataList" :loading="loading" :tooltip-effect="'light'" stripe/>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="[10, 20]" @pagination="currentChange"></Pagination>
    </div>
    </el-dialog>
    <el-dialog :title="`${popName}主线管制`" v-model='dialogVisibleAdd'>
      <AddMeasures v-if='dialogVisibleAdd' @closeDialog="dialogVisibleAdd = false" @handleSubmit="dialogVisibleAdd = false,getListApi(1)" :info='info' :popName='popName' :detailId="detailId"></AddMeasures>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { TableColumnCtx } from '@suit/components-front/packages/Table/src/types';
import AddMeasures from './AddMeasures/index.vue'
import useStore from '@/store';
import moment from 'moment'
import {getNameByCode} from '@/utils'
import { ElMessage,ElMessageBox } from 'element-plus';
const { app } = useStore()
const { proxy }: any = getCurrentInstance()
const props = defineProps({
  info: {
    type: Object,
    default: () => {}
  }
})
const emits = defineEmits(['closeDialog'])
const dialogVisibleAdd = ref(false)//新增弹框是否展示
const dialogVisible = ref(true)
const dialogTitle = ref('交通管制')
const loading = ref(false)
const total = ref(0)
const queryParams = ref({
  currPage:1,
  pageSize:10
})
const columns = ref<TableColumnCtx>([
  {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
  {
    label: '管制措施',
    prop: 'controlMeasure',
    render(scope:any){
      return h('span',{},getNameByCode(scope.row.controlMeasure,'control_measures')||'--')
    }
  },
  {
    label: '路段',
    prop: '',
    render(scope:any){
      return h('span',{},props.info.roadName||'--')
    }
  },{
    label: '方向',
    prop: 'structureName'
  },{
    label: '里程范围',
    prop: '',
    render(scope: any) {
      return h('span', {}, scope.row.startMileage +'~'+ scope.row.endMileage)
    }
  },{
    label: '开始时间',
    prop: 'startTime',
    render(scope: any) {
        return h('span', {},scope.row.startTime?moment(scope.row.startTime).format('YYYY-MM-DD HH:mm:ss'):'--')
    }
  },{
    label: '结束时间',
    prop: 'endTime',
    render(scope: any) {
        return h('span', {},scope.row.endTime?moment(scope.row.endTime).format('YYYY-MM-DD HH:mm:ss'):'--')
    }
  },{
    label: '操作',
    width:120,
    render(scope:any) {
      const actions = [
        h('span', { onClick: () => handeDetail(scope.row), class: 'm-op-btn' }, '查看'),
        h('span', {}, ' | '),
        h('span', { onClick: () => handeEdit(scope.row), class: 'm-op-btn' }, '编辑'),
        h('span', {}, ' | '),
        h('span', { onClick: () => handeDelete(scope.row), class: 'm-op-btn' }, '删除'),
      ];
      return h('div', {}, actions);
    }
  },
])
const dataList:any = ref([
  {
    'measures':'限速',
    'section':'飞安隧道',
    'direction':'上行',
    'startMileage':'K1+200',
    'endMileage':'K8+900',
    'startTime':'2024-07-12 23:12:12',
    'endTime':'2024-07-12 23:12:12',
  },
  {
    'measures':'单向封道',
    'section':'飞安隧道',
    'direction':'上行',
    'startMileage':'K1+200',
    'endMileage':'K8+900',
    'startTime':'2024-07-12 23:12:12',
    'endTime':'2024-07-12 23:12:12',
  },
])
const popName = ref('新增')
const detailId = ref()//点击查看数据id
// 关闭
const handleClose = ()=>{
  emits('closeDialog',true)
}
// 新增
const handleClick = ()=>{
  console.log('新增')
  popName.value = '新增'
  dialogVisibleAdd.value = true
}
// 查看详情
const handeDetail = (row:any)=>{
  popName.value = '查看'
  detailId.value = row.id
  dialogVisibleAdd.value = true
}
const handeEdit = (row:any)=>{
  popName.value = '编辑'
  detailId.value = row.id
  dialogVisibleAdd.value = true
}
// 删除
const handeDelete = (row:any)=>{
  ElMessageBox.confirm('是否确定删除该记录?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    customClass: 'warning',
  }).then(async() => {
    const api = await proxy.$api();
    const res = await api.api.opTrafficRestrictionsRest.remove.request({id:row.id})
    if(res.success){
      ElMessage.success(res.message)
      getListApi()
    }
  })
}
// 分页
function currentChange (val:any){
  queryParams.value.currPage = val.page;
  queryParams.value.pageSize = val.limit;
  getListApi()
}
// 获取列表
const getListApi = async(value?:number)=>{
  const {currPage,pageSize} = queryParams.value
  const params = {
    currPage:value||currPage,
    pageSize,
    params:{
      // projectId:app.projectId,
    }
  }
  const api = await proxy.$api();
  const res = await api.api.opTrafficRestrictionsRest.list.request(params)
  if(res && res.success) {
    dataList.value = res.result.list
    total.value = res.result.total
  }
}
onMounted(()=>{
  getListApi()
})
</script>

<style lang="scss" scoped>
.traffic-control{
  // width: 100% !;
  
  :deep(.el-dialog) {
    width: 920px !important;
    // max-height: calc(max-content - 100px) !important;
    max-height: 800px;
    // top: 44px;
    background: #fff !important;
    .el-dialog__header {
      padding: 23px 30px 13px 30px !important;
      background: #fafafa;
      .el-dialog__headerbtn {
        top: 16px;
      }
    }
    .el-dialog__body {
      padding: 0 30px 20px 30px !important;
      max-height: max-content;
      // overflow-y: auto;
      width: 100%;
    }
    .el-dialog__footer {
      padding: 10px 30px !important;
    }
  }
  .dialog-content{
    padding-bottom: 10px;
    .header-top{
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    ::v-deep .el-table .m-op-btn {
      color: var(--el-color-primary);
      cursor: pointer;
    }
    ::v-deep .el-table .current-row .m-op-btn {
      color: #fff;
    }
  }
}
</style>