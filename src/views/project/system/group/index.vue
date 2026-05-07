<template>
  <div class="app-container group-container">
    <MyCard title="班组管理">
      <search-bar v-model="queryParams.params" :list="searchConfig" @search="loadData" @reset="resetSearch">
        <template #right>
          <div>
            <el-button type="primary" class="add" @click="addGroup">
              添加班组
            </el-button>
          </div>
        </template>
      </search-bar>
      <table-list  highlight-current-row :data="groupList" :columns="columns" :loading="loading" class="groupList" :tooltip-effect="'light'" stripe></table-list>
      <Pagination :total="total" :limit="queryParams.pageSize" :page="queryParams.currPage" :pageSizes="pageSizes" @pagination="currentChange"></Pagination>
    </MyCard>
    <!-- 添加弹框 -->
    <el-dialog :title="dialog.title" v-model="dialog.visible" :close-on-click-modal="false" draggable>
      <template #header v-if="dialog.ico">
        <div class="my-header">
          <i class="icon iconfont" :class="dialog.ico"></i>
          <h4>{{ dialog.title }}</h4>
        </div>
      </template>
      <s-form 
        v-if="dialog.visible"
        :list="form.list"
        v-model="form.data"
        :isEdit="form.isEdit"
        :formRef="formRef"
        label-width="100px"
        label-position="top"
        requireAsteriskPosition="right"
      />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialog.visible=false">取 消</el-button>
          <el-button type="primary" :loading="saveLoading" @click="save">保存</el-button>
        </div>
      </template>
    </el-dialog>
    
    <!-- 关联用户弹框 -->
    <el-dialog title="关联用户列表" v-model="associatedVisible"  class="el-dialog_fourH" draggable>
      <template #header>
      </template>
      <associatedUsers :group-id="currentGroup.id" :group="currentGroup" v-if="associatedVisible" @update-list="loadData"></associatedUsers>
      <template #footer></template>
    </el-dialog>
  </div>
</template>

<!-- setup 无法设置组件名称，组件名称keepAlive必须 -->
<script lang="ts">
export default {
  name: 'group'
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
} from 'vue';

// 导入类型
import {
  FormRef,
  UserItem,
  paginationObject,
  FormConfig,
  Org
} from '@/types';
import {TableColumnsCtx} from "@suit/components-front/packages/Table/src/types";
import {parseTime, listToTree} from '@/utils';
import {api} from '@/api/api';
import { ElMessage } from 'element-plus';
import associatedUsers from './components/associatedUsers.vue'

import useStore from '@/store';

const { app } = useStore();
const { proxy }: any = getCurrentInstance();

const state = reactive({
  // 遮罩层
  loading: true,
  // 总条数
  total: 0,
  pageSizes: [10, 15, 50, 100],
  // 用户分页数据
  groupList: [] as api.OpWorkingTeam[],
  currentGroup: {} as api.OpWorkingTeam,
  // 查询参数
  queryParams: {
    currPage: 1,
    pageSize: 10,
    params: {
      name: '',
    }    
  } as any,
  // 弹框
  dialog: {
    title: '',
    visible: false,
    type: 'create',
    ico: ''
  },
  // 表单
  form: {
    list: [{
      tag: 'el-input',
      prop: 'name',
      label: '班组名称',
      span: 24,
      placeholder: '请输入班组名称',
      maxlength: '255',
      rules: [{ required: true, message: '请填写班组名称'}]
    },{
      tag: 'el-tree-select',
      prop: 'orgId',
      label: '组织',
      span: 24,
      placeholder: '请选择组织',
      rules: [{ required: true, message: '请选择组织' }],
      data: [],
      checkStrictly: true,
      renderAfterExpand: false
    },{
      type: 'textarea',
      tag: 'el-input',
      prop: 'detail',
      label: '班组描述',
      span: 24,
      placeholder: '请输入班组描述',
      maxlength: '300',
    }] as FormConfig,
    data: {} as api.OpWorkingTeam,
    isEdit: true
  },
  formRef: {} as FormRef,
  columns: [
    {
      label: '序号',
      render(scope: any) {
        return h('span', {}, scope.$index+1)
      }
    },
    {
      prop: 'name',
      label: '班组名称',
    },
    {
      label: '班组描述',
      prop: 'detail'
    },
    {
      label: '归属组织',
      prop: 'orgName'
    },
    {
      label: '人数',
      prop: 'count',
      render(scope: any) {
        return scope.row.count ? scope.row.count : 0
      }
    },
    {
      label: '创建时间',
      prop: 'recordCreateDate',
      filter: parseTime,
      sortable: true,
      render(scope: any) {
        scope.row.recordCreateDate = parseTime(scope.row.recordCreateDate)
        return h('div', {}, [
          h('i', {
            class: 'iconfont icon-shijian',
              style: {
              fontSize: '14px',
              color: '#8A969C',
              verticalAlign: 'bottom',
              marginRight: '5px'
            }
          }),
          h('span', {}, scope.row.recordCreateDate)
        ])
      }
    },
    {
      label: '状态',    
      render(scope: any) {
        const elSwitch = resolveComponent('el-switch');
        return h(elSwitch, {
          modelValue: !!scope.row.state,
          size: 'small',
          'onUpdate:modelValue'(e: any) {
            scope.row.state = Number(e);
            changeStatus(scope);
          },
          'active-text': '启用',
          'inactive-text': '禁用',
          'inline-prompt': 'false'
        });
      },
    },
    {
      isOperate: true,
      label: '操作',
      type: 'iconButton',
      fixed: 'right',
      width: 195,
      list: [
      {
          class: 'icon-a-jianqu668',
          label: '关联用户',
          click(scope: any) {
            getAssociated(scope);
          }
        },
        {
          class: 'icon-wenbenshuru',
          label: '编辑',
          click(scope: any) {
            edit(scope);
          }
        },
       
      ]
    }
  ] as TableColumnsCtx,
  searchConfig: [
    {
      tag: 'el-input',
      prop: 'name',
      placeholder: '请输入班组名称',
      maxlength: '255',
      clearable: true
    },
    {
      tag: 'el-tree-select',
      prop: 'orgId',
      placeholder: '请选择归属组织',
      data: [],
      checkStrictly: true
    }
  ] as FormConfig,
  // 关联用户
  associatedVisible: false,
  saveLoading: false,
  orgList: [] as Org[],
});

const {
  loading,
  queryParams,
  dialog,
  form,
  groupList,
  total,
  pageSizes,
  columns,
  searchConfig,
  formRef,
  associatedVisible,
  saveLoading,
  currentGroup
} = toRefs(state);

  /**
   * 列表查询
   **/
  async function handleQuery() {
    state.loading = true;
    const api = await proxy.$api();
    const res = await api.api.opWorkingTeamRest.list.request(state.queryParams);
    if(res && res.success) {
      res.result.list.forEach((item: UserItem) => {
        if(!item.recordCreateDate) {
          item.recordCreateDate = item.createDate;
        }
      })
      state.groupList = res.result.list;
      state.total = res.result.total;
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
        name: ''
      }
    }
    handleQuery();
  }
  /**
   * 分页方法
   */
  function currentChange(val: paginationObject) {
    state.queryParams.currPage = val.page;
    state.queryParams.pageSize = val.limit;
    handleQuery();
  }

  onMounted(() => {
    loadData();
    getOrgList();
  })
  /**
   * 初始化数据
   */
   function loadData() {
    // 初始化用户列表数据
    handleQuery();
  }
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
      state.form.list[1].data = listToTree(res.result as any);
      state.searchConfig[1].data = state.form.list[1].data;
    }
  }
// 添加
async function addGroup() {
  state.form.data = {
    // "code": "test",
    // "count": 1,
    // "detail": "班组描述",
    // "name": "entity name",
    // "orgId": 1,
    // "orgName": "战略研发中心",
    // "projectId": 1,
    // "state": 0
    name: '',
    detail: '',
    state: 1 // 默认启用
  }
  state.dialog = {
    title: '添加班组',
    visible: true,
    type: 'create',
    ico: 'icon-tianjia1'
  }
}
// 编辑
function edit(val: any) {
  state.form.data = {...val.row}
  state.dialog = {
    title: '编辑班组',
    visible: true,
    type: 'update',
    ico: 'icon-wenbenshuru'
  }
}
// 保存
function save() {
  state.formRef.validate!(async (valid:any) => {
    if(valid) {
      saveStatus()
    }
  })
}
// 修改状态
async function changeStatus(val: any) {
  state.form.data = {...val.row}
  saveStatus()
}
// 方便状态切换时的保存
async function saveStatus() {
  state.saveLoading = true;
  const org = state.orgList.find(item => item.id === state.form.data.orgId);
  if(org) state.form.data.orgName = org.name;
  const api = await proxy.$api();
  const res = await api.api.opWorkingTeamRest.save.request(state.form.data);
  if(res && res.success) {
    state.saveLoading = false;
    ElMessage.success(res.message);
    state.dialog.visible = false;
    loadData();
  } else {
    state.saveLoading = false;
    if(res) ElMessage.error(res.message);
    // state.dialog.visible = false;
  }
}
function getAssociated(val: any) {
  currentGroup.value = val.row
  associatedVisible.value = true
} 
</script>

<style scoped rel="stylesheet/scss" lang="scss" >
.group-container {
  .add {
    width: 100px;
  }
}
.groupList {
  :deep(.cell) {
    div {
      display: flex;
    }
  }
}
</style>
