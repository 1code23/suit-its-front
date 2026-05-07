<template>
    <div class="app-container approval-list">
        <MyCard title="待办事项"  class="bpmn-container">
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
        </MyCard>
        <ProcessApproval v-if="showApproval" v-model:showApproval="showApproval" @refresh="refresh" ></ProcessApproval>
    </div>
</template>
<script lang="ts">
export default {
    name: 'ApprovalList'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, reactive, toRefs } from 'vue';
import useStore from '@/store';
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types';
import { sessionStorage } from '@/utils/storage';
import ProcessApproval from './processApproval.vue'


const { proxy }:any = getCurrentInstance();
const { app } = useStore();

const state = reactive({
  listLoading: false,
  columns: [
    {
      label: '请求标题',
      prop: 'name'
    },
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
        {
          class: 'icon-jinru',
          label: '流程审批',
          click(scope: any) { dealFun(scope) }
        }
      ]
    }
  ] as TableColumnsCtx,
  list: [] as any,
  total: 0,
//   todo: 如果分页的话
//   listQuery: {
//     currPage: 1,
//     pageSize: 100000,
//     params: {
//       projectId: app.projectId
//     }
//   },
  listQuery: {
      projectId: app.projectId
  },
    showApproval: false
})
let {
  listLoading,
  columns,
  list,
  listQuery,
    showApproval
} = toRefs(state)
onMounted(() => {
  getList()
})
function refresh() {
  getList()
}
async function getList() {
  listLoading.value = true
  const api = await proxy.$api();
  const res = await api.api.formDataRest.processBodyList.request(listQuery.value);
  if (res.success) {
      list.value = res.result.map((item) => {
        return {
          ...item,
          status: dealStatus(item.nodeNum, item.nodeName)
        }
      })
    listLoading.value = false
  }
}
function dealStatus(nodeNum, nodeName) {
  let back = nodeNum
  back = `${nodeNum}  ${nodeName}`
  return back
}
function dealFun(val) {
    sessionStorage.set(
      'processInfo',
      JSON.stringify({ ...val.row, isDetial: false })
    )
      showApproval.value = true

      // 如果businessType为空 则为自定义表单  否则为定制化表单
    //   if (val.row.businessType) {
    //     // 现在对于自定义表单基本的做法是跳转到对应的模块中的  但是由于历史遗留问题 KGBG  SGZZSJ SGBG
    //     const legacys = ['KGBG', 'SGZZSJ', 'SGBG']
    //     if (legacys.includes(val.row.businessType)) {
    //       this.$router.myPush({
    //         path: '/formProcess/customizedApproval',
    //         filePath: 'formProcess/customizedApproval/index'
    //       })
    //     } else {
    //     //   this.$router.myPush({
    //     //     path: routerMap[val.row.businessType]['path'],
    //     //     filePath: routerMap[val.row.businessType]['filePath']
    //     //   })
    //     }
    //   } else {
    //     // this.$router.myPush({
    //     //   path: '/formProcess/approvalProcess',
    //     //   filePath: 'formProcess/approvalProcess'
    //     // })
    //   }
    }
</script>
<style lang="scss" scoped></style>