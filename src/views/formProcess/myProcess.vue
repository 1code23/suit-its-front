<template>
<div class="bpmn-myProcess app-container">
    <MyCard title="我的流程"  class="bpmn-container">
      <search-bar v-model="params" :list="searchConfig" @search="searchFun" @reset="resetSearch"></search-bar>
      <table-list
      highlight-current-row
      :columns="columns"
      :data="list"
      :loading="listLoading"
      :tooltip-effect="'light'"
      stripe
      class="table-list"
      >
      </table-list>
      <Pagination :total="total" :limit="listQuery.pageSize" :page="listQuery.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
    </MyCard>
    <ProcessTrack v-if="showTrack" v-model:showTrack="showTrack" ></ProcessTrack>
</div>
</template>
<script lang="ts">
export default {
    name: 'MyProcess'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, reactive, toRefs } from 'vue';
import { sessionStorage } from '@/utils/storage';
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types';
import useStore from '@/store';
import ProcessTrack from './processTrack.vue'
import { FormConfig, paginationObject } from '@/types';
const { proxy }:any = getCurrentInstance();
const { app } = useStore();

const state = reactive({
  listLoading: false,
  columns: [
    {
      label: '请求标题',
      prop: 'name'
    },
    // {
    //   label: '请假理由',
    //   prop: 'reason'
    // },
    {
      label: '处理进度',
      prop: 'status'
    },
    {
      label: '操作',
      isOperate: true,
      type: 'iconButton',
      width: 168,
      list: [
        { class: 'icon-details_fill',
          label: '详情',
          click(scope: any) { detailFun(scope)} 
        },
        {
          class: 'icon-jinru',
          label: '流程跟踪',
          click(scope: any) { enterTrack(scope) }
        }
      ]
    }
  ] as TableColumnsCtx,
  list: [] as any,
  total: 0,
  pageSizes: [10, 15, 50, 100],
  listQuery: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
      projectId: app.projectId
    }
  },
  showTrack: false,
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'searchKey',
      placeholder: '请输入关键字',
      maxlength: "30",
      clearable: true
    }
  ] as FormConfig,
  params: {
    searchKey: ''
  }
})
let {
  listLoading,
  columns,
  list,
  listQuery,
  showTrack,
  total,
  pageSizes,
  searchConfig,
  params,

} = toRefs(state)
onMounted(() => {
  getList()
})
function dealStatus(nodeNum, nodeName) {
  let back = nodeNum
  back = `${nodeNum}  ${nodeName}`
  return back
}
async function getList() {
  listLoading.value = true
  const api = await proxy.$api();
  const res = await api.api.formDataRest.processList.request(listQuery.value);
  if (res.success) {
    if (res.result) {
      total.value = res.result.total
      list.value = res.result.list.map((item) => {
        return {
          ...item,
          status: dealStatus(item.nodeNum, item.nodeName)
        }
      })
    }
    listLoading.value = false
  }
}
 // 分页
function currentChange(val: paginationObject) {
  listQuery.value.currPage = val.page;
  listQuery.value.pageSize = val.limit;
  getList();
}
function detailFun(val) {
  sessionStorage.set(
    'processInfo',
    JSON.stringify({
      ...val.row,
      processBodyId: val.row.id,
      isDetial: true
    })
  )
  // todo:跳转至 流程详情，待补充
  // this.$router.myPush({
  //   path: '/formProcess/detialProcess',
  //   filePath: 'formProcess/detialProcess'
  // })
}
function enterTrack(val) {
  sessionStorage.set(
    'bpmnTaskInfoToTrack',
    JSON.stringify({ ...val.row })
  )
  showTrack.value = true
  // todo: 跳转至 流程跟踪，待补充
  // this.$router.myPush({
  //   path: '/formProcess/processTrack',
  //   filePath: 'formProcess/processTrack'
  // })
}
function searchFun() {
  listQuery.value.currPage = 1
  listQuery.value.params.name = state.params.searchKey
  getList()
}
// 重置
function resetSearch() {
  state.params.searchKey = '';
  searchFun();
}

</script>
<style lang="scss" scoped>
.bpmn-myProcess {
  // padding: 20px;
  .table-list {
    height: calc(100% - 174px);
    :deep(.el-table) {
      height: 100%;
      :deep(.el-scrollbar__view) {
        height: 100%;
        overflow: auto;
      }
    }
  }
  .headTitle {
    font-size: 24px;
    font-weight: bold;
    text-align: center;
  }
  .flex-end {
    display: flex;
    justify-content: flex-end;
  }
  .flex-middle {
    display: flex;
    align-content: center;
  }
  .btns {
    padding: 10px;
  }
  :deep(.searchBarWrapper > .flex:last-child > div .el-button:first-child span:before) {
    background: none;
  }
  :deep(.searchBarWrapper > .flex:first-child > div:last-child .el-button:first-child span:before) {
    display: flex;
    align-items: center;
  }
}
</style>
