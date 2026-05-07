<template>
    <!-- <Layout class="flow-container" :width="width" :title="'已办事项'"> -->
      <!-- <template v-slot:aside>
        <processTypeTree 
        :data="treeData"
        :showOperBtn="false"
        @clickTreeNode="clickTreeNode"
        @getTreeData="getTreeData"
        v-show="isExpand"
        />
        <div class="close expand" v-show="isExpand" @click="clickHandle(false)">
          <i class="iconfont icon-you"></i>
        </div>
      </template> -->
      <!-- <template v-slot:main> -->
      <div class="app-container approval-list">
        <MyCard title="已办事项" class="bpmn-container">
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
      </div>
        <!-- <div class="close collapse" v-show="!isExpand" @click="clickHandle(true)">
          <i class="iconfont icon-you"></i>
        </div> -->
      <!-- </template> -->
    <!-- </Layout> -->
</template>
<script lang="ts">
export default {
    name: 'CompleteList'
}
</script>
<script setup lang="ts">
import { getCurrentInstance, onMounted, reactive, toRefs, ref, computed } from 'vue'; 
import useStore from '@/store';
import { TableColumnsCtx } from '@suit/components-front/packages/Table/src/types';
import { ProcessType } from '@/types';
import { treeListUtil } from '@/utils';
import { paginationObject } from '@/types';
import processTypeTree from '@/views/flowChart/components/processTypeTree.vue';


const { proxy }:any = getCurrentInstance();
const { app } = useStore();

const state = reactive({
  listLoading: false,
  columns: [
    {
      label: '请求标题',
      prop: 'processBodyName',
      width: 450,
    },
    {
      label: '工作流',
      prop: 'processTemplateName',
    },
    {
      label: '创建人',
      prop: 'applyUserName',
    },
    {
      label: '办理时间',
      prop: 'createDate',
    },
    // {
    //   label: '操作',
    //   isOperate: true,
    //   fixed: 'right',
    //   width:100,
    //   list: [
    //     {
    //       class: 'icon-details_fill',
    //       label: '查看',
    //       openForm(scope: any) {
    //         // state.dialog.visible = true
    //         // state.dialog.ico = 'icon-details_fill'
    //         // state.form.data = {...scope.row}
    //       }
    //     }
    //   ],
    // },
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
})
let {
  listLoading,
  columns,
  list,
  listQuery,
  total,
  pageSizes,
} = toRefs(state)

onMounted(() => {
  getList();
  getTreeData();
})


// 右侧表格数据
async function getList() {
  listLoading.value = true
  const api = await proxy.$api();
  const res = await api.api.formDataRest.alreadyMatterList.request(listQuery.value);
  if (res.success) {
    total.value = res.result.total
    list.value = res.result.list.map((item: any) => {
      return {
        ...item,
      }
    });
    listLoading.value = false;
  }
}
 // 分页
function currentChange(val: paginationObject) {
  listQuery.value.currPage = val.page;
  listQuery.value.pageSize = val.limit;
  getList();
}

// 查看表单
function openForm(scope: any) {

}


// 左侧树形数据
let treeData = ref<any>({});
let processTypeList = ref<ProcessType[]>([]);
async function getTreeData() {
  const api = await proxy.$api();
  const res = await api.api.processTypeRest.list.request({projectId: app.projectId});
  if (!res.result) return;
  processTypeList.value = res.result;
  try {
    dealTreeData(processTypeList.value)
  } catch (error) {
    console.log(error)
  }
}
/** 树形数据处理
 * @function dealTreeData
 */
function dealTreeData(types) {
  // 流程类型 修改id 避免组成树出现冲突
  types = types.map((type) => {
    type.realId = type.id
    type.id = `type_${type.id}`
    return type
  })
  treeData.value = treeListUtil(types)
  console.log("tree", treeData.value)
}

/** 树节点的点击
 * @function clickTreeNode
 */
function clickTreeNode(node) {
  // // 当节点为流程时 才进行处理
  // if (node.data.id && String(node.data.id).includes('type_')) return
  // processInfo.value = node.data
  // XmlStr.value = node.data.processXml
} 



  /**
   * 左侧树最大化 最小化
   * @param isExp 
   */
  let isExpand = ref<boolean>(true);
  let width = computed(() => {
    return isExpand.value ? '320px' : '0px'
  });
  function clickHandle(isExp: boolean) {
    isExpand.value = isExp;
  }
</script>
<style lang="scss" scoped>
.flow-container {
  height: calc(100vh - 100px);
  box-shadow: inset 0px 5px 10px -7px #dce7f8;
  background: #F0F6FB; 

  .close {
    width: 33px;
    line-height: 26px;
    text-align: center;
    background: var(--el-bg-color-hover);
    position: absolute;
    cursor: pointer;
    bottom: 14px;

    i {
      display: inline-block;
      color: var(--el-color-primary);
      font-size: 12px;
    }
  }

  :deep(.el-aside) {
    position: relative;

    .expand {
      border-radius: 13px 0px 0px 13px;
      right: 0;

      i {
        transform: rotate(-90deg);
      }
    }
  }

  :deep(.el-main) {
    padding: 0;
    position: relative;

    .collapse {
      border-radius: 0px 13px 13px 0px;
      left: 0;

      i {
        transform: rotate(90deg);
      }
    }
  }
}

.bpmn-container {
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
    }
</style>