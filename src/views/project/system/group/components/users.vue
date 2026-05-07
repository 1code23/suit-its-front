<template>
  <div class="add-user-container">
    <div class="user-header">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="loadData" @reset="resetSearch">
        <template #right></template>
      </search-bar>
    </div>
    <div class="user-content customScroll">
      <!-- <table-list ref="tableRef" @selection-change="handleSelectionChange" highlight-current-row :data="userList" :columns="columns" :loading="loading" class="userlist" :tooltip-effect="'light'" stripe></table-list> -->
      <el-table
      ref="tableRef"
      :data="userList"
      :loading="loading"
      class="userlist" :tooltip-effect="'light'" stripe
      highlight-current-row
      style="width: 100%"
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" />
      <el-table-column type="index" label="序号" width="70" />
      <el-table-column label="姓名" prop="name"></el-table-column>
      <el-table-column label="手机号" prop="mobile"></el-table-column>
      <el-table-column label="所属组织" prop="orgName"></el-table-column>
      <el-table-column label="是否负责人" prop="isGroupLeader">
        <template #default="scope">
            <el-switch v-model="scope.row.isGroupLeader" inline-prompt size="small"></el-switch>
        </template>
      </el-table-column>
    </el-table>
    </div>
  </div>
</template>

<!-- setup 无法设置组件名称，组件名称keepAlive必须 -->
<script lang="ts">
export default {
  name: 'user',
};
</script>

<script setup lang="ts">
// Vue依赖
import {
  reactive,
  onMounted,
  getCurrentInstance,
  toRefs,
  resolveComponent,
  h,
  nextTick,
  ref,
PropType,
watch
} from 'vue';

// 导入类型
import {
  UserItem,
  UserQueryParam,
  FormConfig,
  Org
} from '@/types';
import {TableColumnsCtx} from "@suit/components-front/packages/Table/src/types";
import {parseTime, listToTree} from '@/utils';
import {api} from '@/api/api';
import { ElMessage } from 'element-plus';

import useStore from '@/store';
import { onUnmounted } from 'vue';

const { app } = useStore();
const { proxy }: any = getCurrentInstance();
const props = defineProps({
  users: {
    type: Array as PropType<any>,
    default: () => []
  },
  groupId: {
      type: Number as PropType<any>,
      default: 0
  },
  selectIds: {
    type: Array,
    default: () => []
  },
  bindList: {
    type: Array,
    default: () => []
  },
})

const state = reactive({
  // 遮罩层
  loading: true,
  // 用户分页数据
  userList: [] as UserItem[],
  selectedUserList: [] as any,
  // 查询参数
  queryParams: {
    currPage: 1,
    pageSize: 10000,
    params: {
      name: '',
      mobile: ''
    }
  } as UserQueryParam,
  columns: [
  {
        type: 'selection',
        seletable: 'selectable',
        width: 80
    },
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      prop: 'name',
      label: '姓名',
    },
    {
      label: '手机号',
      prop: 'mobile'
    },
    {
      label: '所属组织',
      prop: 'orgName'
    },
    {
      label: '是否负责人',
      prop: 'isGroupLeader',
      render(scope: any) {
        const elSwitch = resolveComponent('el-switch');
        return h(elSwitch, {
          modelValue: !!scope.row.isGroupLeader,
          size: 'small',
          'onUpdate:modelValue'(e: any) {
            scope.row.isGroupLeader = e;
          },
          'active-text': '启用',
          'inactive-text': '禁用',
          'inline-prompt': 'false'
        });
      },
    },
  ] as TableColumnsCtx,
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '姓名',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 'el-input',
      prop: 'mobile',
      placeholder: '手机号',
      maxlength: '30',
      clearable: true
    },
    {
      tag: 'el-tree-select',
      prop: 'orgId',
      placeholder: '组织',
      data: [],
      checkStrictly: true
    }
  ] as FormConfig,
  orgList: [] as Org[],
  selectedUsers: [] as any
});

const {
  loading,
  queryParams,
  userList,
  selectedUserList,
  columns,
  searchConfig,
  selectedUsers
} = toRefs(state);
const tableRef = ref()
watch(() => props.groupId, async (newV: any) => {
  if(newV) {
    await getSelected();
    await handleQuery();
    await getOrgList();
    initialSelect()
  }
}, {
  deep: true,
  immediate: true
})
function initialSelect() {
  const userSelected: any = []
  const userMap = {}
  selectedUserList.value.forEach(it => userMap[it.id] = it)
  const ids = Object.keys(userMap)
  userList.value.forEach((it: any) => {
    if(ids.includes(it.id) || ids.includes(it.id.toString())) {
      it.isGroupLeader = userMap[it.id].isGroupLeader
      userSelected.push({...it, ...userMap[it.id]})
    }
  })
  nextTick(() => {
    userSelected.forEach(it =>  {
      tableRef.value.toggleRowSelection(it, true)
    })
  })
  if (props.selectIds.length) {
    for(const item of userList.value) {
      if (props.selectIds.includes(item.id)) {
        tableRef.value.toggleRowSelection(item, true)
      }
    }
  }
  if (props.bindList.length) {
    userList.value.forEach((item: any) => {
      if (props.bindList.includes(item.id)) {
        item.isGroupLeader = true
      }
    })
  }
}
/**
 * 列表查询
 **/
 async function getSelected() {
  const queryParams = {
    currPage: 1,
    pageSize: 100000,
    params: {
      id: '',
    }
  }
  if(props.groupId) {
    queryParams.params.id = props.groupId
  } else {
    state.loading = false;
    return
  }
  const api = await proxy.$api();
  const res = await api.api.opWorkingTeamRest.listBindUsers.request(queryParams);
  if(res && res.success && res.result) {
    const resultList = res.result.list
    selectedUserList.value = resultList
  } else {
    state.selectedUserList = []
    if(res) ElMessage.error(res.message);
  }
}
  /**
   * 用户查询
   **/
  async function handleQuery() {
    state.loading = true;
    const api = await proxy.$api();
    const res = await api.api.userRest.list.request(state.queryParams);
    if(res && res.success) {
      res.result.list.forEach((item: UserItem) => {
        if(!item.recordCreateDate) {
          item.recordCreateDate = item.createDate;
        }
      })
      state.userList = res.result.list;
      state.loading = false;
    } else {
      state.loading = false;
      if(res) ElMessage.error(res.message);
    }
  }
  /**
   * 重置
   */
  function resetSearch() {
    state.queryParams = {
      currPage: 1,
      pageSize: 10,
      params: {
        name: '',
        mobile: ''
      }
    }
    loadData();
  }
  function handleSelectionChange(v: any) {
    selectedUsers.value = v
  }

  /**
   * 初始化数据
   */
  async function loadData() {
    // 初始化用户列表数据
    await handleQuery();
    initialSelect()
  }

  onMounted(async() => {
  })
  onUnmounted(() => {

  })

  // 获取组织列表
  async function getOrgList() {
    const api = await proxy.$api();
    const res = await api.api.orgRest.list.request({})
    if(res && res.success) {
      state.orgList = [...res.result];
      res.result.forEach((item: any) => {
        item.pid = item.parentId,
        item.value = item.id,
        item.label = item.name
      });
      state.searchConfig[2].data = listToTree(res.result as any);
    }
  }
  defineExpose({ selectedUsers })
</script>

<style scoped rel="stylesheet/scss" lang="scss" >
.add-user-container {
  width: 100%;
  max-height: 530px;
  .user-content {
    height: 500px;
    overflow-y: auto;
  }

}
.userlist {
  :deep(.cell) {
    div {
      display: flex;
    }
  }
}
</style>
